/*
 * ============================================================
 *                     TOKITO BOT V10
 * ============================================================
 *
 * Projeto disponibilizado gratuitamente para a comunidade.
 *
 * Você pode modificar, personalizar e utilizar este bot
 * conforme sua preferência, inclusive mantendo o nome Tokito.
 *
 * REGRAS:
 * • É proibida a venda ou revenda deste código-fonte.
 * • Não comercialize versões modificadas deste projeto.
 * • Não reivindique a autoria original do projeto.
 * • Respeite os créditos e o trabalho dos desenvolvedores.
 * • Utilize o projeto com respeito e responsabilidade.
 *
 * ATENÇÃO:
 * A venda, revenda ou comercialização não autorizada deste
 * projeto poderá resultar em medidas legais para proteção
 * dos direitos dos autores, incluindo processo judicial,
 * conforme a legislação aplicável.
 *
 * Author: Dylan Modz
 * API oficial: https://tokito-apis.com.br
 *
 * Modifique como quiser. Apenas respeite as regras.
 * ============================================================
 */

const dylan = require('../../database/lib/comandos')
const midiaCitada = require('../../sistemas/midia-citada')
const { MAX_ANIMATED_STICKER_DURATION } = require('../../sistemas/sticker-animado')

dylan.setCommand({
  nome: 's',
  comandos: ['s', 'sticker', 'figurinha', 'fig'],
  categoria: 'figurinhas',
  info: {
    descricao: 'Cria figurinha a partir de imagem ou vídeo de até 60 segundos.',
    uso: 's',
    categoria: 'figurinhas'
  },
  async executar(ctx) {
    const { fontes, referencia } = midiaCitada.preparar(ctx)
    const imagens = midiaCitada.candidatos(fontes, 'image')
    const videos = midiaCitada.candidatos(fontes, 'video')
    const dados = {
      packname: `🧊 ${ctx.NomeDoBot}`,
      author: ctx.pushname
    }

    if (!imagens.length && !videos.length) {
      return ctx.reply(ctx.mess.padraoUso({
        emoji: '🧊',
        titulo: 'FIGURINHA',
        uso: `${ctx.prefix}${ctx.command} respondendo uma imagem ou vídeo`,
        descricao: 'Marque uma imagem ou vídeo/GIF de até 60 segundos.'
      }))
    }

    const video = videos[0]
    if (!imagens.length && Number(video?.seconds || 0) > MAX_ANIMATED_STICKER_DURATION) {
      return ctx.reply(ctx.mess.padraoUso({
        emoji: '🧊',
        titulo: 'FIGURINHA',
        uso: `${ctx.prefix}${ctx.command} respondendo um vídeo curto`,
        descricao: 'Vídeos podem ter até 60 segundos.'
      }))
    }

    let arquivo
    try {
      await ctx.reply(ctx.mess.padraoAviso({
        emoji: '⏳', titulo: 'CRIANDO FIGURINHA',
        descricao: 'Preparando sua figurinha...',
        detalhe: 'Aguarde um instante.'
      }))
      if (imagens.length) {
        const buffer = await midiaCitada.baixar(ctx, 'image', imagens, referencia)
        arquivo = await ctx.sendImageAsSticker2(ctx.tokito, ctx.from, buffer, ctx.selo, dados)
      } else {
        const buffer = await midiaCitada.baixar(ctx, 'video', videos, referencia)
        arquivo = await ctx.sendVideoAsSticker2(ctx.tokito, ctx.from, buffer, ctx.selo, dados)
      }
      return true
    } catch (error) {
      console.warn('[STICKER]', error?.code || error?.message || 'falha')
      const descricao = error?.code === 'SEM_CHAVE'
        ? 'O WhatsApp não entregou essa mídia ao bot (sem chave de arquivo). Peça para reenviar a imagem ou vídeo normalmente, sem visualização única.'
        : error?.code === 'SEM_CAMINHO'
        ? 'O WhatsApp não disponibilizou o arquivo da mensagem citada.'
        : error?.code === 'STICKER_QUEUE_FULL'
        ? 'A fila de figurinhas está ocupada. Tente novamente em instantes.'
        : error?.code === 'STICKER_SOURCE_SIZE'
        ? 'O vídeo precisa ter até 64 MB.'
        : 'Não foi possível baixar ou converter essa mídia em figurinha. Vídeos longos precisam caber no limite de 500 KB.'
      return ctx.reply(ctx.mess.padraoErro({ titulo: 'ERRO NA FIGURINHA', descricao }))
    } finally {
      if (arquivo) {
        try { await ctx.DLT_FL(arquivo) } catch {}
      }
    }
  }
})
