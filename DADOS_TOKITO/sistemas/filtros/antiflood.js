/* Tokito Bot V10 — proteção contra flood de mensagens */
const recentes = new Map()
const janela=10000,limite=8
async function verificar(ctx){
 if(!ctx.isGroup||!ctx.config?.antiflood||ctx.isGroupAdmins||ctx.SoDono||ctx.dono||!ctx.isBotGroupAdmins||
   ctx.info?.key?.fromMe||!ctx.info?.key?.id||!ctx.sender||!ctx.mensagem||ctx.mensagem.protocolMessage||
   ctx.mensagem.reactionMessage||ctx.mensagem.pollUpdateMessage||ctx.mensagem.stickerMessage||ctx.isCmd)return false
 const agora=Date.now(),chave=ctx.from+'|'+ctx.sender
 if(recentes.size>=5000&&!recentes.has(chave)){
   for(const [k,v] of recentes)if(agora-v.ultima>janela*2)recentes.delete(k)
   if(recentes.size>=5000)recentes.delete(recentes.keys().next().value)
 }
 const estado=recentes.get(chave)||{tempos:[],ultima:0,aviso:0}
 estado.tempos=estado.tempos.filter(t=>agora-t<janela)
 estado.tempos.push(agora);estado.tempos=estado.tempos.slice(-limite-1);estado.ultima=agora
 recentes.set(chave,estado)
 if(estado.tempos.length<=limite)return false
 try{await ctx.tokito.sendMessage(ctx.from,{delete:ctx.info.key})}catch{return false}
 if(agora-estado.aviso>=janela){
   estado.aviso=agora
   await ctx.tokito.sendMessage(ctx.from,{text:ctx.mess.padraoAviso({emoji:'🚫',titulo:'ANTI-FLOOD',
     descricao:'@'+ctx.sender.split('@')[0]+' enviou mensagens em excesso.',detalhe:'Limite: 8 mensagens em 10 segundos.'}),
     contextInfo:{...(ctx.newsletter||{}),mentionedJid:[ctx.sender]}},{quoted:ctx.selo}).catch(()=>{})
 }
 return true
}
module.exports={verificar}
