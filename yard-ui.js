'use strict';
const yardEntry=(()=>{
  function read(key){
    try{return JSON.parse(localStorage.getItem(key));}catch{return null;}
  }
  function store(key,value){
    try{localStorage.setItem(key,JSON.stringify(value));}catch{}
  }
  let firstKey='',ready=false;
  yardTour.opening.then(lot=>{
    if(!ready)el('sceneName').textContent=sceneLabel(lot.name);
  });
  return {
    hud:read('yard-entry-hud-v1'),
    saveHud(data){store('yard-entry-hud-v1',data);},
    frame(key){
      if(!firstKey)firstKey=key;
    },
    finish(engine,canvas){
      if(ready||!engine||!firstKey)return false;
      ready=true;document.body.removeAttribute('data-boot');
      canvas.removeAttribute('aria-hidden');canvas.tabIndex=0;
      document.getElementById('loading').hidden=true;
      return true;
    }
  };
})();

const el=id=>document.getElementById(id);
const canvas=el('game');
function bindScenePointers(surface,tap,view){
  const fingers=new Map();
  let tapCandidate=false,dx=0,dy=0,logScale=0,frame=0;
  function flush(){
    frame=0;
    if(view&&(dx||dy||logScale))view(dx,dy,Math.exp(logScale));
    dx=dy=logScale=0;
  }
  const distance=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y);};
  surface.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});
    tapCandidate=fingers.size===1;
    surface.setPointerCapture(e.pointerId);
    if(e.pointerType!=='mouse')e.preventDefault();
  });
  surface.addEventListener('pointermove',e=>{
    const p=fingers.get(e.pointerId);if(!p)return;
    const oldD=fingers.size===2?distance():0,mx=e.clientX-p.x,my=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;
    if(Math.hypot(p.x-p.startX,p.y-p.startY)>7)tapCandidate=false;
    if(e.pointerType!=='mouse'&&view&&!tapCandidate){
      if(fingers.size===2){const d=distance();if(d>6&&oldD>6)logScale+=Math.log(oldD/d);}
      if(fingers.size===1){dx+=mx*205/Math.max(280,surface.clientWidth);dy-=my*82/Math.max(260,surface.clientHeight);}
      if(!frame)frame=requestAnimationFrame(flush);
    }
  });
  surface.addEventListener('pointerup',e=>{
    const p=fingers.get(e.pointerId);if(!p)return;
    if(tapCandidate&&fingers.size===1&&Math.hypot(e.clientX-p.startX,e.clientY-p.startY)<=7){
      const r=surface.getBoundingClientRect();tap((e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height);
    }
    fingers.delete(e.pointerId);tapCandidate=false;
  });
  function cancel(e){fingers.delete(e.pointerId);tapCandidate=false;}
  surface.addEventListener('pointercancel',cancel);surface.addEventListener('lostpointercapture',cancel);
}
bindScenePointers(canvas,(x,y)=>{if(sceneReady)instance?.SendMessage('拆楼现场','EntryStrike',x.toFixed(6)+','+y.toFixed(6));},
  (yaw,pitch,zoom)=>{if(sceneReady)instance?.SendMessage('拆楼现场','TouchCamera',[yaw,pitch,zoom].map(n=>n.toFixed(5)).join(','));});
let language='zh-CN';
try{
  const stored=localStorage.getItem('yard-language');
  if(yardText.languages.includes(stored))language=stored;
}catch{}
const t=(key,values)=>yardText.get(language,key,values);
const levelLabel=n=>t('level',{n});
const groupTitles={site:'yard',workshop:'workshop',touch:'touch',families:'families',landmarks:'landmarks',fiction:'fiction'};
const towerLabels={'住宅楼':'residentialHighRise','办公塔':'officeHighRise','摩天楼':'skyscraper','螺旋塔':'helixTower','云桥双塔':'skybridgeTower','山谷阶塔':'terraceTower','折幕高塔':'foldTower','空中街区':'skyDistrict','轨道环城':'ringCity','悬舱聚落':'hangingPods','倒悬台城':'invertedTown','步行方舟':'walkingArk'};
const sceneLabel=name=>towerLabels[name]?t(towerLabels[name]):window.yardAwards.modelName(name,language);
let instance,muted=false,sceneReady=false;
let work=null,noteTimer,impactTimer,currentPage='site';
try{muted=localStorage.getItem('yard-muted')==='1';}catch{}

const progressQueue=[];
let showingAdvance=null,advanceTimer;
function paintAdvance(){
  if(!showingAdvance)return;
  const {level,rank}=showingAdvance;
  el('advance').querySelector('strong').textContent=level?t('reached',{n:level}):t('holeUnlock');
  el('advance').querySelector('span').textContent=!rank?'':(rank===1?t('holeUnlock'):t('holeRank',{n:rank}));
  if(!level&&rank===1)el('advance').querySelector('span').textContent='';
  el('advance').classList.toggle('skill',rank>0);
}
function advancePopup(){
  if(showingAdvance||!progressQueue.length||!instance||currentPage!=='site'||utilityPanelOpen()||document.hidden)return;
  if(!progressQueue[0].level&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
  showingAdvance=progressQueue.shift();
  paintAdvance();el('advance').hidden=false;
  instance.SendMessage('拆楼现场','PlayProgressSound',String(showingAdvance.rank));
  advanceTimer=setTimeout(()=>{showingAdvance=null;el('advance').hidden=true;advancePopup();},2350);
}
function pauseAdvance(){
  if(!showingAdvance)return;
  clearTimeout(advanceTimer);progressQueue.unshift(showingAdvance);showingAdvance=null;el('advance').hidden=true;
}
window.yardProgress=(level,rank)=>{
  progressQueue.push({level,rank});setTimeout(advancePopup,0);
};
for(const event of ['pointerup','keydown'])document.addEventListener(event,()=>{if(progressQueue.length)setTimeout(advancePopup,0);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAdvance();else advancePopup();});
const attackButtons=Array.from(el('attackTools').querySelectorAll('button'));
for(const button of attackButtons)button.onclick=()=>{
  if(!instance||!work?.rank)return;
  instance.SendMessage('拆楼现场','SetAttackMode',button.dataset.mode);
  canvas.focus({preventScroll:true});
};
function paintWorkshop(){
  const {level,peak,reach,rank,nextHole,holeReach,holePeak}=work;
  const radius=value=>value==null?'—':(value/100).toLocaleString(language,{maximumFractionDigits:2})+'×';
  el('strikeLevel').textContent=t('toolRank',{n:Math.min(level,peak),max:peak});
  el('strikeReach').textContent=radius(reach);
  el('holeLevel').textContent=rank==null?'—':rank?t('toolRank',{n:rank,max:holePeak}):t('lockedTool');
  el('holeMetric').hidden=!rank;
  el('holeReach').textContent=radius(holeReach);
  el('holeMilestone').hidden=!nextHole;
  el('holeMilestone').textContent=nextHole?t(rank?'holeGrow':'holeNext',{n:nextHole}):'';
  for(const id of ['strikeReach','holeReach'])el(id).title=t('relativeRadius');
}
let gameAudio;
function resumeGameAudio(){
  if(muted||!gameAudio)return;
  if(navigator.audioSession&&navigator.maxTouchPoints>0){
    // Route game effects through media playback on phones that expose Audio Session.
    try{if(navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch{}
  }
  if(gameAudio.state==='suspended'||gameAudio.state==='interrupted'){
    gameAudio.resume().catch(()=>{}); // A later tap can retry after a system interruption.
  }
}
for(const event of ['pointerup','touchend']){
  canvas.addEventListener(event,resumeGameAudio,{capture:true,passive:true});
}
function syncSound(){
  const b=el('sound');b.setAttribute('aria-pressed',String(!muted));
  b.setAttribute('aria-label',t(muted?'soundOn':'soundOff'));
  b.title=b.getAttribute('aria-label');
  if(sceneReady)instance?.SendMessage('拆楼现场','SetMuted',muted?'1':'0');
}
el('sound').onclick=()=>{
  muted=!muted;try{localStorage.setItem('yard-muted',muted?'1':'0');}catch{}
  if(!muted)resumeGameAudio();
  syncSound();if(currentPage==='site')canvas.focus();
};
const tabs=Array.from(el('desk').querySelectorAll('[data-tab]'));
function showPage(next){
  if(next===currentPage)return;
  const wasPlaying=currentPage==='site',playing=next==='site';
  if(!playing)pauseAdvance();
  currentPage=next;document.body.dataset.page=next;
  if(playing)advancePopup();
  el('scene').inert=!playing;
  el('shopPage').hidden=next!=='shop';el('awardPage').hidden=next!=='award';
  for(const tab of tabs){
    if(tab.dataset.tab===next)tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  }
  if(playing!==wasPlaying)instance?.SendMessage('拆楼现场','Workshop',playing?'0':'1');
  if(next==='shop'){paintWorkshop();}
  if(next==='award')paintAwards();
  if(playing)canvas.focus({preventScroll:true});
  else el(next==='shop'?'shopTitle':'awardTitle').focus({preventScroll:true});
}
tabs.forEach((tab,index)=>{
  tab.onclick=()=>showPage(tab.dataset.tab);
  tab.onkeydown=e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    e.preventDefault();
    const next=tabs[(index+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];
    showPage(next.dataset.tab);next.focus();
  };
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!utilityPanelOpen()&&currentPage!=='site'){e.preventDefault();showPage('site');}
});
const awardBook=window.yardAwards;
const groupProgress=new Map(),groupScroll=new Map();
let awardGroup=awardBook.groups[0][0],builtGroup=null,awardRows=[];
let latestAwards='{}',readAwards=null,awardState={},previousSceneName='';
const awardButtons=awardBook.groups.map(([id,label])=>{
  const button=document.createElement('button');
  button.type='button';button.textContent=label;button.setAttribute('aria-controls','awardScroll');
  button.onclick=()=>{
    if(awardGroup===id)return;
    groupScroll.set(awardGroup,el('awardScroll').scrollTop);
    awardGroup=id;paintAwards();
  };
  el('awardGroups').append(button);return button;
});
function awardRow(goal){
  const row=document.createElement('li');row.className='achievement';
  if(goal.discovery)row.classList.add('discovery');
  const mark=document.createElement('span');mark.className='medal';mark.setAttribute('aria-hidden','true');
  const copy=document.createElement('span');copy.className='description';
  const [name,condition]=awardBook.describe(goal,language);
  const title=document.createElement('b');title.textContent=name;copy.append(title);
  if(!goal.discovery){const detail=document.createElement('small');detail.textContent=condition;copy.append(detail);}
  const tally=document.createElement('span');tally.className='tally';
  row.append(mark,copy,tally);
  return {goal,row,tally,value:-1};
}
function paintAwards(){
  const rebuilt=builtGroup!==awardGroup;
  const dirty=readAwards!==latestAwards;
  if(!rebuilt&&!dirty)return;
  if(dirty){
    readAwards=latestAwards;
    try{
      const next=JSON.parse(latestAwards);
      if(next&&typeof next==='object'&&!Array.isArray(next))awardState=next;
    }catch{}
    groupProgress.clear();let earned=0;
    for(const goal of awardBook.goals){
      const pair=groupProgress.get(goal.group)||[0,0];
      pair[1]++;
      if(awardBook.progress(goal,awardState)===goal.target){earned++;pair[0]++;}
      groupProgress.set(goal.group,pair);
    }
    el('earned').textContent=t('unlocked',{n:earned+' / '+awardBook.goals.length});
  }
  if(rebuilt){
    builtGroup=awardGroup;
    const fragment=document.createDocumentFragment();
    awardRows=awardBook.goals.filter(goal=>goal.group===awardGroup).map(awardRow);
    for(const entry of awardRows)fragment.append(entry.row);
    el('achievements').replaceChildren(fragment);
  }
  awardBook.groups.forEach(([id,label],i)=>{
    const pair=groupProgress.get(id);
    const button=awardButtons[i],selected=id===awardGroup;
    button.setAttribute('aria-pressed',String(selected));
    button.textContent=t(groupTitles[id]);
    if(selected)el('awardSection').textContent=button.textContent+'　'+pair[0]+' / '+pair[1];
  });
  for(const entry of awardRows){
    const {goal,row,tally}=entry,value=awardBook.progress(goal,awardState);
    if(value===entry.value)continue;
    entry.value=value;
    const complete=value===goal.target;
    row.classList.toggle('complete',complete);
    tally.textContent=goal.discovery?t(complete?'cleared':'undiscovered'):value+' / '+goal.target;
  }
  if(rebuilt)el('awardScroll').scrollTop=groupScroll.get(awardGroup)||0;
}
window.yardAchievements=(name,stateJSON)=>{
  const scene=name||'';
  if(scene!==previousSceneName){previousSceneName=scene;el('sceneName').textContent=sceneLabel(scene);}
  if(typeof stateJSON!=='string'||stateJSON===latestAwards)return;
  latestAwards=stateJSON;
  if(currentPage==='award')paintAwards();
};
window.yardHud=(damage,canLeave,level,xp,next,reach,peak,rank,nextHole,mode,holeReach,holePeak)=>{
  if(!sceneReady){sceneReady=true;if(instance)setTimeout(syncSound,0);}
  el('mast').hidden=el('desk').hidden=el('goal').hidden=false;
  el('progress').value=damage;
  el('nextLot').hidden=!canLeave;
  el('level').textContent=levelLabel(level);
  el('xp').max=next;el('xp').value=xp;el('stats').textContent=xp+' / '+next;
  work={level,xp,next,reach,peak,rank,nextHole,mode,holeReach,holePeak};
  el('attackTools').hidden=!rank;
  for(const button of attackButtons)button.setAttribute('aria-pressed',String(Number(button.dataset.mode)===mode));
  queueHudSave();
  if(currentPage==='shop')paintWorkshop();
};
let changingLot=false;
for(const button of el('nextLot').querySelectorAll('button')){
  button.onclick=async()=>{
    if(changingLot||!instance||el('nextLot').hidden)return;
    changingLot=true;
    try{
      await yardTour.next();
      instance.SendMessage('拆楼现场','NextBuilding');
      if(currentPage==='site'&&!utilityPanelOpen())canvas.focus({preventScroll:true});
    }finally{changingLot=false;}
  };
}
window.yardNote=(s,d)=>{
  clearTimeout(noteTimer);el('note').textContent=s==='轻点楼身'?t('tap'):s;el('note').hidden=false;
  noteTimer=setTimeout(()=>el('note').hidden=true,d*1000);
};
window.yardImpact=(x,y)=>{
  const b=el('burst'),r=canvas.getBoundingClientRect();
  clearTimeout(impactTimer);
  b.style.left=(r.left+x*r.width)+'px';b.style.top=(r.top+(1-y)*r.height)+'px';
  b.hidden=false;b.style.animation='none';void b.offsetWidth;b.style.animation='';
  impactTimer=setTimeout(()=>{b.hidden=true;},350);
};
canvas.oncontextmenu=e=>e.preventDefault();
let hudTimer;
function saveHud(){
  if(sceneReady&&work)yardEntry.saveHud({work,state:latestAwards});
}
function queueHudSave(){clearTimeout(hudTimer);hudTimer=setTimeout(saveHud,350);}
window.addEventListener('pagehide',saveHud);
const previous=yardEntry.hud;
work={level:1,xp:0,next:14,reach:null,peak:16};
if(previous?.work&&Number.isInteger(previous.work.level)){
  const {level,xp,next,reach,peak,rank,nextHole,holeReach,holePeak}=previous.work;
  Object.assign(work,{level,xp,next,reach,peak:peak??16});
  if(Number.isInteger(holePeak))Object.assign(work,{rank,nextHole,holeReach,holePeak});
  latestAwards=typeof previous.state==='string'?previous.state:'{}';
}
el('level').textContent=work.level+' 级';el('xp').max=work.next;el('xp').value=work.xp;
el('stats').textContent=work.xp+' / '+work.next;
syncSound();
el('retry').onclick=()=>location.reload();
function loadFailed(){el('loading').hidden=false;el('loadMessage').textContent=t('failed');el('bar').hidden=true;el('retry').hidden=false;}
function enterScene(){
  const playing=currentPage==='site'&&!utilityPanelOpen();
  if(!yardEntry.finish(instance,canvas))return;
  syncSound();advancePopup();
  if(el('seedPanel').open)refreshSeed();
  if(playing)canvas.focus({preventScroll:true});
  else {instance.SendMessage('拆楼现场','Workshop','1');if(currentPage==='shop')paintWorkshop();}
}
window.yardFrame=(key,context)=>{gameAudio=context;yardEntry.frame(key);enterScene();};
function startYard(u){instance=u;enterScene();}

function utilityPanelOpen(){return Boolean(document.querySelector('.utility-panel[open]'));}
const languagePanel=el('languagePanel');
const languageOptions=[...languagePanel.querySelectorAll('[data-language]')];
const seedPanel=el('seedPanel'),seedInput=el('seedInput');
function seedStatus(key=''){
  el('seedStatus').hidden=!key;
  el('seedStatus').textContent=key?t(key):'';
}
function refreshSeed(){
  el('currentSeed').value=yardTour.code||'';
  el('copySeed').disabled=!yardTour.code;
  el('recreate').disabled=!instance||!sceneReady||changingLot||!seedInput.value.trim();
  if(!instance||!sceneReady)seedStatus('waitSeed');
  else if(!seedInput.getAttribute('aria-invalid'))seedStatus();
}
seedInput.addEventListener('input',()=>{
  seedInput.removeAttribute('aria-invalid');refreshSeed();
});
el('copySeed').onclick=async()=>{
  const input=el('currentSeed');
  if(!input.value)return;
  try{
    await navigator.clipboard.writeText(input.value);
    seedStatus('copied');
  }catch{
    input.focus();input.select();
    seedStatus('selectCopy');
  }
};
el('replaySeed').onsubmit=async event=>{
  event.preventDefault();
  if(el('recreate').disabled)return;
  const code=seedInput.value.trim();
  if(!yardTour.parse(code)){
    seedInput.setAttribute('aria-invalid','true');seedStatus('invalidSeed');seedInput.focus();return;
  }
  changingLot=true;el('recreate').disabled=true;
  try{
    const lot=await yardTour.replay(code);
    if(!lot){seedInput.setAttribute('aria-invalid','true');seedStatus('invalidSeed');return;}
    instance.SendMessage('拆楼现场','ReplayBuilding');
    previousSceneName=lot.name;el('sceneName').textContent=sceneLabel(lot.name);
    seedInput.value='';seedPanel.close();showPage('site');
  }finally{changingLot=false;refreshSeed();}
};
yardTour.opening.then(()=>{if(seedPanel.open)refreshSeed();});
function renderTerms(){
  const container=el('termsSections');
  const sections=window.yardTerms[language].map(([heading,...paragraphs],index)=>{
    const section=document.createElement('details'),title=document.createElement('summary');
    title.textContent=heading;section.append(title);
    section.open=container.children[index]?.open??(index===0);
    for(const text of paragraphs){
      const p=document.createElement('p');p.textContent=text;section.append(p);
    }
    if(index===2){
      const email=document.createElement('a');
      email.textContent='keliangzhu42@gmail.com';email.href='mailto:'+email.textContent;section.append(email);
      const invite=document.createElement('p'),repo=document.createElement('a');
      repo.href='https://github.com/Keliang23/blockbreak';
      repo.textContent='GitHub';repo.target='_blank';repo.rel='noopener noreferrer';
      const [before,after]=t('githubInvite').split('{repo}');
      invite.append(before,repo,after);section.append(invite);
    }
    return section;
  });
  container.replaceChildren(...sections);
}
for(const opener of el('siteFooter').querySelectorAll('[aria-controls]')){
  const panel=el(opener.getAttribute('aria-controls'));
  opener.onclick=()=>{
    panel.showModal();
    if(panel===languagePanel)panel.querySelector('[aria-pressed="true"]').focus();
    if(panel===seedPanel){seedInput.removeAttribute('aria-invalid');refreshSeed();}
    pauseAdvance();
    if(currentPage==='site')instance?.SendMessage('拆楼现场','Workshop','1');
  };
  panel.onclose=()=>{
    if(currentPage==='site')instance?.SendMessage('拆楼现场','Workshop','0');
    advancePopup();opener.focus({preventScroll:true});
  };
}
const staticText=[...document.querySelectorAll('[data-text]')].map(e=>[e,e.dataset.text]);
const textIds={shopTitle:'workshop',awardTitle:'awards',retry:'retry'};
for(const [id,key] of Object.entries(textIds))staticText.push([el(id),key]);
const labelIds=['xp','scene','game','progress','bar','awardGroups','desk'];
const accessible=[...labelIds.map(id=>[el(id),id]),...Array.from(document.querySelectorAll('[data-label]'),e=>[e,e.dataset.label])];
function applyLanguage(){
  document.documentElement.lang=language;document.title=t('brand1')+t('brand2');
  for(const option of languageOptions){
    const selected=option.dataset.language===language;
    option.setAttribute('aria-pressed',String(selected));
    if(selected)el('currentLanguage').textContent=option.textContent;
  }
  for(const [node,key] of staticText)node.textContent=t(key);
  for(const [node,key] of accessible)node.setAttribute('aria-label',t(key));
  seedInput.placeholder=t('seedPlaceholder');
  renderTerms();paintAdvance();
  el('openPrivacy').title=el('openPrivacy').getAttribute('aria-label');
  el('level').textContent=levelLabel(work.level);el('sceneName').textContent=sceneLabel(previousSceneName||yardTour.current?.name||'');
  el('loadMessage').textContent=t(el('retry').hidden?'loading':'failed');
  el('note').hidden=true;syncSound();
  readAwards=null;builtGroup=null;
  if(currentPage==='award')paintAwards();if(currentPage==='shop')paintWorkshop();
}
for(const option of languageOptions)option.onclick=()=>{
  language=option.dataset.language;
  try{localStorage.setItem('yard-language',language);}catch{}
  applyLanguage();
  languagePanel.close();
};
applyLanguage();

