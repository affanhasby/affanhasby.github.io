/* Music and effect wiring, without a browser, a GPU or an audio device. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
let media,blocked=false,phase='day';const events={};
const button={dataset:{},classList:{toggle(){}},setAttribute(){},querySelector(){return null;}};
class Audio{
 constructor(src){this.src=src;this.events={};this.paused=true;media=this;}
 addEventListener(event,fn){this.events[event]=fn;}
 async play(){if(blocked){const e=new Error('Gesture required');e.name='NotAllowedError';throw e;}this.paused=false;this.events.playing?.();}
 pause(){this.paused=true;this.events.pause?.();}
}
// Drive the fades by hand: deterministic, fast, and no timer is left holding the process open.
let timers=[],nextTimerId=1;
const tick=steps=>{for(let i=0;i<steps;i++)[...timers].forEach(t=>t.fn());};
const context={Audio,performance,
 setInterval:fn=>{const id=nextTimerId++;timers.push({id,fn});return id;},
 clearInterval:id=>{timers=timers.filter(t=>t.id!==id);},
 QuestCity:{getTimeOfDay:()=>({phase})},
 document:{hidden:false,getElementById:()=>button,addEventListener:(key,fn)=>events[key]=fn}};
context.window=context;
vm.runInNewContext(fs.readFileSync(path.join(root,'quest-audio.js'),'utf8'),context);
const audio=context.GameAudio;
const onDisk=src=>fs.existsSync(path.join(root,src));

(async()=>{
 blocked=true;await audio.start();assert.equal(audio.getStatus().status,'blocked');
 blocked=false;await audio.toggle();assert.equal(audio.getStatus().status,'playing');assert(!media.paused,'works even without Web Audio support');
 assert(media.loop);assert(media.volume>=.3);assert(onDisk(media.src));
 assert.equal(audio.getStatus().mood,'day','daytime visitors get the busy arrangement');

 // Day and night are different files; dawn shares the night render and must not reload.
 phase='night';assert.equal(audio.syncPhase(),true,'night is a different arrangement');
 tick(60);
 assert.match(media.src,/night\.flac$/);assert(onDisk(media.src),'the night render ships');
 assert(!media.paused,'music resumes after the swap');assert(media.volume>=.3,'and fades back up');
 phase='dawn';assert.equal(audio.syncPhase(),false,'dawn reuses the night track, no reload');
 phase='day';assert.equal(audio.syncPhase(),true);tick(60);
 assert.match(media.src,/day\.flac$/);

 await audio.toggle();assert(audio.isMuted());assert(media.paused);
 await audio.toggle();assert(!audio.isMuted());assert(!media.paused);
 context.document.hidden=true;events.visibilitychange();assert(media.paused);
 context.document.hidden=false;events.visibilitychange();await new Promise(setImmediate);assert(!media.paused);
 media.events.error();assert.equal(audio.getStatus().status,'error');

 // Every effect must stay callable when the browser offers no Web Audio at all.
 for(const name of ['footstep','dialogTick','dialogOpen','questUpdate','factPing','catchBug','celebrate'])
  assert.doesNotThrow(()=>audio[name](),`${name} survives without Web Audio`);

 // Lossless FLAC: read STREAMINFO for the format and length of each render.
 for(const [file,seconds] of [['assets/career-district-theme-day.flac',80],['assets/career-district-theme-night.flac',49]]){
  const flac=fs.readFileSync(path.join(root,file));
  assert.equal(flac.toString('ascii',0,4),'fLaC',`${file} is FLAC`);
  const info=flac.subarray(8,8+34);
  const rate=(info[10]<<12)|(info[11]<<4)|(info[12]>>4), channels=((info[12]>>1)&7)+1;
  const samples=((info[13]&15)*2**32)+info.readUInt32BE(14);
  assert.equal(rate,22050,`${file} keeps the 22.05 kHz render`);assert.equal(channels,2);
  assert(Math.abs(samples/rate-seconds)<1,`${file} is the full ${seconds}s loop`);
  assert(flac.length>500000,`${file} carries real audio`);
 }
 console.log('PASS: blocked-play retry, native music without Web Audio, day/night phase swap, shared dawn+night track, mute/unmute, tab pause/resume, file error, silent-safe effects, two full-length lossless FLAC renders. Hardware output not tested.');
})().catch(e=>{console.error(e);process.exitCode=1;});
