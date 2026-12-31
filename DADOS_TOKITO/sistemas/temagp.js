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

// Nome e descrição de grupo por tema. Tudo local: não usa IA nem gasta plano da API.
const fs = require('fs')
const path = require('path')

const PASTA = path.join(__dirname, '..', 'database', 'grupos', 'TEMAGP')
const ESPERA = 15 * 1000

// chaves | emoji | nomes | frases | regras do tema
const TEMAS = [
[['anime', 'animes', 'otaku', 'otakus', 'manga', 'naruto', 'one piece', 'dragon ball'], '⛩️', ['Vila dos Otakus', 'Clã dos Otakus', 'Império Anime', 'Taverna Otaku', 'Mundo Shonen'], ['Aqui o próximo episódio nunca é o último.', 'Lugar de quem maratona anime e defende o favorito até o fim.'], ['Spoiler só com aviso antes.', 'Respeite o anime favorito dos outros.']],
[['free fire', 'freefire', 'ff'], '🔥', ['Tropa do Booyah', 'Esquadrão Booyah', 'Elite Free Fire', 'Os Capa Certo', 'Squad da Gelo'], ['Chama o squad, cai junto e bora pro booyah.', 'Aqui se joga em equipe do salto até o último gás.'], ['Proibido hack ou venda de hack.', 'Não abandone o squad na partida.']],
[['minecraft', 'mine'], '⛏️', ['Vila dos Blocos', 'Mineradores Unidos', 'Reino Minecraft', 'Mina de Diamante'], ['Traga sua picareta e venha construir com a gente.', 'De bloco em bloco, a gente faz um mundo.'], ['Não destrua a construção dos outros.']],
[['roblox'], '🧱', ['Mundo Roblox', 'Tropa do Robux', 'Clube Roblox', 'Galera do Roblox'], ['Escolhe o mapa, chama a galera e bora jogar.'], ['Nunca peça ou passe senha de conta.', 'Sem golpe de Robux grátis.']],
[['jogo', 'jogos', 'game', 'games', 'gamer', 'gamers', 'valorant', 'fortnite', 'cs', 'lol'], '🎮', ['Quartel Gamer', 'Só Mais Uma', 'Lobby da Galera', 'Player Um', 'Zona Gamer'], ['Só mais uma partida, a gente promete.', 'Encontre seu time e entre no lobby.'], ['Perdeu? Faz parte. Sem xingar o time.', 'Proibido hack ou venda de conta.']],
[['futebol', 'fut', 'bola', 'pelada', 'brasileirao'], '⚽', ['Resenha do Futebol', 'Craques da Resenha', 'Arquibancada', 'Boleiros FC', 'Terceiro Tempo'], ['Gol, resenha e zoeira com respeito.', 'Aqui todo mundo é técnico depois do jogo.'], ['Zoeira com o rival sim, ofensa não.']],
[['amizade', 'amigos', 'amigo', 'resenha', 'galera', 'conversa', 'bate papo'], '🤝', ['Resenha Boa', 'Só os Parças', 'A Galera', 'Papo e Resenha', 'Roda de Amigos'], ['Chega mais, puxa uma cadeira e entra na conversa.', 'Lugar de fazer amigo e dar risada.'], ['Chegou agora? Se apresenta pra galera.']],
[['namoro', 'paquera', 'romance', 'amor', 'solteiros', 'solteiro', 'casal'], '💘', ['Correio do Amor', 'Clube dos Solteiros', 'Flechada Certa', 'Cupido Online'], ['Quem sabe sua metade não está aqui?', 'Papo leve, respeito e boas intenções.'], ['Não é não. Sem insistir.', 'Só chame no privado com permissão.', 'Somente maiores de 18 anos.']],
[['figurinha', 'figurinhas', 'sticker', 'stickers', 'fig', 'figs'], '🖼️', ['Fábrica de Figurinhas', 'Reino das Figs', 'Só Figurinha', 'Banco de Stickers'], ['Manda a sua, rouba a do amigo e completa a coleção.'], ['Não faça flood de figurinhas.']],
[['meme', 'memes', 'zoeira', 'humor'], '🤣', ['Central dos Memes', 'Só Risada', 'Quinta Série', 'Fábrica de Memes'], ['Entrou triste, sai rindo.', 'O meme de hoje é o clássico de amanhã.'], ['Zoeira sim, humilhação não.']],
[['venda', 'vendas', 'loja', 'compra e venda', 'negocios', 'desapego', 'bazar'], '🛒', ['Feirão da Galera', 'Bora Negociar', 'Central de Vendas', 'Achados e Ofertas'], ['Compre, venda e troque com segurança.', 'Boa oferta aparece aqui primeiro.'], ['Anuncie com foto e preço.', 'Golpe é ban na hora.', 'Não repita o mesmo anúncio toda hora.']],
[['divulgacao', 'divulgar', 'parceria', 'parcerias', 'links'], '📢', ['Central de Divulgação', 'Divulga Aí', 'Vitrine de Links', 'Espalha a Notícia'], ['Mostre seu grupo, canal ou projeto pra mais gente.'], ['Divulgue no máximo uma vez a cada hora.', 'Links de golpe ou +18 são ban.']],
[['estudo', 'estudos', 'escola', 'faculdade', 'enem', 'concurso', 'sala'], '📚', ['Foco nos Estudos', 'Rumo à Aprovação', 'Nota Dez', 'Turma do Fundão'], ['Dúvida boa é dúvida perguntada.', 'Um ajuda o outro e todo mundo passa.'], ['Mantenha o foco nos estudos.', 'Pode perguntar, ninguém nasce sabendo.']],
[['musica', 'musicas', 'funk', 'rap', 'trap', 'sertanejo', 'pagode', 'rock', 'kpop', 'k-pop'], '🎵', ['Na Batida', 'Playlist da Galera', 'Aumenta o Som', 'Batida Perfeita'], ['Compartilhe o som que não sai da sua cabeça.'], ['Respeite o gosto musical dos outros.']],
[['filme', 'filmes', 'serie', 'series', 'cinema', 'netflix'], '🎬', ['Sessão Pipoca', 'Clube do Cinema', 'Maratona Sem Fim', 'Próximo Episódio'], ['Pega a pipoca e indica o próximo filme.'], ['Spoiler só com aviso antes.']],
[['familia', 'parentes'], '🏡', ['Família Unida', 'Nossa Família', 'Família Reunida', 'Casa Cheia'], ['Mesmo longe, sempre juntos.', 'Notícia boa, foto antiga e muito carinho.'], ['Confira a notícia antes de repassar.', 'Sem briga por política.']],
[['igreja', 'jesus', 'deus', 'biblia', 'gospel', 'evangelico', 'catolico', 'fe'], '🙏', ['Unidos pela Fé', 'Caminho da Luz', 'Família em Cristo', 'Firmes na Fé'], ['Um lugar de fé, oração e amizade.'], ['Respeite a fé de cada um.']],
[['academia', 'treino', 'maromba', 'fitness'], '💪', ['Tropa do Treino', 'Sem Desculpas', 'Foco no Shape', 'Hoje Tem Treino'], ['Um puxa o outro e ninguém falta ao treino.'], ['Não julgue o corpo de ninguém.', 'Proibido vender ou indicar anabolizante.']],
[['carro', 'carros', 'moto', 'motos', 'tuning', 'rebaixados'], '🏁', ['Garagem da Galera', 'Loucos por Motor', 'Pé na Estrada', 'Oficina da Resenha'], ['Aqui o assunto ronca alto.'], ['Não incentive racha ou direção perigosa.']],
[['bot', 'bots', 'programacao', 'dev', 'devs', 'codigo', 'tecnologia', 'termux'], '🤖', ['Laboratório Dev', 'Toca dos Devs', 'Código Aberto', 'Oficina de Bots'], ['Travou no código? Manda o erro que a gente ajuda.'], ['Pergunte mostrando o erro.', 'Nunca envie token ou senha no grupo.', 'Respeite os créditos de quem criou.']],
[['rpg', 'dnd', 'd&d', 'medieval', 'fantasia'], '🐉', ['Taverna do Dragão', 'Guilda dos Heróis', 'Mesa de RPG', 'Reino Perdido'], ['Role os dados e escreva sua lenda.'], ['Separe a fala do personagem da sua.', 'O mestre dá a palavra final.']],
[['terror', 'medo', 'halloween', 'sobrenatural', 'dark'], '👻', ['Meia-Noite', 'Casa Assombrada', 'Hora do Medo', 'Contos do Além'], ['Entre se tiver coragem.'], ['Nada de imagem real de violência.']],
[['trabalho', 'empresa', 'equipe', 'emprego', 'vagas'], '💼', ['Equipe em Ação', 'Time Focado', 'Central da Equipe', 'Mãos à Obra'], ['Recados, combinados e trabalho em equipe.'], ['Assuntos do trabalho em primeiro lugar.', 'Evite mensagens fora do horário.']],
[['receita', 'receitas', 'comida', 'culinaria', 'cozinha'], '🍳', ['Cozinha da Galera', 'Panela no Fogo', 'Receita Boa', 'Sabor e Resenha'], ['Traga sua receita e venha com fome.'], ['Mandou foto? Manda a receita junto.']],
[['pet', 'pets', 'cachorro', 'gato', 'gatos', 'cachorros', 'animais'], '🐾', ['Clube dos Pets', 'Patinhas Unidas', 'Meu Pet e Eu', 'Amigos de Patas'], ['Foto de bichinho é sempre bem-vinda.'], ['Maus-tratos não são aceitos aqui.']]
].map(([chaves, emoji, nomes, frases, regras]) => ({ chaves, emoji, nomes, frases, regras }))

const normalizar = texto => String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()

// O termo mais longo ganha: "free fire" antes de "jogos".
const acharTema = texto => {
const alvo = ` ${normalizar(texto).replace(/[^a-z0-9&\- ]/g, ' ').replace(/\s+/g, ' ').trim()} `
let melhor = null
for (const tema of TEMAS)
for (const chave of tema.chaves)
if (alvo.includes(` ${chave} `) && chave.length > (melhor?.tamanho || 0)) melhor = { tema, tamanho: chave.length }
return melhor?.tema || null
}

const PEQUENAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'com'])
const titulo = texto => texto.split(' ').map((palavra, i) => {
if (i && PEQUENAS.has(palavra.toLowerCase())) return palavra.toLowerCase()
const letras = Array.from(palavra)
return letras[0].toLocaleUpperCase('pt-BR') + letras.slice(1).join('')
}).join(' ')

// Tema que não está na lista também funciona, usando o próprio texto da pessoa.
const generico = texto => {
const nome = titulo(texto)
return {
emoji: '✨',
nomes: [`Mundo ${nome}`, `${nome} & Cia`, `Clube ${nome}`, `Resenha ${nome}`, `Espaço ${nome}`],
frases: [`Um lugar pra quem curte ${nome}.`, `Aqui o assunto é ${nome}, com respeito e boa conversa.`],
regras: [`Mantenha a conversa no clima de ${nome}.`]
}
}

const criarTexto = (texto, modo, { sorteio = Math.random, evitar = '' } = {}) => {
const tema = acharTema(texto) || generico(texto)
const escolher = lista => lista[Math.min(lista.length - 1, Math.floor(sorteio() * lista.length))]
const nomes = tema.nomes.map(nome => `${tema.emoji} ${nome}`)
const novos = nomes.filter(nome => nome !== evitar)
const nome = escolher(novos.length ? novos : nomes)
const frase = escolher(tema.frases)
const abertura = `${tema.emoji} Bem-vindo(a)! ${frase}`
if (modo === 'regras') {
const regras = ['Respeite todos os membros.', ...tema.regras, 'Sem spam, flood ou links sem permissão.', 'Nada de conteúdo +18, golpe ou preconceito.', 'Dúvida ou problema? Chame um admin.']
return { nome, descricao: `${abertura}\n\n📜 Regras do grupo:\n${regras.map((regra, i) => `${i + 1}. ${regra}`).join('\n')}\n\n⚠️ Quem não cumprir pode ser removido.` }
}
return { nome, descricao: `${abertura}\n\n💬 Participe das conversas\n🤝 Respeite todo mundo\n${tema.emoji} Convide quem combina com o grupo\n\nSinta-se em casa! 🧡` }
}

const arquivo = grupo => path.join(PASTA, `${String(grupo).replace(/[^\w@.-]/g, '')}.json`)
const ler = grupo => {
try {
const dados = JSON.parse(fs.readFileSync(arquivo(grupo), 'utf8'))
return dados?.original?.nome ? dados : null
}
catch {
return null
}
}
const salvar = (grupo, dados) => {
if (!dados) return fs.rmSync(arquivo(grupo), { force: true })
fs.mkdirSync(PASTA, { recursive: true })
const temporario = arquivo(grupo) + '.tmp'
fs.writeFileSync(temporario, JSON.stringify(dados, null, 2) + '\n')
fs.renameSync(temporario, arquivo(grupo))
}

const criar = ({ agora = Date.now, sorteio = Math.random } = {}) => {
const usos = new Map()
const ocupados = new Set()

const trocar = async (tokito, grupo, { nome, descricao }) => {
const feito = { nome: false, descricao: false }
try {
await tokito.groupUpdateSubject(grupo, nome)
feito.nome = true
}
catch (error) {
console.log('[TEMAGP] Nome não alterado:', error?.message || error)
}
try {
await tokito.groupUpdateDescription(grupo, descricao || undefined)
feito.descricao = true
}
catch (error) {
console.log('[TEMAGP] Descrição não alterada:', error?.message || error)
}
return feito
}

const exclusivo = async (grupo, tarefa) => {
if (ocupados.has(grupo)) return { erro: 'ocupado' }
ocupados.add(grupo)
try {
return await tarefa()
}
finally {
ocupados.delete(grupo)
}
}

const aplicar = ({ tokito, grupo, tema, modo }) => exclusivo(grupo, async () => {
const falta = ESPERA - (agora() - (usos.get(grupo) || 0))
if (falta > 0) return { erro: 'espera', segundos: Math.ceil(falta / 1000) }
// Sem conseguir guardar o que existe hoje, nada é trocado.
const atual = await tokito.groupMetadata(grupo).catch(() => null)
if (!atual?.subject) return { erro: 'metadata' }
const nomeAtual = String(atual.subject)
const descricaoAtual = String(atual.desc || '')
const antes = ler(grupo)
// Usar o comando várias vezes seguidas não perde o nome original do grupo.
const gerado = antes?.gerado && antes.gerado.nome === nomeAtual && antes.gerado.descricao.trim() === descricaoAtual.trim()
const novo = criarTexto(tema, modo, { sorteio, evitar: nomeAtual })
salvar(grupo, { original: gerado ? antes.original : { nome: nomeAtual, descricao: descricaoAtual }, gerado: novo })
const feito = await trocar(tokito, grupo, novo)
if (!feito.nome && !feito.descricao) {
salvar(grupo, antes)
return { erro: 'troca' }
}
usos.set(grupo, agora())
if (usos.size > 2000) usos.delete(usos.keys().next().value)
return { ok: true, ...novo, feito }
})

const voltar = ({ tokito, grupo }) => exclusivo(grupo, async () => {
const dados = ler(grupo)
if (!dados) return { erro: 'sem_historico' }
const feito = await trocar(tokito, grupo, dados.original)
if (!feito.nome || !feito.descricao) return { erro: 'troca' }
salvar(grupo, null)
return { ok: true, nome: dados.original.nome }
})

return { aplicar, voltar }
}

module.exports = { TEMAS, acharTema, criarTexto, criar, ...criar() }
