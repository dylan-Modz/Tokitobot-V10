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
const midiaCitada = require('../../sistemas/midia-citada')
const original = require('../../sistemas/midia-menu-original')
const modulos = require('../../sistemas/modulos')

dylan.setCommand({
nome: "fotomenu",
comandos: ["fotomenu", "fundomenu"],
categoria: "dono",
info: {
"descricao": "Executa o comando fotomenu.",
"uso": "fotomenu",
"categoria": "dono"
},
async executar(ctx) {
with (ctx) {
{
if (!SoDono)
return reply(mess.onlyOwner())
const { fontes, referencia, original: recebida } = midiaCitada.preparar(ctx)
// Prioriza o original armazenado, quando disponível.
const ordem = [recebida?.message, ...fontes].filter(Boolean)
const docs = midiaCitada.candidatos(ordem, 'document')
const documentos = docs.filter(m => /^(video\/mp4|image\/(png|jpeg))$/i.test(String(m.mimetype || '')))
const videos = midiaCitada.candidatos(ordem, 'video')
const imagens = midiaCitada.candidatos(ordem, 'image')
const doc = documentos[0]
const tipo = doc ? 'document' : videos.length ? 'video' : imagens.length ? 'image' : ''
if (!tipo) return reply(mess.menuMediaRequired())
const esperado = tipo === 'document' ? (String(doc.mimetype).toLowerCase().startsWith('video/') ? 'video' : 'image') : tipo
const lista = tipo === 'document' ? documentos.filter(m => String(m.mimetype).toLowerCase().startsWith(esperado + '/')) : tipo === 'video' ? videos : imagens
await reagir(from, '⏳').catch(() => {})
try {
  const buffer = await midiaCitada.baixar(ctx, tipo, lista, referencia)
  const dir = path.join(__dirname, 'DADOS_TOKITO', 'INFO_DADOS', 'LOGOS')
  const info = original.salvar(dir, buffer, esperado)
  modulos.limparMidiaMenu()
  await reagir(from, '✅').catch(() => {})
  return reply(mess.menuMediaSaved(info.tipo))
} catch (err) {
  await reagir(from, '❌').catch(() => {})
  return reply(mess.menuMediaFailed(err?.code === 'MENU_FORMATO'))
}
}
}
}
}
)
