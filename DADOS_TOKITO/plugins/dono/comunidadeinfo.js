/* TOKITO BOT V10 — Dylan Modz */
'use strict'
const dylan = require('../../database/lib/comandos')

dylan.setCommand({
 nome: 'comunidadeinfo', comandos: ["comunidadeinfo"], categoria: 'dono',
 info: { descricao: "Consulta participantes de comunidade acessível (experimental).", uso: "comunidadeinfo ID", permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup || ctx.isNewsletter || ctx.isStatus) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize no privado do bot.' }))
  const uso = () => ctx.reply(ctx.mess.padraoUso({ titulo: 'COMUNIDADEINFO', uso: ctx.prefix + "comunidadeinfo ID" }))
  try {
   const jid = String(ctx.q || '').trim()
   if (!/^[0-9-]+@g\.us$/.test(jid)) return uso()
   const meta = await ctx.tokito.groupMetadata(jid)
   if (!meta?.isCommunity) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'COMUNIDADE', descricao: 'Informe o ID de uma comunidade acessível à sessão.' }))
   const participantes = await ctx.tokito.communityFetchAllParticipants(jid)
   if (!Array.isArray(participantes)) throw Error('Resposta inválida')
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'COMUNIDADE', descricao: String(meta.subject || 'Comunidade'), detalhe: 'Participantes retornados: '+participantes.length+' (consulta experimental).' }))
  } catch (error) {
   console.log('[COMUNIDADEINFO]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: 'COMUNIDADEINFO', descricao: 'A operação não foi confirmada. Verifique os dados e a disponibilidade do WhatsApp.' }))
  }
 }
})
