/* Local music that follows the time of day, plus lightweight Web Audio
 * interaction sounds built from the same mallet voice as the score. */
(function(){
  const VOLUME=.42;
  // Two renders cover the four phases: the quiet one carries dawn and night.
  const TRACK={day:'day',dusk:'day',dawn:'night',night:'night'};
  const source=name=>`assets/career-district-theme-${name}.flac`;
  // F major, matching the score, so effects never fight the music.
  const F4=349.23,G4=392,A4=440,C5=523.25,E5=659.25,F5=698.46,A5=880,C6=1046.5,G6=1568;
  const CHIRP=[F5,784,A5,C6,1174.7];   // F-major pentatonic for dialogue blips
  let ctx,sfx,music,started=false,muted=false,lastStep=0,lastTick=0;
  let status='idle',lastError='',mood='day',fadeTimer=null,phaseTimer=null;

  function updateButton(){
    const button=document.getElementById('btn-mute');if(!button)return;
    const id=window.QuestI18n?.current==='id';
    const label=muted?(id?'Musik mati':'Music off'):status==='playing'?(id?'Musik aktif':'Music on'):(id?'Aktifkan musik':'Enable music');
    button.classList.toggle('muted',muted||status!=='playing');
    button.dataset.audioState=status;button.title=label;button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(!muted&&status==='playing'));
    const caption=button.querySelector('.audio-label');if(caption)caption.textContent=label;
  }
  function ensureSfx(){
    if(ctx)return true;const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return false;
    try{ctx=new AudioContext();sfx=ctx.createGain();sfx.connect(ctx.destination);sfx.gain.value=muted?0:.065;return true;}catch{return false;}
  }

  // ===== Music =====
  function currentMood(){
    try{return TRACK[window.QuestCity.getTimeOfDay().phase]||'day';}catch{return 'day';}
  }
  function ensureMusic(){
    if(music)return;
    mood=currentMood();
    music=new Audio(source(mood));music.loop=true;music.preload='auto';music.volume=VOLUME;
    music.addEventListener('playing',()=>{status='playing';lastError='';updateButton();});
    music.addEventListener('error',()=>{status='error';lastError='Music file could not be loaded';updateButton();});
    music.addEventListener('pause',()=>{status='paused';updateButton();});
  }
  function fade(to,ms,done){
    if(!music)return;
    if(fadeTimer)clearInterval(fadeTimer);fadeTimer=null;
    if(typeof setInterval!=='function'){music.volume=to;if(done)done();return;}
    const from=music.volume,steps=Math.max(1,Math.round(ms/50));let i=0;
    fadeTimer=setInterval(()=>{
      i++;music.volume=Math.max(0,Math.min(1,from+(to-from)*i/steps));
      if(i>=steps){clearInterval(fadeTimer);fadeTimer=null;if(done)done();}
    },50);
  }
  /* Swap tracks when the district moves between day and night. Dawn->day and
     dusk->night share a file, so those crossings cost nothing. */
  function syncPhase(){
    const next=currentMood();
    if(next===mood)return false;
    mood=next;
    if(!music)return true;
    fade(0,1200,()=>{
      music.src=source(mood);
      if(!muted&&!document.hidden)music.play().catch(()=>{});
      fade(VOLUME,1500);
    });
    return true;
  }
  async function start(){
    started=true;if(muted||document.hidden)return;
    try{
      ensureMusic();music.muted=false;syncPhase();
      // Call play directly inside the user's gesture, before any await.
      const playback=music.play();
      if(ensureSfx())ctx.resume().catch(()=>{});
      if(!phaseTimer&&typeof setInterval==='function')phaseTimer=setInterval(()=>{if(!muted&&!document.hidden)syncPhase();},30000);
      await playback;
      if(!muted&&!document.hidden){status='playing';lastError='';updateButton();}
    }catch(error){status=error.name==='NotAllowedError'?'blocked':'error';lastError=error.message;updateButton();}
  }
  function setMuted(value){
    muted=!!value;if(music){music.muted=muted;if(muted)music.pause();}
    if(sfx)sfx.gain.setTargetAtTime(muted?0:.065,ctx.currentTime,.1);
    updateButton();if(!muted)return start();
  }
  function toggle(){return setMuted(status==='playing'&&!muted);}

  // ===== Effects =====
  function note(freq,duration,gain=.2,delay=0){
    if(muted||document.hidden||!ensureSfx()||ctx.state!=='running')return;
    const oscillator=ctx.createOscillator(),envelope=ctx.createGain(),t=ctx.currentTime+delay;
    oscillator.type='sine';oscillator.frequency.value=freq;oscillator.connect(envelope);envelope.connect(sfx);
    envelope.gain.setValueAtTime(0,t);envelope.gain.linearRampToValueAtTime(gain,t+.025);envelope.gain.exponentialRampToValueAtTime(.0001,t+duration);
    oscillator.start(t);oscillator.stop(t+duration+.1);oscillator.onended=()=>{oscillator.disconnect();envelope.disconnect();};
  }
  /* The same struck-bar voice the score uses: fundamental plus two inharmonic
     partials, which is what makes a mallet read as wood rather than a beep. */
  function mallet(freq,duration,gain=.18,delay=0){
    if(muted||document.hidden||!ensureSfx()||ctx.state!=='running')return;
    const t=ctx.currentTime+delay,out=ctx.createGain();out.connect(sfx);
    out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(gain,t+.005);out.gain.exponentialRampToValueAtTime(.0001,t+duration);
    [[1,1,duration],[4,.36,duration*.28],[9.2,.14,.09]].forEach(([ratio,level,life],index)=>{
      const oscillator=ctx.createOscillator(),envelope=ctx.createGain();
      oscillator.frequency.value=freq*ratio;oscillator.connect(envelope);envelope.connect(out);
      envelope.gain.setValueAtTime(level,t);envelope.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.02,life));
      oscillator.start(t);oscillator.stop(t+duration+.1);
      oscillator.onended=()=>{oscillator.disconnect();envelope.disconnect();if(index===0)out.disconnect();};
    });
  }
  const run=(notes,gain,duration)=>notes.forEach((f,i)=>mallet(f,duration,gain,i*.06));
  // Distant thunder: low-passed noise with a slow roll-off, quiet under the music.
  function thunder(){
    if(muted||document.hidden||!ensureSfx()||ctx.state!=='running')return;
    const t=ctx.currentTime+.35,len=2.6,buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*len),ctx.sampleRate),data=buffer.getChannelData(0);
    let last=0;for(let i=0;i<data.length;i++){last=(last+.04*(Math.random()*2-1))/1.04;data[i]=last*3.2;}
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),envelope=ctx.createGain();
    src.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(420,t);filter.frequency.exponentialRampToValueAtTime(90,t+len);
    src.connect(filter);filter.connect(envelope);envelope.connect(sfx);
    envelope.gain.setValueAtTime(0,t);envelope.gain.linearRampToValueAtTime(.9,t+.12);envelope.gain.exponentialRampToValueAtTime(.0001,t+len);
    src.start(t);src.stop(t+len);src.onended=()=>{src.disconnect();filter.disconnect();envelope.disconnect();};
  }

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){music?.pause();ctx?.suspend().catch(()=>{});}else if(started&&!muted)start();
  });
  document.addEventListener('DOMContentLoaded',updateButton);

  window.GameAudio={start,setMuted,toggle,updateButton,syncPhase,isMuted:()=>muted,
    getStatus:()=>({status,muted,error:lastError,mood,src:music?.src||'',currentTime:music?.currentTime||0}),
    footstep:()=>{const now=performance.now();if(now-lastStep>250){lastStep=now;note(120,.055,.07);}},
    // A soft pitched blip per few characters, rate-limited so fast typing stays gentle.
    dialogTick:()=>{const now=performance.now();if(now-lastTick<45)return;lastTick=now;mallet(CHIRP[Math.floor(Math.random()*CHIRP.length)],.09,.05);},
    dialogOpen:()=>{mallet(A4,.32,.16);mallet(E5,.45,.13,.07);},
    questUpdate:()=>run([F4,A4,C5,F5],.20,.65),
    factPing:()=>{mallet(C6,.5,.13);mallet(G6,.6,.08,.05);},
    catchBug:()=>run([C5,F5,A5],.19,.42),
    celebrate:()=>run([F4,A4,C5,F5,A5,C6],.22,1.4),
    thunder};
})();
