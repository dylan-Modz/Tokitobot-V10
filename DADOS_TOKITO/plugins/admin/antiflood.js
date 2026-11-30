/* Tokito Bot V10 — proteção contra excesso de mensagens. */
'use strict'
const dylan=require('../../database/lib/comandos')
const toggle=require('../../sistemas/toggle')
dylan.setCommand({nome:'antiflood',comandos:['antiflood'],categoria:'admin',info:{descricao:'Limita excesso de mensagens, sem expulsão automática.',uso:'antiflood 1/0',permissao:'ADM'},async executar(ctx){
 if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 if(!ctx.isBotGroupAdmins)return ctx.reply(ctx.mess.botadm())
 return toggle({...ctx,campo:'antiflood',emoji:'🛡️',titulo:'𝙰𝙽𝚃𝙸𝙵𝙻𝙾𝙾𝙳',descricao:'Limita a 8 mensagens em 10 segundos por membro.'})
}})
