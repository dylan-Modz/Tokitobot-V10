'use strict'
const {createCipheriv,createHash,createHmac,timingSafeEqual}=require('crypto')
const MARK=Symbol.for('tokito.native.sound134');
const INSTALLED=Symbol.for('tokito.native.sound134.installed');
function fail(code){throw Object.assign(Error(code),{code})}
function varint(n){const out=[];do{out.push((n%128)|(n>=128?128:0));n=Math.floor(n/128)}while(n);return Buffer.from(out)}
function field(n,bytes){return Buffer.concat([varint(n*8+2),varint(bytes.length),Buffer.from(bytes)])}
function readField(bytes,wanted){
 let i=0;
 const read=()=>{let n=0;for(let k=0;k<10&&i<bytes.length;k++){const v=bytes[i++];n+=(v&127)*2**(7*k);if(!(v&128))return n}throw Error('varint')};
 while(i<bytes.length){const tag=read(),n=Math.floor(tag/8),wire=tag%8;
  if(wire===2){const len=read();if(!Number.isSafeInteger(len)||len<0||i+len>bytes.length)throw Error('length');const v=bytes.subarray(i,i+len);i+=len;if(n===wanted)return v}
  else if(wire===0){read()}else if(wire===1)i+=8;else if(wire===5)i+=4;else throw Error('wire');
 }
}
function installNativeEncoder(proto){
 const M=proto.Message;if(M[INSTALLED])return;
 const original=M.encode,decode=M.decode;
 M.encode=function(message,writer){
  if(!message?.[MARK])return original.call(this,message,writer);
  const {stickerMessage,...rest}=message;
  if(!stickerMessage?.audioMessage)fail('native_missing_audio');
  // The existing StickerMessage patch writes field 26. Add field 24 explicitly.
  const stickerBytes=Buffer.concat([Buffer.from(M.StickerMessage.encode(stickerMessage).finish()),varint(24*8),varint(0)]);
  return original.call(this,rest,writer).uint32(134*8+2).bytes(field(1,field(26,stickerBytes)));
 };
 M.decode=function(reader,length){
  const start=reader instanceof Uint8Array?0:reader?.pos;
  const result=decode.call(this,reader,length);
  try{
   const bytes=reader instanceof Uint8Array?reader:reader?.buf;
   const end=reader instanceof Uint8Array?(length??bytes.length):reader.pos;
   if(!bytes||!Number.isInteger(start)||end>bytes.length)return result;
   const wrapper=readField(bytes.subarray(start,end),134);
   if(wrapper){const inner=readField(wrapper,1),sticker=inner&&readField(inner,26);if(sticker){const value=M.StickerMessage.decode(sticker);if(value.audioMessage){result.stickerMessage=value;result[MARK]=true}}}
  }catch{}
  return result;
 };
 Object.defineProperty(M,INSTALLED,{value:true});
}
async function nativeSidecar(lib,ogg,audio){
 if(!audio?.mediaKey?.length||!audio.fileEncSha256?.length)fail('native_media_keys');
 const {iv,cipherKey,macKey}=await lib.getMediaKeys(Buffer.from(audio.mediaKey),'audio');
 const cipher=createCipheriv('aes-256-cbc',cipherKey,iv);
 const encrypted=Buffer.concat([cipher.update(ogg),cipher.final()]);
 const mac=createHmac('sha256',macKey).update(iv).update(encrypted).digest().subarray(0,10);
 const digest=createHash('sha256').update(encrypted).update(mac).digest();
 const expected=Buffer.from(audio.fileEncSha256);
 if(expected.length!==digest.length||!timingSafeEqual(digest,expected))fail('native_upload_hash');
 const chunks=[];for(let i=0;i<encrypted.length;i+=65536){const previous=i?encrypted.subarray(i-16,i):iv;chunks.push(createHmac('sha256',macKey).update(previous).update(encrypted.subarray(i,i+65536)).digest().subarray(0,10))}
 return Buffer.concat(chunks);
}
function markNative(message){message[MARK]=true;return message}
function validateNative(proto,message,audio){
 const bytes=proto.Message.encode(message).finish();
 const wrapper=readField(bytes,134),inner=wrapper&&readField(wrapper,1),sticker=inner&&readField(inner,26),sound=sticker&&readField(sticker,26);
 if(!sound||readField(bytes,26))fail('native_wrapper_invalid');
 const a=proto.Message.AudioMessage.decode(sound);
 for(const key of ['mediaKey','fileSha256','fileEncSha256','streamingSidecar'])if(!a[key]?.length||!Buffer.from(a[key]).equals(Buffer.from(audio[key])))fail('native_roundtrip_'+key);
 if(a.ptt||a.mimetype!=='audio/ogg; codecs=opus'||Number(a.seconds)!==Number(audio.seconds)||a.directPath!==audio.directPath||a.url!==audio.url)fail('native_audio_metadata');
 const restored=proto.Message.decode(bytes);
 if(!restored[MARK]||!restored.stickerMessage?.audioMessage)fail('native_retry_decode');
 const again=proto.Message.encode(restored).finish();if(!readField(again,134)||readField(again,26))fail('native_retry_encode');
}

module.exports={installNativeEncoder,nativeSidecar,markNative,validateNative}
