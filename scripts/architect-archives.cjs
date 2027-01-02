'use strict';

// The demo is the single source for works, image credits and reading notes.
// Run with --check to compare published Markdown with the current demo.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const source = ['roles','data','knowledge','people'].map(n=>fs.readFileSync(path.join(root,'demo',n+'.js'),'utf8')).join('\n');
const {roles,projects,caseStudies,peopleReadings,readingSource} =
  vm.runInNewContext(source+';({roles,projects,caseStudies,peopleReadings,readingSource})',{},{timeout:5000});

const base = '建筑师资料';
const folders = ['1. 生平经历','2. 设计理念','3. 经典作品','4. 拓展资源'];
const profiles = Object.keys(roles).flatMap(id=>
  id==='lv' ? ['安妮·拉卡顿','让-菲利普·瓦萨尔'].map(name=>({id,name})) : [{id,name:roles[id].name}]);
const labels = {gallery:'照片与效果图',drawings:'图纸与分析图',maps:'导览图',diagrams:'原理示意'};
const num = n=>String(n).padStart(2,'0');
const url = s=>s.replace(/[ ()#&?]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
const text = s=>String(s).replaceAll('|','&#124;').replaceAll('\r','').replaceAll('\n',' ');
const link = (title,href)=>'['+text(title)+']('+href.replaceAll(' ','%20').replaceAll('(','%28').replaceAll(')','%29')+')';
const internal = (title,file)=>link(title,url(file));
const card = (p,i)=>num(i+1)+' '+p.name+'.md';
const originals = fs.readdirSync(path.join(root,'architects'),{withFileTypes:true}).filter(e=>e.isDirectory());
function archive(id){
  const found=originals.filter(e=>e.name.startsWith(id==='lv'?'安妮·拉卡顿':roles[id].name));
  assert.equal(found.length,1,id);
  return 'architects/'+found[0].name;
}

const marker = '<!-- 作品和阅读资料由 scripts/architect-archives.cjs 同步。 -->';
const pages = new Map();
function add(file,blocks){
  assert.ok(!pages.has(file),file);
  pages.set(file,[...blocks.filter(Boolean),marker].join('\n\n')+'\n');
}
const detail = {
  ky0:['杨经文回忆自宅实验，EdgeProp.my','https://www.edgeprop.my/content/868222/life%E2%80%99s-agenda-kenneth-yeang-ecological-bioclimatic-design'],
  ky3:['新加坡国家图书馆管理局的建筑档案','https://www.nlb.gov.sg/main/article-detail?cmsuuid=513772a1-771d-4c18-bbc1-72522ebc0ba7'],
  ky4:['Greenroofs 项目档案','https://www.greenroofs.com/projects/solaris-fusionopolis-phase-2b-one-north-singapore/'],
  ky5:['剑桥大学沃尔夫森学院专访中的作品记录','https://www.wolfson.cam.ac.uk/news/i-wake-wanting-set-world-fire-my-days-work-interview-eco-architect-ken-yeang'],
  nf2:['高层建筑与都市人居学会项目档案','https://www.skyscrapercenter.com/building/commerzbank-tower/780']
};
const projectNotes = {
  lv2:'事务所记录这里原有 46 棵松树。跨越沙地的金属框架由 12 根微型桩支撑，穿过房间的树干需要留出生长和摆动的空间。',
  lv3:'这栋住宅位于弗卢瓦拉克。米卢斯的 59 套社会住宅另有项目记录，两者都使用了冬季花园。',
  ky2:'这是未建成的竞赛方案。图像展示设计意图，无法据此判断实际运行效果。',
  ky4:'2010 年沿用工作台和 Greenroofs 的项目年份。部分报道采用 2011 年，引用时请注明来源。',
  fk0:'本页讨论 2001 年的原校舍。对照平面与剖面，先找教室外侧的阴影，再沿天花开口向上追踪热空气经过的空隙。图中没有给出实测的降温幅度。'
};
// Two reading routes through the same jointly authored projects.
const perspectives = [
  ['改造前后的餐桌、起居室与阳台可以怎样重新安排？','同一层住户在施工前后怎样进入新阳台？','从客厅能看到哪些原来的树？哪些树穿过了房间？','冬天供暖的房间与夏天能使用的空间相差多少？','观众从入口走到展厅，可以在哪些地方自行改变路线？','当旧大厅不设固定展览时，这片空场还能承担哪些活动？'],
  ['从施工轴测图找出新楼板在哪里落地，怎样与旧结构衔接。','对照偶数层改造前后的图纸，找出外墙和新增构件的位置。','沿场地剖面找微型桩，在平面上寻找树干穿过楼板的开口。','沿横剖面辨认木构内室、金属骨架和朝向花园的透明围护。','沿着剖面读一遍观众的路线，区分旧结构和新交通设施。','对照剖面和流线轴测，找出两座大厅共用和各自独立的部分。']
];

function sourceLink(a){
  const limited = /^(?:https:\/\/trhamzahyeang\.co\/|https:\/\/www\.commerzbank\.de\/|https:\/\/www\.architectmagazine\.com\/project-gallery\/magney-house_o)/i.test(a.url);
  return link(a.source+(limited?'（访问可能受限）':''),a.url);
}

function figures(p,key){
  const rows=p[key]||[];
  if(!rows.length) return '';
  const heading=(key==='drawings'&&p.drawingLabel)||labels[key];
  const note={diagrams:'\n\n以下为课堂原理示意，无比例，不能作为原设计图或施工依据。',maps:'\n\n导览图用于定位和辨认路线。'}[key]||'';
  return ['## '+heading+' · '+rows.length+note,'','| 图名与本地文件 | 署名 | 发表页 |','| --- | --- | --- |',
    ...rows.map(a=>'| '+internal(a.title,'../../../demo/'+a.path)+' | '+text(a.credit)+' | '+sourceLink(a)+' |')
  ].join('\n');
}

function workPage(profile,folder,p,i){
  const {name,id}=profile;
  const work=projects[id], cover=p.gallery.find(a=>a.path===p.photo);
  assert.ok(cover,p.id);
  const study=caseStudies[id];
  const thought=study.project===p.name
    ? ['## 案例推演','',...Object.entries(study.教学推演).map(([title,s])=>'- **'+title+'**　'+s)].join('\n')
    : '';
  const group = id==='lv';
  const partner=group?profiles.find(x=>x.id===id&&x.name!==name):null;
  const subject=group?'拉卡顿与瓦萨尔共同作品':name;
  const previous=work[i-1], next=work[i+1];
  const extra=detail[p.id];
  const source=extra?link(extra[0],extra[1])+' · '+link('原项目链接（访问可能受限）',p.url):link(p.source,p.url);
  const focus=group?'**读图问题**　'+perspectives[name==='安妮·拉卡顿'?0:1][i]:'';
  const boundary=(!p.drawings?.length)?'> 当前档案未收录原设计图纸。照片、导览图和教学示意按类型分列。':'';
  add(folder+'/'+card(p,i),[
    '# '+p.name,
    [p.en!==p.name&&p.en,subject,p.city,p.year,p.type].filter(Boolean).join('　·　'),
    nav(name,2),
    focus,
    '!'+internal(p.name+' · '+cover.title,'../../../demo/'+cover.path),
    '*'+cover.title+'　·　'+cover.credit+'　·　'+sourceLink(cover)+'*',
    '## 作品与场地',p.intro,p.site,
    '## 设计理念与绿色策略',p.strategy,p.green,
    '<details>\n<summary>设计说明与理念</summary>\n\n'+p.design+'\n\n'+p.concept+'\n\n</details>',
    '## 构造与读图',p.technical,'**读图练习**　'+p.action,
    projectNotes[p.id]?'**资料说明**　'+projectNotes[p.id]:'',
    p.id==='fk0'?link('原校舍剖面图的发表页','https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture/5717ead2e58ece074f00033a-primary-school-in-gando-kere-architecture-section')+' · '+link('普利兹克奖档案中的建校与屋顶说明','https://www.pritzkerprize.com/laureates/diebedo-francis-kere'):'',
    thought,boundary,
    ...['drawings','maps','diagrams','gallery'].map(k=>figures(p,k)),
    '## 出处与关联资料',source,
    '项目档案署名　'+p.credit,
    internal('原案例研究','../../../'+archive(id)+'/examples/代表项目案例.md')+' · '+internal('来源与核验','../../../'+archive(id)+'/references/来源与核验.md'),
    partner?internal('从'+partner.name+'的角度读这一项目','../../'+partner.name+'/'+folders[2]+'/'+card(p,i)):'',
    [previous&&internal('← '+previous.name,card(previous,i-1)),internal('作品目录','README.md'),next&&internal(next.name+' →',card(next,i+1))].filter(Boolean).join('　·　')
  ]);
}

function nav(name,current){
  return [internal('全部建筑师','../../README.md'),internal(name,'../README.md'),
    ...folders.map((f,k)=>internal(f,(current===k?'':'../'+f+'/')+'README.md'))].join(' · ');
}
function collection(profile) {
  const {name,id}=profile, role=roles[id], work=projects[id];
  const dir=base+'/'+name+'/';
  const folder=dir+folders[2];
  const together=id==='lv';
  const credits=together?'这六项为安妮·拉卡顿与让-菲利普·瓦萨尔的共同作品。两份目录分别从使用体验与构造切入，读图问题为课堂整理。相关合作建筑师见各项目署名。':'';
  const counts=p=>[p.gallery.length,p.drawings?.length||0,p.maps?.length||0,p.diagrams?.length||0].join(' | ');
  const table=['| 项目 | 年份 | 所在地 | 照片及效果图 | 图纸 | 导览图 | 示意图 |','| --- | --- | --- | ---: | ---: | ---: | ---: |',
    ...work.map((p,i)=>'| '+internal(p.name,card(p,i))+' | '+text(p.year)+' | '+text(p.city)+' | '+counts(p)+' |')].join('\n');
  const study=caseStudies[id];
  const anchor=work.findIndex(p=>p.name===study.project);
  assert.ok(anchor>=0,id);
  const note=together?'### 补充研究 · 米卢斯 59 套住宅\n\n'+
    '法国米卢斯的内佩尔花园住宅于 2014、2015 年交付，共有 59 套社会租赁住宅和商铺。这个项目另见原研究笔记，未计入工作台的 48 项。可以对照弗卢瓦拉克的拉达匹住宅，比较冬季花园在独立住宅和集合住宅中的使用方式。\n\n'+
    link('米卢斯项目原文','https://www.lacatonvassal.com/index.php?idp=76')+' · '+internal('拉达匹住宅',card(work[3],3)):'';
  const legacy={
    gm:'### 补充档案 · 多恩住宅\n\n多恩住宅（Done House，1991 年）位于澳大利亚新南威尔士州。沿着窗墙看檐口、门窗与室外平台的关系，试着画出低角度阳光和侧风雨各能到达的位置。照片出自原档案，此项目未计入工作台的 48 项。\n\n'+
      internal('多恩住宅照片 · Reiner Blunck','../../../demo/images/projects/gm/4.jpg')+' · '+
      link('普利兹克奖作品档案','https://www.pritzkerprize.com/laureates/2002'),
    fk:'### 旧图核对\n\n'+
      '- '+internal('布基纳理工学院檐下旧图','../../../demo/images/projects/fk/4.jpg')+' 与'+
      internal('作品页',card(work[4],4))+'的「屋檐下的视角」为同一照片的不同尺寸版本。照片署名 Kéré Architecture。\n'+
      '- '+internal('待核对的红色圆形建筑照片','../../../demo/images/projects/fk/4-original.jpg')+' 保留在原目录。项目名称、设计者与摄影署名尚未核实，请勿将它作为布基纳理工学院的照片引用。'
  }[id];
  add(folder+'/README.md',[
    '# '+name+' · 经典作品',nav(name,2),credits,
    '点击项目名可阅读设计说明、看图和核对作者。图纸栏合计设计图、手稿与分析图。自绘示意与导览图单独计数。',table,
    '## 从一个问题读起',internal(study.project,card(work[anchor],anchor))+'　'+study.档案摘要.情境+study.档案摘要.决策,
    note,legacy,
    internal('原研究笔记与案例比较','../../../'+archive(id)+'/examples/代表项目案例.md')+' · '+internal('图像目录','../../../demo/images/projects/'+id+'/')
  ]);
  work.forEach((p,i)=>workPage(profile,folder,p,i));
  const rows=peopleReadings[id], order=together?(name==='安妮·拉卡顿'?[1,0,2]:[2,0,1]):[0,1,2];
  const stories=order.flatMap(n=>{
    const r=rows[n];
    const kind=together?['共同经历','拉卡顿访谈','瓦萨尔访谈'][n]:r.topic;
    return ['## '+r.title,'*'+kind+'*',r.body,link(readingSource(r),r.url)+'　'+r.reference];
  });
  const index=Object.keys(peopleReadings).indexOf(id)+1;
  add(dir+folders[3]+'/README.md',[
    '# '+name+' · 拓展资源',nav(name,3),
    '以下内容根据公开资料整理为中文转述。需要引用原话时，请按篇名、日期和页码核对原文。',...stories,
    '## 继续查阅',
    '- '+internal('建筑师拓展阅读手册（PDF）','../../../demo/architect-readings.pdf')+'，本组见第 '+index+' 页。\n'+
    '- '+internal('工作台的原始出处与资料使用说明','../../../'+archive(id)+'/references/来源与核验.md')+'\n'+
    '- '+internal('人物年表和生平来源','../'+folders[0]+'/README.md')
  ]);
}
profiles.forEach(collection);
function sync(check){
  const changes=[];
  for(const [name,content] of pages){
    const file=path.join(root,name);
    assert.ok(file.startsWith(path.join(root,base)+path.sep));
    const prior=fs.existsSync(file)?fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'):null;
    if(prior===content) continue;
    changes.push(name);
    if(!check){
      assert.ok(prior===null||prior.includes(marker),'不会覆盖手写文档 '+name);
      fs.mkdirSync(path.dirname(file),{recursive:true});
      fs.writeFileSync(file,content,'utf8');
    }
  }
  if(check) assert.deepEqual(changes,[], '请运行 node scripts/architect-archives.cjs 同步资料。变更文件 '+changes.join('、'));
  return changes.length;
}
if(require.main===module) {
  const check=process.argv.includes('--check');
  const count=sync(check);
  console.log('已核对 '+profiles.length+' 位建筑师的 '+pages.size+' 篇作品与拓展文档，已更新 '+count+' 篇。');
}
module.exports={sync,pages,profiles,folders,card,projects,peopleReadings};
