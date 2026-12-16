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

const base = require('./grupos.js')
const mess = require('../mensagens/mensagens.js')
const adv = require('./advertencias.js')
const { requestGroupStatusDelete } = require('./status.js')

module.exports = async (ctx, { emoji, titulo, descricao, statusGrupo = false }) => {
const { tokito, info, from, sender, newsletter, selo, dataGp, setGp } = ctx
await base.esperar(300)
const apagado = statusGrupo ? await requestGroupStatusDelete(tokito, info) : await base.apagar(tokito, info)
const r = adv.adicionar({
dataGp,
setGp,
grupo: from,
jid: sender,
motivo: `${titulo}: ${descricao}`,
autor: 'proteção automática'
})
const removido = r.remove && ctx.isBotGroupAdmins
? await base.removerConfirmado(tokito, from, sender, info)
: false
await tokito.sendMessage(from, {
text: mess.protecaoAdv(emoji, titulo, sender, r.quantidade, descricao, removido, apagado),
contextInfo: {
...newsletter,
mentionedJid: [sender]
}
}, { quoted: selo }).catch(() => {
})
return true
}
