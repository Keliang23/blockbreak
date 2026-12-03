'use strict';

window.yardAwards = (() => {
  const groups = [
    ['site','现场'], ['workshop','工坊'], ['touch','手感'],
    ['families','建筑'], ['landmarks','地标'], ['fiction','虚构']
  ];
  // Ordered by Architecture.SceneName: RegionalNames, LandmarkModels' discovery slots, FictionNames.
  const models = {
    families: [
      "合掌造", "高脚木屋", "半木构", "草皮农舍", "通科南",
      "普韦布洛土屋", "泥砖塔宅", "巴塔马里巴塔屋", "巴索托圆屋", "法勒会屋",
      "毡帐", "风塔院宅", "伊班长屋", "包豪斯", "风格派",
      "粗野主义", "装饰艺术", "新陈代谢派", "行走聚落", "连续壳屋",
      "螺旋栖居", "倒晶体楼阁", "哥特式", "构成主义", "表现主义",
      "解构主义", "高技派", "张拉膜建筑", "印度阶梯井", "新艺术运动"
    ],
    landmarks: ({"names":["“半空晾汤圆”","“谁的牙签忘收了”","“糖葫芦信号满格”","“方糖集体崴脚”","“四条腿的衣帽架”","“全城都听我的闹钟”","“风大就加班”","“这锅饺子盖不上盖”","“红绳跳双摇”","“披萨被咬了一圈”","“云端烤串签”","“飞碟还在等位”","“顶着板凳去上班”","“桥抬个胳膊让让船”","“双胞胎借根晾衣绳”","“全城找它开汽水”","“泡泡忘了戳”","“毛巾拧到云里”","“这块蛋糕切薄了”","“谁的毛线团掉了”","“酸黄瓜来开会”","“屋檐上又长了屋檐”","“站直了算我输”","“阳台开盲盒”","“水管坚持穿外面”","“这根鱼骨误了车”","“自来水也走高架”","“窗户比墙更敬业”","“谁把衣架落海边了”","“石头把自己圈住了”","“锡纸揉完别扔”","“搬家纸箱先堆着”","“铅笔削得有点狠”","“蘑菇村没带伞”","“种菜得先爬楼梯”","“蒸笼还差一屉”","“起床先扭个腰”","“腰带又紧了一格”","“飞碟来借个碗”","“书摞歪了照常借”","“谁把船停楼顶了”","“莲蓬今天接雨水”","“丸子串错签了”","“仓鼠的豪华跑球”","“帆上有房出租”","“削苹果一圈到底”","“楼下的水龙头忘关了”","“戴草帽的保温杯”","“玉米棒分两栋卖”","“给云量个体温”"]}).names,
    fiction: [
      "死星", "千年隼", "进取号", "TARDIS", "袋底洞",
      "碧姬公主城堡", "米德加", "移动城堡"
    ]
  };
  const englishModels={
    families:['Gassho-zukuri','Stilt house','Half-timbered house','Turf farmhouse','Tongkonan','Pueblo adobe','Mudbrick tower house','Batammariba tower house','Basotho roundhouse','Fale meeting house','Yurt','Windcatcher courtyard','Iban longhouse','Bauhaus','De Stijl','Brutalism','Art Deco','Metabolism','Walking settlement','Shell house','Spiral dwelling','Inverted crystal pavilion','Gothic','Constructivism','Expressionism','Deconstructivism','High-tech architecture','Tensile architecture','Indian stepwell','Art Nouveau'],
    landmarks:[
      '“Dumplings on a Spin Cycle”','“Who Left Their Toothpick?”','“Full Bars on a Candy Stick”','“Sugar Cubes with Sprained Ankles”','“The Four-Legged Coat Rack”',
      '“Everyone Hears My Alarm”','“Overtime When Windy”','“The Lid Won’t Fit These Dumplings”','“Double Dutch in Red”','“Someone Bit the Pizza”',
      '“Skewers in the Clouds”','“Flying Saucer on the Waitlist”','“Wearing a Stool to Work”','“Lift an Arm, Let the Boats Through”','“Twins Share a Clothesline”',
      '“Anyone Need a Bottle Opener?”','“Forgot to Pop the Bubbles”','“Wring That Towel Sky-High”','“Who Cut This Slice So Thin?”','“Who Dropped Their Yarn?”',
      '“Pickle at a Board Meeting”','“The Roof Grew Another Roof”','“I Dare You to Stand Straight”','“Balcony Lucky Dip”','“The Pipes Insist on Staying Outside”',
      '“This Fishbone Missed Its Train”','“Even Tap Water Takes the Overpass”','“The Windows Do All the Work”','“Who Left a Hanger by the Sea?”','“The Rocks Fenced Themselves In”',
      '“Don’t Toss That Crumpled Foil”','“Leave the Moving Boxes There”','“Someone Oversharpened the Pencil”','“Mushroom Village Forgot Its Umbrella”','“Take the Stairs to the Vegetable Patch”',
      '“Room for One More Steamer”','“Morning Twist”','“One More Notch on the Belt”','“The Saucer Came for a Bowl”','“Crooked Stack, Open Library”',
      '“Who Parked a Boat on the Roof?”','“Lotus Pod Rain Catcher”','“Meatballs on the Wrong Skewer”','“The Deluxe Hamster Ball”','“Rooms for Rent on a Sail”',
      '“Peel the Apple in One Go”','“Someone Left the Tap Running”','“A Thermos in a Straw Hat”','“Twin Corncobs, Sold Separately”','“Taking a Cloud’s Temperature”'
    ],
    fiction:['Death Star','Millennium Falcon','Enterprise','TARDIS','Bag End','Peach’s Castle','Midgar','Howl’s Moving Castle']
  };
  const englishSeries={
    building:[['First Lot','New in Town','A Street of Your Own','Wrecking Crew','Half a Century','Hundred Club','City Regular','Five Hundred Shifts'],n=>'Finish '+n+' '+(n===1?'building':'buildings')],
    hit:[['First Knock','Finding a Rhythm','Hundred Hits','Dust Maker','Sure Shot','Three Thousand Echoes'],n=>'Land '+n+' '+(n===1?'hit':'hits')],
    chain:[['Two in a Row','Chain Reaction','Pull One Thread','Dominoes'],n=>'Bring down '+n+' pieces in one chain'],
    level:[['Apprentice','Strong Start','Tool Hand','On Your Own','Foreman','Old Hand'],n=>'Reach level '+n],
    schools:[['Eye for Style','Style Guide'],n=>'Finish buildings from '+n+' architectural movements'],
    families:[['Half a Sketchbook','Architectural Survey'],n=>'Finish '+n+' different building styles'],
    landmarks:[['City Stroll','World Tour','Around the World'],n=>'Finish '+n+' different landmarks'],
    fiction:[['Across Worlds','That’s a Wrap'],n=>'Finish '+n+' different fictional builds']
  };
  const materials=['stone','concrete','brick','wood','metal','glass','ceramic'];
  const materialTitles=[['First Chip','Stone Pile'],['Dust Cloud','Concrete Jungle'],['Loose Mortar','Brick by Brick'],['First Splinter','Wood Shavings'],['First Clang','Ringing Steel'],['First Tinkle','Shattered Light'],['First Shard','Broken Tiles']];
  materials.forEach((material,i)=>{englishSeries['material-'+i]=[materialTitles[i],n=>'Hit '+material+' '+n+' '+(n===1?'time':'times')];});
  const modelSlots=new Map();
  for(const group of Object.keys(models))models[group].forEach((name,i)=>modelSlots.set(name,[group,i]));
  function modelName(name,language){
    const slot=modelSlots.get(name);
    if(!slot||language==='zh-CN')return name;
    const catalog=language==='en'?englishModels:window.yardCatalogText[language];
    return catalog[slot[0]][slot[1]];
  }
  const goals = [];
  let titleSlot=0;
  function add(group,id,name,detail,target,read,discovery=false,enName='',enDetail=''){
    goals.push({group,id,name,detail,target,read,discovery,enName,enDetail});
  }
  function series(group,prefix,steps,names,detail,read,englishNames){
    const [titles,condition]=englishSeries[prefix];
    steps.forEach((n,i)=>{
      add(group,prefix+'-'+n,names[i],detail(n),n,read,false,(englishNames||titles)[i],condition(n));
      Object.assign(goals[goals.length-1],{series:prefix,titleSlot:titleSlot++});
    });
  }
  series('site','building',[1,5,10,25,50,100,250,500],
    ['第一栋','初来乍到','拆过一条街','拆迁熟手','半百工地','百栋老手','城中常客','五百次收工'],
    n=>n===1?'拆完第 1 栋楼':'累计拆完 '+n+' 栋楼',s=>s.buildings);
  series('site','hit',[1,25,100,500,1500,3000],
    ['开工第一响','渐入佳境','百发有声','点石成尘','手上有准','三千回响'],
    n=>'累计命中 '+n+' 次',s=>s.hits);
  series('site','chain',[2,4,6,10],['接二连三','一呼百应','牵一发动全身','多米诺'],
    n=>'一次连塌 '+n+' 个构件',s=>s.chain);

  series('workshop','level',[2,3,5,10,20,30],
    ['学徒报到','开门红','工具熟手','独当一面','工地师傅','老手出山'],
    n=>'达到 '+n+' 级',s=>s.level);
  series('workshop','level',[4,8,12,16],["拆出手感","一锤开面","熟能生巧","挥洒自如"],
    n=>'达到 '+n+' 级',s=>s.level,["Getting the Hang of It","Open Wide","Practised Hand","In Full Swing"]);
  series('site','building',[3,15,75],["街角三栋","一个街区","天际线"],
    n=>'累计拆完 '+n+' 栋楼',s=>s.buildings,["Around the Corner","City Block","Skyline"]);
  series('site','hit',[10,250,1000],["初试身手","稳稳落点","千锤百炼"],
    n=>'累计命中 '+n+' 次',s=>s.hits,["First Shift","Steady Hand","A Thousand Blows"]);
  series('site','chain',[3,8,15],["三连响","摇摇欲坠","一片轰鸣"],
    n=>'一次连塌 '+n+' 个构件',s=>s.chain,["Triple Rumble","On the Brink","Thunderous Fall"]);
  series('families','families',[4,8,20],["四方来客","风格漫步","阅楼无数"],
    n=>'拆过 '+n+' 种建筑风格',s=>count(s.families),["Four Corners","Style Walk","Well Travelled"]);
  series('landmarks','landmarks',[3,15,40],["城市明信片","半张地图","足迹满城"],
    n=>'拆过 '+n+' 座不同地标',s=>s.landmarks,["City Postcards","Half a Map","City Footprints"]);

  // Same order as the ImpactMaterial enum in YardAudio.cs.
  [
    ['石材','石面初响','碎石成堆'],['混凝土','灰尘扬起','水泥森林'],['砖','砖缝开张','砖落成垛'],
    ['木材','木屑纷飞','满地刨花'],['金属','金属颤音','铿锵作响'],['玻璃','清脆一声','碎光满地'],
    ['陶材','瓷片落地','瓦砾叮当']
  ].forEach(([material,first,again],index)=>series('touch','material-'+index,[1,25],[first,again],
    n=>'累计命中'+material+' '+n+' 次',s=>s.materials?.[index]));

  function bit(mask,index){return ((Number(mask)>>>0)>>>index)&1;}
  function count(mask){
    let n=Number(mask)>>>0,total=0;
    while(n){n&=n-1;total++;}
    return total;
  }
  series('families','schools',[3,9],['风格初识','风格通'],
    n=>'拆过 '+n+' 种建筑流派',s=>s.schools);
  series('families','families',[13,26],['半本建筑志','建筑通览'],
    n=>'拆过 '+n+' 种普通建筑',s=>count(s.families));
  series('landmarks','landmarks',[10,25,50],['城市漫游','世界巡游','环游世界'],
    n=>'拆过 '+n+' 座不同地标',s=>s.landmarks);
  series('fiction','fiction',[3,8],['次元旅客','片场收工'],
    n=>'拆过 '+n+' 种虚构建筑',s=>count(s.fiction));
  for (const [group,names] of Object.entries(models)){
    names.forEach((name,index)=>{
      const read=group==='landmarks'?
        s=>index<32?bit(s.landmarksLow,index):bit(s.landmarksHigh,index-32):
        s=>bit(s[group],index);
      add(group,'find-'+group+'-'+index,name,'拆完'+name,1,read,true,englishModels[group][index]);
    });
  }
  function progress(goal,state){
    return Math.min(goal.target,Math.max(0,Math.trunc(Number(goal.read(state)))||0));
  }
  const conditions={building:0,hit:1,chain:2,level:3,schools:7,families:8,landmarks:9,fiction:10};
  function describe(goal,language){
    if(goal.discovery)return [modelName(goal.name,language),''];
    if(language==='zh-CN')return [goal.name,goal.detail];
    if(language==='en')return [goal.enName,goal.enDetail];
    const catalog=window.yardCatalogText[language],series=goal.series;
    let key=conditions[series],values={n:goal.target};
    if(series.startsWith('material-')){
      key=6;values.material=catalog.materials[Number(series.slice(9))];
    }
    const detail=catalog.conditions[key].replace(/\{(\w+)\}/g,(_,token)=>values[token]);
    return [catalog.titles[goal.titleSlot],detail];
  }
  return {groups,goals,progress,describe,modelName,names:models};
})();
