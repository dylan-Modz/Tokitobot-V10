const atividade = require('../atividade')

const dylan = require('../../database/lib/comandos')

dylan.setCommand({
  nome: 'me',
  comandos: ['me'],
  categoria: 'info',

  info: {
    descricao: 'Mostra somente a sua atividade no grupo.',
    uso: 'me',
    permissao: 'Todos'
  },

  async executar(ctx) {
    if (!ctx.isGroup)
      return ctx.reply(ctx.mess.sogrupo())

    const ids = atividade.idsUsuario(ctx)
    const jid = ids[0] || ctx.normalizar(ctx.sender)

    const mapa =
      ctx.dataGp?.[0]?.atividades &&
      typeof ctx.dataGp[0].atividades === 'object' &&
      !Array.isArray(ctx.dataGp[0].atividades)
        ? ctx.dataGp[0].atividades
        : {}

    const dados = atividade.consultar(mapa, ids.length ? ids : [jid])
    const numero = String(jid || '').split('@')[0] || 'desconhecido'

    return ctx.reply(
      ctx.mess.meAtividade(
        numero,
        dados.comandos,
        dados.audios,
        dados.figurinhas,
        dados.documentos,
        dados.fotos,
        dados.videos,
        dados.total
      ),
      [jid]
    )
  }
}
)
