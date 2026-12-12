/* TOKITO BOT V10 — Dylan Modz */
const dylan = require('../../database/lib/comandos')
dylan.setCommand({
 nome: 'canaisseguidos',
 comandos: ['canaisseguidos'],
 categoria: 'dono',
 info: { descricao: "Consulta canais seguidos pela conta (experimental).", uso: 'canaisseguidos', permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize este comando no privado do bot.' }))
  try {
   const canais = await ctx.tokito.newsletterFetchAllFollowing()
   if (!Array.isArray(canais)) throw new Error('Resposta de canais inválida')
   const linhas = canais.slice(0, 30).map((c, i) => {
    const nome = c?.thread_metadata?.name?.text || c?.name?.text || (typeof c?.name === 'string' ? c.name : '') || c?.id || 'Canal'
    return (i + 1) + '. ' + String(nome).replace(/[\r\n]/g, ' ').slice(0, 120)
   })
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'CANAIS SEGUIDOS', descricao: canais.length + ' canal(is) retornado(s). Recurso experimental.', detalhe: (linhas.join('\n') || 'Nenhum canal retornado.') + (canais.length > 30 ? '\nExibindo os primeiros 30 canais.' : '') }))
  } catch (error) {
   console.log('[CANAISSEGUIDOS]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: "CANAISSEGUIDOS", descricao: 'Não foi possível consultar este recurso na sessão atual.' }))
  }
 }
})
