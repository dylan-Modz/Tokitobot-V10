'use strict'
const dylan=require('../../database/lib/comandos')
dylan.setCommand({nome:'inatividade',comandos:['inatividade'],categoria:'admin',info:{descricao:'Consulta membros sem atividade registrada há N dias.',uso:'inatividade 7',permissao:'ADM'},async executar(ctx){
 if(!ctx.isGroup)return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 const dias=Number(String(ctx.q||'7').trim())
 if(!Number.isInteger(dias)||dias<1||dias>365)return ctx.reply(ctx.mess.padraoUso({emoji:'👥',titulo:'MEMBROS INATIVOS',uso:ctx.prefix+'inatividade 7',descricao:'Informe de 1 a 365 dias.'}))
 const mapa=ctx.dataGp?.[0]?.atividades||{},agora=Date.now(),limite=agora-dias*86400000
 const norm=j=>String(j||'').replace(/:\d+@/,'@').replace(/@c\.us$/,'@s.whatsapp.net')
 const atividade=new Map(Object.entries(mapa).map(([j,v])=>[norm(j),Number(v?.ultima||0)]))
 const ids=new Set(),inativos=[];let desconhecidos=0
 for(const membro of ctx.groupMembers||[]){
  const aliases=[membro?.phoneNumber,membro?.jid,membro?.id,membro?.participant,membro?.lid,membro?.participantAlt,typeof membro==='string'?membro:null].map(norm).filter(j=>/^\d+@(s\.whatsapp\.net|lid)$/.test(j))
  if(!aliases.length||aliases.some(j=>ids.has(j)))continue
  aliases.forEach(j=>ids.add(j))
  if(aliases.some(j=>[ctx.tokito?.user?.id,ctx.tokito?.user?.lid].map(norm).includes(j)))continue
  const ultima=Math.max(0,...aliases.map(j=>atividade.get(j)||0))
  if(!ultima){desconhecidos++;continue}
  if(ultima<=limite)inativos.push({j:aliases[0],ultima})
 }
 inativos.sort((a,b)=>a.ultima-b.ultima)
 const linha=(v,i)=>'> 👤 '+String(i+1).padStart(2,'0')+' — @'+v.j.split('@')[0]+' ('+Math.floor((agora-v.ultima)/86400000)+' dias)'
 const cab='- 👥 '+String.fromCharCode(96)+'𝙼𝙴𝙼𝙱𝚁𝙾𝚂 𝙸𝙽𝙰𝚃𝙸𝚅𝙾𝚂'+String.fromCharCode(96)+'\n\n> 🧊 ׄ ( ᴘᴇʀɪ́ᴏᴅᴏ: '+dias+' dias )\n> 🧊 ׄ ( ᴛᴏᴛᴀʟ: '+inativos.length+' membros )\n> 🧊 ׄ ( Sem histórico registrado: '+desconhecidos+' )'
 const selecionados=inativos.slice(0,100)
 if(!selecionados.length)return ctx.reply(cab+'\n\n> 🧊 ׄ ( Nenhum membro com inatividade comprovada. )')
 for(let i=0;i<selecionados.length;i+=20){const parte=selecionados.slice(i,i+20);await ctx.reply(cab+'\n\n'+parte.map((v,j)=>linha(v,i+j)).join('\n')+(inativos.length>100?'\n> ℹ️ Exibindo os 100 mais inativos.':''),parte.map(v=>v.j))}
}})
