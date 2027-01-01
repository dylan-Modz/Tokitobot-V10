N=$PWD; git worktree add -q /tmp/old origin/main 2>/dev/null || { git fetch -q origin main; git worktree add -q /tmp/old FETCH_HEAD; }
git worktree add -q /tmp/new HEAD~1
ver(){ node -p "require('$1/node_modules/@stone-wpp/ofc/package.json').version"; }
cd /tmp/old && node DADOS_TOKITO/database/lib/deps.js --install >/tmp/i.log 2>&1; echo "T1 antiga instalada: $(ver /tmp/old) codigo $?"
aplica(){ node - "$1" <<'X'
const fs=require('fs'),c=require('crypto'),d=process.argv[2];const u=JSON.parse(fs.readFileSync('/tmp/new/DADOS_TOKITO/INFO_DADOS/update.json'));
for(const f of u.files){const b=fs.readFileSync('/tmp/new/'+f.path);if(c.createHash('sha256').update(b).digest('hex')!==f.sha256)throw Error('hash '+f.path);fs.writeFileSync(d+'/'+f.path,b)}
fs.writeFileSync(d+'/DADOS_TOKITO/INFO_DADOS/update.json',JSON.stringify(u,null,2));console.log('T2 arquivos aplicados',u.files.length)
X
}
cp -a /tmp/old /tmp/cai; cp -a /tmp/old /tmp/novo; aplica /tmp/cai; aplica /tmp/novo
mkdir -p /tmp/fake; printf '#!/bin/sh\necho npm quebrado; exit 1\n' > /tmp/fake/npm; chmod +x /tmp/fake/npm
cd /tmp/cai; PATH=/tmp/fake:$PATH node DADOS_TOKITO/database/lib/deps.js --install; echo "T3 sem internet: codigo $? Stone $(ver /tmp/cai)"
PATH=/tmp/fake:$PATH node -e "require('./DADOS_TOKITO/database/lib/deps.js').garantirStone();console.log('T3 carrega',typeof require('@stone-wpp/ofc').default)"
cd /tmp/novo; S=$(date +%s); node -e "require('./DADOS_TOKITO/database/lib/deps.js').garantirStone()" >/tmp/u.log 2>&1; echo "T4 atualizada: $(ver /tmp/novo) em $(( $(date +%s)-S ))s"; grep -iE "error" /tmp/u.log | head
node DADOS_TOKITO/database/lib/deps.js; echo "T5 verificador: codigo $?"
S=$(date +%s%N); node -e "require('./DADOS_TOKITO/database/lib/deps.js').garantirStone()"; echo "T5 segunda vez $(( ($(date +%s%N)-S)/1000000 ))ms"
cat > /tmp/carrega.js <<'X'
const {execFileSync,spawnSync}=require('child_process'),r=process.argv[2];const fs=execFileSync('grep',['-rl','@stone-wpp/ofc','--include=*.js',r+'/DADOS_TOKITO'],{encoding:'utf8'}).trim().split('\n').filter(f=>!/connect\.js|detector\.js|deps\.js/.test(f));
let ok=0;for(const f of fs){const p=spawnSync(process.execPath,['-e',`require(${JSON.stringify(f)});process.exit(0)`],{cwd:r,encoding:'utf8',timeout:40000});if(p.status===0)ok++;else console.log('  NAO',f.replace(r,''),(p.stderr||'').split('\n').find(l=>/Error/.test(l)))}
console.log('carregaram',ok,'de',fs.length)
X
echo "T6 antiga:"; node /tmp/carrega.js /tmp/old; echo "T6 nova:"; node /tmp/carrega.js /tmp/novo
cat > /tmp/msg.js <<'X'
const r=process.argv[2];const s=require(r+'/node_modules/@stone-wpp/ofc');const J='120363000000000001@g.us';
(async()=>{const up=async()=>({mediaUrl:'https://x/a',directPath:'/a'});const {execFileSync:x}=require('child_process');
x('ffmpeg',['-loglevel','error','-y','-f','lavfi','-i','testsrc=size=300x300','-frames:v','1','/tmp/a.jpg']);x('ffmpeg',['-loglevel','error','-y','-i','/tmp/a.jpg','/tmp/a.webp']);x('ffmpeg',['-loglevel','error','-y','-f','lavfi','-i','sine=d=1','-c:a','libopus','/tmp/a.ogg']);x('ffmpeg',['-loglevel','error','-y','-f','lavfi','-i','testsrc=size=128x128:d=1','-pix_fmt','yuv420p','/tmp/a.mp4']);
const fs=require('fs');const q={key:{remoteJid:J,id:'A',participant:'551@s.whatsapp.net'},message:{conversation:'oi'}};
const T={texto:{text:'oi @551',mentions:['551@s.whatsapp.net']},imagem:{image:fs.readFileSync('/tmp/a.jpg'),caption:'x'},video:{video:fs.readFileSync('/tmp/a.mp4'),gifPlayback:true},audio:{audio:fs.readFileSync('/tmp/a.ogg'),mimetype:'audio/ogg; codecs=opus',ptt:true},figurinha:{sticker:fs.readFileSync('/tmp/a.webp')},documento:{document:Buffer.from('a'),mimetype:'text/plain',fileName:'a.txt'},enquete:{poll:{name:'q',values:['a','b'],selectableCount:1}},reacao:{react:{text:'x',key:q.key}},apagar:{delete:q.key},editar:{text:'b',edit:q.key},contato:{contacts:{displayName:'a',contacts:[{vcard:'BEGIN:VCARD\nEND:VCARD'}]}},local:{location:{degreesLatitude:1,degreesLongitude:2}},botoes:{text:'a',footer:'b',buttons:[{buttonId:'1',buttonText:{displayText:'x'},type:1}]},lista:{text:'a',buttonText:'b',title:'t',sections:[{title:'s',rows:[{title:'r',rowId:'1'}]}]},todos:{text:'x',mentionAll:true}};
const o={};for(const[k,v]of Object.entries(T)){try{const m=await s.generateWAMessage(J,v,{userJid:'5500@s.whatsapp.net',upload:up,quoted:['reacao','apagar','editar'].includes(k)?undefined:q,logger:undefined,backgroundColor:'#000000'});s.proto.Message.decode(s.proto.Message.encode(m.message).finish());const t=JSON.stringify(s.proto.Message.toObject(m.message,{enums:String}),(a,b)=>['mediaKey','fileEncSha256','messageSecret','mediaKeyTimestamp','timestampMs','waveform','jpegThumbnail','senderTimestampMs','fileSha256'].includes(a)?'*':b);o[k]=t}catch(e){o[k]='ERRO '+e.message}}
fs.writeFileSync(process.argv[3],JSON.stringify(o));console.log(Object.entries(o).filter(([,v])=>v.startsWith('ERRO')).map(x=>x.join(' ')).join('\n')||'sem erro em '+Object.keys(o).length);process.exit(0)})()
X
echo "T7 antiga:"; node /tmp/msg.js /tmp/old /tmp/m1; echo "T7 nova:"; node /tmp/msg.js /tmp/novo /tmp/m2
node -e "const a=require('fs').readFileSync('/tmp/m1','utf8'),b=require('fs').readFileSync('/tmp/m2','utf8');const A=JSON.parse(a),B=JSON.parse(b);for(const k in A)if(A[k]!==B[k])console.log('T7 DIFERENTE',k,'\n A',A[k].slice(0,500),'\n B',B[k].slice(0,500));console.log('T7 comparado')"
for d in old novo; do cd /tmp/$d; echo "T8 inicio $d:"; timeout 40 node tokito.js </dev/null 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -v "^\s*$" | tail -15 | cut -c1-200; done
