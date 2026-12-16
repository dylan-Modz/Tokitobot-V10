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

const { classificar } = require('../status.js')
const toggle = require('../toggle.js')
const punir = require('../punir.js')

const configurar = ctx => toggle({
...ctx,
campo: 'antistatus',
emoji: '📢',
titulo: '𝙰𝙽𝚃𝙸-𝚂𝚃𝙰𝚃𝚄𝚂',
descricao: 'ᴀᴘʟɪᴄᴀ ᴀᴅᴠᴇʀᴛᴇ̂ɴᴄɪᴀ ᴘᴏʀ ᴍᴇɴᴄ̧ᴀ̃ᴏ ᴅᴏ ɢʀᴜᴘᴏ ᴇᴍ sᴛᴀᴛᴜs.'
})

const verificar = async (ctx) => {
const { mensagem, original, info, sender, isGroup, isGroupAdmins, isBotGroupAdmins, dono, config } = ctx
if (!isGroup || !config?.antistatus || isGroupAdmins || dono || info?.key?.fromMe || !isBotGroupAdmins || !/^\d+@(s\.whatsapp\.net|lid)$/.test(String(sender || '')))
return false
if (classificar(info?.message || original || mensagem) !== 'mencao')
return false
return punir(ctx, {
emoji: '📢',
titulo: '𝙰𝙽𝚃𝙸-𝚂𝚃𝙰𝚃𝚄𝚂',
descricao: 'ᴍᴇɴᴄɪᴏɴᴀʀ ᴏ ɢʀᴜᴘᴏ ɴᴏs sᴛᴀᴛᴜs'
})
}

module.exports = {
configurar,
verificar
}
