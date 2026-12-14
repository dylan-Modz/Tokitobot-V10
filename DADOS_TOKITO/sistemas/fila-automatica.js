'use strict'
// Apenas tarefas de envio/conversão; dados do grupo permanecem na fila principal.
const criarFila = (paralelo = 2, maximo = 128, porChat = 8) => {
  const fila = [], chats = new Map()
  let ativos = 0, ultimoAviso = 0
  const drenar = () => {
    while (ativos < paralelo && fila.length) {
      const { chave, tarefa } = fila.shift()
      ativos++
      Promise.resolve().then(tarefa).catch(() => console.warn('[TOKITO FILA] Falha em tarefa automática.')).finally(() => {
        ativos--
        const n = (chats.get(chave) || 1) - 1
        if (n) chats.set(chave, n)
        else chats.delete(chave)
        drenar()
      })
    }
  }
  return (ctx, tarefa) => {
    const chave = String(ctx?.subId || 'principal') + ':' + String(ctx?.from || '')
    const n = chats.get(chave) || 0
    if (fila.length + ativos >= maximo || n >= porChat) {
      if (Date.now() - ultimoAviso > 30000) {
        ultimoAviso = Date.now()
        console.warn('[TOKITO FILA] Limite de tarefas automáticas atingido.')
      }
      return false
    }
    chats.set(chave, n + 1)
    fila.push({ chave, tarefa })
    drenar()
    return true
  }
}
module.exports = { criarFila, midias: criarFila(3, 100, 6), bonus: criarFila(2, 256, 64) }
