/* Tokito Bot V10 — consulta por dias de inatividade, sem remover membros. */
'use strict'
const dylan=require('../../database/lib/comandos')
dylan.setCommand({nome:'inatividade',comandos:['inatividade'],categoria:'admin',info:{descricao:'Consulta a última atividade registrada.',uso:'inatividade 7',permissao:'ADM'},async executar(ctx){
 if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 const q=String(ctx.q||'7').trim(),dias=Number(q)
 if(!/^\d+$/.test(q)||dias<1||dias>365)return ctx.reply(ctx.mess.padraoUso({emoji:'👥',titulo:'INATIVIDADE',uso:ctx.prefix+'inatividade 7',descricao:'Informe de 1 a 365 dias.'}))
 const mapa=ctx.dataGp?.[0]?.atividades||{},agora=Date.now(),limite=dias*86400000
 let desconhecidos=0
 const lista=[],vistos=new Set()
 for(const m of ctx.groupMembers||[]){
  const jid=ctx.nJid(m?.phoneNumber||m?.participantAlt||m?.jid||m?.id||m?.participant||m)
  if(!jid||vistos.has(jid))continue;vistos.add(jid)
  const ultima=Number(mapa[jid]?.ultima||0)
  if(!ultima||ultima>agora){desconhecidos++;continue}
  if(agora-ultima>=limite)lista.push({jid,dias:Math.floor((agora-ultima)/86400000)})
 }
 lista.sort((a,b)=>b.dias-a.dias)
 const itens=lista.slice(0,50)
 const texto='- 👥 \x60𝙼𝙴𝙼𝙱𝚁𝙾𝚂 𝙸𝙽𝙰𝚃𝙸𝚅𝙾𝚂\x60\n\n> 🧊 ׄ ( ᴘᴇʀɪ́ᴏᴅᴏ: '+dias+' dias )\n> 🧊 ׄ ( ᴛᴏᴛᴀʟ: '+lista.length+' )\n> 🧊 ׄ ( Sem registro: '+desconhecidos+' )\n\n'+(itens.map((x,i)=>'> 👤 '+(i+1)+' — @'+x.jid.split('@')[0]+' ('+x.dias+' dias)').join('\n')||'> Nenhum membro com inatividade comprovada.')+(lista.length>50?'\n> Exibindo os 50 primeiros.':'')
 return ctx.reply(texto,itens.map(x=>x.jid))
}})
