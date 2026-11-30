/* Tokito Bot V10 — agendamento de mensagens de grupo. Author: Dylan Modz */
const fs=require('node:fs')
const path=require('node:path')
const {randomUUID}=require('node:crypto')
const arquivo=path.join(__dirname,'..','database','sistemas','agenda-grupo.json')
const ler=()=>{try{const v=JSON.parse(fs.readFileSync(arquivo,'utf8'));return Array.isArray(v)?v:[]}catch(e){if(e.code==='ENOENT')return [];throw e}}
const salvar=lista=>{fs.mkdirSync(path.dirname(arquivo),{recursive:true});const tmp=arquivo+'.tmp';fs.writeFileSync(tmp,JSON.stringify(lista));fs.renameSync(tmp,arquivo)}
const formatar=ms=>new Date(ms).toLocaleString('pt-BR',{timeZone:'America/Fortaleza',dateStyle:'short',timeStyle:'short'})
function horario(texto,agora=Date.now()){
 const m=String(texto).trim().match(/^(?:(\d{2})\/(\d{2})\/(\d{4})\s+)?([01]\d|2[0-3]):([0-5]\d)$/)
 if(!m)return null
 const local=new Date(agora-10800000)
 const dia=m[1]?Number(m[1]):local.getUTCDate(),mes=m[2]?Number(m[2]):local.getUTCMonth()+1,ano=m[3]?Number(m[3]):local.getUTCFullYear()
 const localMs=Date.UTC(ano,mes-1,dia,Number(m[4]),Number(m[5]))
 const conferida=new Date(localMs)
 if(conferida.getUTCFullYear()!==ano||conferida.getUTCMonth()+1!==mes||conferida.getUTCDate()!==dia)return null
 let resultado=localMs+10800000
 if(!m[1]&&resultado<=agora)resultado+=86400000
 return resultado>agora?resultado:null
}
const grupoValido=id=>/^[\d-]+@g\.us$/.test(String(id||''))
async function executar(ctx){
 if(!ctx.isGroup||!grupoValido(ctx.from))return ctx.reply(ctx.mess.sogrupo())
 if(!ctx.isGroupAdmins&&!ctx.SoDono)return ctx.reply(ctx.mess.soadm())
 const q=String(ctx.q||'').trim(),grupo=ctx.from
 const itens=ler().filter(x=>x.grupo===grupo).sort((a,b)=>a.quando-b.quando)
 const titulo='AGENDAMENTO DO GRUPO'
 if(ctx.command==='delagenda'){
  const item=itens.find(x=>x.id===q)||(/^\d+$/.test(q)?itens[Number(q)-1]:null)
  if(!item)return ctx.reply(ctx.mess.padraoAviso({emoji:'⏰',titulo,descricao:'Agendamento não encontrado neste grupo.'}))
  salvar(ler().filter(x=>x.id!==item.id))
  return ctx.reply(ctx.mess.padraoSucesso({emoji:'⏰',titulo:'AGENDAMENTO REMOVIDO',descricao:item.texto}))
 }
 if(ctx.command==='agenda'||!q){
  return ctx.reply(ctx.mess.padraoLista({emoji:'⏰',titulo,itens:itens.map((x,i)=>'> '+(i+1)+'. '+formatar(x.quando)+' — '+x.texto),vazio:'Nenhum agendamento neste grupo.'}))
 }
 const i=q.indexOf('|'),quando=horario(i<0?'':q.slice(0,i)),texto=i<0?'':q.slice(i+1).trim()
 if(!quando||!texto||texto.length>1000)return ctx.reply(ctx.mess.padraoUso({emoji:'⏰',titulo:'AGENDAR',uso:ctx.prefix+'agendar 18:00 | texto',exemplos:[ctx.prefix+'agendar 25/12/2026 18:00 | Feliz Natal!'],descricao:'Horário de Brasília. Texto de até 1000 caracteres.'}))
 if(itens.length>=20)return ctx.reply(ctx.mess.padraoAviso({emoji:'⏰',titulo,descricao:'Limite de 20 agendamentos por grupo.'}))
 const item={id:randomUUID(),grupo,quando,texto}
 const lista=ler();lista.push(item);salvar(lista)
 return ctx.reply(ctx.mess.padraoSucesso({emoji:'⏰',titulo:'MENSAGEM AGENDADA',descricao:formatar(quando),detalhe:texto}))
}
let socket,intervalo,ocupado=false
async function processar(){
 if(!socket||ocupado)return
 ocupado=true
 try{
  const agora=Date.now()
  for(const item of ler().filter(x=>x.quando<=agora&&grupoValido(x.grupo)).slice(0,20)){
   // Remove antes do envio para não repetir uma publicação após reinício/ACK ambíguo.
   const atuais=ler()
   if(!atuais.some(x=>x.id===item.id))continue
   salvar(atuais.filter(x=>x.id!==item.id))
   if(agora-item.quando>24*3600000)continue
   try{await socket.sendMessage(item.grupo,{text:item.texto})}
   catch{console.warn('[AGENDA GRUPO] envio não confirmado; não será repetido automaticamente.')}
  }
 }catch(e){console.warn('[AGENDA GRUPO]',e?.code||'falha')}finally{ocupado=false}
}
function iniciar(sock){socket=sock;if(intervalo)return;intervalo=setInterval(()=>void processar(),10000);intervalo.unref?.()}
module.exports={executar,iniciar,horario}
