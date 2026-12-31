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

/*
* Decorações dos menus 
* Author: dylan Modz.
*/

const { version } = require('../../package.json')

exports.menu = ( NomeDoBot, sender, isCargo, isChVip, hora, prefix,  ownerName, stoneVersion
) => {
  return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🧊｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙿𝙰𝙸𝙽𝙴𝙻-𝙳𝙰-𝚃𝙾𝙺𝙸𝚃𝙾
├╾═╼･ﾟ𖤐ﾟ･｡❄️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📚｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑂𝑈𝑇𝑅𝑂𝑆-𝑀𝐸𝑁𝑈𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📖｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}menudown — músicas, vídeos e arquivos
┃࣪ ╎—̳͟͞͞ 🎮 ${prefix}menujogos — jogos e desafios
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}menubn — brincadeiras e rankings
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}menurpg — jornada, guildas, pets e Pokémon
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}menuff — recursos de Free Fire
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}menulogos — logos e efeitos de texto
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}menualt — efeitos de áudio e vídeo
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}menuadm — administração do grupo
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}menudono — configurações do dono
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐷𝑂𝑊𝑁𝐿𝑂𝐴𝐷𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}play música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playcall número/@pessoa música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playlist — playlists e rádio
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}play_audio música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playvideo música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playdoc música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}ytsearch pesquisa
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}tiktok link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}tiktok_audio link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}tiktok_foto link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}tiktok-gif link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}instagram link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}instagram_audio link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}facebook link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}twitter link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}kwai link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}pinterestvideo link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}deezer música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}soundcloud música
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}applemusic link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}spotify link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}mediafire link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}mega link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}gitclone link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}aptoide app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}happymod app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playstore app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}capcut link
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎚️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝐿𝑇𝐸𝑅𝐴𝐷𝑂𝑅𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🎚️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}videolento
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}videorapido
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}videocontrario
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}audiolento
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}audiorapido
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}speedup
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}slowed
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}grave
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}grave2
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}esquilo
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}estourar
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}bass
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}bass2
┃࣪ ╎—̳͟͞͞ 🎚️ ${prefix}vozmenino
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🧠｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐼𝑁𝑇𝐸𝐿𝐼𝐺𝐸̂𝑁𝐶𝐼𝐴-𝐴𝑅𝑇𝐼𝐹𝐼𝐶𝐼𝐴𝐿
├╾═╼･ﾟ𖤐ﾟ･｡🧠｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}gemini
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}gemini-pro
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}tokito-ia
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}openai
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}perplexity
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}iaaudio
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}geminitts
┃࣪ ╎—̳͟͞͞ 🧠 ${prefix}totext
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎭｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐹𝐼𝐺𝑈𝑅𝐼𝑁𝐻𝐴𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🎭｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}s
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}brat texto
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}bratvid texto
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}qc texto
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}take
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}roubar
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}toimg
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}togif
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rename nome|autor
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figperfil
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}packfig tema
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figpack criar Nome do Pack
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figaudio — áudio, imagem ou vídeo
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figreverse
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figvelocidade 2
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figvolume 150
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figsemaudio
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figaudio nome da música
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figaudio link do YouTube
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}verfigaudio
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figu 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuemoji 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuanime 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuengracada 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuriva 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuflork 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figucoreana 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figubebe 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figuanimais 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figudesenho 5
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}figurimuru 5
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📡｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐼𝑁𝐹𝑂𝑅𝑀𝐴𝐶̧𝑂̃𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📡｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}perfil
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}getperfil
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}getbio
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}getbanner
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}ping
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}criador
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}gitbot — conhecer o bot
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}site — Tokito APIs
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}stone — Stone WPP
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}idade 23/12/2007
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}clima cidade
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}totalcmd
┃࣪ ╎—̳͟͞͞ 📡 ${prefix}gerarlink
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}
exports.menuadm = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙰𝙳𝙼
├╾═╼･ﾟ𖤐ﾟ･｡⚙️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐺𝐸𝑅𝐸𝑁𝐶𝐼𝐴𝑅-𝐺𝑅𝑈𝑃𝑂
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}grupo a/f
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}fechargp 22:00
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}abrirgp 07:00
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}temagp tema
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}temagp regras tema
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}temagp voltar
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}horariogp
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}add 5511999999999
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}addai
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}addcargo Moderador
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}delcargo Moderador
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}listacargo
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}setcargo @usuario Moderador
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}tirarcargo @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}vercargo @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}permcargo Moderador adv 1
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}cargotempo @usuario Moderador 7d
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}ban @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}promover @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}promover2 @usuario 18:00/22:00
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}rebaixar @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}apagar 
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}limpar
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}linkgp 
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}permissoesbot
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}revelar
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}marcar mensagem
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}marcar2 mensagem
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}marcarwa mensagem
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}autoinativo 1/0/3d
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}listainativos
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}inatividade 7
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}agendar 18:00 | texto
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}agenda / delagenda ID
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}simih 1/0
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}totag mensagem
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}cita mensagem
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}status
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}modoparceria 1/0
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}parceria
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}addparceria @usuario 3
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}editarparceria @usuario 5
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}removerparceria @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}parcerias
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}minhaparceria
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝑂𝐷𝐸𝑅𝐴𝐶̧𝐴̃𝑂
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}adv @usuario motivo
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}deladv @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}advlist
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}mute @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}desmute @usuario
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}mutelist
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}blockcmd comando
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}unblockcmd comando
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}listblock
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}soadm 1/0
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🌸｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐵𝐸𝑀-𝑉𝐼𝑁𝐷𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🌸｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}bemvindo
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}bemvindo2
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}bemvindo3
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}bemvindo4
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}registrar 1/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}bemvindo5
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendabv texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendasaiu texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendabv2 texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendasaiu2 texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendabv3 texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}legendasaiu3 texto/0
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}stickerbv
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}stickersaiu
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}audiobv
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}audiosaiu
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}fundobv
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}fundobv2
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}fundosaiu
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}fundosaiu2
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}delfundos
┃࣪ ╎—̳͟͞͞ 🌸 ${prefix}infobemvindos
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝑁𝑇𝐼𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antifake 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiddd 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiroubo 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antinuke 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiinvisivel 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antinotas 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antipalavra 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}addpalavra palavra
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}delpalavra palavra
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}listapalavra
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkeasy 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkmedium 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkhard 1/0\n┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkconfig\n┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkpermitir site.com\n┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilinkbloquear site.com
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antipay 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antibot 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antivideo 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antifoto 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiporn 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antivisu 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antisticker 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiflood 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antifloodsticker 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}limitefig 5 30s
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}anticontato 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antilocalizacao 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antidocumento 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antiaudio 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antispam 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antistatus 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antistatusgp 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antimarcacao 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}anticanal 1/0
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🤖｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝐼𝑆𝑇𝐸𝑀𝐴𝑆-𝐴𝑈𝑇𝑂𝑀𝐴́𝑇𝐼𝐶𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🤖｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}ativar
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}autodl 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}autosticker 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}autostickeraudio 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}autortext 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}multiprefix 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}addprefix !
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}modojogos 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}modobn 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}modorpg 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}modocoins 1/0
┃࣪ ╎—̳͟͞͞ 🤖 ${prefix}modoia 1 texto/audio
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡👥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝑇𝐼𝑉𝐼𝐷𝐴𝐷𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡👥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}atividades
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}me
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}inativos 0
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}inativos 5
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡👤｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝑃𝑅𝑂𝑉𝐴𝐶̧𝐴̃𝑂
├╾═╼･ﾟ𖤐ﾟ･｡👤｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 👤 ${prefix}aprovacao 1/0
┃࣪ ╎—̳͟͞͞ 👤 ${prefix}autoaprovacao 1/0
┃࣪ ╎—̳͟͞͞ 👤 ${prefix}pedidos
┃࣪ ╎—̳͟͞͞ 👤 ${prefix}soli quantidade
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐿𝐼𝑆𝑇𝐴-𝑁𝐸𝐺𝑅𝐴-𝐸-𝐷𝐷𝐷
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}add-ddd 11
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}del-ddd 11
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}list-ddd
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}addlistanegra @usuario
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}dellistanegra @usuario
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}listanegra
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menudono = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡👑｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙳𝙾𝙽𝙾
├╾═╼･ﾟ𖤐ﾟ･｡💎｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡👑｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐶𝑂𝑁𝐹𝐼𝐺𝑈𝑅𝐴𝐶̧𝑂̃𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡👑｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}verificado
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}detector
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}nome-bot nome
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}nome-dono nome
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}numero-dono @usuario
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}dono1 @usuario
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}deldono número
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}donos
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}setprefix !
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fotomenu
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}rgfigaudio
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}delfigaudio
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fundoerro
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fundoprefix
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fotobot
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fotobanner
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}clonar @usuario
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}fundoping
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}anticall 1/0
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}callstatus — estado do VoIP
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}botoes 1/0
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}agendar data | texto
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}diagnostico
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}agenda
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}qrcontato
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}revogarqr confirmar
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}consultarqr link
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}infoempresa link
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}canaisseguidos
┃࣪ ╎—̳͟͞͞ 👑 ${prefix}reiniciar
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⚡｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝑌𝑆𝑇𝐸𝑀-𝑁𝑂-𝑃𝑅𝐸𝐹𝐼𝑋
├╾═╼･ﾟ𖤐ﾟ･｡⚡｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}rgcmd palavra comando
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}delcmd palavra
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}noprefix
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎭｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝑌𝑆𝑇𝐸𝑀-𝐹𝐼𝐺𝑈𝑅𝐼𝑁𝐻𝐴𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🎭｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rgfig comando
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}delfig
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}listafig
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rgreact
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}react 10
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}verreact
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}delreact
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rgtake nome|autor
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rntake nome|autor
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}take
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}roubar
┃࣪ ╎—̳͟͞͞ 🎭 ${prefix}rename nome|autor
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡💰｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝑌𝑆𝑇𝐸𝑀-𝐴𝐿𝑈𝐺𝑈𝐸𝐿
├╾═╼･ﾟ𖤐ﾟ･｡💰｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}modoaluguel 1/0
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}rgaluguel dias horas
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}savegp
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}delaluguel
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}lista-aluguel
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}veraluguel
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}infoplanos
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}planos
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}lojinha
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}pixaluguel
┃࣪ ╎—̳͟͞͞ 💰 ${prefix}pixcodigo
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔐｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝑌𝑆𝑇𝐸𝑀-𝑆𝑈𝐵-𝐵𝑂𝑇
├╾═╼･ﾟ𖤐ﾟ･｡🔐｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}sub
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}code
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}meu
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}subs
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}restartsub
┃࣪ ╎—̳͟͞͞ 🔐 ${prefix}delsub
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡👥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐺𝐸𝑅𝐸𝑁𝐶𝐼𝐴𝑅-𝐺𝑅𝑈𝑃𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡👥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}entrar link
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}sairgp
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}sairall
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}bangplit
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}bangp
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}unbangp
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}listagp
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}gruposemcomum @usuario
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}comunidadeinfo ID
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}votar opção
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}retirarvoto
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}respevento sim/não/talvez
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}linkdogp ID
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}envmsg número|texto
┃࣪ ╎—̳͟͞͞ 👥 ${prefix}transmitir texto
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔊｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴́𝑈𝐷𝐼𝑂-𝐷𝑂-𝑀𝐸𝑁𝑈
├╾═╼･ﾟ𖤐ﾟ･｡🔊｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔊 ${prefix}audio-menu
┃࣪ ╎—̳͟͞͞ 🔊 ${prefix}fundoaudio
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐵𝐿𝑂𝑄𝑈𝐸𝐼𝑂-𝐺𝐿𝑂𝐵𝐴𝐿
├╾═╼･ﾟ𖤐ﾟ･｡🚫｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}blockuser @usuario
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}unblockuser @usuario
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antipv 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}antipv2 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}visualizarmsg 1/0
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}autobang número
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}delautobang número
┃࣪ ╎—̳͟͞͞ 🚫 ${prefix}autobanglist
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡💎｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑉𝐼𝑃
├╾═╼･ﾟ𖤐ﾟ･｡💎｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}addvip @usuario/dias
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}delvip @usuario
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}viplist
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}addvipgp 30
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}delvipgp
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}vipgplist
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}limparvip
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}addcmdvip comando
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}delcmdvip comando
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}listcmdvip
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}pausacmd play 2h
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}liberacmd play
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}cmdtop
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}backupbot
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}listabackup
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}backupinfo ID
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}restaurarbot ID confirmar
┃࣪ ╎—̳͟͞͞ 💎 ${prefix}delbackup ID confirmar
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menudown = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙳𝙾𝚆𝙽𝙻𝙾𝙰𝙳𝚂
├╾═╼･ﾟ𖤐ﾟ･｡📥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑌𝑂𝑈𝑇𝑈𝐵𝐸
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}play música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}playcall número/@pessoa música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}playlist — playlists e rádio
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}play_audio música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}playvideo música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}playdoc música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}ytsearch pesquisa
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📲｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑅𝐸𝐷𝐸𝑆-𝑆𝑂𝐶𝐼𝐴𝐼𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📲｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}tiktok link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}tiktok_audio link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}tiktok_foto link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}tiktok-gif link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}instagram link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}instagram_audio link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}facebook link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}face_audio link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}twitter link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}twitter_audio link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}kwai link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}kwaiaudio link
┃࣪ ╎—̳͟͞͞ 📲 ${prefix}pinterestvideo link
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝑈́𝑆𝐼𝐶𝐴
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}deezer música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}soundcloud música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}soundcloudsearch música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}sound_audio música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}applemusic link
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}apple_audio link
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}spotify link
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}spotifysearch música
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}spotify_audio link
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}lyrics música
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝑃𝑃𝑆-𝐸-𝐴𝑅𝑄𝑈𝐼𝑉𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}mediafire link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}mega link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}gitclone link
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}aptoide app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}happymod app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}playstore app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}appstore app
┃࣪ ╎—̳͟͞͞ 📥 ${prefix}capcut link
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔎｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑃𝐸𝑆𝑄𝑈𝐼𝑆𝐴𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🔎｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}wikipedia pesquisa
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}noticias
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}brasileirao
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}robloxstalker usuário
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}anime pesquisa
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}manga pesquisa
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}filme nome
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}serie nome
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}wallpaper pesquisa (álbum)
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}pinterest pesquisa (álbum)
┃࣪ ╎—̳͟͞͞ 🔎 ${prefix}printsite link
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menujogos = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return [
'╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡',
'┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓',
'├╾═╼･ﾟ𖤐ﾟ･｡🎮｡･ﾟ𖤐ﾟ･╾═╼┤',
'├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙹𝙾𝙶𝙾𝚂',
'├╾═╼･ﾟ𖤐ﾟ･｡🕹️｡･ﾟ𖤐ﾟ･╾═╼┤',
'┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ' + NomeDoBot,
'┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ' + ownerName,
'┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @' + sender.split('@')[0],
'┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ' + isCargo,
'┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ' + isChVip,
'┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ' + hora,
'┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ' + version,
'┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ' + stoneVersion,
'┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛',
'╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡',
'',
'╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡',
'┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓',
'├╾═╼･ﾟ𖤐ﾟ･｡🎮｡･ﾟ𖤐ﾟ･╾═╼┤',
'├─ ⊹ 𖤐  𝐽𝑂𝐺𝑂𝑆',
'├╾═╼･ﾟ𖤐ﾟ･｡🎮｡･ﾟ𖤐ﾟ･╾═╼┤',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'jogodavelha @usuario',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'jogodavelha2',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'dama @usuario',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'dino',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'forca',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'cobrinha',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'memória',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'cacapalavras',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'adivinhe',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quiz',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'doulingo',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'anagrama',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quizanimais',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quizpokemon',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quizcalculadora',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quiztrivia',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quizgeografia',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'quizfilme',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'Akinator',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'mines',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'ppt pedra/papel/tesoura',
'┃࣪ ╎—̳͟͞͞ 🎮 ' + prefix + 'infojogos',
'┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛',
'╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡'
].join('\n')
}

exports.menubn = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion, isModobn) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🥀｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙱𝚁𝙸𝙽𝙲𝙰𝙳𝙴𝙸𝚁𝙰𝚂
├╾═╼･ﾟ𖤐ﾟ･｡🎲｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎉｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝐸𝑁𝑈-𝐵𝑁 ${isModobn ? '🟢' : '🔴'}
├╾═╼･ﾟ𖤐ﾟ･｡🎉｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}vab
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}eununca
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}vord verdade/desafio
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}chance pergunta
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}quando pergunta
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}mencionar corno
┃࣪ ╎—̳͟͞͞ 🎉 ${prefix}metadinha
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡💞｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐶𝐴𝑆𝐴𝐿-𝑊𝐸𝐵
├╾═╼･ﾟ𖤐ﾟ･｡💞｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}namorar @usuario
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}aceitar
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}recusar
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}cancelar
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}terminar
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}minhadupla
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}meunoivo
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}minhanoiva
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}casais
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}casar @usuario
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}meucasamento
┃࣪ ╎—̳͟͞͞ 💞 ${prefix}divorciar
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🤡｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝐸𝐷𝐼𝐷𝑂𝑅𝐸𝑆-𝐸-𝑍𝑂𝐸𝐼𝑅𝐴
├╾═╼･ﾟ𖤐ﾟ･｡🤡｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}lindo @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}linda @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}fiel @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}gay @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}feio @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}corno @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}vesgo @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}bebado @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}gado @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}gostoso @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}gostosa @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}sigma @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}fumar @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}beta @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}baiano @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}baiana @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}carioca @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}louco @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}louca @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}safada @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}safado @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}macaco @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}macaca @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}puta @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}nazista @usuario
┃࣪ ╎—̳͟͞͞ 🤡 ${prefix}dogolpe @usuario
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡✨｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐼𝑁𝑇𝐸𝑅𝐴𝑇𝐼𝑉𝑂
├╾═╼･ﾟ𖤐ﾟ･｡✨｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}beijo @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}abraco @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}tapa @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}chute @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}soco @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}matar @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}carinho @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}morder @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}tirarft @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}lavarlouca @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}comer @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}capinarlote @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}pgpeito @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}pgpau @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}sentar @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}pgbunda @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}leitada @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}boquete @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}cagar @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}surubao
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}casal @usuario
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}death @usuario
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🧮｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐶𝐴𝐿𝐶𝑈𝐿𝐴𝐷𝑂𝑅𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🧮｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🧮 ${prefix}obesidade 70/1.75
┃࣪ ╎—̳͟͞͞ 🧮 ${prefix}contardias 31/03/2024
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡📊｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑅𝐴𝑁𝐾'𝑆
├╾═╼･ﾟ𖤐ﾟ･｡📊｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankgay
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankgado
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankcorno
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankgostoso
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankgostosa
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranknazista
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankotaku
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankfumar
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankpau
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranksigma
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankbeta
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankbaiano
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankbaiana
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankcarioca
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranksafado
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranksafada
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranklouco
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}ranklouca
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankmacaco
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankmacaca
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankputa
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankcu
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankbct
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankfalido
┃࣪ ╎—̳͟͞͞ 📊 ${prefix}rankcasal
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menurpg = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⚔️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝚁𝙿𝙶
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⚔️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐽𝑂𝑅𝑁𝐴𝐷𝐴
├╾═╼･ﾟ𖤐ﾟ･｡⚔️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}jornada
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}classe
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}historia
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}descansarheroi
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}arsenal
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}forjar
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}equipar espada
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}level
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}ranklevel
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}patente
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}rankpatente
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}rank
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}addlevel
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}tirarlevel
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}addxp
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}tirarxp
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}blocklevel
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}unblocklevel
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}modorpg
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🗺️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝑉𝐸𝑁𝑇𝑈𝑅𝐴
├╾═╼･ﾟ𖤐ﾟ･｡🗺️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🗺️ ${prefix}aventura
┃࣪ ╎—̳͟͞͞ 🗺️ ${prefix}explorar
┃࣪ ╎—̳͟͞͞ 🗺️ ${prefix}historia
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⚔️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐷𝐸𝑆𝐴𝐹𝐼𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡⚔️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}torre
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}masmorra
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}boss
┃࣪ ╎—̳͟͞͞ ⚔️ ${prefix}raid @usuario
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐺𝑈𝐼𝐿𝐷𝐴𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🛡️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}guilda
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}criarguilda Nome
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}entrarguilda id
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}sairguilda
┃࣪ ╎—̳͟͞͞ 🛡️ ${prefix}rankguilda
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔮｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝐴𝐺𝐼𝐴
├╾═╼･ﾟ𖤐ﾟ･｡🔮｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}magia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}magoperfil
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}despertarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}classemagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}elementomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}manamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}grimoriomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}feiticosmagicos
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}aprendermagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}conjurarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}duelomagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}alquimiamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}familiarmagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}torremagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}bossmagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}aventuramagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}portalmagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}inventariomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}cristaismagicos
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}lojamagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}diariomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}rankmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}equiparmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}melhorarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}fundirmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}encantarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}invocarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}evoluirfamiliar
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}bestiamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}capturabestia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}artefatomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}equiparartefato
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}andarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}missaomagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}explorarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}masmorramagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}reinomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}guildamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}criarguildamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}entrarguildamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}sairguildamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}rankguildamagica
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}mercadomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}comprarmagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}vendermagia
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}leilaomagico
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}bauarcano
┃࣪ ╎—̳͟͞͞ 🔮 ${prefix}roletamagica
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⚡｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑃𝑂𝐾𝐸́𝑀𝑂𝑁
├╾═╼･ﾟ𖤐ﾟ･｡⚡｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}lojapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}verpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}pokedex
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}capturar pokeball
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}pokebolas
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}colecaopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}equipokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}batalhapokemon @usuario
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}evoluirpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}mapapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}explorarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}ginasiopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}campeaopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}pokemart
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}ovopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}raidpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}rankpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}comprarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}alimentarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}apelidopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}missaopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}venderpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}banhopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}passearpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}carinhopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}dormirpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}acordarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}diariopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}eventopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}realezapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}mercadopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}comprarcomidapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}inventariopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}lojararospokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}comprarbola
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}principalpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}soltarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}favoritarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}infopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}statuspokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}golpes
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}aprendergolpe
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}usartm
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}curarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}revivepokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}megaevoluirpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}dynamaxpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}terastalpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}tipospokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}viajarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}safaripokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}pescarpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}expedicaopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}insignias
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}elitefour
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}mochilapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}chocadeira
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}breedingpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}incensopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}lurepokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}trocapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}leilaopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}lancepokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}lendariopokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}dailypokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}streakpokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}conquistapokemon
┃࣪ ╎—̳͟͞͞ ⚡ ${prefix}titulopokemon
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🐾｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑃𝐸𝑇𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🐾｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}petshop
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}verpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}alimentarpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}comprarcomida racao
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}carinhopet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}banhopet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}passearpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}dormirpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}acordarpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}apelidopet nome
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}diariopet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}doarpet @usuario
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}venderpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}rankpets
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}comprarpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}mercadopet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}lojararos
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}petmissao
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}petconstruir
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}petrealeza
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}petbatalha
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}evoluirpet
┃࣪ ╎—̳͟͞͞ 🐾 ${prefix}eventopet
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🏙️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐶𝐼𝐷𝐴𝐷𝐸
├╾═╼･ﾟ𖤐ﾟ･｡🏙️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}cidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}perfilcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}empregoscidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}settrabalho
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}trabalhar
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}coletarsalario
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}banco
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}depositar valor
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}sacar valor
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}pixcidade 500 @usuario
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}lojacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}inventariocidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}mercadocidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}casascidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}veiculoscidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}empresascidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}assaltarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}corridacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}pescacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}casarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}rankcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}registrarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}doarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}compraritemcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}usaritemcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}restaurantecidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}descansarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}hospitalcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}comprarcasa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}vendercasa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}alugarcasa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}coletaraluguel
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}comprarveiculo
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}venderveiculo
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}abastecercidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}oficinacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}repararveiculo
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}comprarempresa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}venderempresa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}lucroempresa
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}fiancacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}apostacidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}venderpeixes
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}buscarcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}divorciocidade
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑁-𝐶𝑂𝐼𝑁𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}coins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}doarcoins 100 @usuario
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}trabalharcoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}roubarcoins @usuario
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}cassino 500
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}dadoapostado 4 500
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}slot 500
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}lojacoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}inventariocoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}rankcoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}modocoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}apostarcoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprarcerveja
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprarjob
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprarbomba
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprararma
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}pocao
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprarpocao
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}escudo
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}comprarescudo
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡⛏️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑀𝐼𝑁𝐸𝑅𝐴𝐶̧𝐴̃𝑂
├╾═╼･ﾟ𖤐ﾟ･｡⛏️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}minerar
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}minerios
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}venderminerios
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}picareta
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}lojapicareta
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}melhorarpicareta
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}minas
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}explorarmina
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}rankmineracao
┃࣪ ╎—̳͟͞͞ ⛏️ ${prefix}comprarpicareta
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menucoins = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡💰｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙲𝙾𝙸𝙽𝚂
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑁-𝐶𝑂𝐼𝑁𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}coins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}minerar
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}rankcoins
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}doarcoins 100 @usuario
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}modocoins 1/0
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🏙️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐶𝐼𝐷𝐴𝐷𝐸
├╾═╼･ﾟ𖤐ﾟ･｡🏙️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}registrarcidade nome
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}perfilcidade
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}trabalhar
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}depositar valor
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}sacar valor
┃࣪ ╎—̳͟͞͞ 🏙️ ${prefix}banco
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐺𝐸𝑅𝐸𝑁𝐶𝐼𝐴𝑅-𝐶𝑂𝐼𝑁𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🪙｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}addcoins @usuario valor
┃࣪ ╎—̳͟͞͞ 🪙 ${prefix}removecoins @usuario valor
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menuff = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙵𝚁𝙴𝙴-𝙵𝙸𝚁𝙴
├╾═╼･ﾟ𖤐ﾟ･｡🎮｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐿𝐼𝐾𝐸𝑆-𝐹𝐹
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}infoff UID
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}likes UID
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑆𝐴𝐿𝐴𝑆-𝐹𝐹
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}criarsala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}versala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}jogadoressala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}imagensala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}entrarsala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}expulsarsala UID
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}iniciarsala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}pararsala
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}statussalas
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙾𝙳𝙾-𝙵𝚁𝙴𝙴-𝙵𝙸𝚁𝙴
├╾═╼･ﾟ𖤐ﾟ･｡🔥｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}modofreefire 1/0
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}listsala 1x1 até 6x6
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}listsala cancelar
┃࣪ ╎—̳͟͞͞ 🔒 f — fechar o grupo
┃࣪ ╎—̳͟͞͞ 🔓 a — abrir o grupo
┃࣪ ╎—̳͟͞͞ 📢 m — marcar o grupo
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}xgp NOME
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}time NOME,NOME,NOME,NOME,NOME,NOME
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}nota
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}nota add TEXTO
┃࣪ ╎—̳͟͞͞ 🔥 ${prefix}nota del NÚMERO
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡✨｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝑅𝐸𝐴𝐶̧𝑂̃𝐸𝑆
├╾═╼･ﾟ𖤐ﾟ･｡✨｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}rgreacao 😻 | dylan
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}rmreacao dylan
┃࣪ ╎—̳͟͞͞ ✨ ${prefix}listareacao
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}
exports.menulogos = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎨｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙻𝙾𝙶𝙾𝚂
├╾═╼･ﾟ𖤐ﾟ･｡✨｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎨｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐿𝑂𝐺𝑂𝑆-1-𝑇𝐸𝑋𝑇𝑂
├╾═╼･ﾟ𖤐ﾟ･｡🎨｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}darkgreen texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}glitch texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}write texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}advancedglow texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}typography texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}pixelglitch texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}neonglitch texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}flag texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}flag3d texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}blackpink texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}glowing texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}underwater texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}cartoon texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}papercut texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}watercolor texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}gradient texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}galaxy texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}frozen texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}metal3d texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}naruto texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}amongus texto
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}comic3d texto
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎨｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐿𝑂𝐺𝑂𝑆-2-𝑇𝐸𝑋𝑇𝑂𝑆
├╾═╼･ﾟ𖤐ﾟ･｡🎨｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}pornhub texto1|texto2
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}deadpool texto1|texto2
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}thor texto1|texto2
┃࣪ ╎—̳͟͞͞ 🎨 ${prefix}captainamerica texto1|texto2
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}

exports.menualt = (NomeDoBot, sender, isCargo, isChVip, hora, prefix, ownerName, stoneVersion) => {
return `╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎚️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝙼𝙴𝙽𝚄-𝙰𝙻𝚃𝙴𝚁𝙰𝙳𝙾𝚁𝙴𝚂
├╾═╼･ﾟ𖤐ﾟ･｡🎬｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🤖 𝙱𝙾𝚃: ${NomeDoBot}
┃࣪ ╎—̳͟͞͞ 👑 𝙲𝚁𝙸𝙰𝙳𝙾𝚁: ${ownerName}
┃࣪ ╎—̳͟͞͞ 👤 𝚄𝚂𝚄Á𝚁𝙸𝙾: @${sender.split('@')[0]}
┃࣪ ╎—̳͟͞͞ 🛡️ 𝙲𝙰𝚁𝙶𝙾: ${isCargo}
┃࣪ ╎—̳͟͞͞ 💎 𝚅𝙸𝙿: ${isChVip}
┃࣪ ╎—̳͟͞͞ ⏰ 𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ╎—̳͟͞͞ 🧊 𝚅𝙴𝚁𝚂𝙰̃𝙾: ${version}
┃࣪ ╎—̳͟͞͞ 📦 𝚂𝚃𝙾𝙽𝙴-𝚆𝙿𝙿: ${stoneVersion}
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎞️｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝐿𝑇𝐸𝑅𝐴𝐷𝑂𝑅𝐸𝑆-𝐷𝐸-𝑉𝐼́𝐷𝐸𝑂
├╾═╼･ﾟ𖤐ﾟ･｡🎞️｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎞️ ${prefix}videolento
┃࣪ ╎—̳͟͞͞ 🎞️ ${prefix}videorapido
┃࣪ ╎—̳͟͞͞ 🎞️ ${prefix}videocontrario
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡

╭─ ͡┄┄───────ׅ─ׅ─ׅ──ׂ─ׅ──────⟡
┃ ┏☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┓
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
├─ ⊹ 𖤐  𝐴𝐿𝑇𝐸𝑅𝐴𝐷𝑂𝑅𝐸𝑆-𝐷𝐸-𝐴́𝑈𝐷𝐼𝑂
├╾═╼･ﾟ𖤐ﾟ･｡🎧｡･ﾟ𖤐ﾟ･╾═╼┤
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}audiolento
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}audiorapido
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}speedup
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}slowed
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}grave
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}grave2
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}esquilo
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}estourar
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}bass
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}bass2
┃࣪ ╎—̳͟͞͞ 🎧 ${prefix}vozmenino
┃ ┗☆∻∹⋰ ★∻∹⋰ ☆∻∹⋰ ★∻∹⋰┛
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ───⟡`
}
