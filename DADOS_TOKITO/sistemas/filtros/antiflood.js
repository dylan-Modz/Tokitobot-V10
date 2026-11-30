'use strict'
const grupos=new Map()
const janela=10000,limite=8
async function verificar(ctx){
 if(!ctx.isGroup||ctx.config?.antiflood!==true||ctx.isGroupAdmins||ctx.SoDono||ctx.dono||!ctx.isBotGroupAdmins||!ctx.sender||!ctx.info?.key?.id||ctx.info.key.fromMe||!ctx.mensagem||ctx.mensagem.reactionMessage||ctx.mensagem.protocolMessage)return false
 const now=Date.now(),key=ctx.from+'|'+ctx.sender
 let entry=grupos.get(key)
 if(!entry||now-entry.last>janela)entry={times:[],last:now,warn:0}
 entry.times=entry.times.filter(t=>now-t<janela);entry.times.push(now);entry.last=now
 grupos.delete(key);grupos.set(key,entry)
 while(grupos.size>10000)grupos.delete(grupos.keys().next().value)
 if(entry.times.length<=limite)return false
 entry.times=entry.times.slice(-limite-1)
 try{await ctx.tokito.sendMessage(ctx.from,{delete:ctx.info.key})}catch{return false}
 if(now-entry.warn>30000){entry.warn=now;await ctx.tokito.sendMessage(ctx.from,{text:ctx.mess.padraoAviso({emoji:'🛡️',titulo:'ANTIFLOOD',descricao:'@'+String(ctx.sender).split('@')[0]+', diminua o envio de mensagens.'}),mentions:[ctx.sender],contextInfo:{...(ctx.newsletter||{}),mentionedJid:[ctx.sender]}},{quoted:ctx.selo}).catch(()=>{})}
 return true
}
module.exports={verificar}
