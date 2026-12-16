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
campo: 'antistatusgp',
emoji: '📢',
titulo: '𝙰𝙽𝚃𝙸-𝚂𝚃𝙰𝚃𝚄𝚂 𝙶𝙿',
descricao: 'ᴀᴘʟɪᴄᴀ ᴀᴅᴠᴇʀᴛᴇ̂ɴᴄɪᴀ ᴘᴏʀ ᴘᴜʙʟɪᴄᴀʀ sᴛᴀᴛᴜs ɴᴏ ɢʀᴜᴘᴏ.'
})

const verificar = async (ctx) => {
const { mensagem, original, info, sender, isGroup, isGroupAdmins, isBotGroupAdmins, dono, config } = ctx
if (!isGroup || !config?.antistatusgp || isGroupAdmins || dono || info?.key?.fromMe || !isBotGroupAdmins || !/^\d+@(s\.whatsapp\.net|lid)$/.test(String(sender || '')))
return false
if (classificar(info?.message || original || mensagem) !== 'grupo')
return false
return punir(ctx, {
statusGrupo: true,
emoji: '📢',
titulo: '𝙰𝙽𝚃𝙸-𝚂𝚃𝙰𝚃𝚄𝚂 𝙶𝙿',
descricao: 'ᴘᴜʙʟɪᴄᴀʀ sᴛᴀᴛᴜs ɴᴏ ɢʀᴜᴘᴏ'
})
}

module.exports = {
configurar,
verificar
}
