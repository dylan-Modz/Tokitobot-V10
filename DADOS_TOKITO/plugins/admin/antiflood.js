/* Tokito Bot V10 — proteção contra flood de mensagens */
const dylan=require('../../database/lib/comandos')
const toggle=require('../../sistemas/toggle')
dylan.setCommand({nome:'antiflood',comandos:['antiflood'],categoria:'admin',
 info:{descricao:'Bloqueia excesso de mensagens comuns.',uso:'antiflood 1/0',permissao:'ADM'},
 async executar(ctx){
  if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
  if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
  if(!ctx.isBotGroupAdmins&&String(ctx.q).trim()==='1')return ctx.reply(ctx.mess.botadm())
  return toggle({...ctx,campo:'antiflood',emoji:'🚫',titulo:'𝙰𝙽𝚃𝙸-𝙵𝙻𝙾𝙾𝙳',descricao:'ʙʟᴏǫᴜᴇɪᴀ ᴏ ᴇxᴄᴇssᴏ ᴅᴇ ᴍᴇɴsᴀɢᴇɴs (8 ᴇᴍ 10s).'})
 }})
