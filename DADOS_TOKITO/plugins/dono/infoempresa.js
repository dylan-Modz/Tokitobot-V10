/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')

dylan.setCommand({
 nome: 'infoempresa', comandos: ["infoempresa"], categoria: 'dono',
 info: { descricao: "Consulta um link comercial do WhatsApp.", uso: "infoempresa link", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup || ctx.isNewsletter || ctx.isStatus) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize no privado do bot.' }))
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'INFOEMPRESA', uso: ctx.prefix + "infoempresa link" }))
  try {
   const link = String(ctx.q || '').trim()
   if (!/^https:\/\/(?:wa\.me|api\.whatsapp\.com)\/message\/[A-Za-z0-9_-]+\/?$/.test(link)) return uso()
   const dados = await ctx.tokito.resolveBusinessLink(link)
   if (!dados?.jid) throw Error('Empresa não encontrada')
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'LINK COMERCIAL', descricao: dados.verifiedName || dados.name || 'Nome não informado', detalhe: 'Contato: ' + dados.jid + (dados.message ? '\nMensagem: ' + String(dados.message).slice(0,500) : '') }))
  } catch (error) {
   console.log('[INFOEMPRESA]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'INFOEMPRESA', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
