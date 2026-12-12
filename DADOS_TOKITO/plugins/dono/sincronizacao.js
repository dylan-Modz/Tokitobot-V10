/* TOKITO BOT V10 — Dylan Modz */
const dylan = require('../../database/lib/comandos')
dylan.setCommand({
 nome: 'sincronizacao',
 comandos: ['sincronizacao'],
 categoria: 'dono',
 info: { descricao: "Consulta as fases de sincronização observadas pela Stone.", uso: 'sincronizacao', permissao: 'Dono' },
 async executar(ctx) {
  if (!ctx.SoDono) return ctx.reply(ctx.mess.onlyOwner())
  if (ctx.isGroup) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'USO PRIVADO', descricao: 'Utilize este comando no privado do bot.' }))
  try {
   const fases = ctx.tokito.getHistorySyncProgress()
   if (!Array.isArray(fases) || !fases.length) return ctx.reply(ctx.mess.padraoAviso({ titulo: 'SINCRONIZAÇÃO', descricao: 'Nenhuma fase de histórico foi observada nesta sessão.' }))
   const estado = { syncing: 'Sincronizando', complete: 'Concluída', paused: 'Pausada' }
   const linhas = fases.map(f => 'Fase ' + f.syncType + ': ' + (estado[f.status] || 'Desconhecida') + (Number.isFinite(f.progress) ? ' (' + f.progress + '%)' : '') + (f.explicit === false ? ' — estado inferido' : ''))
   return ctx.reply(ctx.mess.padraoSucesso({ titulo: 'SINCRONIZAÇÃO', descricao: 'Progresso observado por fase, não global.', detalhe: linhas.join('\n') }))
  } catch (error) {
   console.log('[SINCRONIZACAO]', error?.message || error)
   return ctx.reply(ctx.mess.padraoErro({ titulo: "SINCRONIZACAO", descricao: 'Não foi possível consultar este recurso na sessão atual.' }))
  }
 }
})
