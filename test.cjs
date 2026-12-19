const assert=require('node:assert/strict'),fs=require('fs')
const html=fs.readFileSync('Devir.html','utf8'),elements={},events=[];
class El{
 style={};children=[];classList={toggle(){}};setAttribute(){};showModal(){};close(){}
 set innerHTML(v){this.children=Array.from(v.matchAll(/<button/g),()=>new El())}
}
for(let [,id] of html.matchAll(/ id="(\w+)"/g)) elements[id]=new El()
const document={getElementById:id=>elements[id],querySelectorAll:()=>[],querySelector:()=>new El()}
let requestAnimationFrame=()=>0,cancelAnimationFrame=()=>{},localStorage={}
class Worker{postMessage(){}}
class AudioContext{
 currentTime=0;resume(){}
 decodeAudioData(b){let a=Buffer.from(b);assert.equal(a.toString('ascii',0,4),'RIFF');assert.equal(a.readUInt32LE(24),24000);assert.ok(a.length>3000);return a}
 createGain(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
 createBufferSource(){return{connect(){},playbackRate:{},start(t){assert.ok(this.buffer||this.frequency);events.push(t)},stop(){}}}
 createOscillator(){return {...this.createBufferSource(),frequency:{}}}
}
eval([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')+'\n('+run.toString()+')()')
async function run(){
 assert.equal(steps(),8);assert.equal($('kits').children.length,8)
 await init();for(let i=0;i<names.length;i++){choose(i);for(let c of 'DTK')hit(c,0,1)}
 for(const [i,r] of rhythms.entries()){
 cfg.usul=i;render();assert.equal(steps(),[2,3,4,5,6,6,7,8,8,8,9,9,9,9,9,10,10,10,10,13,14,18,20,21,8][i])
 for(let bpm of [20,100,320]){
 tempo(bpm);cfg.pre=1;stop();ctx.currentTime=0;events.length=0;await start()
 const d=60/bpm
 for(let j=1;j*d/4<(2*steps()-.5)*d;j++){
 ctx.currentTime=j*d/4; schedule();paint()
 }
 assert.equal(events.length,steps()+pat().replaceAll('-','').length)
 assert.ok(Math.abs(events[steps()]-(.055+steps()*d))<1e-6)
 stop(true);await start();stop()
 }
 }
 console.log('OK',names.length,'voices',rhythms.length,'patterns',buffers.flat().length,'WAVs')
}
