'use strict'
// Tokito V10 — mantém originais de enquetes/eventos somente na sessão em RAM.
const estados = new WeakMap()
const TTL = 30 * 60 * 1000
const LIMIT = 150
function estado(socket) {
  let s = estados.get(socket)
  if (!s) { s = { originais: new Map(), offline: null }; estados.set(socket, s) }
  return s
}
function registrar(socket, items) {
  const s = estado(socket), agora = Date.now()
  for (const [k,v] of s.originais) if (agora - v.at > TTL) s.originais.delete(k)
  for (const item of items || []) {
    const k = item?.key, msg = item?.message
    if (!k?.id || !k.remoteJid || !msg) continue
    const c = msg.ephemeralMessage?.message || msg
    if (!c.pollCreationMessage && !c.pollCreationMessageV2 && !c.pollCreationMessageV3 && !c.eventMessage) continue
    const secret = c.messageContextInfo?.messageSecret || msg.messageContextInfo?.messageSecret
    if (!(secret instanceof Uint8Array) || secret.length !== 32) continue
    const key = k.remoteJid + '|' + k.id
    s.originais.delete(key)
    s.originais.set(key, { original: { key: k, message: msg, participant: item.participant }, at: agora })
  }
  while (s.originais.size > LIMIT) s.originais.delete(s.originais.keys().next().value)
}
function vincular(socket) {
  if (estados.has(socket)) return
  const s = estado(socket)
  socket.ev.on('messages.upsert', e => registrar(socket, e?.messages))
  socket.ev.on('connection.offline-preview', attrs => {
    const n = Number(attrs?.count)
    s.offline = { at: Date.now(), count: attrs?.count != null && Number.isSafeInteger(n) && n >= 0 ? n : null }
  })
}
function original(ctx) {
  const id = ctx.ctxMsg?.stanzaId
  if (!id || !ctx.from || !ctx.tokito) return null
  const item = estados.get(ctx.tokito)?.originais.get(ctx.from + '|' + id)
  return item && Date.now() - item.at <= TTL ? item.original : null
}
function diagnostico(socket) {
  const fases = socket?.getHistorySyncProgress?.() || []
  const offline = socket && estados.get(socket)?.offline
  return { fases: Array.isArray(fases) ? fases : [], offline: offline || null }
}
module.exports = { vincular, registrar, original, diagnostico }
