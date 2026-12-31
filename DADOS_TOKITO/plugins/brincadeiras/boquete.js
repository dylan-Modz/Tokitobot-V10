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

const criar = require('./acao')

const dylan = require('../../database/lib/comandos')

dylan.setCommand(criar({
comandos: ['boquete', 'bqt', 'oral', 'garganta', 'profunda'],
img: 'boquete',
link: 'https://raw.githubusercontent.com/dylan-Modz/upload/main/midias/videos/l4xzh.mp4',
linkAntigo: 'https://files.catbox.moe/4hvf79.mp4',
emoji: '😳',
caption: ({ numero, autor }) => `@${autor} usou a brincadeira em @${numero}.`
})
)
