'use strict';
window.yardTour=(()=>{
  const key='yard-tour-v1';
  const names=window.yardAwards.names;
  const catalog=[[],names.families,names.landmarks,names.fiction];
  const milestones=[[3,1],[10,4],[20,7],[50,14]];
  const scheduleVersion=2;
  // The prefix versions the geometry rules. Slot numbers stay tied to the catalogue
  // even when a player changes language or when the tour is shuffled.
  const prefix=['','G3','L1','F1'];
  // Each row starts with the older grammar's typical outline, followed by the
  // new seeded plans in generator order. These tags only sequence natural draws.
  const outlines=[
    'gable gable gable','row wharf row','gable court gable','gable gable row',
    'saddle saddle wharf','terrace terrace court','tower tower towers','court court roundhouse',
    'roundhouse roundhouse gable','roundhouse dome hall','roundhouse roundhouse carriage','court tower dome cone',
    'row wharf gable','block block row bridge','planes planes hall planes','terrace terrace cantilever portal',
    'tower dome hall tower','pods pods bridge towers','walker walker airship pods','shell flower sail shell',
    'spiral spiral tower court orbit','crystal crystal cantilever pendants','arches tower arches court spires',
    'truss cantilever bridge towers','curved curved curved crystal','planes planes truss shell',
    'truss truss bridge tower','sail saddle sail canopy','well court well gallery','arcade arcade flower curved'
  ].map(row=>row.split(' '));
  const quietForms=new Set(['gable','row','block','roundhouse']);
  function lineage(slot,seed){
    // Mirrors Architecture.LineageVariant. A shared seed always rebuilds the actual featured shape.
    let h=(seed+0x98e34a91+Math.imul(slot,0x632be59b))>>>0;
    h=Math.imul(h^(h>>>16),0x7feb352d);
    h=Math.imul(h^(h>>>15),0x846ca68b);
    h=(h^(h>>>16))>>>0;
    return slot<26&&h%100<34?-1:Math.floor(h/100)%(outlines[slot].length-1);
  }
  const nextSeed=seed=>(seed+0x9e3779b9)|0;
  const openingCount=slot=>slot===11||slot===22?7:slot===20?4:3;
  function openingBranch(slot,v){
    if(slot===11&&v>=3)return 2;
    if(slot===22&&v>=3)return 3;
    return slot<13&&v===2?-1:v;
  }
  function openingSeed(stage,slot,v){
    let seed=20483+1009*stage+1619*slot+9839*v;
    if(stage===1&&v>=4)while(lineage(slot,seed)!==openingBranch(slot,v))seed=nextSeed(seed);
    return seed;
  }
  function encode(lot){
    return [lot.stage===1?'G'+lot.version:prefix[lot.stage],String(lot.slot+1).padStart(2,'0'),
      lot.compact?'C':'F',(lot.seed>>>0).toString(36).toUpperCase()].join('-');
  }
  function parse(input){
    if(typeof input!=='string')return null;
    const parts=/^(G[123]|L1|F1)-(\d{2})-(C|F)-([0-9A-Z]{1,7})$/.exec(input.trim().toUpperCase());
    if(!parts)return null;
    const stage=parts[1][0]==='G'?1:prefix.indexOf(parts[1]),slot=Number(parts[2])-1,raw=Number.parseInt(parts[4],36);
    if(slot<0||slot>=catalog[stage].length||raw>0xffffffff||(stage===1&&slot>=26&&parts[1]!=='G3'))return null;
    return {stage,slot,version:Number(parts[1][1]),seed:raw|0,compact:parts[3]==='C',name:catalog[stage][slot]};
  }
  let memory=null, current=null;
  function shuffled(size,last){
    const bag=Array.from({length:size},(_,i)=>i);
    for(let i=size-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [bag[i],bag[j]]=[bag[j],bag[i]];
    }
    if(bag[0]===last){
      const j=1+Math.floor(Math.random()*(size-1));
      [bag[0],bag[j]]=[bag[j],bag[0]];
    }
    return bag;
  }
  function fresh(){
    const seed=crypto.getRandomValues(new Int32Array(1))[0];
    return {scheduleVersion,seen:0,specials:0,bags:[[],[],[],[]],last:[-1,-1,-1,-1],recent:[],seed};
  }
  function read(){
    let value=memory;
    try{value=JSON.parse(localStorage.getItem(key))||memory;}catch{}
    if(!value||!Number.isInteger(value.seen)||value.seen<0||value.seen>=50||
       !Number.isInteger(value.specials)||!Number.isInteger(value.seed)||
       !Array.isArray(value.last)||!Array.isArray(value.bags)||
       !catalog.every((list,i)=>Array.isArray(value.bags[i])&&value.bags[i].every(n=>Number.isInteger(n)&&n>=0&&n<list.length)))return fresh();
    if(value.scheduleVersion!==scheduleVersion){
      // Start the new appearance schedule without discarding any unfinished decks.
      value.seen=0;value.specials=0;value.scheduleVersion=scheduleVersion;
    }
    return value;
  }
  function bagFor(state,stage){
    if(!state.bags[stage].length)state.bags[stage]=shuffled(catalog[stage].length,state.last[stage]);
    return state.bags[stage];
  }
  function nextLandmark(state,recent){
    if(!state.landmarkOrder){
      // Recover the remaining old deck first. Previously encountered models go to the back.
      const past=[...new Set(recent.filter(id=>id.startsWith('2:')).reverse())]
        .reverse().map(id=>Number(id.slice(2)));
      const unplayed=[...new Set([...state.bags[2],...shuffled(catalog[2].length,state.last[2])])];
      state.landmarkOrder=[...unplayed.filter(slot=>!past.includes(slot)),...past];
      state.bags[2]=[];
    }
    const slot=state.landmarkOrder.shift();
    state.landmarkOrder.push(slot);
    return slot;
  }
  // Each pair identifies an actual generator branch. The two introduction slots
  // have a deadline so a long run of random houses cannot hide either silhouette.
  const heroPair=[[11,2],[22,3]];
  const showpieces=[[26,0],[26,1],[26,2],[27,0],[27,1],[27,2],
    [28,0],[28,1],[28,2],[29,0],[29,1],[29,2],
    [15,1],[15,2],[18,1],[19,1],[20,3],[21,2],[23,1],[25,2]];
  function pickShowpiece(state,step){
    const phase=step%24;
    if(phase===0)state.firstHero=Math.random()<.5?0:1;
    if(phase===0||phase===4)return heroPair[phase===0?state.firstHero:1-state.firstHero];
    if(!state.showpieceBag?.length)state.showpieceBag=shuffled(showpieces.length,-1);
    const newOnly=phase===2;
    let i=state.showpieceBag.findIndex(index=>
      (!newOnly||showpieces[index][0]>=26)&&showpieces[index][0]!==state.last[1]);
    if(i<0)i=state.showpieceBag.findIndex(index=>!newOnly||showpieces[index][0]>=26);
    if(i<0 && newOnly){
      const newIndex=shuffled(12,-1).find(index=>showpieces[index][0]!==state.last[1]);
      return showpieces[newIndex];
    }
    return showpieces[state.showpieceBag.splice(Math.max(i,0),1)[0]];
  }
  function generatedLot(state,opening,recent,slot,branch=null){
    const key=seed=>'1:'+slot+':'+seed;
    let seed=state.seed,variant=0;
    if(opening){
      const options=shuffled(openingCount(slot),-1).filter(v=>branch===null||openingBranch(slot,v)===branch);
      // Prefer the least recently shown photo when the same browser is reopened repeatedly.
      variant=options.reduce((best,v)=>recent.lastIndexOf(key(openingSeed(1,slot,v)))<
        recent.lastIndexOf(key(openingSeed(1,slot,best)))?v:best);
      seed=openingSeed(1,slot,variant);
      branch=openingBranch(slot,variant);
    }else{
      while(recent.includes(key(seed))||(branch!==null&&lineage(slot,seed)!==branch))seed=nextSeed(seed);
      branch=lineage(slot,seed);
    }
    return {slot,variant,seed,form:outlines[slot][branch+1],id:key(seed)};
  }
  function regularLot(state,opening,recent){
    const bag=bagFor(state,1);
    let best=null,bestScore=Infinity;
    for(const slot of bag){
      const lot=generatedLot(state,opening,recent,slot);
      const score=(recent.includes(lot.id)?8:0)+(slot===state.last[1]?4:0)+
        (lot.form===state.lastForm?2:0)+(state.quietRun>=2&&quietForms.has(lot.form)?1:0);
      if(score<bestScore){best=lot;bestScore=score;}
      if(!score)break;
    }
    bag.splice(bag.indexOf(best.slot),1);
    return best;
  }
  function deal(opening){
    const state=read(),recent=Array.isArray(state.recent)?state.recent.slice(-49):[];
    const [end,target]=milestones.find(([end])=>state.seen<end);
    let stage,lot;
    if(Math.random()*(end-state.seen)<target-state.specials){
      stage=2;
      const slot=nextLandmark(state,recent);
      lot={slot,variant:0,seed:opening?openingSeed(stage,slot,0):state.seed,id:'2:'+slot};
      state.specials++;
    }else{
      const step=state.featureStep||0;
      state.featureStep=(step+1)%24;
      // Four introductions in the first seven non-landmark draws. Later pairs
      // randomize which of their two positions gets a showpiece.
      if(step>=8&&step%2===0)state.featureParity=Math.random()<.5?0:1;
      const featured=step<8?step%2===0:step%2===state.featureParity;
      stage=1;
      if(featured){
        const [slot,branch]=pickShowpiece(state,step);
        lot=generatedLot(state,opening,recent,slot,branch);
      }else{
        if(Math.random()<.32){
          const bag=bagFor(state,3),i=bag.findIndex(slot=>!recent.includes('3:'+slot));
          if(i>=0){
            stage=3;
            const slot=bag.splice(i,1)[0];
            lot={slot,variant:0,seed:opening?openingSeed(stage,slot,0):state.seed,id:'3:'+slot};
          }
        }
        if(!lot)lot=regularLot(state,opening,recent);
      }
    }
    state.last[stage]=lot.slot;
    if(!opening)state.seed=nextSeed(lot.seed);
    if(stage===1)state.lastForm=lot.form;
    state.quietRun=quietForms.has(lot.form)?Math.min(2,(state.quietRun||0)+1):0;
    state.recent=[...recent,lot.id];
    state.seen=(state.seen+1)%50;
    if(state.seen===0)state.specials=0;
    memory=state;
    try{localStorage.setItem(key,JSON.stringify(state));}catch{}
    return current={stage,slot:lot.slot,variant:lot.variant,seed:lot.seed,version:stage===1?3:1,
      compact:opening,name:catalog[stage][lot.slot]};
  }
  function draw(opening){
    if(navigator.locks)return navigator.locks.request(key,()=>deal(opening));
    return Promise.resolve(deal(opening));
  }
  function replay(code){
    const lot=parse(code);
    if(!lot)return null;
    current=lot;
    return lot;
  }
  return {opening:draw(true),next:()=>draw(false),parse,replay,
    get code(){return current?encode(current):'';},get current(){return current;}};
})();
