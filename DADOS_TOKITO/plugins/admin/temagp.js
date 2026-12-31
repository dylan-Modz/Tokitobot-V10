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
const temagp = require('../../sistemas/temagp.js')

const TITULO = 'TEMA DO GRUPO'

dylan.setCommand({
nome: 'temagp',
comandos: ['temagp', 'temagrupo'],
categoria: 'grupo',
info: {
descricao: 'Troca o nome e a descrição do grupo de acordo com o tema.',
uso: 'temagp tema | temagp regras tema | temagp voltar',
permissao: 'ADM'
},
async executar(ctx) {
const { mess, prefix, from: grupo, tokito } = ctx
if (!ctx.isGroup) return ctx.reply(mess.sogrupo())
if (!ctx.isGroupAdmins && !ctx.SoDono) return ctx.reply(mess.soadm())
if (!ctx.isBotGroupAdmins) return ctx.reply(mess.botadm())

const erro = (descricao, detalhe = '') => ctx.reply(mess.padraoErro({ titulo: TITULO, descricao, detalhe }))
const falha = resultado => {
if (resultado.erro === 'ocupado') return erro('Já estou trocando o tema deste grupo.')
if (resultado.erro === 'espera') return erro(`Aguarde ${resultado.segundos}s para trocar de novo.`)
if (resultado.erro === 'sem_historico') return erro('Não tem nome e descrição anteriores guardados.')
if (resultado.erro === 'metadata') return erro('Não consegui guardar o nome atual, então não troquei nada.')
return erro('O WhatsApp não aceitou a mudança. Tente de novo daqui a pouco.')
}

let tema = String(ctx.q || '').replace(/https?:\/\/\S+/gi, '').replace(/\s+/g, ' ').trim()
try {
if (!tema) {
return ctx.reply(mess.padraoUso({
emoji: '🎨',
titulo: TITULO,
uso: `${prefix}temagp tema`,
descricao: `Troco o nome e a descrição do grupo pelo tema. Para desfazer: ${prefix}temagp voltar`,
exemplos: [`${prefix}temagp anime`, `${prefix}temagp regras anime`]
}))
}

if (tema.toLowerCase() === 'voltar') {
const resultado = await temagp.voltar({ tokito, grupo })
if (!resultado.ok) return falha(resultado)
return ctx.reply(mess.padraoSucesso({ emoji: '🎨', titulo: TITULO, descricao: `Voltei para: ${resultado.nome}` }))
}

const modo = /^regras?(\s|$)/i.test(tema) ? 'regras' : 'descricao'
if (modo === 'regras') tema = tema.replace(/^regras?\s*/i, '')
if (!tema) return erro('Escreva o tema também.', `${prefix}temagp regras anime`)
if (Array.from(tema).length > 30) return erro('O tema precisa ter até 30 letras.')

const resultado = await temagp.aplicar({ tokito, grupo, tema, modo })
if (!resultado.ok) return falha(resultado)
const { feito } = resultado
return ctx.reply(mess.padraoSucesso({
emoji: '🎨',
titulo: TITULO,
descricao: feito.nome && feito.descricao
? `Grupo agora é: ${resultado.nome}`
: feito.nome ? 'Só o nome foi trocado. A descrição não foi aceita.' : 'Só a descrição foi trocada. O nome não foi aceito.',
detalhe: `Não gostou? ${prefix}temagp voltar`
}))
}
catch (error) {
console.log('[TEMAGP]', error?.message || error)
return erro('Não consegui trocar o tema agora.')
}
}
})
