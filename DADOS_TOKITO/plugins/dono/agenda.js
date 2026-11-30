/*
 * Tokito Bot V10 - Agenda do dono
 * Author: Dylan Modz
 */

const donoSistema = require('../../sistemas/dono')
const dylan = require('../../database/lib/comandos')

const formatarData = tempo => {
return new Date(
Number(tempo)
).toLocaleString(
'pt-BR',
{
timeZone: 'America/Fortaleza',
day: '2-digit',
month: '2-digit',
year: 'numeric',
hour: '2-digit',
minute: '2-digit'
}
)
}

const parseData = texto => {
const match =
String(texto || '').match(
/^(\d{2})\/(\d{2})\/(\d{4})\s+([01]\d|2[0-3]):([0-5]\d)$/
)

if (!match)
return null

const [, dia, mes, ano, hora, minuto] =
match

const ms = Date.UTC(
Number(ano),
Number(mes) - 1,
Number(dia),
Number(hora) + 3,
Number(minuto),
0,
0
)

const conferida =
new Date(ms).toLocaleString(
'pt-BR',
{
timeZone: 'America/Fortaleza',
day: '2-digit',
month: '2-digit',
year: 'numeric',
hour: '2-digit',
minute: '2-digit'
}
)

const esperado =
`${dia}/${mes}/${ano}, ${hora}:${minuto}`

if (
conferida.replace(' às ', ', ') !== esperado
)
return null

return ms
}

dylan.setCommand({
nome: 'agenda',
comandos: [
'agendar',
'agenda',
'delagenda'
],
categoria: 'dono',
info: {
descricao: 'Agenda lembretes do dono.',
uso: 'agendar 25/10/2026 20:00 | descrição',
permissao: 'Dono no privado / ADM no grupo'
},
async executar(ctx) {
const grupo = ctx.isGroup === true
if (ctx.isSubBot) return ctx.reply(ctx.mess.padraoAviso({titulo:'AGENDAMENTO',descricao:'Disponível no bot principal.'}))
if (grupo ? !ctx.isGroupAdmins : !ctx.SoDono) return ctx.reply(grupo ? ctx.mess.soadm() : ctx.mess.onlyOwner())
const destino = grupo ? ctx.from : ctx.sender
const escopo = grupo ? destino : null

if (ctx.command === 'delagenda') {
const ref =
String(ctx.q || '').trim()

if (!ref) {
return ctx.reply(
ctx.mess.padraoUso({
emoji: '⏰',
titulo: 'REMOVER AGENDAMENTO',
uso: `${ctx.prefix}delagenda 1`,
descricao: 'Use o número mostrado em !agenda.'
})
)
}

const resultado =
donoSistema.removerAgenda(ref, escopo)

if (!resultado.ok) {
return ctx.reply(
ctx.mess.padraoAviso({
emoji: '⏰',
titulo: 'AGENDAMENTO',
descricao: 'Agendamento não encontrado.'
})
)
}

return ctx.reply(
ctx.mess.padraoSucesso({
emoji: '⏰',
titulo: 'AGENDAMENTO REMOVIDO',
descricao: resultado.item.descricao
})
)
}

const q =
String(ctx.q || '').trim()

if (
ctx.command === 'agenda' ||
!q
) {
const lista =
donoSistema.listarAgendas(escopo)

if (!lista.length) {
return ctx.reply(
ctx.mess.padraoLista({
emoji: '⏰',
titulo: grupo ? 'AGENDA DO GRUPO' : 'AGENDA DO DONO',
itens: [],
vazio: 'Nenhum agendamento pendente.'
})
)
}

return ctx.reply(
`- ⏰ \`${grupo ? '𝙰𝙶𝙴𝙽𝙳𝙰 𝙳𝙾 𝙶𝚁𝚄𝙿𝙾' : '𝙰𝙶𝙴𝙽𝙳𝙰 𝙳𝙾 𝙳𝙾𝙽𝙾'}\`

${lista.map((item, i) =>
`> ${i + 1}. ${formatarData(item.quando)}
> 📝 ׄ ( ${item.descricao} )`
).join('\n\n')}`
)
}

const partes =
q.split('|')

const dataTexto =
String(partes.shift() || '').trim()

const descricao =
partes.join('|').trim()

let quando = parseData(dataTexto)
if (grupo && /^([01]\d|2[0-3]):[0-5]\d$/.test(dataTexto)) {
  const hoje = new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Fortaleza',day:'2-digit',month:'2-digit',year:'numeric'}).format(Date.now())
  quando = parseData(hoje+' '+dataTexto)
  if (quando && quando <= Date.now()) quando += 86400000
}

if (
!quando ||
quando <= Date.now() ||
!descricao
) {
return ctx.reply(
ctx.mess.padraoUso({
emoji: '⏰',
titulo: 'AGENDAR',
uso: grupo ? `${ctx.prefix}agendar 18:00|Boa noite, rapaziada!` : `${ctx.prefix}agendar DD/MM/AAAA HH:MM | descrição`,
descricao: 'Informe uma data futura, horário e descrição.'
})
)
}

const resultado =
donoSistema.adicionarAgenda({
quando,
descricao,
destino,
...(grupo ? { autor: ctx.sender } : {})
})

if (!resultado.ok) {
return ctx.reply(
ctx.mess.padraoErro({
titulo: 'AGENDAMENTO',
descricao: 'Não foi possível criar o agendamento.'
})
)
}

return ctx.reply(
ctx.mess.padraoSucesso({
emoji: '⏰',
titulo: 'AGENDAMENTO CRIADO',
descricao: `${formatarData(quando)} — ${descricao}`
})
)
}
})
