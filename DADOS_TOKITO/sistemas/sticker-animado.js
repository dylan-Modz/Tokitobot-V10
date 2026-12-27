'use strict';
// Conversor da Stone WPP OFC 1.1.5 (Dylan Modz, licença MIT).
// Adaptado para CommonJS para preservar a versão da conexão do Tokito.
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { promises: fs } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const VIDEO_FORMATS = 'mov,mp4,m4a,3gp,3g2,mj2,matroska,webm,avi,asf,flv,mpeg,mpegts,mpegvideo,m4v,h264,hevc,ogg,gif,dv,mxf,rm,wtv,apng,ivf';

const run = promisify(execFile);
const MAX_ANIMATED_STICKER_DURATION = 60;
const DEFAULT_ANIMATED_STICKER_BYTES = 500 * 1024;
const MAX_SOURCE_BYTES = 64 * 1024 * 1024;
const SIZE = 512;

function boundedInteger(value, min, max, name) {
    if (!Number.isInteger(value) || value < min || value > max)
        throw new RangeError(name + ' deve estar entre ' + min + ' e ' + max);
    return value;
}

/** Lê os tempos reais dos quadros de um WebP animado, sem decodificar a imagem. */
function inspectAnimatedSticker(data) {
    if (!(data instanceof Uint8Array)) throw new TypeError('Informe um WebP em Buffer ou Uint8Array');
    const b = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    if (b.length < 12 || b.toString('ascii', 0, 4) !== 'RIFF' ||
        b.toString('ascii', 8, 12) !== 'WEBP' || b.readUInt32LE(4) + 8 !== b.length)
        throw new Error('WebP inválido ou incompleto');
    let width = 0, height = 0, loopCount, frames = 0, durationMs = 0, animationFlag = false;
    for (let pos = 12; pos < b.length;) {
        if (pos + 8 > b.length) throw new Error('Chunk WebP incompleto');
        const name = b.toString('ascii', pos, pos + 4);
        const length = b.readUInt32LE(pos + 4);
        const begin = pos + 8, end = begin + length, next = end + (length & 1);
        if (next > b.length) throw new Error('Chunk WebP truncado');
        if (name === 'VP8X') {
            if (length !== 10 || width) throw new Error('Cabeçalho WebP inválido');
            animationFlag = !!(b[begin] & 2);
            width = b.readUIntLE(begin + 4, 3) + 1;
            height = b.readUIntLE(begin + 7, 3) + 1;
        } else if (name === 'ANIM') {
            if (length !== 6 || loopCount !== undefined) throw new Error('Cabeçalho de animação inválido');
            loopCount = b.readUInt16LE(begin + 4);
        } else if (name === 'ANMF') {
            if (length < 24 || loopCount === undefined || !animationFlag) throw new Error('Quadro WebP inválido');
            durationMs += b.readUIntLE(begin + 12, 3);
            frames++;
        }
        pos = next;
    }
    if (!animationFlag || loopCount === undefined || !frames || durationMs <= 0 || !width || !height)
        throw new Error('O arquivo não contém uma animação WebP válida');
    return { width, height, frames, durationMs, loopCount, bytes: b.length };
}

/**
 * Converte vídeo ou GIF local em WebP animado de até 60 s.
 * O resultado respeita o orçamento de bytes ou a função rejeita; não reduz a duração para caber.
 * Não altera o envio existente nem confirma a reprodução no cliente do WhatsApp.
 */
async function createAnimatedSticker(source, options = {}) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw new TypeError('Opções inválidas');
    const maxDurationSeconds = options.maxDurationSeconds ?? MAX_ANIMATED_STICKER_DURATION;
    if (typeof maxDurationSeconds !== 'number' || !Number.isFinite(maxDurationSeconds) ||
        maxDurationSeconds < 1 || maxDurationSeconds > MAX_ANIMATED_STICKER_DURATION)
        throw new RangeError('maxDurationSeconds deve estar entre 1 e 60');
    const maxBytes = boundedInteger(options.maxBytes ?? DEFAULT_ANIMATED_STICKER_BYTES, 1024, 1024 * 1024, 'maxBytes');
    const fps = boundedInteger(options.fps ?? 12, 4, 24, 'fps');
    const quality = boundedInteger(options.quality ?? 75, 5, 100, 'quality');
    const timeoutMs = boundedInteger(options.timeoutMs ?? 180000, 1000, 600000, 'timeoutMs');
    const signal = options.signal;
    const ffmpegPath = options.ffmpegPath ?? 'ffmpeg';
    if (typeof ffmpegPath !== 'string' || !ffmpegPath) throw new TypeError('ffmpegPath inválido');
    if (!(source instanceof Uint8Array) && (typeof source !== 'string' || !source || /^[a-z][a-z0-9+.-]*:\/\//i.test(source)))
        throw new TypeError('Informe um Buffer, Uint8Array ou caminho de vídeo/GIF local');
    signal?.throwIfAborted();
    const dir = await fs.mkdtemp(join(tmpdir(), 'stone-sticker-'));
    const input = join(dir, 'input.bin'), output = join(dir, 'output.webp');
    try {
        if (typeof source === 'string') {
            const fd = await fs.open(source, 'r');
            try {
                const stat = await fd.stat();
                if (!stat.isFile() || stat.size < 1 || stat.size > MAX_SOURCE_BYTES) throw new Error('O arquivo de origem deve ter até 64 MB');
                const data = Buffer.alloc(stat.size);
                let read = 0;
                while (read < data.length) {
                    const { bytesRead } = await fd.read(data, read, data.length - read, read);
                    if (!bytesRead) throw new Error('Arquivo de origem incompleto');
                    read += bytesRead;
                }
                await fs.writeFile(input, data, { mode: 0o600 });
            } finally { await fd.close(); }
        } else {
            if (!source.byteLength || source.byteLength > MAX_SOURCE_BYTES) throw new Error('O arquivo de origem deve ter até 64 MB');
            await fs.writeFile(input, source, { mode: 0o600 });
        }
        const deadline = Date.now() + timeoutMs;
        // Mantém a duração mesmo quando precisa reduzir qualidade ou cadência.
        const profiles = [
            [fps, quality, 512], [fps, Math.min(quality, 48), 512],
            [Math.min(fps, 10), Math.min(quality, 35), 384],
            [Math.min(fps, 8), Math.min(quality, 25), 320],
            [Math.min(fps, 8), Math.min(quality, 25), 256],
            [Math.min(fps, 8), Math.min(quality, 18), 192]
        ];
        let lastSize = 0;
        for (const [rate, q, resolution] of profiles) {
            signal?.throwIfAborted();
            const remaining = deadline - Date.now();
            if (remaining <= 0) throw new Error('Tempo limite de conversão excedido');
            const filter = 'fps=' + rate + ',scale=' + resolution + ':' + resolution +
                ':force_original_aspect_ratio=decrease,format=yuva420p,pad=' + resolution + ':' + resolution +
                ':(ow-iw)/2:(oh-ih)/2:color=black@0,scale=' + SIZE + ':' + SIZE;
            try {
                await run(ffmpegPath, [
                    '-nostdin', '-hide_banner', '-loglevel', 'error', '-y',
                    '-protocol_whitelist', 'file', '-format_whitelist', VIDEO_FORMATS,
                    '-threads', '2', '-i', input, '-map', '0:v:0', '-an', '-sn', '-dn',
                    '-t', String(maxDurationSeconds), '-frames:v', String(Math.floor(maxDurationSeconds * rate)),
                    '-filter_threads', '2', '-vf', filter,
                    '-c:v', 'libwebp_anim', '-quality', String(q), '-compression_level', '4',
                    '-threads', '2', '-loop', '0', '-f', 'webp', output
                ], { timeout: remaining, killSignal: 'SIGKILL', maxBuffer: 256 * 1024, signal });
            } catch (error) {
                if (signal?.aborted) signal.throwIfAborted();
                if (error.code === 'ENOENT') throw new Error('FFmpeg não encontrado; instale FFmpeg com libwebp_anim ou informe ffmpegPath', { cause: error });
                throw new Error('Não foi possível converter o vídeo/GIF para WebP animado', { cause: error });
            }
            const stat = await fs.stat(output);
            lastSize = stat.size;
            if (stat.size > maxBytes) continue;
            const sticker = await fs.readFile(output);
            const info = inspectAnimatedSticker(sticker);
            if (info.width !== SIZE || info.height !== SIZE || info.durationMs > Math.ceil(maxDurationSeconds * 1000))
                throw new Error('O WebP gerado não corresponde às dimensões ou duração solicitadas');
            return { sticker, isAnimated: true, mimetype: 'image/webp', ...info };
        }
        throw new Error('Não foi possível manter a duração dentro de ' + maxBytes + ' bytes (última tentativa: ' + lastSize + ' bytes)');
    } finally {
        await fs.rm(dir, { recursive: true, force: true });
    }
}

const MAX_QUEUE = 8;
let active = 0;
const queue = [];
function drain() {
    while (active < 2 && queue.length) {
        const task = queue.shift();
        active++;
        Promise.resolve().then(task.run).then(task.resolve, task.reject).finally(() => { active--; drain(); });
    }
}
function converterVideoTokito(source, options = {}) {
    if (!(source instanceof Uint8Array) || !source.byteLength || source.byteLength > MAX_SOURCE_BYTES)
        return Promise.reject(Object.assign(new Error('O vídeo deve ter até 64 MB.'), {code:'STICKER_SOURCE_SIZE'}));
    if (active + queue.length >= MAX_QUEUE)
        return Promise.reject(Object.assign(new Error('Fila de figurinhas ocupada.'), {code:'STICKER_QUEUE_FULL'}));
    return new Promise((resolve, reject) => {
        queue.push({resolve, reject, run: async () => {
            const result = await createAnimatedSticker(source, {
                maxDurationSeconds: MAX_ANIMATED_STICKER_DURATION,
                maxBytes: options.maxBytes ?? DEFAULT_ANIMATED_STICKER_BYTES,
                fps: 10, quality: 75,
                ffmpegPath: process.env.FFMPEG_PATH || 'ffmpeg'
            });
            return result.sticker;
        }});
        drain();
    });
}
module.exports = { converterVideoTokito, createAnimatedSticker, inspectAnimatedSticker, MAX_ANIMATED_STICKER_DURATION, DEFAULT_ANIMATED_STICKER_BYTES };
