const atividade = require('../atividade')

const blocoUsuario = (mess, item) => {
  const numero = String(item.j || '').split('@')[0] || 'desconhecido'

  const completo = mess.atividade(
    numero,
    item.comandos,
    item.audios,
    item.figurinhas,
    item.documentos,
    item.fotos,
    item.videos
  )

  const linhas = String(completo || '')
    .split('\n')
    .filter(linha => linha.startsWith('┃࣪'))

  return linhas.join('\n') || completo
}

const dylan = require('../../database/lib/comandos')

dylan.setCommand({
  nome: 'atividades',
  comandos: ['atividades', 'inativos', 'inatividade'],
  categoria: 'admin',

  info: {
    descricao: 'Mostra as atividades do grupo e os membros inativos.',
    uso: 'atividades | inativos 5 | inatividade 7',
    permissao: 'ADM'
  },

  async executar(ctx) {
    if (!ctx.isGroup)
      return ctx.reply(ctx.mess.sogrupo())

    if (!ctx.isGroupAdmins && !ctx.SoDono)
      return ctx.reply(ctx.mess.soadm())

    const mapa =
      ctx.dataGp?.[0]?.atividades &&
      typeof ctx.dataGp[0].atividades === 'object' &&
      !Array.isArray(ctx.dataGp[0].atividades)
        ? ctx.dataGp[0].atividades
        : {}

    const atuais = [
      ...new Set(
        (ctx.groupMembers || [])
          .map(membro =>
            ctx.nJid(
              membro?.phoneNumber ||
              membro?.jid ||
              membro?.id ||
              membro?.participant ||
              membro
            )
          )
          .filter(Boolean)
      )
    ]

    const linhas = atuais.map(j => ({
      j,
      ...atividade.dados(mapa[j])
    }))

    if (ctx.command === 'atividades') {
      const ranking = linhas
        .sort((a, b) => b.pontos - a.pontos)
        .slice(0, 50)

      const paginas = atividade.paginar(ranking, 8)

      for (let i = 0; i < paginas.length; i++) {
        const itens = paginas[i]
        const conteudo = itens
          .map(item => blocoUsuario(ctx.mess, item))
          .filter(Boolean)
          .join('\n├╾═╼･ﾟ𖤐ﾟ･｡❄️｡･ﾟ𖤐ﾟ･╾═╼┤\n')

        await ctx.reply(
          ctx.mess.atividades(
            conteudo,
            i + 1,
            paginas.length
          ),
          itens.map(v => v.j)
        )
      }

      return
    }

    if (ctx.command === 'inatividade') {
      const dias = Number(String(ctx.q || '7').trim())
      if (!Number.isInteger(dias) || dias < 1 || dias > 365) return ctx.reply(ctx.mess.padraoUso({
        emoji:'👥',titulo:'MEMBROS INATIVOS',uso:ctx.prefix+'inatividade 7',descricao:'Informe de 1 a 365 dias.'}))
      const agora=Date.now()
      const observados=atuais.map(j=>({j,ultima:Number(mapa[j]?.ultima||0)}))
      const lista=observados.filter(v=>v.ultima>0&&v.ultima<=agora-dias*86400000).sort((a,b)=>a.ultima-b.ultima)
      const desconhecidos=observados.filter(v=>!v.ultima).length
      const paginas=atividade.paginar(lista,20)
      if(!lista.length)return ctx.reply(ctx.mess.padraoAviso({emoji:'👥',titulo:'MEMBROS INATIVOS',
        descricao:'Nenhum membro com '+dias+' dias de inatividade registrados.',
        detalhe:desconhecidos+' membro(s) sem histórico suficiente.'}))
      for(let i=0;i<paginas.length;i++){
        const itens=paginas[i]
        const linhas=itens.map(v=>'> 👤 ׄ ( @'+v.j.split('@')[0]+' — '+Math.floor((agora-v.ultima)/86400000)+' dias )')
        await ctx.reply('- 👥 '+String.fromCharCode(96)+'𝙼𝙴𝙼𝙱𝚁𝙾𝚂 𝙸𝙽𝙰𝚃𝙸𝚅𝙾𝚂'+String.fromCharCode(96)+'\n\n> 🧊 ׄ ( ᴛᴏᴛᴀʟ: '+lista.length+' | '+(i+1)+'/'+paginas.length+' )\n> 🧊 ׄ ( Sem histórico: '+desconhecidos+' )\n\n'+linhas.join('\n'),itens.map(v=>v.j))
      }
      return
    }

    const limite = Math.max(
      0,
      Number(String(ctx.q || '0').replace(/\D/g, '')) || 0
    )

    const inativos = linhas
      .filter(v => v.pontos <= limite)
      .sort((a, b) => a.pontos - b.pontos)
      .slice(0, 50)

    const paginas = atividade.paginar(inativos, 8)

    for (let i = 0; i < paginas.length; i++) {
      const itens = paginas[i]
      const conteudo = itens
        .map(item => blocoUsuario(ctx.mess, item))
        .filter(Boolean)
        .join('\n├╾═╼･ﾟ𖤐ﾟ･｡❄️｡･ﾟ𖤐ﾟ･╾═╼┤\n')

      await ctx.reply(
        ctx.mess.inativos(
          conteudo,
          limite,
          i + 1,
          paginas.length
        ),
        itens.map(v => v.j)
      )
    }
  }
}
)
