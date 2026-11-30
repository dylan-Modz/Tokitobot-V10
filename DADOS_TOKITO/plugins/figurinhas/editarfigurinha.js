/* Tokito Bot V10 — edição de figurinhas. Author: Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')
const midia = require('../../sistemas/midia-citada')
const audio = require('../../sistemas/sticker-audio')
const MAX = 1024 * 1024

function editarWebp(buffer, modo, fator=1) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 20 || buffer.length > MAX ||
      buffer.toString('ascii',0,4)!=='RIFF' || buffer.toString('ascii',8,12)!=='WEBP' ||
      buffer.readUInt32LE(4)!==buffer.length-8) throw Error('WebP inválido.')
  const chunks=[]
  for(let p=12;p<buffer.length;){
    if(p+8>buffer.length)throw Error('WebP truncado.')
    const tag=buffer.toString('ascii',p,p+4),n=buffer.readUInt32LE(p+4),end=p+8+n+(n&1)
    if(end>buffer.length)throw Error('WebP truncado.')
    chunks.push({tag,bytes:Buffer.from(buffer.subarray(p,end)),n});p=end
  }
  const frames=chunks.filter(c=>c.tag==='ANMF')
  if(!frames.length)throw Error('Marque uma figurinha animada.')
  const canvas=chunks.find(c=>c.tag==='VP8X')
  if(!canvas||canvas.n!==10)throw Error('Dimensão inválida.')
  const w=canvas.bytes.readUIntLE(12,3)+1,h=canvas.bytes.readUIntLE(15,3)+1
  for(const f of frames)if(f.n<16)throw Error('Quadro inválido.')
  if(modo==='figreverse'){
    // Quadros parciais ou dependentes de composição não podem ser invertidos
    // sem reconstruir a tela; não devolva uma animação corrompida.
    for(const f of frames){
      if(f.bytes.readUIntLE(8,3)!==0||f.bytes.readUIntLE(11,3)!==0||
        f.bytes.readUIntLE(14,3)+1!==w||f.bytes.readUIntLE(17,3)+1!==h||
        !(f.bytes[23]&2))throw Error('Esta animação usa quadros dependentes e não pode ser invertida sem recodificação.')
    }
    const reversed=frames.slice().reverse();let n=0
    for(let i=0;i<chunks.length;i++)if(chunks[i].tag==='ANMF')chunks[i]=reversed[n++]
  } else {
    let total=0
    for(const f of frames){
      const ms=Math.max(20,Math.round(f.bytes.readUIntLE(20,3)/fator))
      total+=ms;f.bytes.writeUIntLE(ms,20,3)
    }
    if(total>10000)throw Error('A nova animação ultrapassa 10 segundos.')
  }
  return Buffer.concat([buffer.subarray(0,12),...chunks.map(c=>c.bytes)])
}

dylan.setCommand({
 nome:'editarfigurinha',comandos:['figreverse','figvelocidade','figvolume','figsemaudio'],categoria:'figurinhas',
 info:{descricao:'Inverte, altera a velocidade, ajusta o volume ou remove o som da figurinha.',uso:'figreverse | figvelocidade 2 | figvolume 150 | figsemaudio',permissao:'Livre'},
 async executar(ctx){
  const cmd=ctx.command,q=String(ctx.q||'').trim(),valor=Number(q.replace(',','.'))
  const fonte=midia.preparar(ctx),lista=midia.candidatos(fonte.fontes,'sticker')
  const st=lista.find(x=>x.audioMessage?.mediaKey)||lista[0]
  const uso=()=>ctx.reply(ctx.mess.padraoUso({emoji:'🎭',titulo:'EDITAR FIGURINHA',uso:ctx.prefix+cmd+(cmd==='figvelocidade'?' 2':cmd==='figvolume'?' 150':''),descricao:'Marque uma figurinha. Velocidade: 0,5 a 3x; volume: 10 a 200%.'}))
  if(!st||st.isLottie||((cmd==='figvelocidade'||cmd==='figvolume')&&(!q||!Number.isFinite(valor)||(cmd==='figvelocidade'?(valor<0.5||valor>3):(valor<10||valor>200)))))return uso()
  const aceito=audio.agendarSonora(async()=>{
   try{
    await ctx.reagir(ctx.from,'⏳').catch(()=>{})
    const bytes=await midia.baixar(ctx,'sticker',lista,fonte.referencia)
    if(bytes.length>MAX)throw Error('Figurinha maior que 1 MB.')
    const trilha=st.audioMessage||fonte.original?.message?.stickerMessage?.audioMessage||
     audio.recuperarAudioMensagem(ctx.from,fonte.contexto?.stanzaId)||
     audio.recuperarAudioPorSha(ctx.from,st.fileSha256)||audio.recuperarAudioPorFigurinha(ctx.from,bytes)
    const visual=cmd==='figreverse'||cmd==='figvelocidade'?editarWebp(bytes,cmd,valor):bytes
    if(cmd==='figvolume'){
      if(!trilha?.mediaKey)throw Error('O áudio original não está disponível.')
      const raw=await ctx.getFileBuffer(trilha,'audio')
      const som=await audio.alterarVolumeAudio(raw,valor)
      await audio.enviarPersonalizada(ctx,{figurinha:visual,som,animada:!!st.isAnimated})
    }else if(cmd!=='figsemaudio'&&trilha?.mediaKey){
      await audio.enviarComAudioExistente(ctx,{figurinha:visual,audioMessage:trilha,animada:!!st.isAnimated})
    }else{
      if(cmd!=='figsemaudio'&&(st.hasAudio||st.isAudio))throw Error('O áudio original não está disponível.')
      await ctx.tokito.sendMessage(ctx.from,{sticker:visual,isAnimated:!!st.isAnimated},{quoted:ctx.selo})
    }
    const titulos={figreverse:'FIGURINHA INVERTIDA',figvelocidade:'VELOCIDADE ALTERADA',figvolume:'VOLUME ALTERADO',figsemaudio:'ÁUDIO REMOVIDO'}
    const detalhes={figreverse:'Animação invertida.',figvelocidade:'Velocidade: '+valor+'x',figvolume:'Volume: '+valor+'%',figsemaudio:'Figurinha sem áudio.'}
    await ctx.reagir(ctx.from,'✅').catch(()=>{})
    await ctx.reply(ctx.mess.padraoSucesso({emoji:'🎭',titulo:titulos[cmd],descricao:detalhes[cmd]}))
   }catch(e){await ctx.reagir(ctx.from,'❌').catch(()=>{});await ctx.reply(ctx.mess.padraoErro({titulo:'EDITAR FIGURINHA',descricao:'Não foi possível editar a figurinha.',detalhe:String(e?.message||'Falha de mídia.').slice(0,200)}))}
  })
  if(!aceito)return ctx.reply(ctx.mess.padraoAviso({titulo:'FIGURINHAS',descricao:'Limite de processamento atingido.'}))
 }
})
module.exports.editarWebp=editarWebp
