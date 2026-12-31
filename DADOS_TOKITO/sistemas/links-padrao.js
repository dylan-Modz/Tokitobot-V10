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

// A pasta LOGOS pertence ao dono do bot e não recebe update. Os links oficiais
// chegam em assets/links e, ao ligar, entram na LOGOS sem mexer no que o dono
// personalizou: só troca o que está faltando ou ainda é um padrão antigo.
const fs = require('fs')
const path = require('path')

const raiz = path.join(__dirname, '..')
const objeto = v => !!v && typeof v === 'object' && !Array.isArray(v)
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const proibido = chave => ['__proto__', 'constructor', 'prototype'].includes(chave)

function mesclar(local, oficial, antigos, caminho = []) {
let mudou = 0
for (const [chave, novo] of Object.entries(oficial)) {
if (proibido(chave)) continue
const tem = Object.prototype.hasOwnProperty.call(local, chave)
const aqui = [...caminho, chave]
if (tem && objeto(novo) && objeto(local[chave])) {
mudou += mesclar(local[chave], novo, antigos, aqui)
continue
}
if (tem && igual(local[chave], novo)) continue
const velhos = antigos[JSON.stringify(aqui)]
const padraoAntigo = Array.isArray(velhos) && velhos.some(v => igual(v, local[chave]))
if (tem && local[chave] !== '' && !padraoAntigo) continue
local[chave] = novo
mudou++
}
return mudou
}

function aplicar(base = raiz) {
const origem = path.join(base, 'assets', 'links')
const destino = path.join(base, 'INFO_DADOS', 'LOGOS')
let nomes = []
try {
nomes = fs.readdirSync(origem).filter(nome => /^links_[\w-]+\.json$/.test(nome))
} catch {
return 0
}
let total = 0
for (const nome of nomes) {
try {
const pacote = JSON.parse(fs.readFileSync(path.join(origem, nome), 'utf8'))
if (!objeto(pacote.links)) continue
const arquivo = path.join(destino, nome)
let local = {}
if (fs.existsSync(arquivo)) {
local = JSON.parse(fs.readFileSync(arquivo, 'utf8'))
if (!objeto(local)) continue
}
const mudou = mesclar(local, pacote.links, objeto(pacote.antigos) ? pacote.antigos : {})
if (!mudou) continue
fs.mkdirSync(destino, { recursive: true })
const tmp = `${arquivo}.${process.pid}.tmp`
fs.writeFileSync(tmp, JSON.stringify(local, null, 2) + '\n')
fs.renameSync(tmp, arquivo)
total += mudou
} catch (erro) {
console.error(`[ LINKS ] ${nome}: ${erro?.message || erro}`)
}
}
return total
}

module.exports = { aplicar, mesclar }
