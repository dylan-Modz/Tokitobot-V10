/*
 * ============================================================
 *                     TOKITO BOT V10
 * ============================================================
 *
 * Projeto disponibilizado gratuitamente para a comunidade.
 *
 * Você pode modificar, personalizar e utilizar este bot
 * conforme sua preferência, inclusive mantendo o nome Tokito.
 *
 * REGRAS:
 * • É proibida a venda ou revenda deste código-fonte.
 * • Não comercialize versões modificadas deste projeto.
 * • Não reivindique a autoria original do projeto.
 * • Respeite os créditos e o trabalho dos desenvolvedores.
 * • Utilize o projeto com respeito e responsabilidade.
 *
 * ATENÇÃO:
 * A venda, revenda ou comercialização não autorizada deste
 * projeto poderá resultar em medidas legais para proteção
 * dos direitos dos autores, incluindo processo judicial,
 * conforme a legislação aplicável.
 *
 * Author: Dylan Modz
 * API oficial: https://tokito-apis.com.br
 *
 * Modifique como quiser. Apenas respeite as regras.
 * ============================================================
 */

const fs = require('fs')
const axios = require('axios')
const { imageToWebp2: imageToWebp, writeExifImg2: writeExifImg, writeVideoStickerFile } = require('./exif2.js')

const obterBuffer = async (media) => {
if (Buffer.isBuffer(media))
return media
if (media instanceof Uint8Array)
return Buffer.from(media)
if (typeof media !== 'string')
return Buffer.alloc(0)
if (/^data:.*?\/.*?;base64,/i.test(media))
return Buffer.from(media.split(',')[1], 'base64')
if (/^https?:\/\//i.test(media)) {
const resposta = await axios.get(media, {
responseType: 'arraybuffer',
timeout: 60000
})
return Buffer.from(resposta.data)
}
if (fs.existsSync(media))
return fs.readFileSync(media)
return Buffer.alloc(0)
}

const sendImageAsSticker = async (conn, jid, media, quoted, options = {}) => {
const buff = await obterBuffer(media)
if (!buff.length)
throw new Error('Imagem vazia ou inválida.')
const arquivo = options?.packname || options?.author
? await writeExifImg(buff, options)
: await imageToWebp(buff)
try {
await conn.sendMessage(jid, { sticker: Buffer.isBuffer(arquivo) ? arquivo : { url: arquivo } }, { quoted })
return Buffer.isBuffer(arquivo) ? undefined : arquivo
} catch (error) {
if (typeof arquivo === 'string') await fs.promises.rm(arquivo, { force: true }).catch(() => {})
throw error
}
}

const sendVideoAsSticker = async (conn, jid, media, quoted, options = {}) => {
const buff = await obterBuffer(media)
if (!buff.length)
throw new Error('Vídeo vazio ou inválido.')
const arquivo = await writeVideoStickerFile(buff, options?.packname || options?.author ? options : undefined)
try {
await conn.sendMessage(jid, { sticker: { url: arquivo }, isAnimated: true, mimetype: 'image/webp' }, { quoted })
return arquivo
} catch (error) {
await fs.promises.rm(arquivo, { force: true }).catch(() => {})
throw error
}
}

module.exports = {
sendVideoAsSticker,
sendImageAsSticker
}
