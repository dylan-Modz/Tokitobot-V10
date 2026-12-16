'use strict'
const { classificar } = require('./status.js')
const TIPOS = new Set(['conversation','extendedTextMessage','imageMessage','videoMessage','audioMessage','stickerMessage','documentMessage','contactMessage','contactsArrayMessage','locationMessage','liveLocationMessage','pollCreationMessage','pollCreationMessageV2','pollCreationMessageV3','buttonsResponseMessage','listResponseMessage','templateButtonReplyMessage','interactiveResponseMessage','interactiveMessage','buttonsMessage','listMessage','templateMessage','groupStatusMessage','groupStatusMessageV2','ptvMessage','eventMessage','productMessage','requestPaymentMessage','sendPaymentMessage','paymentInviteMessage'])
const ENVELOPES = ['ephemeralMessage','viewOnceMessage','viewOnceMessageV2','viewOnceMessageV2Extension','documentWithCaptionMessage','deviceSentMessage']
const desembrulhar = (msg = {}) => {
  let m = msg || {}
  for (let i = 0; i < 6; i++) {
    const proximo = ENVELOPES.map(k => m[k]?.message).find(v => v && typeof v === 'object')
    if (!proximo) break
    m = proximo
  }
  return m
}
const real = msg => {
  const m = desembrulhar(msg)
  return Object.keys(m).some(k => TIPOS.has(k) && (k === 'conversation' ? typeof m[k] === 'string' && m[k].trim().length > 0 : m[k] && typeof m[k] === 'object'))
}
const recente = (info, upsert, agora = Date.now()) => {
  if (upsert?.type !== 'append') return true
  const ts = Number(info?.messageTimestamp?.low ?? info?.messageTimestamp ?? 0)
  return ts > 0 && agora - ts * 1000 <= 120000 && ts * 1000 - agora <= 60000
}
const atividadeReal = ctx => Boolean(ctx?.info?.key?.id && ctx.sender && !ctx.info.key.fromMe && real(ctx.info.message || ctx.mensagem) && recente(ctx.info, ctx.upsert))
const ruido = info => {
  if (info?.key?.isViewOnce === true || info?.messageStubType) return false
  if (!info?.message) return true
  const keys = Object.keys(desembrulhar(info.message)).filter(k => desembrulhar(info.message)[k] != null)
  return !keys.length || keys.every(k => ['senderKeyDistributionMessage','fastRatchetKeySenderKeyDistributionMessage','messageContextInfo','deviceListMetadata','deviceListMetadataVersion'].includes(k))
}
const criarFiltro = (limite = 20000, ttl = 300000) => {
  const vistos = new Map()
  return (info, upsert, agora = Date.now()) => {
    if (ruido(info)) return false
    const m = desembrulhar(info?.message)
    const normal = real(m) || Boolean(m.reactionMessage || m.pollUpdateMessage || classificar(info?.message))
    // Preserva revogação, edição e eventos de segurança sem payload.
    if (!normal) return true
    if (upsert?.type === 'append' && !recente(info, upsert, agora)) return false
    const id = info?.key?.id, jid = info?.key?.remoteJid
    if (!id || !jid) return true
    const chave = jid + '|' + id + '|' + Boolean(info.key.fromMe)
    for (const [k, t] of vistos) {
      if (agora - t <= ttl) break
      vistos.delete(k)
    }
    if (vistos.has(chave)) return false
    while (vistos.size >= limite) vistos.delete(vistos.keys().next().value)
    vistos.set(chave, agora)
    return true
  }
}
module.exports = { real, recente, atividadeReal, criarFiltro, desembrulhar }
