/* Tokito Bot V10 — edição de figurinhas. Author: Dylan Modz */
const fs = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const {execFile} = require('node:child_process')
const {promisify} = require('node:util')
const midia = require('../../sistemas/midia-citada')
const sistema = require('../../sistemas/sticker-audio')
const dylan = require('../../database/lib/comandos')

const LIMITE = 1024 * 1024
const falha = mensagem => { throw new Error(mensagem) }
// Edita os chunks WebP sem modificar EXIF, pixels ou dados do áudio.
function editarWebp(bytes, comando, velocidade = 1) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 20 || bytes.length > LIMITE ||
      bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP' ||
      bytes.readUInt32LE(4)!==bytes.length-8) falha('WebP inválido.')
  const chunks = []
  for (let p=12;p<bytes.length;) {
    if (p+8>bytes.length) falha('WebP truncado.')
    const n=bytes.readUInt32LE(p+4), fim=p+8+n+(n&1)
    if (fim>bytes.length) falha('WebP truncado.')
    chunks.push(Buffer.from(bytes.subarray(p,fim)));p=fim
  }
  const quadros=chunks.filter(c=>c.toString('ascii',0,4)==='ANMF')
  if (quadros.length<2) falha('Marque uma figurinha animada.')
  if (quadros.some(c=>c.length<24)) falha('Quadro inválido.')
  if (comando==='figreverse') {
    const canvas=chunks.find(c=>c.toString('ascii',0,4)==='VP8X')
    if (!canvas||canvas.length<18) falha('Dimensões da animação indisponíveis.')
    const w=canvas.readUIntLE(12,3)+1,h=canvas.readUIntLE(15,3)+1
    // Reordenar quadros parciais/blended sem composição corrompe a imagem.
    if (quadros.some(c=>c.readUIntLE(8,3)||c.readUIntLE(11,3)||
        c.readUIntLE(14,3)+1!==w||c.readUIntLE(17,3)+1!==h||!(c[23]&2)))
      falha('Esta animação usa quadros dependentes; não é seguro inverter sem recompor os quadros.')
    quadros.reverse()
    let i=0
    for (let j=0;j<chunks.length;j++) if(chunks[j].toString('ascii',0,4)==='ANMF') chunks[j]=quadros[i++]
  } else if (comando==='figvelocidade') {
    if(!Number.isFinite(velocidade)||velocidade<0.5||velocidade>3) falha('Informe uma velocidade de 0,5x a 3x.')
    let total=0
    for(const c of quadros) {
      const dur=Math.max(20,Math.round(c.readUIntLE(20,3)/velocidade))
      c.writeUIntLE(dur,20,3);total+=dur
    }
    if(total>9900) falha('A animação resultante ultrapassa 9,9 segundos.')
  }
  return Buffer.concat([bytes.subarray(0,12),...chunks])
}
async function alterarVolume(bytes,percentual) {
  if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>20*1024*1024) falha('Áudio inválido.')
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'tokito-volume-'))
  try {
    const entrada=path.join(dir,'in.ogg'),saida=path.join(dir,'out.ogg')
    await fs.writeFile(entrada,bytes)
    await promisify(execFile)(process.env.FFMPEG_PATH||'ffmpeg',[
      '-nostdin','-v','error','-y','-threads','1','-i',entrada,'-map','0:a:0','-t','60',
      '-af','volume='+percentual/100+',alimiter=limit=0.95:level=false','-c:a','libopus',
      '-application','audio','-ar','48000','-ac','1','-b:a','64k','-threads','1',saida
    ],{timeout:45000,maxBuffer:1024*1024})
    return await fs.readFile(saida)
  } finally {await fs.rm(dir,{recursive:true,force:true})}
}

dylan.setCommand({
  nome:'figeditar',comandos:['figreverse','figvelocidade','figvolume','figsemaudio'],categoria:'figurinhas',
  info:{descricao:'Edita a animação ou o áudio de uma figurinha marcada.',uso:'figreverse | figvelocidade 2 | figvolume 150 | figsemaudio',permissao:'Livre'},
  async executar(ctx){
    const cmd=ctx.command, q=String(ctx.q||'').trim().replace(',','.')
    const fonte=midia.preparar(ctx), lista=midia.candidatos(fonte.fontes,'sticker')
    const sticker=lista.find(x=>x.audioMessage?.mediaKey)||lista[0]
    if(!sticker||sticker.isLottie||sticker.viewOnce) return ctx.reply(ctx.mess.padraoUso({
      emoji:'🎭',titulo:'EDITAR FIGURINHA',uso:ctx.prefix+cmd+(cmd==='figvolume'?' 150':cmd==='figvelocidade'?' 2':''),
      descricao:'Marque uma figurinha WebP.'}))
    const valor=Number(q)
    if((cmd==='figvolume'&&(!q||!Number.isFinite(valor)||valor<10||valor>200))||
       (cmd==='figvelocidade'&&(!q||!Number.isFinite(valor)||valor<0.5||valor>3))) return ctx.reply(ctx.mess.padraoUso({
      emoji:'🎭',titulo:'EDITAR FIGURINHA',uso:ctx.prefix+cmd+(cmd==='figvolume'?' 150':' 2'),
      descricao:cmd==='figvolume'?'Volume de 10 a 200%.':'Velocidade de 0,5x a 3x.'}))
    const aceito=sistema.agendarSonora(async()=>{
      try{
        await ctx.reagir(ctx.from,'⏳').catch(()=>{})
        const bytes=await ctx.getFileBuffer(sticker,'sticker')
        if(!Buffer.isBuffer(bytes)||bytes.length<20||bytes.length>LIMITE) falha('Figurinha inválida.')
        let som=sticker.audioMessage||fonte.original?.message?.stickerMessage?.audioMessage||
          sistema.recuperarAudioMensagem(ctx.from,fonte.contexto?.stanzaId)||
          sistema.recuperarAudioPorSha(ctx.from,sticker.fileSha256)||
          sistema.recuperarAudioPorFigurinha(ctx.from,bytes)
        if(cmd!=='figsemaudio'&&!som&&(sticker.hasAudio||sticker.isAudio)) falha('O áudio original não está disponível.')
        const editado=['figreverse','figvelocidade'].includes(cmd)?editarWebp(bytes,cmd,valor):bytes
        if(cmd==='figvolume'){
          if(!som?.mediaKey) falha('Marque uma figurinha com áudio.')
          const audio=await ctx.getFileBuffer(som,'audio')
          await sistema.enviarPersonalizada(ctx,{figurinha:editado,som:await alterarVolume(audio,valor),animada:!!sticker.isAnimated})
        } else if(som&&cmd!=='figsemaudio'){
          await sistema.enviarComAudioExistente(ctx,{figurinha:editado,audioMessage:som,animada:!!sticker.isAnimated})
        } else {
          await ctx.tokito.sendMessage(ctx.from,{sticker:editado,isAnimated:!!sticker.isAnimated},{quoted:ctx.selo})
        }
        await ctx.reagir(ctx.from,'✅').catch(()=>{})
        const titulos={figreverse:'FIGURINHA INVERTIDA',figvelocidade:'VELOCIDADE ALTERADA',figvolume:'VOLUME ALTERADO',figsemaudio:'ÁUDIO REMOVIDO'}
        await ctx.reply(ctx.mess.padraoSucesso({emoji:'🎭',titulo:titulos[cmd],descricao:'Figurinha editada com sucesso.',
          detalhe:cmd==='figvolume'?valor+'%':cmd==='figvelocidade'?valor+'x':''}))
      }catch(e){
        await ctx.reagir(ctx.from,'❌').catch(()=>{})
        await ctx.reply(ctx.mess.padraoErro({titulo:'ERRO NA FIGURINHA',descricao:'Não foi possível editar a figurinha.',detalhe:String(e?.message||'Falha de mídia').slice(0,240)}))
      }
    })
    if(!aceito)return ctx.reply(ctx.mess.padraoAviso({emoji:'🎭',titulo:'FIGURINHA',descricao:'Limite de processamento atingido. Tente novamente em instantes.'}))
  }
})
