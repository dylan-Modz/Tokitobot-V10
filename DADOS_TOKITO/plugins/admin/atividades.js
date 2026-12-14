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
    item.videos,
    item.total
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

    const botIds = atividade.aliases({ id: ctx.tokito?.user?.id, lid: ctx.tokito?.user?.lid })
    const linhas = atividade.membros(ctx.groupMembers)
      .filter(v => !v.ids.some(id => botIds.includes(id)))
      .map(v => ({ j: v.j, ...atividade.consultar(mapa, v.ids) }))

    const enviar = (itens, render) => {
      const conteudo = itens.map(item => blocoUsuario(ctx.mess, item)).filter(Boolean)
        .join('\n├╾═╼･ﾟ𖤐ﾟ･｡❄️｡･ﾟ𖤐ﾟ･╾═╼┤\n')
      return ctx.reply(render(conteudo), itens.map(v => v.j))
    }

    if (ctx.command === 'atividades') {
      const ranking = linhas
        .sort((a, b) => b.pontos - a.pontos)
        .slice(0, 50)

      return enviar(ranking, conteudo => ctx.mess.atividades(conteudo))
    }

    if (ctx.command === 'inatividade') {
 if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 const dias=Number(String(ctx.q||'7').trim())
 if(!Number.isInteger(dias)||dias<1||dias>365)return ctx.reply(ctx.mess.padraoUso({emoji:'👥',titulo:'MEMBROS INATIVOS',uso:ctx.prefix+'inatividade 7',descricao:'Informe de 1 a 365 dias.'}))
 const agora=Date.now(),limite=agora-dias*86400000
 const desconhecidos=linhas.filter(v=>!v.ultima).length
 const inativos=linhas.filter(v=>v.ultima>0 && v.ultima<=limite)
 inativos.sort((a,b)=>a.ultima-b.ultima)
 const linha=(v,i)=>'> 👤 '+String(i+1).padStart(2,'0')+' — @'+v.j.split('@')[0]+' ('+Math.floor((agora-v.ultima)/86400000)+' dias)'
 const cab='- 👥 '+String.fromCharCode(96)+'𝙼𝙴𝙼𝙱𝚁𝙾𝚂 𝙸𝙽𝙰𝚃𝙸𝚅𝙾𝚂'+String.fromCharCode(96)+'\n\n> 🧊 ׄ ( ᴘᴇʀɪ́ᴏᴅᴏ: '+dias+' dias )\n> 🧊 ׄ ( ᴛᴏᴛᴀʟ: '+inativos.length+' membros )\n> 🧊 ׄ ( Sem histórico registrado: '+desconhecidos+' )'
 const selecionados=inativos.slice(0,100)
 if(!selecionados.length)return ctx.reply(cab+'\n\n> 🧊 ׄ ( Nenhum membro com inatividade comprovada. )')
 return ctx.reply(cab+'\n\n'+selecionados.map(linha).join('\n')+(inativos.length>100?'\n> ℹ️ Exibindo os 100 mais inativos.':''),selecionados.map(v=>v.j))
    }

    const limite = Math.max(
      0,
      Number(String(ctx.q || '0').replace(/\D/g, '')) || 0
    )

    const inativos = linhas
      .filter(v => v.pontos <= limite)
      .sort((a, b) => a.pontos - b.pontos)
      .slice(0, 50)

    return enviar(inativos, conteudo => ctx.mess.inativos(conteudo, limite))
  }
}
)
