'use strict';
const $=id=>document.getElementById(id),repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rhythms=[
['Nîm Sofyan',4,'DT'],['Semâî',4,'DTT'],['Sofyan',4,'D-TK'],['Türk Aksağı',8,'D-T-T'],
['Yürük Semâî',8,'DTTDT-'],['Sengin Semâî',4,'DTTDT-'],['Devr-i Hindî',8,'DTTD-T-'],
['Düyek',8,'DT-TD-T-'],['Ağır Düyek',4,'DT-TD-T-'],['Müsemmen',8,'D--T-T--'],
['Aksak',8,'D-TKD-T-T'],['Ağır Aksak',4,'D-TKD-T-T'],['Evfer',8,'D-TKD-TT-'],['Mevlevî Evferi',4,'D-TKD-TT-'],
['Raks Aksağı',8,'D-T--D-T-'],['Aksak Semâî',8,'D-TK-D-T-T'],['Ağır Aksak Semâî',4,'D-TK-D-T-T'],['Curcuna',16,'D-TK-D-T-T'],['Kapalı Curcuna',16,'D----D-T--'],
['Nîm Evsat',8,'TKTK-D---D---'],['Âyin Devr-i Revânı',8,'D--D-T-D--T-T-'],['Nîm Devir',4,'D-D-T-D-D-K-D-TKTK'],['Fahte',4,'D-DDT-T-T-D-K-D-TKTK'],['Durak Evferi',4,'TKTK-D---D---T---T---']];
const syll={D:'Düm',T:'Tek',K:'Ke','-':'—'};
const kit=['Kudüm','Bendir','Def','Darbuka','Davul','Kaşık','Parmak zili','Zilli def'];
const files=[0,1,2,7,3,5,4,6];
const credit=['barisbozkurt','barisbozkurt','barisbozkurt','barisbozkurt','McDrok_the_RhythmDoc','blewis20','peter_fedak','pjcohen'];
const ids=[140734,140287,140555,140540,538252,362951,626655,382875];
const variants=[['Nakkare',0,1.34],['Kös',4,.52],['Koltuk davulu / Nağara',4,1.55],['Dâire',1,1.23],['Nevbe',0,.78],['Halîle',6,.43],['Çalpara',5,.72],['Zilli maşa',7,1.28],['Mazhar',1,.78],['Dümbelek',3,.87],['Çevgân',7,.69],['Klasik klik',-1,1]];
const names=kit.concat(variants.map(v=>v[0]));
let cfg={usul:7,bpm:100,vol:66,pre:0,accent:true,click:false,unit:0,kit:0,custom:['Özel kalıp',8,'D-T-D-T-']};
try{Object.assign(cfg,JSON.parse(localStorage.devir3||'{}'))}catch{}
const save=()=>{try{localStorage.devir3=JSON.stringify(cfg)}catch{}};
rhythms.push(cfg.custom);
let rhythm=()=>rhythms[cfg.usul],pat=()=>rhythm()[2],steps=()=>pat().length;
const bowl='<ellipse cx="14" cy="14" rx="12" ry="5"/><path d="M2 14Q4 41 24 26L26 14M5 18l4 10 5-9 5 10 4-11"/>';
const icons=['<g transform="translate(0 6)">'+bowl+'</g><g transform="translate(26 1)">'+bowl+'</g><path d="M7 2l12 13M42 1l-7 9"/>',
'<circle cx="27" cy="21" r="18"/><circle cx="27" cy="21" r="15"/><path d="M21 10q-7 5-5 13"/>',
'<ellipse cx="24" cy="21" rx="15" ry="18"/><path d="M24 3h6a15 18 0 010 36h-6M38 12h5M39 21h6M38 30h5"/>',
'<ellipse cx="27" cy="8" rx="14" ry="5"/><path d="M13 8c0 15 13 11 4 29q10 4 20 0C28 19 41 23 41 8M15 16q12 5 24 0M20 30h14"/>',
'<ellipse cx="17" cy="21" rx="12" ry="16"/><path d="M17 5h22a12 16 0 010 32H17M23 7l12 29 3-30 9 26M3 37l14-17"/>',
'<g transform="rotate(25 27 21)"><ellipse cx="20" cy="13" rx="6" ry="9"/><path d="M20 22v17M34 22v17"/><ellipse cx="34" cy="13" rx="6" ry="9"/></g>',
'<ellipse cx="17" cy="26" rx="15" ry="8"/><ellipse cx="17" cy="24" rx="5" ry="3"/><path d="M23 17q14-17 27-7 6 9-15 13M34 13q3-8 7-2"/>',
'<circle cx="27" cy="21" r="17"/>'+repeat(8,i=>'<ellipse cx="27" cy="6" rx="4" ry="2" transform="rotate('+i*45+' 27 21)"/>')];
$('flower').innerHTML=repeat(8,i=>'<ellipse cx="24" cy="15" rx="6" ry="12" transform="rotate('+45*i+' 24 24)"/>');
$('kits').innerHTML=kit.map((k,i)=>'<button><svg fill="none" stroke="currentColor" stroke-width="1.55" viewBox="0 0 54 42">'+icons[i]+'</svg>'+k+'</button>').join('');
$('other').innerHTML='<option value="" disabled>Diğer sazlar · uyarlamalar</option>'+variants.map(([k,b],i)=>'<option value="'+(8+i)+'">'+k+(b<0?'':' · uyarlama')+'</option>').join('');
function choose(i){
 cfg.kit=i;save();
 [...$('kits').children].forEach((el,j)=>{el.classList.toggle('selected',i===j);el.setAttribute('aria-pressed',i===j)});
 $('other').value=i<8?'':i;$('other').classList.toggle('selected',i>=8);
}
[...$('kits').children].forEach((el,i)=>el.onclick=()=>choose(i));
$('other').onchange=e=>choose(+e.target.value);
choose(cfg.kit);
function render(){
 $('usul').innerHTML=rhythms.map(([n,d,p],i)=>'<option value="'+i+'">'+n+'　'+p.length+'/'+d+'</option>').join('');
 $('usul').value=cfg.usul;
 $('meter').textContent='1/'+(cfg.unit||rhythm()[1])+'  TEMPO';
 $('beats').style.gridTemplateColumns='repeat('+(steps()>11?Math.ceil(steps()/2):steps())+',1fr)';
 $('beats').innerHTML=[...pat()].map((c,i)=>'<button class="'+(c==='-'?'rest':c)+'" title="Buradan başlat"><small>'+(i+1)+'</small>'+syll[c]+'</button>').join('');
 [...$('beats').children].forEach((b,i)=>b.onclick=()=>{stop();cursor=i;bar=0;start()});
 const n=steps(),a=360/n;
 $('ring').innerHTML='<circle r="125" fill="#102624" stroke="#385850"/><circle r="119" fill="none" stroke="#294541"/>'+
 repeat(120,i=>'<path d="M0 -131v-'+(i%5?4:9)+'" stroke="'+(i%5?'#47605a':'#a58e67')+'" transform="rotate('+i*3+')"/>')+
 repeat(n,i=>{let c=pat()[i],angle=a*i;return '<g transform="rotate('+angle+')"><circle r="153" fill="none" stroke="'+(c==='D'?'#efbb79':c==='-'?'#324d49':'#78bdac')+'" stroke-width="4" pathLength="360" stroke-dasharray="'+(a-4)+' 360" transform="rotate('+(-88-a/2)+')"/><circle class="dot" cy="-153" r="10" fill="#142b29"/><text text-anchor="middle" y="4" font-size="12" transform="translate(0 -153) rotate('+(-angle)+')" fill="#fff3da">'+(i+1)+'</text></g>'});
 mark(0,0,false);save()
}
function mark(i,b,active=true){
 [...$('beats').children].forEach((el,j)=>el.classList.toggle('on',active&&i===j));
 document.querySelectorAll('.dot').forEach((el,j)=>el.setAttribute('fill',active&&i===j?'#af692f':'#142b29'));
 $('stroke').textContent=b<0?i+1:syll[pat()[i]];
 $('count').textContent=active?(b<0?'Ön sayım':'Devir '+(b+1))+'  ·  '+(i+1)+' / '+steps():steps()+' zaman  ·  '+pat().replaceAll('-','').length+' vuruş';
 $('status').textContent=active?(b<0?'ÖN SAYIM':'ÇALIYOR'):'HAZIR'
}


let ctx,master,ready,buffers,worker,playing=false,cursor=0,bar=0,nextTime=0,queue=[],elapsed=0,epoch=0,version=0,frame,paused=false;
const sources=new Set();
async function init(){
 if(!ctx){
  ctx=new AudioContext({latencyHint:'interactive'});
  master=ctx.createGain();master.gain.value=cfg.vol/100;master.connect(ctx.destination);
  ready=Promise.all(samples.map(row=>Promise.all(row.map(s=>ctx.decodeAudioData(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer)))));
  const url=URL.createObjectURL(new Blob(['let t;onmessage=e=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(1),25)}'],{type:'text/javascript'}));
  let timer;
  function fallback(){worker?.terminate?.();worker={postMessage:on=>{clearInterval(timer);if(on)timer=setInterval(schedule,25)}};worker.postMessage(playing)}
  try{worker=new Worker(url);worker.onmessage=schedule;worker.onerror=fallback}catch{fallback()}
 }
 await ctx.resume();buffers=await ready
}
function hit(c,time,level,idx=cfg.kit){
 let [,base,rate]=idx<8?['',idx,1]:variants[idx-8];
 let src,g=ctx.createGain();
 if(base<0){
  src=ctx.createOscillator();src.frequency.value=c==='D'?1340:900;
  g.gain.setValueAtTime(.22*level,time);g.gain.exponentialRampToValueAtTime(.0001,time+.045);
 }else{
  src=ctx.createBufferSource();let row=buffers[files[base]];
  src.buffer=row[c==='D'?0:c==='T'?1:2]||row[row.length-1];
  src.playbackRate.value=rate*(row.length===1&&c==='D'?.86:c==='K'&&row.length<3?1.09:1);
  g.gain.value=level*(c==='K'?.65:c==='T'?.84:1)*(base===6?.44:1)
 }
 src.connect(g);g.connect(master);sources.add(src);src.onended=()=>{sources.delete(src);g.disconnect()};src.start(time);if(base<0)src.stop(time+.05)
}
function schedule(){
 if(!playing)return;
 const step=60/cfg.bpm*(cfg.unit||rhythm()[1])/rhythm()[1];
 while(nextTime<ctx.currentTime+.145){
  if(nextTime>=ctx.currentTime-.015){
   let c=pat()[cursor];
   if(bar<0)hit(cursor?'T':'D',nextTime,1,names.length-1);
   else{
    if(c!=='-')hit(c,nextTime,!cursor&&cfg.accent?1.07:.81);
    if(cfg.click)hit('T',nextTime,.38,names.length-1)
   }
   queue.push([nextTime,cursor,bar])
  }
  nextTime+=step;if(++cursor===steps()){cursor=0;bar++}
 }
}
function paint(){
 if(!playing)return;
 let t=ctx.currentTime-(ctx.outputLatency||0);
 while(queue.length&&queue[0][0]<=t){let [,i,b]=queue.shift();mark(i,b)}
 let s=Math.floor(elapsed+ctx.currentTime-epoch);
 $('timer').textContent=[Math.floor(s/60),s%60].map(v=>String(v).padStart(2,'0')).join(':');
 frame=requestAnimationFrame(paint)
}
function label(){ if(document.body?.classList.contains('android'))document.title=playing?'Devir | Play':'Devir'; $('play').innerHTML=playing?'Ⅱ　Duraklat':paused?'▶　Devam et':'▶　Başlat' }
async function start(){
 for(let s of sources)s.stop();const v=++version;
 try{await init()}catch{show('Ses açılamadı','Güncel Chrome veya Edge ile tekrar dene.');return}
 if(v!==version)return;
 playing=true;paused=false;epoch=ctx.currentTime;nextTime=epoch+.055;
 label();schedule();worker.postMessage(true);paint()
}
function stop(pause=false){
 version++;
 if(playing)elapsed+=ctx.currentTime-epoch;
 playing=false;paused=pause;worker?.postMessage(false);cancelAnimationFrame(frame);
 for(let s of sources){try{s.stop()}catch{}}
 if(pause){if(queue.length)[,cursor,bar]=queue[0];$('status').textContent='DURAKLATILDI'}
 else{cursor=0;bar=-cfg.pre;elapsed=0;$('timer').textContent='00:00';mark(0,0,false)}
 queue=[];label()
}
$('play').onclick=()=>playing?stop(true):start();$('reset').onclick=()=>stop();
$('listen').onclick=async()=>{if(playing)stop(true);for(let s of sources)s.stop();let v=++version;await init();if(v!==version)return;hit('D',ctx.currentTime,.95);hit('T',ctx.currentTime+.54,.9)};
$('usul').onchange=e=>{let run=playing;stop();cfg.usul=+e.target.value;render();if(run)start()};
function tempo(n){cfg.bpm=Math.max(20,Math.min(320,Math.round(n)));$('speed').value=$('bpm').value=cfg.bpm;save()}
$('less').onclick=()=>tempo(cfg.bpm-1);$('more').onclick=()=>tempo(cfg.bpm+1);
$('speed').oninput=$('bpm').onchange=e=>tempo(+e.target.value||cfg.bpm);
$('bpm').onfocus=e=>e.target.select();
$('bpm').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
let taps=[];
$('tap').onclick=()=>{let now=performance.now();if(now-taps[taps.length-1]>3100)taps=[];taps.push(now);taps=taps.slice(-7);if(taps.length>1)tempo(60000*(taps.length-1)/(now-taps[0]));$('tap').animate([{background:'#bc8c50'},{}],230)};
for(const k of ['pre','accent','click','unit','vol']){
 let el=$(k),prop=el.type==='checkbox'?'checked':'value';el[prop]=cfg[k];
 el.oninput=()=>{
 cfg[k]=+el[prop];if(k==='pre'&&!playing&&!paused)bar=-cfg.pre;
 if(k==='unit')$('meter').textContent='1/'+(cfg.unit||rhythm()[1])+'  TEMPO';
 if(k==='vol'){$('level').textContent='%'+cfg.vol;if(master)master.gain.setTargetAtTime(cfg.vol/100,ctx.currentTime,.01)}
 save()}
}
$('vol').oninput();tempo(cfg.bpm);render();stop();
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.onkeydown=e=>{
 if($('modal').open||['INPUT','SELECT'].includes(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey)return;
 let k={Space:'play',ArrowRight:'more',ArrowLeft:'less',KeyT:'tap'}[e.code];
 if(k){e.preventDefault();if(!e.repeat||k==='more'||k==='less')$(k).click()}
};
function show(title,body){document.querySelector('article').innerHTML='<h2>'+title+'</h2>'+body;$('modal').showModal()}
$('edit').onclick=()=>{
 let p=[...pat()],d=rhythm()[1];stop();
 show('Özel kalıp','<p>Her kutuya dokunarak Düm, Tek, Ke veya sessiz zaman seç. Kaydettiğinde özel kalıbın güncellenir.</p><div id="pattern"></div><p><button id="minus">− Zaman</button><button id="plus">+ Zaman</button><select id="den"><option>4</option><option>8</option><option>16</option></select></p><button id="keep">Özel kalıbı kaydet</button>');
 $('den').value=d;
 function draw(){
 $('pattern').innerHTML=p.map((c,i)=>'<button>'+(i+1)+' '+syll[c]+'</button>').join('');
 [...$('pattern').children].forEach((el,i)=>el.onclick=()=>{p[i]='DTK-'[('DTK-'.indexOf(p[i])+1)%4];draw()})
 }
 draw();$('minus').onclick=()=>{if(p.length>1)p.pop();draw()};$('plus').onclick=()=>{if(p.length<32)p.push('-');draw()};
 $('keep').onclick=()=>{cfg.usul=rhythms.length-1;rhythms[cfg.usul]=cfg.custom=['Özel kalıp',+$('den').value,p.join('')];render();$('modal').close()}
};
function link(i){return '<a target="_blank" rel="noopener" href="https://freesound.org/people/'+credit[i]+'/sounds/'+ids[i]+'/">'+kit[i]+'</a> · '+credit[i]+' · '+(i<4?'CC BY-NC 4.0':i<6?'CC0':'CC BY 4.0')}
$('refs').onclick=()=>show('Kayıtlar ve lisanslar','<p>İlk dört sazın Nîm Sofyan icraları Eren Ergen’e ait. CompMusic projesi, 23 Aralık 2011. Kayıtlar ticari kullanıma kapalıdır.</p>'+kit.map((_,i)=>link(i)).join('<br>')+'<p>Freesound önizlemelerinden kesildi, mono sese çevrildi, filtrelendi ve seviyeleri dengelendi. Bazı vuruşlarda perde ve şiddet değişir.</p><a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank">BY-NC</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">BY</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">CC0</a>');
$('source').onclick=()=>{let i=cfg.kit,b=i<8?i:variants[i-8][1];show(names[i],b<0?'Elektronik metronom sesi.':(i<8?'Gerçek icra kaydından kesilmiş örnek. ':'Bu sazın özgün kaydı yok. Aşağıdaki kaydın perdesi değiştirilerek yaklaştırıldı. ')+'<p>'+link(b)+'</p>'+(b<4?'Eren Ergen · CompMusic':'')+'<p>Tek örnekli sazlarda vurgu ve perde farkı kullanılır.</p>')};
$('help').onclick=()=>show('Neyle meşk','<p>Ön sayımı 1 devir seçip Başlat’a bas. Önce klikleri say, saz girince üflemeye başla.</p><p>Tempo birimi varsayılan olarak ölçünün paydasıdır. Düyek 8/8 ve 100 BPM iken sekizlik 0,6 saniye sürer. Dörtlüğü seçersen bu süre 0,3 saniyeye iner.</p><p>Çizgi, önceki vuruşun süresini uzatır. Kutulara dokunarak o zamandan başlayabilirsin. Ara klik her zamanı işaretler. TAP tuşuna ritimle vurarak hız belirleyebilirsin.</p><p>Kalıplar sadeleştirilmiş meşk örnekleridir. Velvele ve icra farklılıkları için kalıbı düzenleyebilirsin.</p>');


