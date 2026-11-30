'use strict'
const dylan=require('../../database/lib/comandos')
const midia=require('../../sistemas/midia-citada')
const som=require('../../sistemas/sticker-audio')
const edicao=require('../../sistemas/sticker-edicao')
const titulos={figreverse:'FIGURINHA INVERTIDA',figvelocidade:'VELOCIDADE ALTERADA',figvolume:'VOLUME ALTERADO',figsemaudio:'ÁUDIO REMOVIDO'}
dylan.setCommand({
 nome:'figedicao',comandos:Object.keys(titulos),categoria:'figurinhas',
 info:{descricao:'Edita animação e áudio preservando a marca original.',uso:'figreverse | figvelocidade 2 | figvolume 150 | figsemaudio',permissao:'Livre'},
 async executar(ctx){
  const cmd=ctx.command,{fontes,referencia,contexto,original}=midia.preparar(ctx)
  const lista=midia.candidatos(fontes,'sticker')
  const sticker=lista.find(x=>x.audioMessage?.mediaKey)||lista[0]
  const argumento=String(ctx.q||'').trim().replace(',','.').replace(/%$/,'')
  const valor=Number(argumento),vel=cmd==='figvelocidade',volume=cmd==='figvolume'
  const uso=ctx.prefix+cmd+(vel?' 2':volume?' 150':'')
  if(!sticker||sticker.isLottie||sticker.viewOnce||((vel||volume)&&(!argumento||!Number.isFinite(valor)||(vel?(valor<0.5||valor>3):(valor<1||valor>300)))))
   return ctx.reply(ctx.mess.padraoUso({emoji:'🎭',titulo:'EDITAR FIGURINHA',uso,descricao:'Marque uma figurinha WebP. '+(vel?'Velocidade de 0,5 a 3x.':volume?'Volume de 1 a 300%.':'')}))
  const reagir=emoji=>Promise.resolve().then(()=>ctx.reagir(ctx.from,emoji)).catch(()=>{})
  const aviso=()=>ctx.reply(ctx.mess.padraoAviso({emoji:'⏳',titulo:'EDITANDO FIGURINHA',descricao:'Preparando sua figurinha...',detalhe:'Aguarde um instante.'}))
  const aceito=som.agendarSonora(async()=>{
   try{
    let bytes=await midia.baixar(ctx,'sticker',lista,referencia)
    if(!Buffer.isBuffer(bytes)||bytes.length>1024*1024||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw Error('Figurinha inválida.')
    const audio=sticker.audioMessage?.mediaKey?sticker.audioMessage:original?.message?.stickerMessage?.audioMessage||som.recuperarAudioMensagem(ctx.from,contexto?.stanzaId)||som.recuperarAudioPorSha(ctx.from,sticker.fileSha256)||som.recuperarAudioPorFigurinha(ctx.from,bytes)
    if((sticker.hasAudio||sticker.isAudio)&&!audio&&cmd!=='figsemaudio')throw Error('Não recebi os metadados do áudio original.')
    if(vel)bytes=edicao.velocidade(bytes,valor)
    if(cmd==='figreverse')bytes=await edicao.inverter(bytes)
    if(volume){
     if(!audio)throw Error('Marque uma figurinha com áudio.')
     const audioBytes=await ctx.getFileBuffer(audio,'audio')
     const convertido=await som.alterarVolume(audioBytes,valor)
     await som.enviarPersonalizada(ctx,{figurinha:bytes,som:convertido,animada:!!sticker.isAnimated})
    }else if(audio&&cmd!=='figsemaudio'){
     await som.enviarComAudioExistente(ctx,{figurinha:bytes,audioMessage:audio,animada:!!sticker.isAnimated})
    }else{
     await ctx.tokito.sendMessage(ctx.from,{sticker:bytes,isAnimated:!!sticker.isAnimated},{quoted:ctx.selo})
    }
    void reagir('✅')
    await ctx.reply(ctx.mess.padraoSucesso({emoji:'🎭',titulo:titulos[cmd],descricao:'Figurinha editada com sucesso.',detalhe:volume?valor+'%':vel?valor+'x':''}))
   }catch(e){
    void reagir('❌')
    await ctx.reply(ctx.mess.padraoErro({titulo:'ERRO NA FIGURINHA',descricao:'Não foi possível editar a figurinha.',detalhe:String(e?.message||'Falha na mídia.').slice(0,200)}))
   }
  })
  if(!aceito)return ctx.reply(ctx.mess.padraoAviso({emoji:'🎭',titulo:'EDIÇÃO OCUPADA',descricao:'Aguarde a conclusão das tarefas de mídia.'}))
  void reagir('⏳');return aviso()
 }
})
