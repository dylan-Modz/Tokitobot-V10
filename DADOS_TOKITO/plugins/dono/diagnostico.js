'use strict'
const dylan=require('../../database/lib/comandos')
const {execFile}=require('node:child_process')
const {promisify}=require('node:util')
const fs=require('node:fs/promises')
const path=require('node:path')
const axios=require('axios')
const stoneInteracoes=require('../../sistemas/stone-interacoes')
const exec=promisify(execFile)
dylan.setCommand({nome:'diagnostico',comandos:['diagnostico','sincronizacao'],categoria:'dono',info:{descricao:'Verifica recursos locais e alcance da API.',uso:'diagnostico',permissao:'Dono'},async executar(ctx){
 if(!ctx.SoDono)return ctx.reply(ctx.mess.onlyOwner())
 const safe=async fn=>{try{return await fn()}catch{return '🔴 Indisponível'}}
 const [ff,db,api]=await Promise.all([
  safe(async()=>{await exec(process.env.FFMPEG_PATH||'ffmpeg',['-version'],{timeout:3000,maxBuffer:256*1024});return '🟢 Disponível'}),
  safe(async()=>{await fs.access(path.join(__dirname,'..','..','database','sistemas'),require('node:fs').constants.R_OK|require('node:fs').constants.W_OK);return '🟢 Leitura e escrita disponíveis'}),
  safe(async()=>{const cfg=require('../../INFO_DADOS/config-all.json');const u=new URL(cfg.API_URL);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error('URL inválida');u.search='';u.hash='';const r=await axios.get(u.href,{timeout:4000,maxRedirects:0,maxContentLength:64*1024,validateStatus:()=>true});return (r.status<500?'🟢 Respondeu':'🟠 Falha do servidor')+' (HTTP '+r.status+')'})
 ])
 const sessao=ctx.tokito?.user?.id?'🟢 Sessão identificada':'🔴 Sem sessão identificada'
 const pacote=require('../../../package.json')
 const sync=stoneInteracoes.diagnostico(ctx.tokito)
 const fase=sync.fases.map(f=>'Fase '+f.syncType+': '+({syncing:'Sincronizando',complete:'Concluída',paused:'Pausada'}[f.status]||'Não informado')+(Number.isFinite(f.progress)?' ('+f.progress+'%)':'')).join('; ')
 const offline=sync.offline ? (sync.offline.count==null?'Prévia recebida; quantidade não informada':sync.offline.count+' itens informados pelo servidor') : 'Nenhuma prévia recebida nesta sessão'
 const titulo='- ⚙️ '+String.fromCharCode(96)+'𝙳𝙸𝙰𝙶𝙽Ó𝚂𝚃𝙸𝙲𝙾 𝙳𝙾 𝚂𝙸𝚂𝚃𝙴𝙼𝙰'+String.fromCharCode(96)
 return ctx.reply(titulo+'\n\n'+[
  'Versão: '+pacote.version,'WhatsApp: '+sessao,'API: '+api,'FFmpeg: '+ff,'Banco de dados (arquivos): '+db,'RAM: '+Math.round(process.memoryUsage().rss/1024/1024)+' MB','Histórico: '+(fase||'Nenhuma fase observada (histórico completo desativado)'),'Offline: '+offline,'Downloads: não testados individualmente','Figurinhas: reprodução não testada'
 ].map(t=>'> 🧊 ׄ ( '+t+' )').join('\n'))
}})
