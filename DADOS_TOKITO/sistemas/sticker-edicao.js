'use strict'
// Edição de WebP: preserva EXIF, dimensões e quadros quando não precisa recomprimir.
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads')
const MAX = 1024 * 1024
function ler(bytes) {
 if (!Buffer.isBuffer(bytes) || bytes.length < 30 || bytes.length > MAX || bytes.toString('ascii',0,4)!=='RIFF' || bytes.toString('ascii',8,12)!=='WEBP' || bytes.readUInt32LE(4)!==bytes.length-8) throw Error('WebP inválido.')
 const chunks=[];let width=0,height=0
 for(let p=12;p<bytes.length;){
  if(p+8>bytes.length)throw Error('WebP truncado.')
  const n=bytes.readUInt32LE(p+4),end=p+8+n+(n&1),tag=bytes.toString('ascii',p,p+4)
  if(end>bytes.length)throw Error('WebP truncado.')
  const raw=Buffer.from(bytes.subarray(p,end));chunks.push({tag,raw})
  if(tag==='VP8X'&&n===10){width=raw.readUIntLE(12,3)+1;height=raw.readUIntLE(15,3)+1}
  p=end
 }
 const frames=chunks.filter(c=>c.tag==='ANMF')
 if(!frames.length||!width||!height||width>512||height>512||frames.length>180)throw Error('Marque uma figurinha animada de até 180 quadros.')
 for(const f of frames){if(f.raw.length<24)throw Error('Quadro inválido.');const x=f.raw.readUIntLE(8,3)*2,y=f.raw.readUIntLE(11,3)*2,w=f.raw.readUIntLE(14,3)+1,h=f.raw.readUIntLE(17,3)+1;if(x+w>width||y+h>height)throw Error('Quadro fora da imagem.')}
 return {chunks,frames,width,height}
}
function montar(chunks) {
 const body=Buffer.concat([Buffer.from('WEBP'),...chunks.map(c=>c.raw)])
 const header=Buffer.alloc(8);header.write('RIFF');header.writeUInt32LE(body.length,4)
 const out=Buffer.concat([header,body]);if(out.length>MAX)throw Error('A figurinha editada ultrapassou 1 MB.')
 return out
}
function velocidade(bytes,fator) {
 if(!Number.isFinite(fator)||fator<0.5||fator>3)throw Error('Informe uma velocidade entre 0,5 e 3.')
 const {chunks,frames}=ler(bytes);let total=0
 for(const f of frames){const ms=Math.max(20,Math.round(Math.max(20,f.raw.readUIntLE(20,3))/fator));total+=ms;f.raw.writeUIntLE(ms,20,3)}
 if(total>9900)throw Error('A animação resultante ultrapassa 9,9 segundos.')
 return montar(chunks)
}
function reversaoRapida(bytes) {
 const {chunks,frames,width,height}=ler(bytes)
 const independente=frames.every(({raw:r})=>r.readUIntLE(8,3)===0&&r.readUIntLE(11,3)===0&&r.readUIntLE(14,3)+1===width&&r.readUIntLE(17,3)+1===height&&(r[23]&2)!==0)
 if(!independente)return null
 const inversos=[...frames].reverse();let i=0
 return montar(chunks.map(c=>c.tag==='ANMF'?inversos[i++]:c))
}
async function reversaoCompleta(bytes) {
 const rapido=reversaoRapida(bytes);if(rapido)return rapido
 const {Image}=require('node-webpmux')
 await Image.initLib()
 const img=new Image();await img.load(bytes)
 const {width:w,height:h}=img
 const canvas=Buffer.alloc(w*h*4),bg=img.anim.bgColor||[0,0,0,0]
 function preencher(x,y,fw,fh){for(let j=y;j<y+fh;j++)for(let i=x;i<x+fw;i++){const p=(j*w+i)*4;for(let k=0;k<4;k++)canvas[p+k]=bg[k]}}
 preencher(0,0,w,h)
 const frames=[]
 for(let n=0;n<img.frames.length;n++){
  const f=img.frames[n],data=Buffer.from(await img.getFrameData(n))
  // WebP stores x/y offsets divided by two; library returns actual pixels.
  if(data.length!==f.width*f.height*4||f.x+f.width>w||f.y+f.height>h)throw Error('Quadro incompatível.')
  for(let y=0;y<f.height;y++)for(let x=0;x<f.width;x++){
   const a=(y*f.width+x)*4,b=((y+f.y)*w+x+f.x)*4
   if(!f.blend||data[a+3]===255){data.copy(canvas,b,a,a+4);continue}
   const sa=data[a+3]/255,da=canvas[b+3]/255,alpha=sa+da*(1-sa)
   if(alpha===0){canvas.fill(0,b,b+4);continue}
   for(let k=0;k<3;k++)canvas[b+k]=Math.round((data[a+k]*sa+canvas[b+k]*da*(1-sa))/alpha)
   canvas[b+3]=Math.round(alpha*255)
  }
  const frame=await Image.getEmptyImage(true)
  const status=await frame.setImageData(canvas,{width:w,height:h,quality:35,method:1})
  if(status!==0)throw Error('Não foi possível recompor o quadro.')
  frames.push(await Image.generateFrame({img:frame,x:0,y:0,delay:Math.max(20,f.delay),blend:false,dispose:false}))
  if(f.dispose)preencher(f.x,f.y,f.width,f.height)
 }
 const out=await img.save(null,{frames:frames.reverse(),width:w,height:h,exif:img.exif||false,iccp:img.iccp||false,xmp:img.xmp||false,bgColor:bg,loops:img.anim.loops})
 if(!Buffer.isBuffer(out)||out.length>MAX)throw Error('A figurinha invertida ultrapassou 1 MB.')
 return out
}
function inverter(bytes){
 const direto=reversaoRapida(bytes);if(direto)return Promise.resolve(direto)
 return new Promise((resolve,reject)=>{
  const worker=new Worker(__filename,{workerData:{bytes}})
  let done=false
  const finish=(err,result)=>{if(done)return;done=true;clearTimeout(timer);void worker.terminate();err?reject(err):resolve(Buffer.from(result))}
  const timer=setTimeout(()=>finish(Error('Tempo limite de edição atingido.')),45000)
  worker.once('message',m=>m.error?finish(Error(m.error)):finish(null,m.bytes))
  worker.once('error',finish)
  worker.once('exit',()=>finish(Error('Edição interrompida.')))
 })
}
if(!isMainThread&&parentPort)reversaoCompleta(Buffer.from(workerData.bytes)).then(bytes=>parentPort.postMessage({bytes}),e=>parentPort.postMessage({error:e.message}))
module.exports={ler,velocidade,inverter,reversaoRapida}
