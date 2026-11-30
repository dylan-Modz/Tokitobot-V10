/*
 * ============================================================
 *                     TOKITO BOT V10
 * ============================================================
 * Sistema de recursos globais do dono.
 * Author: Dylan Modz
 * ============================================================
 */

const fs = require('fs')
const path = require('path')

const ARQUIVO = path.join(
__dirname,
'..',
'database',
'sistemas',
'dono.json'
)

const PADRAO = {
anticall: false,
autoban: [],
vipGrupos: [],
agendamentos: [],
pingFundo: ''
}

const garantir = () => {
const pasta = path.dirname(ARQUIVO)

if (!fs.existsSync(pasta))
fs.mkdirSync(pasta, { recursive: true })

if (!fs.existsSync(ARQUIVO))
fs.writeFileSync(
ARQUIVO,
JSON.stringify(PADRAO, null, 2) + '\n'
)
}

const lerBruto = () => {
garantir()

try {
const dados = JSON.parse(
fs.readFileSync(ARQUIVO, 'utf8')
)

return dados && typeof dados === 'object'
? dados
: {}
}
catch {
return {}
}
}

const normalizarJid = valor => {
let texto = String(valor || '').trim()

if (!texto)
return ''

if (texto.endsWith('@g.us'))
return texto

if (texto.endsWith('@s.whatsapp.net'))
return texto

const numero = texto.replace(/\D/g, '')

if (!numero)
return ''

return `${numero}@s.whatsapp.net`
}

const normalizar = dados => {
const atual = dados && typeof dados === 'object'
? dados
: {}

const atualSemRestart = { ...atual }
delete atualSemRestart.restart

return {
...PADRAO,
...atualSemRestart,
anticall: atual.anticall === true,
autoban: [...new Set(
(Array.isArray(atual.autoban) ? atual.autoban : [])
.map(normalizarJid)
.filter(jid => jid.endsWith('@s.whatsapp.net'))
)],
vipGrupos: Array.isArray(atual.vipGrupos)
? atual.vipGrupos.filter(item =>
item &&
String(item.id || '').endsWith('@g.us')
)
: [],
agendamentos: Array.isArray(atual.agendamentos)
? atual.agendamentos.filter(item =>
item &&
Number.isFinite(Number(item.quando))
)
: [],
pingFundo: String(atual.pingFundo || '')
}
}

const salvar = dados => {
garantir()

const final = normalizar(dados)
const tmp = `${ARQUIVO}.${process.pid}.tmp`

fs.writeFileSync(
tmp,
JSON.stringify(final, null, 2) + '\n'
)

fs.renameSync(tmp, ARQUIVO)

return final
}

const limparVipGrupos = dados => {
const agora = Date.now()
const antes = dados.vipGrupos.length

dados.vipGrupos = dados.vipGrupos.filter(item => {
if (item?.infinito === true)
return true

const expira = new Date(item?.expiraEm || 0).getTime()
return Number.isFinite(expira) && expira > agora
})

return antes !== dados.vipGrupos.length
}

const config = () => {
const dados = normalizar(lerBruto())

if (limparVipGrupos(dados))
salvar(dados)

return dados
}

const set = patch => {
const atual = config()

return salvar({
...atual,
...(patch || {})
})
}

const autobanTem = jid => {
const alvo = normalizarJid(jid)

if (!alvo)
return false

return config().autoban.includes(alvo)
}

const autobanAdicionar = jid => {
const alvo = normalizarJid(jid)
const dados = config()

if (!alvo || !alvo.endsWith('@s.whatsapp.net'))
return { ok: false, motivo: 'invalido' }

if (dados.autoban.includes(alvo))
return { ok: false, motivo: 'ja', alvo }

dados.autoban.push(alvo)
salvar(dados)

return { ok: true, alvo }
}

const autobanRemover = jid => {
const alvo = normalizarJid(jid)
const dados = config()
const antes = dados.autoban.length

dados.autoban = dados.autoban.filter(item => item !== alvo)

if (dados.autoban.length === antes)
return { ok: false, motivo: 'nao', alvo }

salvar(dados)

return { ok: true, alvo }
}

const listaAutoban = () => config().autoban

const vipGrupoAtivo = id => {
const grupo = String(id || '').trim()

if (!grupo.endsWith('@g.us'))
return false

return config().vipGrupos.some(item => item.id === grupo)
}

const adicionarVipGrupo = ({
id,
nome = 'Grupo',
dias = 0
} = {}) => {
const grupo = String(id || '').trim()
const quantidade = Number(dias)

if (!grupo.endsWith('@g.us'))
return { ok: false, motivo: 'grupo' }

if (!Number.isInteger(quantidade) || quantidade < 0)
return { ok: false, motivo: 'dias' }

const dados = config()
const agora = Date.now()
const infinito = quantidade === 0
let item = dados.vipGrupos.find(v => v.id === grupo)

if (!item) {
item = {
id: grupo,
nome: String(nome || 'Grupo'),
infinito,
dias: quantidade,
expiraEm: infinito
? null
: new Date(
agora + quantidade * 86400000
).toISOString()
}

dados.vipGrupos.push(item)
}
else {
item.nome = String(nome || item.nome || 'Grupo')

if (infinito) {
item.infinito = true
item.dias = 0
item.expiraEm = null
}
else if (item.infinito === true) {
return {
ok: false,
motivo: 'infinito',
item
}
}
else {
const atual = new Date(item.expiraEm || 0).getTime()
const inicio = atual > agora ? atual : agora

item.infinito = false
item.expiraEm = new Date(
inicio + quantidade * 86400000
).toISOString()

item.dias = Math.ceil(
(new Date(item.expiraEm).getTime() - agora) /
86400000
)
}
}

salvar(dados)

return {
ok: true,
item
}
}

const removerVipGrupo = id => {
const grupo = String(id || '').trim()
const dados = config()
const antes = dados.vipGrupos.length

dados.vipGrupos =
dados.vipGrupos.filter(
item => item.id !== grupo
)

if (dados.vipGrupos.length === antes)
return {
ok: false,
motivo: 'nao'
}

salvar(dados)

return { ok: true }
}

const listarVipGrupos = () => config().vipGrupos

const adicionarAgenda = ({
quando,
descricao,
destino,
autor
} = {}) => {
const tempo = Number(quando)
const texto = String(descricao || '').trim()
const jid = normalizarJid(destino)

if (
!Number.isFinite(tempo) ||
tempo <= Date.now() ||
!texto ||
!jid
) {
return {
ok: false,
motivo: 'invalido'
}
}

const dados = config()

const item = {
id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
quando: tempo,
descricao: texto.slice(0, 1000),
destino: jid,
...(jid.endsWith('@g.us') ? { autor: String(autor || '') } : {}),
criadoEm: Date.now()
}

dados.agendamentos.push(item)
salvar(dados)

return {
ok: true,
item
}
}

const filtrarAgenda = (itens, escopo) => itens.filter(item => escopo ? item.destino === escopo : !String(item.destino || '').endsWith('@g.us'))
const listarAgendas = (escopo = null) => (
filtrarAgenda(config().agendamentos, escopo)
.slice()
.sort((a, b) =>
Number(a.quando) -
Number(b.quando)
)
)

const removerAgenda = (referencia, escopo = null) => {
const dados = config()
const lista = filtrarAgenda(dados.agendamentos, escopo)
.slice()
.sort((a, b) =>
Number(a.quando) -
Number(b.quando)
)

let item = null
const indice = Number(referencia)

if (
Number.isInteger(indice) &&
indice >= 1 &&
indice <= lista.length
) {
item = lista[indice - 1]
}
else {
item = lista.find(v =>
String(v.id) === String(referencia)
)
}

if (!item)
return {
ok: false,
motivo: 'nao'
}

dados.agendamentos =
dados.agendamentos.filter(
v => v.id !== item.id
)

salvar(dados)

return {
ok: true,
item
}
}

let processandoAgendas=false
const processarAgendas = async tokito => {
 if(processandoAgendas)return
 processandoAgendas=true
 try{
  const agora=Date.now()
  for(const item of config().agendamentos){
   if(Number(item.quando)>agora)continue
   if(!config().agendamentos.some(x=>x.id===item.id))continue
   try{
    const grupo=String(item.destino||'').endsWith('@g.us')
    if(grupo){
     const meta=await tokito.groupMetadata(item.destino)
     const normalizar=x=>{const v=String(x||'').replace(/:\d+@/,'@');return /^\d{8,15}$/.test(v)?v+'@s.whatsapp.net':v}
     const autor=normalizar(item.autor)
     const permitido=autor&&meta?.participants?.some(p=>['admin','superadmin'].includes(p.admin)&&[p.id,p.jid,p.phoneNumber,p.lid,p.participantAlt].some(x=>normalizar(x)===autor))
     if(!permitido){
      const atual=config();atual.agendamentos=atual.agendamentos.filter(x=>x.id!==item.id);salvar(atual);continue
     }
     if(!config().agendamentos.some(x=>x.id===item.id))continue
     await tokito.sendMessage(item.destino,{text:item.descricao})
    }else await tokito.sendMessage(item.destino,{text:'- ⏰ \x60𝙰𝙶𝙴𝙽𝙳𝙰𝙼𝙴𝙽𝚃𝙾\x60\n\n> 🔔 ׄ ( '+item.descricao+' )\n> ✅ ׄ ( ᴏ ʜᴏʀᴀ́ʀɪᴏ ᴀɢᴇɴᴅᴀᴅᴏ ᴄʜᴇɢᴏᴜ. )'})
    const atual=config();atual.agendamentos=atual.agendamentos.filter(x=>x.id!==item.id);salvar(atual)
   }catch{}
  }
 }finally{processandoAgendas=false}
}

const iniciar = tokito => {
global.__TOKITO_DONO_SOCKET__ = tokito

if (global.__TOKITO_DONO_INTERVAL__)
return

global.__TOKITO_DONO_INTERVAL__ =
setInterval(
async () => {
const socket =
global.__TOKITO_DONO_SOCKET__

if (!socket)
return

await processarAgendas(socket)
},
30000
)

global.__TOKITO_DONO_INTERVAL__.unref?.()
}

const processarChamadas = async (
tokito,
chamadas,
donos = []
) => {
const dados = config()

if (!dados.anticall)
return false

const protegidos = new Set(
(donos || [])
.map(normalizarJid)
.filter(Boolean)
)

const bot = normalizarJid(
tokito?.user?.id || ''
)

if (bot)
protegidos.add(bot)

let bloqueou = false

for (const chamada of (
Array.isArray(chamadas)
? chamadas
: [chamadas]
)) {
const status =
String(chamada?.status || '').toLowerCase()

if (
!['offer', 'ringing'].includes(status)
) {
continue
}

const origem = normalizarJid(
chamada?.from ||
chamada?.chatId ||
chamada?.peerJid
)

if (
!origem ||
protegidos.has(origem)
) {
continue
}

try {
if (
typeof tokito.rejectCall === 'function' &&
chamada?.id
) {
await tokito.rejectCall(
chamada.id,
origem
).catch(() => {})
}

await tokito.sendMessage(
origem,
{
text: `- 📵 \`𝙰𝙽𝚃𝙸 𝙲𝙰𝙻𝙻\`

> ⚠️ ׄ ( ᴄʜᴀᴍᴀᴅᴀs ɴᴀ̃ᴏ sᴀ̃ᴏ ᴘᴇʀᴍɪᴛɪᴅᴀs ɴᴇsᴛᴇ ʙᴏᴛ. )
> 🔒 ׄ ( ᴇsᴛᴇ ɴᴜ́ᴍᴇʀᴏ sᴇʀᴀ́ ʙʟᴏǫᴜᴇᴀᴅᴏ. )`
}
).catch(() => {})

if (
typeof tokito.updateBlockStatus === 'function'
) {
await tokito.updateBlockStatus(
origem,
'block'
).catch(() => {})
}

bloqueou = true
}
catch {
}
}

return bloqueou
}

module.exports = {
ARQUIVO,
normalizarJid,
config,
set,
salvar,
autobanTem,
autobanAdicionar,
autobanRemover,
listaAutoban,
vipGrupoAtivo,
adicionarVipGrupo,
removerVipGrupo,
listarVipGrupos,
adicionarAgenda,
listarAgendas,
removerAgenda,
iniciar,
processarChamadas
}
