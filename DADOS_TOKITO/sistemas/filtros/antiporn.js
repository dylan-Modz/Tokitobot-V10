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

// Anti-Pornô: usa a rota NSFW +18 da Tokito APIs com o token já configurado no bot.
const fs = require('fs')
const path = require('path')
const axios = require('axios')
const FormData = require('form-data')
const base = require('../grupos.js')
const toggle = require('../toggle.js')
const mess = require('../../mensagens/mensagens.js')

const LIMITE = 20 * 1024 * 1024
const JANELA = 5 * 60 * 1000
const PAUSA = 10 * 60 * 1000
const TITULO = '𝙰𝙽𝚃𝙸-𝙿𝙾𝚁𝙽𝙾̂'
const DESCRICAO = 'ᴀɴᴀʟɪsᴀ ғᴏᴛᴏs, ᴠɪ́ᴅᴇᴏs, ɢɪғs ᴇ ғɪɢᴜʀɪɴʜᴀs. ᴀᴘᴀɢᴀ ᴏ ᴄᴏɴᴛᴇᴜ́ᴅᴏ ᴘᴏʀɴᴏɢʀᴀ́ғɪᴄᴏ ᴇ ʀᴇᴍᴏᴠᴇ ǫᴜᴇᴍ ᴇɴᴠɪᴏᴜ.'
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms))
const tokenValido = valor => !!valor && !/^(TOKEN_API_TOKITO|SUA_CHAVE|API_KEY|TOKEN)$/i.test(valor)
const credenciais = () => {
// Lido a cada uso: trocar o token não exige reiniciar o bot.
let dados = {}
try {
dados = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'INFO_DADOS', 'config-all.json'), 'utf8'))
}
catch {
}
const { API_URL, API_KEY_TOKITO } = dados
return { url: String(API_URL || 'https://tokito-apis.com.br').replace(/\/+$/, ''), token: String(API_KEY_TOKITO || '').trim() }
}

// Foto, vídeo, GIF, figurinha, visualização única, álbum e mídia enviada como documento.
const midia = message => {
let msg = message || {}
for (let i = 0; i < 8; i++) {
const proxima = (msg.ephemeralMessage || msg.viewOnceMessage || msg.viewOnceMessageV2 || msg.viewOnceMessageV2Extension || msg.documentWithCaptionMessage || msg.associatedChildMessage || msg.lottieStickerMessage)?.message
if (!proxima) break
msg = proxima
}
const montar = (item, tipo) => item?.mediaKey && (item.url || item.directPath)
? { item, tipo, tamanho: Number(item.fileLength) || 0, hash: item.fileSha256?.length ? Buffer.from(item.fileSha256).toString('hex') : '' }
: null
const documento = msg.documentMessage
return montar(msg.imageMessage, 'image') || montar(msg.videoMessage || msg.ptvMessage, 'video') || montar(msg.stickerMessage, 'sticker') ||
(/^(image|video)\//i.test(documento?.mimetype || '') ? montar(documento, 'document') : null)
}

const baixar = async ({ item, tipo, tamanho }) => {
// Vídeo acima do limite da rota: analisa a miniatura que vem na própria mensagem.
if (tamanho > LIMITE) return item.jpegThumbnail?.length ? Buffer.from(item.jpegThumbnail) : null
const { downloadContentFromMessage } = require('../../database/lib/exports.js')
const partes = []
let total = 0
for await (const parte of await downloadContentFromMessage(item, tipo)) {
total += parte.length
if (total > LIMITE) return null
partes.push(parte)
}
return total ? Buffer.concat(partes) : null
}

const consultar = async buffer => {
const { url, token } = credenciais()
const form = new FormData()
form.append('arquivo', buffer, { filename: 'midia' })
const resposta = await axios.post(`${url}/api/nsfw18`, form, {
params: { apikey: token },
headers: form.getHeaders(),
timeout: 90000,
maxBodyLength: LIMITE + 1024 * 1024,
validateStatus: () => true
})
return { status: resposta.status, dados: resposta.data }
}

const criar = ({ baixarMidia = baixar, consultarApi = consultar, agora = Date.now, pausa = esperar } = {}) => {
const enviadas = new Map()
const marcados = new Map()
const resultados = new Map()
const avisos = new Map()
const fila = []
let ativos = 0
let pausadoAte = 0

const proxima = () => {
while (ativos < 2 && fila.length) {
const tarefa = fila.shift()
ativos++
tarefa().catch(error => console.log('[ANTIPORN]', String(error?.message || error).replace(/apikey=[^&\s]+/gi, 'apikey=***').slice(0, 160))).finally(() => {
ativos--
proxima()
})
}
}
const limpar = () => {
const limite = agora() - JANELA
for (const [chave, itens] of enviadas) {
const recentes = itens.filter(item => item.em > limite)
recentes.length ? enviadas.set(chave, recentes.slice(-300)) : enviadas.delete(chave)
}
for (const [chave, em] of marcados) if (em <= limite) marcados.delete(chave)
}
// Só vale para o que foi enviado até a remoção; quem voltar ao grupo recomeça do zero.
const pego = (chave, enviadaEm) => marcados.has(chave) && enviadaEm <= marcados.get(chave) + 8000

const varrer = async (tokito, chave) => {
let restantes = enviadas.get(chave) || []
enviadas.delete(chave)
for (let tentativa = 0; tentativa < 4 && restantes.length; tentativa++) {
if (tentativa) await pausa(1500 * tentativa)
const falhas = []
for (const item of restantes) {
if (!await base.apagar(tokito, item.info)) falhas.push(item)
await pausa(150)
}
restantes = falhas
}
}

const avisarPausa = async (ctx, status) => {
pausadoAte = agora() + PAUSA
const motivo = status === 429 ? 'ᴏ ʟɪᴍɪᴛᴇ ᴅᴏ ᴘʟᴀɴᴏ ᴅᴀ ᴛᴏᴋɪᴛᴏ ᴀᴘɪs ᴀᴄᴀʙᴏᴜ' : status === 402 ? 'ᴏ ᴘʟᴀɴᴏ ᴅᴀ ᴛᴏᴋɪᴛᴏ ᴀᴘɪs ɴᴀ̃ᴏ ᴇsᴛᴀ́ ᴀᴛɪᴠᴏ' : 'ᴏ ᴛᴏᴋᴇɴ ᴅᴀ ᴛᴏᴋɪᴛᴏ ᴀᴘɪs ɴᴀ̃ᴏ ғᴏɪ ᴀᴄᴇɪᴛᴏ'
console.log('[ANTIPORN] Rota recusou o token. HTTP', status)
if (agora() - (avisos.get(ctx.from) || 0) < 6 * 60 * 60 * 1000) return
avisos.set(ctx.from, agora())
await ctx.tokito.sendMessage(ctx.from, { text: `- ⚠️ \`${TITULO}\`\n\n> 🧊 ׄ ( ᴀ ᴘʀᴏᴛᴇᴄ̧ᴀ̃ᴏ ᴇsᴛᴀ́ ᴘᴀᴜsᴀᴅᴀ: ${motivo}. )` }, { quoted: ctx.selo }).catch(() => {})
}

const analisar = async (ctx, arquivo) => {
if (arquivo.hash && resultados.has(arquivo.hash)) return resultados.get(arquivo.hash)
if (agora() < pausadoAte) return false
const buffer = await baixarMidia(arquivo)
if (!buffer) return false
for (let tentativa = 0; tentativa < 3; tentativa++) {
if (tentativa) await pausa(3000 * tentativa)
const { status, dados } = await consultarApi(buffer)
if ([401, 402, 403, 429].includes(status)) {
await avisarPausa(ctx, status)
return false
}
if (status === 200 && dados?.status === true && typeof dados?.resultado?.improprio === 'boolean') {
if (arquivo.hash) {
resultados.set(arquivo.hash, dados.resultado.improprio)
if (resultados.size > 1000) resultados.delete(resultados.keys().next().value)
}
return dados.resultado.improprio
}
// Só insiste quando a rota está cheia ou iniciando.
if (status < 500) return false
}
return false
}

const punir = async (ctx, chave) => {
const { tokito, info, from, sender } = ctx
marcados.set(chave, agora())
const removido = await base.removerConfirmado(tokito, from, sender, info)
if (removido) marcados.set(chave, agora())
await varrer(tokito, chave)
await tokito.sendMessage(from, {
text: mess.antiBloqueio('🔞', TITULO, base.numero(sender), removido
? 'ᴇɴᴠɪᴏᴜ ᴄᴏɴᴛᴇᴜ́ᴅᴏ ᴘᴏʀɴᴏɢʀᴀ́ғɪᴄᴏ. ᴀs ᴍɪ́ᴅɪᴀs ғᴏʀᴀᴍ ᴀᴘᴀɢᴀᴅᴀs ᴇ ᴏ ᴜsᴜᴀ́ʀɪᴏ ғᴏɪ ʀᴇᴍᴏᴠɪᴅᴏ.'
: 'ᴇɴᴠɪᴏᴜ ᴄᴏɴᴛᴇᴜ́ᴅᴏ ᴘᴏʀɴᴏɢʀᴀ́ғɪᴄᴏ. ᴀs ᴍɪ́ᴅɪᴀs ғᴏʀᴀᴍ ᴀᴘᴀɢᴀᴅᴀs, ᴍᴀs ɴᴀ̃ᴏ ғᴏɪ ᴘᴏssɪ́ᴠᴇʟ ʀᴇᴍᴏᴠᴇʀ.'),
contextInfo: { ...ctx.newsletter, mentionedJid: [sender] }
}, { quoted: ctx.selo }).catch(() => {})
}

// Não usa await de propósito: a análise corre em segundo plano e o bot segue respondendo.
const observar = ctx => {
const { info, original, mensagem, from, sender } = ctx
if (!ctx.isGroup || !ctx.config?.antiporn || ctx.isGroupAdmins || ctx.dono || !ctx.isBotGroupAdmins || !sender || info?.key?.fromMe !== false) return false
const arquivo = midia(original) || midia(mensagem)
if (!arquivo) return false
limpar()
const chave = `${from}|${base.normalizar(sender)}`
const enviadaEm = Number(info.messageTimestamp?.toNumber?.() ?? info.messageTimestamp) * 1000 || agora()
enviadas.set(chave, [...(enviadas.get(chave) || []), { info, em: agora() }])
if (fila.length >= 300) return false
const ligado = () => base.config(from)?.antiporn === true
fila.push(async () => {
if (!ligado()) return
if (pego(chave, enviadaEm)) return varrer(ctx.tokito, chave)
const improprio = await analisar(ctx, arquivo)
if (!ligado()) return
if (pego(chave, enviadaEm)) return varrer(ctx.tokito, chave)
if (improprio) await punir(ctx, chave)
})
proxima()
return true
}
return { observar }
}

const configurar = ctx => {
if (String(ctx.q || '').trim() === '1' && !tokenValido(credenciais().token))
return ctx.reply(`- ⚠️ \`${TITULO}\`\n\n> 🧊 ׄ ( ᴄᴏɴғɪɢᴜʀᴇ ᴘʀɪᴍᴇɪʀᴏ ᴏ ᴛᴏᴋᴇɴ ᴅᴀ ᴛᴏᴋɪᴛᴏ ᴀᴘɪs ɴᴏ ʙᴏᴛ: ${credenciais().url} )`)
return toggle({ ...ctx, campo: 'antiporn', emoji: '🔞', titulo: TITULO, descricao: DESCRICAO })
}

module.exports = {
configurar,
criar,
midia,
...criar()
}
