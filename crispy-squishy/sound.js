let muted=false,audio,master;
const voices={},clipBags={};
const between=(lo,hi)=>lo+Math.random()*(hi-lo);
let lastTickSound=-1,lastBreak=-1,lastFlake=-1,lastCrumb=-1,lastDrop=-1,quietUntil=-1;
function armSound(){
  if(muted)return;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(navigator.maxTouchPoints && navigator.audioSession){
    try{if(navigator.audioSession.type!=="playback")navigator.audioSession.type="playback";}catch{}
  }
  if(audio?.state==="closed")audio=null;
  if(!audio){
    audio=new AC();
    master=audio.createGain();master.gain.value=.68;
    const compressor=audio.createDynamicsCompressor();
    compressor.threshold.value=-12;compressor.knee.value=8;compressor.ratio.value=3;
    compressor.attack.value=.003;compressor.release.value=.085;
    master.connect(compressor);compressor.connect(audio.destination);
    for(const [name,clips] of Object.entries(foleyPCM)){
      voices[name]=clips.map(encoded=>{
        const bytes=atob(encoded),buf=audio.createBuffer(1,bytes.length/2,24000),out=buf.getChannelData(0);
        let power=0,peak=0;
        for(let i=0;i<out.length;i++){
          const sample=bytes.charCodeAt(i*2)|(bytes.charCodeAt(i*2+1)<<8);
          out[i]=(sample>=32768?sample-65536:sample)/32768;
          power+=out[i]*out[i];peak=Math.max(peak,Math.abs(out[i]));
        }
        return {buf,gain:Math.min(.96/Math.max(.01,peak),.105/Math.sqrt(power/out.length))};
      });
    }
  }
  if(audio.state==="suspended" || audio.state==="interrupted")audio.resume().catch(()=>{});
}
function nextClip(group){
  const clips=voices[group],bag=clipBags[group]??={order:[],last:-1};
  if(!bag.order.length){
    bag.order=clips.map((_,i)=>i);
    for(let i=clips.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [bag.order[i],bag.order[j]]=[bag.order[j],bag.order[i]];
    }
    const end=bag.order.length-1;
    if(end>0 && bag.order[end]===bag.last)[bag.order[end],bag.order[0]]=[bag.order[0],bag.order[end]];
  }
  bag.last=bag.order.pop();return clips[bag.last];
}
function recording(group,level,rate,cutoff,delay=0,portion=1){
  if(muted||!audio||audio.state==="closed")return;
  const clip=nextClip(group),source=audio.createBufferSource(),g=audio.createGain(),lp=audio.createBiquadFilter();
  const speed=rate*between(.91,1.09),when=audio.currentTime+delay;
  const length=clip.buf.duration*portion,start=between(0,clip.buf.duration-length);
  const end=when+length/speed,volume=level*clip.gain*between(.87,1.05);
  source.buffer=clip.buf;source.playbackRate.value=speed;
  lp.type="lowpass";lp.frequency.value=Math.min(audio.sampleRate*.47,cutoff*between(.84,1.16));lp.Q.value=.55;
  g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(volume,when+.001);
  g.gain.setValueAtTime(volume,end-Math.min(.009,length/speed*.32));g.gain.linearRampToValueAtTime(0,end);
  source.connect(lp);lp.connect(g);g.connect(master);source.start(when,start,length);
  source.onended=()=>{source.disconnect();lp.disconnect();g.disconnect();};
}
function snapSound(force,small,split,loose,loadingRate=1){
  if(!audio||muted)return;
  const t=audio.currentTime,rate={thin:1.04,medium:.98,thick:.87}[current.shell];
  if(split && t-lastBreak>.135){
    lastBreak=t;quietUntil=t+.14;
    const drive=clamp(loadingRate/3,.12,1),count=Math.min(2,Math.max(0,split-1)+Math.floor(small*.22));
    recording("waxBreak",.79+.16*force,rate*(.94+.09*drive),5300+900*drive);
    let delay=0;
    for(let i=0;i<count;i++){
      delay+=between(.019,.045)*(1.13-.26*drive);
      recording("waxCrumb",between(.23,.40)/(1+i*.55),rate*between(.90,1.06),between(3400,4950),delay);
    }
    navigator.vibrate?.(current.shell==="thick"?15:8);
  }else if(small && t-lastTickSound>.05 && t>=quietUntil){
    lastTickSound=t;
    recording("waxCrumb",.17+.09*force,rate,4600);
  }
  if(loose && t-lastFlake>.085){
    lastFlake=t;
    recording("waxCrumb",.18+.07*force,rate*.96,4050,t<quietUntil?.084:0);
  }
}
function coreSound(){
  if(audio && audio.currentTime<quietUntil)return;
  switch(current.fill){
    case "foam": recording("crumble",.14,.68,950);break;
    case "clay": recording("waxRub",.17,.91,1550,0,.72);break;
    case "slime": recording("peel",.52,.89,4400);break;
    case "juice": recording("knead",.29,1.02,2900);break;
    default: recording("knead",.56,.88,3200);
  }
}
let nextRub=-1,rubTravel=0;
function rubSound(chips,travel=.04,embedded=0){
  if(!audio||muted)return;
  rubTravel=Math.min(.32,rubTravel+travel);
  if(audio.currentTime<Math.max(quietUntil,nextRub) || rubTravel<.045)return;
  const drag=clamp(rubTravel*4);rubTravel=0;
  nextRub=audio.currentTime+between(.073,.136);
  const grit=clamp(chips*2.8+embedded);
  if(grit<.025){
    recording(current.fill==="clay"?"waxRub":"knead",.08+.09*drag,between(.76,.95),1650+650*drag,0,between(.32,.65));
    return;
  }
  // Each stroke contains several flake contacts.
  // As they become embedded, both the level and the brightness of that stroke fall.
  recording("waxRub",.12+.21*grit+.07*drag,between(.84,1.01),2400+1850*grit,0,between(.78,1));
  if(chips>.075 && drag>.32){
    recording("waxCrumb",.07+.10*grit,between(.84,1.01),3600,between(.019,.043));
  }
}
function liftSound(stretch){
  rubTravel=0;
  if(!audio || muted || stretch<.10 || !scene?.body.tacky)return;
  if(current.fill==="clay"){
    recording("waxRub",.10+.12*clamp(stretch),.91,1950,0,.52);
    return;
  }
  recording("peel",.14+.22*clamp(stretch),between(.72,1.08),1800+2100*clamp(stretch),0,between(.50,.88));
}
function impactSound(kind,strength){
  if(muted||!audio||audio.state!=="running")return;
  const t=audio.currentTime;
  if(kind==="flake"){
    if(t-lastCrumb<.073 || t<quietUntil)return;lastCrumb=t;
    recording("waxCrumb",.10+.10*strength,1.06,3700);
  }else{
    if(t<quietUntil || t-lastDrop<(current.fill==="juice"?.11:.19))return;lastDrop=t;
    recording("knead",.10+.15*strength,1.10,2000);
  }
}
