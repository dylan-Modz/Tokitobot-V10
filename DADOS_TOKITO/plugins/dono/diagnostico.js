/* Tokito Bot V10 — diagnóstico real e não destrutivo. */
'use strict'
const dylan=require('../../database/lib/comandos')
const fs=require('fs'),path=require('path'),{execFile}=require('child_process')
const ffmpeg=()=>new Promise(resolve=>execFile(process.env.FFMPEG_PATH||'ffmpeg',['-version'],{timeout:4000,maxBuffer:128*1024},e=>resolve(!e)))
dylan.setCommand({nome:'diagnostico',comandos:['diagnostico'],categoria:'dono',info:{descricao:'Verifica conexão, conversor e acesso à API.',uso:'diagnostico',permissao:'Dono'},async executar(ctx){
 if(!ctx.SoDono)return ctx.reply(ctx.mess.onlyOwner())
 const api=async()=>{try{const u=new URL(ctx.API_URL||'https://tokito-apis.com.br');if(u.protocol!=='https:')return 'Não testada';const r=await fetch(u.origin,{signal:AbortSignal.timeout(5000),redirect:'manual'});return 'HTTP '+r.status}catch{return 'Sem resposta'}}
 const [a,f]=await Promise.all([api(),ffmpeg()]);let db=false;try{fs.accessSync(path.join(__dirname,'../../database'),fs.constants.R_OK|fs.constants.W_OK);db=true}catch{}
 return ctx.reply('- ⚙️ \x60𝙳𝙸𝙰𝙶𝙽Ó𝚂𝚃𝙸𝙲𝙾 𝙳𝙾 𝚂𝙸𝚂𝚃𝙴𝙼𝙰\x60\n\n> 🧊 ׄ ( WhatsApp: '+(ctx.tokito?.user?.id?'Sessão identificada':'Indisponível')+' )\n> 🧊 ׄ ( API: '+a+' )\n> 🧊 ׄ ( FFmpeg: '+(f?'Disponível':'Indisponível')+' )\n> 🧊 ׄ ( Pasta de dados: '+(db?'Acessível':'Indisponível')+' )\n> 🧊 ׄ ( Downloads: não testados individualmente )')
}})
