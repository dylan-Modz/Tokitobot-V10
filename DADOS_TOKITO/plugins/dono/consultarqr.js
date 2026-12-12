/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')

dylan.setCommand({
 nome: 'consultarqr', comandos: ["consultarqr"], categoria: 'dono',
 info: { descricao: "Consulta um link QR de contato.", uso: "consultarqr link", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup || ctx.isNewsletter || ctx.isStatus) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize no privado do bot.' }))
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'CONSULTARQR', uso: ctx.prefix + "consultarqr link" }))
  try {
   const link = String(ctx.q || '').trim()
   if (!/^https:\/\/(?:wa\.me|api\.whatsapp\.com)\/qr\/[A-Za-z0-9_-]+\/?$/.test(link)) return uso()
   const dados = await ctx.tokito.resolveContactQRLink(link)
   if (!dados?.jid) throw Error('Contato não encontrado')
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'QR DE CONTATO', descricao: dados.name || 'Nome não informado', detalhe: 'Contato: ' + dados.jid }))
  } catch (error) {
   console.log('[CONSULTARQR]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'CONSULTARQR', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
