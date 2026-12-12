/* TOKITO BOT V10 — Dylan Modz */
const dylan = require('../../database/lib/comandos')
dylan.setCommand({
 nome: 'qrcontato',
 comandos: ['qrcontato'],
 categoria: 'dono',
 info: { descricao: "Consulta o link QR de contato da própria conta.", uso: 'qrcontato', permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize este comando no privado do bot.' }))
  try {
   const link = await ctx.tokito.getContactQRLink()
   if (typeof link !== 'string' || !/^https:\/\/wa\.me\/qr\/[A-Za-z0-9_-]+$/.test(link)) throw new Error('Link não confirmado')
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'QR DE CONTATO', descricao: 'Link de compartilhamento da própria conta (não é código de pareamento).', detalhe: link }))
  } catch (error) {
   console.log('[QRCONTATO]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: "QRCONTATO", descricao: 'Não foi possível consultar este recurso na sessão atual.' }))
  }
 }
})
