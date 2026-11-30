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
 if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 const dias=Number(String(ctx.q||'7').trim())
 if(!Number.isInteger(dias)||dias<1||dias>365)return ctx.reply(ctx.mess.padraoUso({emoji:'👥',titulo:'MEMBROS INATIVOS',uso:ctx.prefix+'inatividade 7',descricao:'Informe de 1 a 365 dias.'}))
 const mapa=ctx.dataGp?.[0]?.atividades||{},agora=Date.now(),limite=agora-dias*86400000
 const norm=j=>String(j||'').replace(/:\d+@/,'@').replace(/@c\.us$/,'@s.whatsapp.net')
 const atividade=new Map(Object.entries(mapa).map(([j,v])=>[norm(j),Number(v?.ultima||0)]))
 const ids=new Set(),inativos=[];let desconhecidos=0
 for(const membro of ctx.groupMembers||[]){
  const aliases=[membro?.phoneNumber,membro?.jid,membro?.id,membro?.participant,membro?.lid,membro?.participantAlt,typeof membro==='string'?membro:null].map(norm).filter(j=>/^\d+@(s\.whatsapp\.net|lid)$/.test(j))
  if(!aliases.length||aliases.some(j=>ids.has(j)))continue
  aliases.forEach(j=>ids.add(j))
  if(aliases.some(j=>[ctx.tokito?.user?.id,ctx.tokito?.user?.lid].map(norm).includes(j)))continue
  const ultima=Math.max(0,...aliases.map(j=>atividade.get(j)||0))
  if(!ultima){desconhecidos++;continue}
  if(ultima<=limite)inativos.push({j:aliases[0],ultima})
 }
 inativos.sort((a,b)=>a.ultima-b.ultima)
 const linha=(v,i)=>'> 👤 '+String(i+1).padStart(2,'0')+' — @'+v.j.split('@')[0]+' ('+Math.floor((agora-v.ultima)/86400000)+' dias)'
 const cab='- 👥 '+String.fromCharCode(96)+'𝙼𝙴𝙼𝙱𝚁𝙾𝚂 𝙸𝙽𝙰𝚃𝙸𝚅𝙾𝚂'+String.fromCharCode(96)+'\n\n> 🧊 ׄ ( ᴘᴇʀɪ́ᴏᴅᴏ: '+dias+' dias )\n> 🧊 ׄ ( ᴛᴏᴛᴀʟ: '+inativos.length+' membros )\n> 🧊 ׄ ( Sem histórico registrado: '+desconhecidos+' )'
 const selecionados=inativos.slice(0,100)
 if(!selecionados.length)return ctx.reply(cab+'\n\n> 🧊 ׄ ( Nenhum membro com inatividade comprovada. )')
 for(let i=0;i<selecionados.length;i+=20){const parte=selecionados.slice(i,i+20);await ctx.reply(cab+'\n\n'+parte.map((v,j)=>linha(v,i+j)).join('\n')+(inativos.length>100?'\n> ℹ️ Exibindo os 100 mais inativos.':''),parte.map(v=>v.j))}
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
