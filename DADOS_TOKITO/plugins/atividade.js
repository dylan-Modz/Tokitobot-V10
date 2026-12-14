const dados = valor => {
  const d = valor && typeof valor === 'object' ? valor : {}

  const resultado = {
    comandos: Number(d.comandos || 0),
    audios: Number(d.audios || 0),
    figurinhas: Number(d.figurinhas ?? d.figus ?? 0),
    documentos: Number(d.documentos || 0),
    fotos: Number(d.fotos ?? d.imagens ?? 0),
    videos: Number(d.videos || 0)
  }

  const legado =
    resultado.comandos +
    resultado.audios +
    resultado.figurinhas +
    resultado.documentos +
    resultado.fotos +
    resultado.videos

  resultado.total = d.total != null && Number.isFinite(Number(d.total)) ? Math.max(0, Number(d.total)) : Math.max(0, legado)
  resultado.pontos = resultado.total
  resultado.ultima = Number(d.ultima || 0)
  return resultado
}

const paginar = (lista, tamanho = 8) => {
  const itens = Array.isArray(lista) ? lista : []
  const limite = Math.max(1, Number(tamanho) || 8)
  const paginas = []

  for (let i = 0; i < itens.length; i += limite)
    paginas.push(itens.slice(i, i + limite))

  return paginas.length ? paginas : [[]]
}

const normalizar = valor => {
  let j = String(valor || '').trim().replace(/:\d+@/, '@').replace(/@c\.us$/, '@s.whatsapp.net')
  if (/^\+?\d+$/.test(j)) j = j.replace(/\D/g, '') + '@s.whatsapp.net'
  return /^\d+@(s\.whatsapp\.net|lid)$/.test(j) ? j : ''
}
const ordenar = ids => [...new Set(ids.filter(Boolean))].sort((a,b) => Number(b.endsWith('@s.whatsapp.net')) - Number(a.endsWith('@s.whatsapp.net')))
const aliases = membro => ordenar((typeof membro === 'string' ? [membro] : [
  membro?.phoneNumber, membro?.participantAlt, membro?.participantPn,
  membro?.jid, membro?.id, membro?.participant, membro?.lid
]).map(normalizar))
const membros = lista => {
  const saida = []
  for (const membro of lista || []) {
    const ids = aliases(membro)
    if (!ids.length) continue
    const iguais = saida.filter(item => item.ids.some(id => ids.includes(id)))
    if (iguais.length) {
      const item = iguais[0]
      item.ids = ordenar([...item.ids, ...ids, ...iguais.slice(1).flatMap(v => v.ids)])
      item.j = item.ids[0]
      for (const outro of iguais.slice(1)) saida.splice(saida.indexOf(outro), 1)
    } else saida.push({ j: ids[0], ids, membro })
  }
  return saida
}
const idsUsuario = (ctx, jid = ctx.sender) => {
  const ids = ordenar([normalizar(jid), ...aliases({
    id: ctx.info?.key?.participant,
    participantAlt: ctx.info?.key?.participantAlt,
    participantPn: ctx.info?.key?.senderAlt,
    jid: ctx.info?.participant,
    lid: ctx.info?.participantAlt
  })])
  const membro = (ctx.groupMembers || []).find(v => aliases(v).some(id => ids.includes(id)))
  return ordenar([...aliases(membro), ...ids])
}
const consultar = (mapa, ids) => {
  const valores = ids.map(j => dados(mapa?.[j]))
  const resultado = dados()
  // Evita somar duas vezes um histórico replicado entre PN e LID.
  for (const campo of Object.keys(resultado)) resultado[campo] = Math.max(0, ...valores.map(v => Number(v[campo]) || 0))
  return resultado
}
module.exports = { dados, paginar, normalizar, aliases, membros, idsUsuario, consultar }
