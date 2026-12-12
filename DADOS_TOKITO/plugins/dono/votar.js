/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')
const interacoes = require('../../sistemas/stone-interacoes')
dylan.setCommand({
 nome: 'votar', comandos: ["votar","retirarvoto"], categoria: 'dono',
 info: { descricao: "Vota ou retira voto da própria conta numa enquete de texto recebida.", uso: "votar opção | opção", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isNewsletter || ctx.isStatus) return
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'VOTAR', uso: ctx.prefix + "votar opção | opção" }))
  try {
   const original = interacoes.original(ctx)
   if (!original) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'ENQUETE', descricao: 'Marque uma enquete de texto recebida recentemente pelo bot. O original completo precisa estar disponível.' }))
   const retirar = ctx.command === 'retirarvoto'
   const opcoes = retirar ? [] : String(ctx.q || '').split('|').map(x=>x.trim()).filter(Boolean)
   if (!retirar && !opcoes.length) return uso()
   await ctx.tokito.sendPollVote(original, opcoes)
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'ENQUETE', descricao: retirar ? 'Solicitação de retirada do voto enviada.' : 'Solicitação de voto enviada: '+opcoes.join(', '), detalhe: 'Experimental; o envio não confirma a exibição no WhatsApp.' }))
  } catch (error) {
   console.log('[VOTAR]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'VOTAR', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
