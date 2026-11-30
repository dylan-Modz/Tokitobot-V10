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

const dylan = require('../../database/lib/comandos')

dylan.setCommand({
nome: "legendabv",
comandos: ["legendabv", "legendasaiu"],
categoria: "grupo",
info: {
"descricao": "Executa o comando legendabv.",
"uso": "legendabv",
"categoria": "grupo"
},
async executar(ctx) {
with (ctx) {
{
try {
if (!isGroup)
return reply(mess.sogrupo())
if (!isGroupAdmins)
return reply(mess.soadm())
if (!isBotGroupAdmins)
return reply(mess.botadm())
if (!q)
return reply(mess.tags(prefix, command))
const campo = command === 'legendabv' ? 'legendabv' : 'legendasaiu'
dataGp[0].name = groupName
const desativada = String(q).trim() === '0'
dataGp[0].wellcome[0][campo] = desativada ? '' : String(q).trim()
setGp(dataGp)
await reagir(from, '✅')
if (desativada) return reply(mess.legendaDesativada(campo.startsWith('legendabv') ? 'entrada' : 'saída'))
return reply(mess.legenda(campo === 'legendabv' ? 'entrada' : 'saída'))
}
catch (e) {
console.log('Erro na legenda do bem-vindo:', e)
return reply(mess.error())
}
}
}
}
}
)
