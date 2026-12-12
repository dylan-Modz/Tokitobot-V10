/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')

dylan.setCommand({
 nome: 'revogarqr', comandos: ["revogarqr"], categoria: 'dono',
 info: { descricao: "Revoga o link de contato da própria sessão.", uso: "revogarqr confirmar", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup || ctx.isNewsletter || ctx.isStatus) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize no privado do bot.' }))
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'REVOGARQR', uso: ctx.prefix + "revogarqr confirmar" }))
  try {
   if (String(ctx.q || '').trim().toLowerCase() !== 'confirmar') return uso()
   const link = await ctx.tokito.revokeContactQRLink()
   if (typeof link !== 'string' || !/^https:\/\/wa\.me\/qr\/[A-Za-z0-9_-]+$/.test(link)) throw Error('Link não confirmado')
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'QR RENOVADO', descricao: 'Novo link retornado pelo servidor.', detalhe: link }))
  } catch (error) {
   console.log('[REVOGARQR]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'REVOGARQR', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
