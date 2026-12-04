'use strict';
window.yardTour=(()=>{
  const key='yard-tour-v1';
  const names=window.yardAwards.names;
  const catalog=[[],names.families,names.landmarks,names.fiction,['住宅楼','办公塔','摩天楼','螺旋塔','云桥双塔','山谷阶塔','折幕高塔','空中街区'],['轨道环城','悬舱聚落','倒悬台城','步行方舟']];
  const milestones=[[3,1],[10,4],[20,7],[50,14]];
  const scheduleVersion=2;
  // The prefix versions the geometry rules. Slot numbers stay tied to the catalogue
  // even when a player changes language or when the tour is shuffled.
  const prefix=['','G','L','F','H','X'];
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
  function lineage(slot,seed){
    // Mirrors Architecture.LineageVariant. A shared seed always rebuilds the actual featured shape.
    let h=(seed+0x98e34a91+Math.imul(slot,0x632be59b))>>>0;
    h=Math.imul(h^(h>>>16),0x7feb352d);
    h=Math.imul(h^(h>>>15),0x846ca68b);
    h=(h^(h>>>16))>>>0;
    return slot<26&&h%100<34?-1:Math.floor(h/100)%(outlines[slot].length-1);
  }
  const nextSeed=seed=>(seed+0x9e3779b9)|0;
  function encode(lot){
    return [prefix[lot.stage]+lot.version,String(lot.slot+1).padStart(2,'0'),
      lot.compact?'C':'F',(lot.seed>>>0).toString(36).toUpperCase()].join('-');
  }
  function parse(input){
    if(typeof input!=='string')return null;
    const parts=/^(G[1-5]|L[12]|F[12]|H[12]|X1)-(\d{2})-(C|F)-([0-9A-Z]{1,7})$/.exec(input.trim().toUpperCase());
    if(!parts)return null;
    const stage=prefix.indexOf(parts[1][0]),slot=Number(parts[2])-1,raw=Number.parseInt(parts[4],36);
    if((parts[1]==='H1'&&slot>=3)||slot<0||slot>=catalog[stage].length||raw>0xffffffff||(stage===1&&slot>=26&&Number(parts[1][1])<3))return null;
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
    return {scheduleVersion,seen:0,specials:0,bags:catalog.map(()=>[]),last:catalog.map(()=>-1),recent:[],seed};
  }
  function read(){
    let value=memory;
    try{value=JSON.parse(localStorage.getItem(key))||memory;}catch{}
    if(Array.isArray(value?.bags)&&value.bags.length>=4&&Array.isArray(value.last))while(value.bags.length<catalog.length){value.bags.push([]);value.last.push(-1);}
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
  const brutalism=15;
  const featuredForms=[...showpieces,...heroPair,[brutalism,0]];
  function pickShowpiece(state,step){
    const phase=step%24;
    if(phase===0||!Number.isInteger(state.firstHero))state.firstHero=Math.random()<.5?0:1;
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
  function nextLayout(state,slot,branch=null){
    for(;;){
      const seed=state.seed;
      state.seed=nextSeed(seed);
      if(branch===null||lineage(slot,seed)===branch)return seed;
    }
  }
  function layout(state,stage,slot,branch){
    const form=stage===1?'G'+slot+':'+branch:prefix[stage]+slot;
    return {slot,seed:nextLayout(state,slot,branch),compact:false,form};
  }
  function weightedPick(options,weight){
    let pick=Math.random()*options.reduce((n,item)=>n+weight(item),0);
    return options.find(item=>(pick-=weight(item))<0)??options.at(-1);
  }
  function pickSlot(state,stage,weights){
    const recent=state.recentForms||[];
    let options=catalog[stage].map((_,slot)=>slot);
    const eligible=options.filter(slot=>!recent.slice(-4).includes(prefix[stage]+slot));
    if(eligible.length)options=eligible;
    return weightedPick(options,slot=>weights[slot]);
  }
  function deal(){
    const state=read(),recent=Array.isArray(state.recent)?state.recent.slice(-49):[];
    const visited=state.fixedSeen||(state.fixedSeen=[...new Set(recent.filter(x=>/^[23]:\d+$/.test(x)))]);
    const [end,target]=milestones.find(([end])=>state.seen<end);
    let stage,lot;
    if(visited.filter(id=>id.startsWith('2:')).length<catalog[2].length&&Math.random()*(end-state.seen)<target-state.specials){
      stage=2;
      let slot;do{slot=nextLandmark(state,recent);}while(visited.includes('2:'+slot));
      visited.push('2:'+slot);state.specials++;
      lot={slot,seed:nextLayout(state,slot),compact:false};
    }else{
      const step=state.designStep||0;state.designStep=step+1;
      const draw=Math.random();let slot,branch=null;
      if(step<6&&step%2===0){
        stage=1;[slot,branch]=pickShowpiece(state,step);
      }else if(step===1||step===5||(step!==3&&draw<.38)){
        stage=4;slot=pickSlot(state,4,[.45,.9,1,1.55,1.65,1.3,1.35,1.6]);
      }else if(step===3||draw<.59){
        stage=5;slot=pickSlot(state,5,[1.15,1,1,1.12]);
      }else if(draw<.66&&visited.filter(id=>id.startsWith('3:')).length<catalog[3].length){
        stage=3;
        const bag=bagFor(state,3),i=bag.findIndex(n=>!visited.includes('3:'+n));
        if(i>=0)slot=bag.splice(i,1)[0];
        else slot=catalog[3].findIndex((_,n)=>!visited.includes('3:'+n));
        visited.push('3:'+slot);
        lot={slot,seed:nextLayout(state,slot),compact:false};
      }else if(draw<.86){
        stage=1;
        const choices=featuredForms.filter(([s,b])=>!(state.recentForms||[]).includes('G'+s+':'+b));
        [slot,branch]=weightedPick(choices,([family])=>family===brutalism?2.5:1);
      }else{
        stage=1;
        const bag=bagFor(state,1);
        const i=bag.findIndex(n=>n!==state.last[1]);slot=bag.splice(Math.max(0,i),1)[0];
      }
      if(!lot)lot=layout(state,stage,slot,branch);
    }
    state.last[stage]=lot.slot;
    state.recentForms=[...(state.recentForms||[]),lot.form||prefix[stage]+lot.slot].slice(-7);
    state.recent=[...recent,stage+':'+lot.slot];state.seen=(state.seen+1)%50;
    if(state.seen===0)state.specials=0;
    memory=state;
    try{localStorage.setItem(key,JSON.stringify(state));}catch{}
    return current={stage,slot:lot.slot,seed:lot.seed,version:stage===1?5:stage===5?1:2,
      compact:lot.compact,name:catalog[stage][lot.slot]};
  }
  function draw(){
    if(navigator.locks)return navigator.locks.request(key,deal);
    return Promise.resolve(deal());
  }
  function replay(code){
    const lot=parse(code);
    if(!lot)return null;
    current=lot;
    return lot;
  }
  const linked=typeof location==='undefined'?null:parse(new URLSearchParams(location.search).get('seed'));
  return {opening:linked?Promise.resolve(current=linked):draw(),next:draw,parse,replay,
    get code(){return current?encode(current):'';},get current(){return current;}};
})();
