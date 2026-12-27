'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const { execFileSync } = require('node:child_process')
const { tmpdir } = require('node:os')
const path = require('node:path')
const anim = require('../DADOS_TOKITO/sistemas/sticker-animado')
const exif = require('../DADOS_TOKITO/plugins/figurinhas/exif2')

test('converte WebP animado de 60 s preservando marca e limite de bytes', async () => {
  const dir = fs.mkdtempSync(path.join(tmpdir(), 'tokito-sticker-test-'))
  let output
  try {
    const video = path.join(dir, '60s.mp4')
    execFileSync(process.env.FFMPEG_PATH || 'ffmpeg', [
      '-nostdin','-hide_banner','-loglevel','error','-y','-f','lavfi',
      '-i','color=c=black:s=96x96:r=10:d=60',
      '-vf',"drawbox=x=10:y=10:w=20:h=20:color=lime:t=fill:enable='lt(mod(t,2),1)'",
      '-c:v','libx264','-pix_fmt','yuv420p',video
    ])
    output = await exif.writeExifVid2(fs.readFileSync(video), {packname:'Tokito',author:'Dylan Modz'})
    const bytes = fs.readFileSync(output)
    const info = anim.inspectAnimatedSticker(bytes)
    assert.equal(info.durationMs, 60000)
    assert.equal(info.width, 512)
    assert.equal(info.height, 512)
    assert.ok(info.frames > 1)
    assert.ok(info.bytes <= 500*1024)
    assert.ok(bytes.includes(Buffer.from('Dylan Modz')))
  } finally {
    if (output) fs.rmSync(output,{force:true})
    fs.rmSync(dir,{recursive:true,force:true})
  }
})

test('comando s permite vídeo de 60 s e rejeita vídeo maior, preservando imagens', async () => {
  let command, source, sent
  const filename = path.join(__dirname,'../DADOS_TOKITO/plugins/figurinhas/s.js')
  vm.runInNewContext(fs.readFileSync(filename,'utf8'), {
    console,
    require(id) {
      if(id.endsWith('/comandos')) return {setCommand(value){command=value}}
      if(id.endsWith('/sticker-animado')) return anim
      if(id.endsWith('/midia-citada')) return {
        preparar:()=>({fontes:source,referencia:{}}),
        candidatos:(_,kind)=>source.kind===kind?[source]:[],
        baixar:async()=>Buffer.from('media')
      }
      throw Error(id)
    }
  })
  const ctx={prefix:'!',command:'s',NomeDoBot:'Tokito',pushname:'Dylan',from:'chat',tokito:{},selo:{},
    mess:{padraoUso:x=>x,padraoAviso:x=>x,padraoErro:x=>x},reply:async x=>x,
    sendVideoAsSticker2:async()=>{sent='video';return 'temp'},
    sendImageAsSticker2:async()=>{sent='image';return 'temp'},DLT_FL:async()=>{}}
  source={kind:'video',seconds:60}
  assert.equal(await command.executar(ctx),true); assert.equal(sent,'video')
  source={kind:'video',seconds:61};sent=undefined
  assert.match((await command.executar(ctx)).descricao,/60 segundos/);assert.equal(sent,undefined)
  source={kind:'image'};assert.equal(await command.executar(ctx),true);assert.equal(sent,'image')
})
test('rejeita mídia vazia na entrada do conversor',async()=>{
  await assert.rejects(anim.converterVideoTokito(Buffer.alloc(0)),{code:'STICKER_SOURCE_SIZE'})
})

test('imagem panorâmica não é esticada e mantém transparência e EXIF', async () => {
  const dir = fs.mkdtempSync(path.join(tmpdir(), 'tokito-static-test-'))
  let output
  try {
    const ppm = Buffer.concat([Buffer.from('P6\n256 128\n255\n'), Buffer.alloc(256*128*3, 240)])
    output = await exif.writeExifImg2(ppm, {packname:'Tokito',author:'Dylan'})
    const bytes = fs.readFileSync(output)
    assert.ok(bytes.length <= 100*1024)
    assert.ok(bytes.includes(Buffer.from('Dylan')))
    const rgba = execFileSync(process.env.FFMPEG_PATH || 'ffmpeg', ['-v','error','-i',output,'-f','rawvideo','-pix_fmt','rgba','-'], {maxBuffer:2*1024*1024})
    assert.equal(rgba.length,512*512*4)
    assert.equal(rgba[3],0)
    assert.equal(rgba[(256*512+256)*4+3],255)
    assert.equal(rgba[(511*512+256)*4+3],0)
  } finally {
    if (output) fs.rmSync(output, {force:true})
    fs.rmSync(dir,{recursive:true,force:true})
  }
})

test('montagem concorrente aguarda as imagens antes de gerar o pack', async () => {
  let cmd, enviado
  const filename = path.join(__dirname,'../DADOS_TOKITO/plugins/figurinhas/figpack.js')
  const ctx = {from:'chat',sender:'user',normalizar:x=>x, prefix:'!', q:'criar Teste', mensagem:{},
    tokito:{sendMessage:async()=>{}},reagir:async()=>{},reply:async x=>x}
  vm.runInNewContext(fs.readFileSync(filename,'utf8'), {
    console, Buffer, setTimeout, clearTimeout,
    require(id) {
      if(id.endsWith('/comandos')) return {setCommand(value){cmd=value}}
      if(id.endsWith('/midia-citada')) return {
        preparar:()=>({fontes:[],referencia:{}}),candidatos:()=>[],
        baixar:async (_,__,[img])=>Buffer.from(String(img.id))
      }
      if(id==='./pacote') return {MAX_FIGURINHAS:30,
        prepararImagem:async b=>{await new Promise(r=>setTimeout(r,2));return b},
        criarStickerPackNativo:async (_,buffers)=>{enviado=buffers;return buffers.length}}
      return require(id)
    }
  })
  await cmd.executar(ctx)
  const eventos = Array.from({length:60}, (_,i)=>cmd.evento({...ctx,q:'',mensagem:{imageMessage:{id:i}}}))
  const gerar = cmd.executar({...ctx,q:'gerar'})
  await Promise.all([...eventos,gerar])
  assert.equal(enviado.length,30)
  assert.equal(new Set(enviado.map(x=>x.toString())).size,30)
})
