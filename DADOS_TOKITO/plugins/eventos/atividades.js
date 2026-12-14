const atividade = require('../atividade')
const { atividadeReal, desembrulhar } = require('../../sistemas/mensagem-real')

module.exports = {
prioridade: 20,
  nome: 'evento-atividades',
  categoria: 'eventos',
  fase: 'pre',

  async evento(ctx) {
    if (!ctx.isGroup || !atividadeReal(ctx) || !ctx.dataGp?.[0])
      return false

    if (
      !ctx.dataGp?.[0]?.atividades ||
      typeof ctx.dataGp[0].atividades !== 'object' ||
      Array.isArray(ctx.dataGp[0].atividades)
    ) {
      ctx.dataGp[0].atividades = {}
    }

    const ids = atividade.idsUsuario(ctx)
    const id = ids[0]

    if (!id)
      return false

    const mapa = ctx.dataGp[0].atividades
    const anterior = atividade.consultar(mapa, ids)
    const d = mapa[id] || (mapa[id] = {
      total: 0,
      comandos: 0,
      figus: 0,
      imagens: 0,
      videos: 0,
      audios: 0,
      documentos: 0,
      ultima: 0
    })

    Object.assign(d, { total: anterior.total, comandos: anterior.comandos, figus: anterior.figurinhas, imagens: anterior.fotos, videos: anterior.videos, audios: anterior.audios, documentos: anterior.documentos, ultima: anterior.ultima })
    const mensagem = desembrulhar(ctx.mensagem)

    d.total = Number(d.total || 0) + 1

    if (ctx.isCmd && ctx.plugins?.resolver(ctx.command)?.mod?.executar)
      d.comandos = Number(d.comandos || 0) + 1

    if (mensagem.stickerMessage)
      d.figus = Number(d.figus || 0) + 1

    if (mensagem.imageMessage)
      d.imagens = Number(d.imagens || 0) + 1

    if (mensagem.videoMessage)
      d.videos = Number(d.videos || 0) + 1

    if (mensagem.audioMessage)
      d.audios = Number(d.audios || 0) + 1

    if (mensagem.documentMessage)
      d.documentos = Number(d.documentos || 0) + 1

    if ('figurinhas' in d) d.figurinhas = d.figus
    if ('fotos' in d) d.fotos = d.imagens
    d.ultima = Date.now()

    ctx.setGp(ctx.dataGp)

    return false
  }
}
