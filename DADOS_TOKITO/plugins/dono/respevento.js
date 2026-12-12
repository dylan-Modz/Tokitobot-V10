/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')
const interacoes = require('../../sistemas/stone-interacoes')
dylan.setCommand({
 nome: 'respevento', comandos: ["respevento"], categoria: 'dono',
 info: { descricao: "Responde a evento recebido usando a própria conta.", uso: "respevento sim/não/talvez", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isNewsletter || ctx.isStatus) return
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'RESPEVENTO', uso: ctx.prefix + "respevento sim/não/talvez" }))
  try {
   const resposta = String(ctx.q || '').trim().toLowerCase()
   const valor = {sim:'going','não':'not_going',nao:'not_going',talvez:'maybe'}[resposta]
   if (!valor) return uso()
   const original = interacoes.original(ctx)
   if (!original) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'EVENTO', descricao: 'Marque um evento recebido recentemente pelo bot.' }))
   await ctx.tokito.sendEventResponse(original, valor)
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'RESPOSTA AO EVENTO', descricao: 'Solicitação enviada: '+resposta, detalhe: 'Experimental; a exibição depende do WhatsApp.' }))
  } catch (error) {
   console.log('[RESPEVENTO]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'RESPEVENTO', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
