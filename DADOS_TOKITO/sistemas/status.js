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

const envelopes = [
  'ephemeralMessage', 'viewOnceMessage', 'viewOnceMessageV2',
  'viewOnceMessageV2Extension', 'documentWithCaptionMessage', 'deviceSentMessage'
]
const objeto = valor => valor && typeof valor === 'object' && !Array.isArray(valor)

// Somente eventos explícitos; nunca percorre quotedMessage ou contextInfo de respostas.
const protocoloMencao = msg => {
  const p = msg?.protocolMessage
  return Boolean(p && (p.type === 25 || p.type === '25' || p.type === 'STATUS_MENTION_MESSAGE')
    && p.key?.remoteJid === 'status@broadcast')
}

const classificar = mensagem => {
  let atual = mensagem
  for (let i = 0; i < 8 && objeto(atual); i++) {
    if (objeto(atual.groupStatusMessage) || objeto(atual.groupStatusMessageV2))
      return 'grupo'
    if (objeto(atual.groupStatusMentionMessage))
      return 'mencao'
    if (protocoloMencao(atual.statusMentionMessage?.message) || protocoloMencao(atual))
      return 'mencao'
    const proxima = envelopes.map(chave => atual[chave]?.message).find(objeto)
    if (!proxima || proxima === atual) break
    atual = proxima
  }
  return null
}

async function requestGroupStatusDelete(socket, info) {
    const original = info?.key
    const jid = original?.remoteJid
    if (classificar(info?.message) !== 'grupo' ||
        typeof jid !== 'string' || !jid.endsWith('@g.us') ||
        typeof original.id !== 'string' || !original.id.trim() ||
        original.fromMe !== false ||
        !/^\d+(?::\d+)?@(lid|s\.whatsapp\.net)$/.test(String(original.participant || ''))) return false
    try {
        if (typeof socket.deleteGroupStatus === 'function') {
            await socket.deleteGroupStatus(jid, original)
        } else if (typeof socket.relayMessage === 'function') {
            const key = { remoteJid: jid, id: original.id, fromMe: false, participant: original.participant }
            await socket.relayMessage(jid, { protocolMessage: { type: 0, key } }, {
                additionalAttributes: { edit: '8' },
                additionalNodes: [{ tag: 'meta', attrs: { is_group_status: 'true', origin: 'group_status' } }]
            })
        } else return false
        return true
    } catch { return false }
}

module.exports = { classificar, requestGroupStatusDelete }
