'use strict';

const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const paths = {
  talk:'M20 14a4 4 0 0 1-4 4H9l-5 3V7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z M8 9h8 M8 13h5',
  library:'M3 4h4v16H3z M9 4h4v16H9z M15 5l3-1 4 15-3 1z',
  audit:'M6 5h12v16H6z M9 3h6v4H9z M9 13l2 2 4-4',
  save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  arrow:'M4 12h16m-6-6 6 6-6 6', up:'M12 20V4m-7 7 7-7 7 7',
  plus:'M12 5v14M5 12h14', close:'M5 5l14 14M19 5 5 19',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  check:'M4 12l5 5L20 6', external:'M14 4h6v6M20 4 9 15M10 5H4v15h15v-6',
  upload:'M4 16v4h16v-4M12 16V4m-5 5 5-5 5 5',
  logo:'M3 21V10L12 3l9 7v11H3Zm5 0V10l4-3 4 3v11m-4 0V11',
  reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
  image:'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M16 8h.1'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key] || paths.plus}"/></svg>`;
const navs = {talk:'对话台',library:'资料库',audit:'方案体检'};
const modes = {idea:'理念问答',review:'方案评图',study:'案例解读'};
const ids = Object.keys(roles);
const storeKey = 'green.v1.5';
try { if (!localStorage.getItem(storeKey)) { const previous = localStorage.getItem('green.v1.4') || localStorage.getItem('green.v1.1'); if (previous) localStorage.setItem(storeKey, previous); } } catch {}
const total = criteria.reduce((count, criterion) => count + criterion.evidence.length, 0);
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storeKey) || '{}') || {}; } catch { saved = {}; }

const savedPage = location.hash === '#reading' ? 'library' : saved.page === 'metrics' ? 'audit' : saved.page;
let page = ['talk','library','audit'].includes(savedPage) ? savedPage : 'talk';
let mode = ['idea','review','study'].includes(saved.mode) ? saved.mode : 'idea';
let who = ids.includes(saved.who) ? saved.who : 'lv';
const chosen = Object.fromEntries(ids.map(key => [key, projects[key][saved.chosen?.[key]] ? Number(saved.chosen[key]) : 0]));
let threads = saved.threads || {};
let drafts = saved.drafts || {};
let studyUrls = saved.studyUrls || {};
let studyUrl = studyUrls[who] || '';
let historyThread = '';
let selectedTurn = null;
let planRevision = 0;
let evidence = criteria.map((criterion, index) => criterion.evidence.map((_, item) => Boolean(saved.evidence?.[index]?.[item])));
let drawing = '';
let filename = '';
let sample = false;
let timer;

const role = () => roles[who];
const work = () => projects[who][chosen[who]];
const kind = () => page === 'library' ? 'study' : mode;
const space=saved.space||{folders:[],folder:'',chats:{},active:{}};
const thread=currentChat;
const baseThread = () => `${who}:${kind()}:${kind() === 'study' ? (page === 'talk' ? studyUrl.trim() : work().id) : ''}`;
const messages = () => {
  const list = threads[historyThread || thread()] || [];
  return selectedTurn === null ? list.slice(-6) : list.slice(selectedTurn, selectedTurn + 1);
};
const historyItems = () => {
  const prefix = `${who}:${kind()}:`;
  return Object.entries(threads).filter(([key,list]) => {
    if (!key.startsWith(prefix) || !list?.length) return false;
    return key===thread();
  }).flatMap(([key,list]) => list.map((item,index) => ({key,index,...item}))).reverse();
};
const doneCount = list => list.filter(Boolean).length;
const evidenceCount = () => evidence.reduce((count, list) => count + doneCount(list), 0);
const criteriaDone = index => evidence[index].every(Boolean);
const missingItems = () => criteria.flatMap((criterion, index) => criterion.evidence
  .map((text, item) => evidence[index][item] ? null : {title:criterion.title, item:text})
  .filter(Boolean));

function migrateLegacy(){
  if (saved.migratedFromV1) return;
  let legacy = [];
  try { legacy = JSON.parse(localStorage.getItem('green.v1') || '[]') || []; } catch { legacy = []; }
  if (Array.isArray(legacy) && legacy.length) {
    const target = 'lv:idea:';
    threads[target] = threads[target] || [];
    legacy.slice().reverse().forEach(record => {
      if (record.q && record.a) threads[target].push({q:record.q, a:record.a, time:record.time || 'V1.0 记录'});
    });
  }
  saved.migratedFromV1 = true;
}
function persist(){
  studyUrls[who] = studyUrl;
  try { localStorage.setItem(storeKey, JSON.stringify({page,mode,who,chosen,threads,drafts,studyUrls,evidence,space,migratedFromV1:true})); }
  catch { toast('本地存储不可用，请在关闭前导出对话。'); }
}
function toast(text){
  const notice = $('#notice');
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.textContent = ''; }, 2900);
}
function now(){ return new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date()); }
function act(key,text,cls='btn',extra=''){ return `<button type="button" class="${cls}" data-act="${esc(key)}" ${extra}>${text}</button>`; }
function out(url,name){ return `<a class="link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ${icon('external')}</a>`; }

function sidebar(){
  return `<div class="brand">${icon('logo')}<div class="brand-text"><b>绿建大师</b><small class="mono">DESIGN DESK</small></div></div>
  <nav>${Object.entries(navs).map(([key,label],index) => act(`page:${key}`,`${icon(key)}<span class="nav-label">${label}</span><span class="nav-index mono">0${index + 1}</span>`,`nav${page === key ? ' active' : ''}`,page === key ? 'aria-current="page"' : '')).join('')}</nav>
  ${act('meeting','会议模式','nav meeting-entry')}${act('mobile-space','历史','mobile-space')}${workspacePanel()}
  <div class="foot"><span class="dot"></span><div><b>${modelConfig.online?'在线工作台':'离线工作台'}</b><small class="mono">V2</small></div></div>`;
}
function whoCards(cls=''){
  return `<div class="who-grid ${cls}">${ids.map(key => `<button class="who-card" data-act="who:${key}" aria-pressed="${who === key}">
    <span class="who-photo"><img src="images/architects/${key}.jpg" alt="${esc(roles[key].name)}">${who === key ? `<span class="who-check">${icon('check')}</span>` : ''}</span>
    <span class="who-name">${esc(roles[key].name)}</span>
    <span class="who-focus">${esc(roles[key].focus)}</span>
  </button>`).join('')}</div>`;
}
function tags(project){ return `<div class="tagline">${project.tags.split('、').map(tag => `<span class="tag">${esc(tag)}</span>`).join('')}</div>`; }

function assetSection(project, group, heading) {
  const cards = (project[group] || []).map((asset, index) => {
    if (!asset.path || (group === 'gallery' && asset.path === project.photo)) return '';
    const title = esc(asset.title);
    const source = asset.url ? out(asset.url, asset.source || '来源') : esc(asset.source);
    return `<article class="asset-card">
      <button data-act="zoom-asset:${project.id}:${group}:${index}" class="asset-preview" aria-label="放大${title}">
        <img src="${esc(asset.path)}" alt="${title}" loading="lazy">
      </button>
      <strong>${title}</strong>
      <small>${asset.credit && asset.credit !== asset.source ? esc(asset.credit) + ' · ' : ''}${source}</small>
    </article>`;
  }).join('');
  if (!cards) return '';
  return `<section class="case-assets case-${group}"><h3>${esc(heading)}</h3><div class="asset-grid">${cards}</div></section>`;
}

function drawingSummary(project) {
  if (project.drawings?.length) return `图纸 ${project.drawings.length} 张`;
  return project.diagrams?.length ? '原理示意' : '';
}

function photo(project) {
  const main = project.gallery?.find(asset => asset.path === project.photo);
  const cover = project.photo
    ? act(`zoom:${project.id}`, `<img src="${esc(project.photo)}" alt="${esc(project.name)}"><span class="zoom">${icon('expand')} 放大</span>`, 'cover', 'aria-label="放大项目图片"')
    : out(project.url, '查看项目来源');
  const drawings = assetSection(project, 'drawings', project.drawingLabel || '项目图纸');
  const gap = drawings ? '' : `<p class="drawing-gap">原始图纸暂缺 · ${out(project.url, '查看项目档案')}</p>`;
  const jump = drawingSummary(project);
  return `<div class="asset-actions">
      ${jump ? act('jump:' + (drawings ? 'drawings' : 'diagrams'), '查看' + jump + ' ↓', 'btn') : ''}
      ${act('jump:projects', '返回作品列表 ↑', 'link')}
    </div>
    ${cover}
    <div class="byline"><span>${esc(main?.credit || project.credit)}</span>${out(main?.url || project.url, main?.source || project.source)}</div>
    ${assetSection(project, 'gallery', '项目现场与效果图')}
    ${drawings}
    ${assetSection(project, 'maps', '参观导览')}
    ${assetSection(project, 'diagrams', '设计原理示意')}
    ${gap}`;
}

function gallery() {
  const cards = projects[who].map((project, index) => {
    const thumb = project.photo ? `<img src="${esc(project.photo)}" alt="">` : '<span class="missing-thumb">主图暂缺</span>';
    const summary = drawingSummary(project);
    const selected = chosen[who] === index;
    return act(`pick:${index}`, `<div class="project-image">${thumb}
      <span class="project-index mono">0${index + 1}</span>
      <span class="project-mark">${selected ? icon('check') : ''}</span>
      ${summary ? `<span class="asset-count">${summary}</span>` : ''}
    </div><strong>${esc(project.name)}</strong><small>${esc(project.city)} · ${esc(project.year)}</small>`, 'project', `aria-pressed="${selected}"`);
  }).join('');
  return `<div class="gallery">${cards}</div>`;
}

function jumpToCasePart(part) {
  const selectors = { projects: '.gallery', detail: '.detail', drawings: '.case-drawings', diagrams: '.case-diagrams' };
  const target = $(selectors[part]);
  if (!target) return;
  target.scrollIntoView({ block: 'start' });
  (target.querySelector('[aria-pressed="true"]') || target.querySelector('button'))?.focus({ preventScroll: true });
}

function detail(project,head=true){ const sections=[['设计说明',project.design||project.intro],['设计理念',project.concept],['绿建思维',project.green],['场地处理',project.site],['技术路径',project.technical]].filter(([,text])=>text); return `<article class="detail">${head ? `<div class="eyebrow">${esc(project.type)} · ${esc(project.city)} · ${esc(project.year)}</div><h2>${esc(project.name)}</h2>` : ''}${photo(project)}${tags(project)}<div class="case-depth">${sections.map(([title,text])=>`<section><h3>${esc(title)}</h3><p class="copy">${esc(text)}</p></section>`).join('')}<details><summary>设计策略与应用练习</summary><p class="copy"><b>策略</b> ${esc(project.strategy)}</p><p class="copy"><b>练习</b> ${esc(project.action)}</p></details></div><div class="source-box"><span>资料来源</span>${out(project.url,project.source)}</div></article>`; }

function planPanel(){
  return `<section class="plan-panel">
    <div class="plan-head"><div><span class="eyebrow">UPLOAD / PLAN</span><h2>方案图纸</h2></div>${drawing ? act('remove',icon('close')+'移除图纸','btn ghost') : ''}</div>
    <div class="plan">${drawing ? act('zoom:plan',`<img src="${esc(drawing)}" alt="放大方案图纸">`,'planView') : `<div class="plan-empty">${icon('upload')}<h3>添加一张平面图或剖面图</h3><p>JPG、PNG 或 WebP · 最大 12 MB</p></div>`}</div>
    <div class="plan-actions">${act('upload',icon('plus')+(drawing ? '更换图纸' : '选择图纸'),'btn')}${act('sample','使用示例方案','btn')}<span class="small file">${esc(filename)}</span></div>
    <p class="fine">${modelConfig.online && modelConfig.vision && !sample?'在线评图提问将发送这张图和勾选台账。':'图片仅在本机预览。在线评图将发送勾选台账，不发送示例图或视觉关闭时的图片。'} 请逐项核对后勾选。</p>
  </section>`;
}
function ledger(){
  return `<section class="ledger">
    <div class="ledger-head"><div><span class="eyebrow">CHECKLIST / 05</span><h2>证据台账</h2><p class="fine">每项都要能在图纸上指出具体位置，勾选的是“已经画出来”，不是“打算做”。</p></div><div class="ledger-count"><b>${evidenceCount()}</b><span>/ ${total} 项已标注</span></div></div>
    <div class="ledger-list">${criteria.map((criterion,index) => {
      const done = doneCount(evidence[index]);
      return `<article class="criterion${done === criterion.evidence.length ? ' done' : ''}">
        <header><span class="index mono">0${index + 1}</span><div class="criterion-title"><h3>${esc(criterion.title)}</h3><small>${esc(criterion.hint)}</small></div><span class="criterion-state">${done} / ${criterion.evidence.length}</span></header>
        <div class="checks">${criterion.evidence.map((item,itemIndex) => `<button class="check" role="checkbox" aria-checked="${evidence[index][itemIndex]}" data-act="check:${index}:${itemIndex}"><span class="box">${evidence[index][itemIndex] ? icon('check') : ''}</span><span>${esc(item)}</span></button>`).join('')}</div>
      </article>`;
    }).join('')}</div>
  </section>`;
}
function stateOf(index){
  const done = doneCount(evidence[index]);
  const size = criteria[index].evidence.length;
  if (done === size) return {cls:'ready', label:'已齐备'};
  if (done) return {cls:'part', label:`待补 ${size - done} 项`};
  return {cls:'none', label:'未标注'};
}
function probeList(){
  const list = criteria.map((criterion,index) => evidence[index].some(value => !value) ? criterion : null).filter(Boolean);
  return (list.length ? list : [{title:'复核', probe:role().review}]).slice(0,2);
}
function auditStatus(){
  return `<section class="audit audit-status">
    <div class="audit-head"><div><span class="eyebrow">AUDIT / RESULT</span><h2>核查结果</h2></div><div class="audit-count"><b>${evidenceCount()}</b><span>/ ${total} 项证据已标注</span></div></div>
    <div class="status-grid">${criteria.map((criterion,index) => { const state = stateOf(index); return `<div class="status ${state.cls}"><span class="mono">0${index + 1}</span><strong>${esc(criterion.title)}</strong><small>${state.label}</small></div>`; }).join('')}</div>
  </section>`;
}
function auditActions(){
  const missing = missingItems();
  return `<section class="audit audit-actions">
    <div class="audit-cols">
      <div class="tasks">
        <h3>下一步动作</h3>
        ${missing.length ? `<ol>${missing.slice(0,6).map(item => `<li><span class="mono">${esc(item.title)}</span><p>${esc(item.item)}</p></li>`).join('')}</ol>${missing.length > 6 ? `<p class="fine">还有 ${missing.length - 6} 项，在上方台账中继续核对。</p>` : ''}` : `<p>五项证据都有对应标注。接下来把关键构造画到 1:20，标注材料、连接方式与更换顺序，再核对实际工况。</p><p class="fine">已完成不代表通过审查，仍需结构、节能与消防专业复核。</p>`}
      </div>
      <div class="probes">
        <h3>${esc(role().name)}会追问</h3>
        ${probeList().map(probe => `<blockquote class="probe"><span class="mono">${esc(probe.title)}</span><p>${esc(probe.probe)}</p></blockquote>`).join('')}
        <p class="probe-role"><b>检查角度</b>${esc(role().review)}</p>
      </div>
    </div>
    <p class="fine">仅用于设计讨论与课堂自评，不代表能耗模拟、规范审查或绿色建筑认证。</p>
  </section>`;
}
function answerQuestion(question){
  const rules = role().questions || [];
  const exact = rules.find(rule => rule[1] === question);
  const treeQuestion=who==='lv'&&/树|林下/.test(question);
  const matched = exact || (treeQuestion?rules.find(rule=>rule[0].test('树')):rules.find(rule => rule[0].test(question)));
  const l=lens(who);
  const project=projects[who].find(p=>question.includes(p.name));
  if(project) return libraryAnswer(question,project);
  if(/^(你好啊?|您好|嗨|哈喽|hello|hi)[呀啊！!。～~\s]*$/i.test(question)) return `你好，咱们从你手上的图聊起吧。有没有一处，你已经改了好几遍，还是觉得不太对？`;
  if(/^(多谢|谢谢你?|感谢)[啦了！!。～~\s]*$/.test(question)) return '不客气。等你画出下一版，我们再一起看看。';
  if(matched) chosen[who]=Number(matched[3]);
  if(exact===rules[0]) return dialogueExamples[who];
  if(treeQuestion) return '我会先把树画进平面里。图上一个小圆点很容易挪，可一棵树长到能给人遮阴，往往要等很多年。\n\n你看费雷角之家，房子尽量少去碰林下的地面。要是柱子正好落在树根上，我宁可先试着挪一跨柱网。再往上看，树干穿过屋面的地方，还得给它留出长粗的余地。\n\n你站在场地上时，最想把哪一片树荫留下来？';
  if(matched){
    const p=work();
    const previous=threads[thread()]?.at(-1);
    if(previous?.a.startsWith(matched[2])) return libraryAnswer(question,p);
    return `${matched[2]}\n\n拿${p.name}来说，${p.strategy}\n\n${p.action}`;
  }
  if(/案例|作品|项目|具体|举例|怎么做|借鉴|启发|这个|刚才|为什么|然后呢/.test(question)) return libraryAnswer(question,work());
  if(/理念|看法|设计观|设计哲学|介绍|怎么看/.test(question)) return `${l.principle}\n\n${dialogueExamples[who]}`;
  return `这个问题，手边的离线资料还不够让我下判断。要不要从一个具体的地方聊起？比如，${rules[0][1]}\n\n如果你想沿着刚才的问题继续推敲，可以在模型设置里开启在线对话。`;
}
function studyAnswer(question,url){
  return `我这里不能直接打开网页，光看网址也很难判断设计师为什么这么做。你最想弄明白的是哪一处？\n\n${/借鉴|应用|方案|启发/.test(question)?'可以把你喜欢的做法和自己场地的限制放在一起，先找一找两边最不同的条件。':'可以先挑一段项目说明，看看它讲的是设计意图，还是建成后的实际表现。'}开启在线对话后，贴上原文就能一起细读。${url?'\n\n'+url:''}`;
}
function libraryAnswer(question,project=work()){
  const study=lens(who).caseStudy;
  const reasoning=study.project===project.name?study.教学推演:null;
  const practical=/借鉴|迁移|应用|改进|建议|我的|方案|怎么做|启发/.test(question);
  const focus=/场地|树|地形/.test(question)?project.site:/构造|材料|技术/.test(question)?project.technical:/理念|理论/.test(question)?project.concept:/绿色|节能|能耗/.test(question)?project.green:project.design||project.intro;
  const detail=practical?project.concept:focus;
  const context=`看${project.name}（${project.city}，${project.year}），我会留意这样一个选择：${project.strategy}`;
  const paragraphs=[context,detail];
  if(reasoning){
    paragraphs.push(reasoning.机制,reasoning.代价或反例,practical?reasoning.迁移:reasoning.验证);
  }else{
    paragraphs.push(project.green,project.technical);
  }
  if(project.action) paragraphs.push(`换到你的图上，可以做个小试验：${project.action}`);
  paragraphs.push(`资料来源：${project.source||role().source} · ${project.url||role().url}`);
  return [...new Set(paragraphs.filter(Boolean))].join('\n\n');
}
function auditAnswer(){
  const missing = missingItems();
  const ready = criteria.filter((criterion,index) => criteriaDone(index)).map(criterion => criterion.title);
  const status = criteria.map((criterion,index) => {
    const state = stateOf(index);
    const rest = criterion.evidence.filter((_, item) => !evidence[index][item]);
    return `${criterion.title}｜${state.label}${rest.length ? `：${rest.join('；')}` : ''}`;
  }).join('\n');
  return `方案证据核查 · 已备 ${evidenceCount()} / ${total} 项\n\n${status}\n\n${ready.length ? `可进入下一轮复核：${ready.join('、')}。` : '目前还没有一个维度可以完整对应图纸。'}\n\n下一步\n${missing.length ? missing.slice(0,3).map((item,index) => `${index + 1}. ${item.item}`).join('\n') : '把关键构造画到 1:20，标注材料、连接方式与更换顺序，并核对尺寸与工况。'}\n\n${role().name}的检查角度\n${role().review}`;
}
function promptList(){ const activeMode = kind(); if (activeMode === 'review') return ['我该先补哪一项证据？','怎样在平面图上标出保留结构？','如何把这张图转成夏季通风检查？']; if (activeMode === 'study') return ['这个案例的绿色策略是什么？','这个案例对我的方案有什么启发？','请比较保留、通风和材料之间的关系']; return role().questions.slice(0,3).map(rule => rule[1]); }
function emptyChat(){
  return `<section class="empty-chat">
    <div class="empty-head"><img class="empty-photo" src="images/architects/${who}.jpg" alt="${esc(role().name)}"><div class="empty-text"><span class="eyebrow">READY / ${esc(role().en)}</span><h2>${esc(role().name)}已就位</h2><p>${esc(role().bio)}</p></div></div>
    <div class="suggestions">${promptList().map(question => act(`ask:${question}`,`<span>${esc(question)}</span>${icon('arrow')}`,'suggest')).join('')}</div>
  </section>`;
}
function historyPanel(){
  const items = historyItems();
  return `<section class="history-panel"><div class="section"><div><span class="eyebrow">CONVERSATION HISTORY</span><h2>历史问答</h2></div></div>${items.length ? `<div class="history-list">${items.map(item => act(`history:${encodeURIComponent(item.key)}:${item.index}`,`<span>${esc(item.q)}</span><small>${esc(item.time || '')}</small>`,'history-item',historyThread === item.key && selectedTurn === item.index ? 'aria-current="true"' : '')).join('')}</div>` : '<p class="fine">当前还没有历史问答。</p>'}</section>`;
}
function chatLog(){
  const list = messages();
  const job=jobs.get(thread()), error=chatErrors.get(thread());
  const status=job?`<div class="question">${esc(job.question)}</div><div class="waiting" role="status"><span>${esc(role().name)}正在思考…</span> ${act('cancel-chat','取消请求')}</div>`:error?`<p class="api-error" role="alert">${esc(error)}</p>`:'';
  if(!list.length&&!status) return emptyChat();
  return `<section class="turn-panel"><div class="log-head"><span class="eyebrow">DESIGN DIALOGUE</span><small>设计推演 · 非建筑师本人原话</small></div>${list.map((item,i)=>`<article class="message">
      <div class="question"><span class="bubble-label">你</span>${esc(item.q)}</div>
      <div class="reply"><img class="reply-photo" src="images/architects/${who}.jpg" alt="${esc(role().name)}"><div class="reply-body"><span class="reply-label">${esc(role().name)}</span><div class="markdown">${markdown.render(String(item.a))}</div><small>${esc(item.source||'离线 · 历史记录')} · ${esc(item.time || '')} · ${act('fork:'+(selectedTurn??(threads[thread()].length-list.length+i)),'从这里分支','link')}</small></div></div>
      ${kind()==='idea'?meeting.recommend(item.q,i):''}
    </article>`).join('')}${status}</section>`;
}
function composer(){
  const activeMode = kind();
  const placeholder = activeMode === 'review' ? `向 ${role().name} 说明你的方案或待核查项…` : activeMode === 'study' ? '补充项目说明或网页摘录，再提出你的问题…' : `向 ${role().name} 提问…`;
  const button = activeMode === 'review' ? '核查' : activeMode === 'study' ? '解读' : '发送';
  return `<form class="composer" data-form="chat"><img class="composer-photo" src="images/architects/${who}.jpg" alt="${esc(role().name)}"><div class="composer-main"><textarea maxlength="1500" aria-label="输入问题" placeholder="${esc(placeholder)}">${esc(drafts[thread()] || '')}</textarea><div class="composer-bottom">${accessButton()}<small>Enter 发送　Shift + Enter 换行</small>${modelButton()}<button class="send" type="submit">${button} ${icon('arrow')}</button></div></div></form>`;
}
function dock(){ return `<div class="dock">${composer()}<p class="dock-note mono">${modelConfig.online?`在线 · ${esc(modelConfig.model)} · 将发送问题及本主题最近六轮`:'离线 · 对话保存在本机浏览器'}</p></div>`; }
function topbar(title,sub,tools=''){ return `<header class="bar"><div><h1>${esc(title)}</h1><small>${esc(sub)}</small></div><div class="tools">${tools}</div></header>`; }
function ideaView(){ return `<div class="body"><section class="hero"><div class="eyebrow">${esc(role().focus)}</div><h1>把问题变成可以讨论的设计证据</h1><p class="lead">当前对话对象 <b>${esc(role().name)}</b>。${modelConfig.online?'模型将结合建筑师方法、案例档案与最近六轮对话回答。':'离线查阅建筑师方法与案例。启用在线模型后，可结合项目条件连续追问。'}</p></section>${chatLog()}</div>`; }
function studyView(){
  return `<div class="body"><section class="hero"><div class="eyebrow">CASE / ${esc(role().en)}</div><h1>输入案例网址，开始讨论</h1><p class="lead">添加你想解读的案例链接，再在问题中补充项目说明或网页摘录。</p></section>
    <form class="url-reader" data-form="study-url"><label for="study-url">案例网址</label><div class="url-row"><input id="study-url" type="url" placeholder="https://example.com/project" value="${esc(studyUrl)}" required><button class="btn primary" type="submit">使用此网址 ${icon('arrow')}</button></div><small>不会自动读取网页。在线时网址和摘录会发送给模型。也可直接在资料库选择作品并提问。</small></form>
    ${studyUrl ? `<div class="case-empty"><span class="case-empty-mark">URL / CONTEXT</span><h2>案例网址已添加</h2><p>${esc(studyUrl)}<br>当前不会自动读取网页，请在下方提问时补充项目说明或网页摘录。</p></div>${chatLog()}</div>` : `<div class="case-empty"><span class="case-empty-mark">NO CASE SELECTED</span><h2>尚未添加案例</h2><p>粘贴你希望讨论的项目网址。添加后可继续提问，也可直接粘贴案例资料提问。</p></div>${chatLog()}`}</div>`;
}
function reviewView(){ return `<div class="body"><section class="hero"><div class="eyebrow">EVIDENCE / 05</div><h1>让图纸上的判断逐条成立</h1><p class="lead">上传方案后，逐项勾出你已经在图上标出的证据。这里不打分：只整理还缺什么、下一步画什么，以及 ${esc(role().name)} 会怎么追问。</p></section>${planPanel()}${auditStatus()}${ledger()}${auditActions()}${chatLog()}</div>`; }
function talkDesk(){
  const content = mode === 'idea' ? ideaView() : mode === 'review' ? reviewView() : studyView();
  return `${topbar('对话台','与建筑师一起读图、提问、拆解案例',act('export',icon('save')+'导出对话','btn ghost'))}
  <div class="modes">${Object.entries(modes).map(([key,label]) => act(`mode:${key}`,`${icon(key === 'idea' ? 'talk' : key === 'review' ? 'image' : 'library')}${label}`,`mode-tab${mode === key ? ' active' : ''}`,mode === key ? 'aria-current="page"' : '')).join('')}</div>
  <div class="flow scroll">${content}</div>${dock()}`;
}
function readingPanel(){
  const [lead, ...more] = peopleReadings[who];
  // A local PDF can open in the current tab even with the download attribute.
  const localBook = location.protocol === 'file:';
  const bookAction = localBook ? 'target="_blank" rel="noopener noreferrer"' : 'download="绿建大师-建筑师拓展阅读.pdf"';
  const options = ids.map(id => `<option value="${esc(id)}"${id === who ? ' selected' : ''}>${esc(roles[id].name)}</option>`).join('');
  const source = item => `<div class="reading-source">${out(item.url,readingSource(item))}</div>
      <p class="reading-reference">${esc(item.reference)}</p>`;
  return `<section class="library-reading" id="reading" aria-labelledby="reading-heading">
    <header class="reading-header">
      <h2 id="reading-heading">建筑师拓展阅读</h2>
      ${act('export-reading',icon('save')+'导出人物资料','link','title="导出当前建筑师的故事和出处（Markdown）"')}
    </header>
    <div class="reading-card">
      <article class="reading-feature">
        <img class="reading-photo" src="images/architects/${who}.jpg" alt="${esc(role().name)}">
        <div class="reading-meta">
          <label class="reading-picker">
            <select data-reading-picker aria-label="切换建筑师，同步更新拓展阅读与作品">${options}</select>
            <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m5 8 5 5 5-5"/></svg>
          </label>
          <span class="reading-topic">${esc(lead.topic)}</span>
        </div>
        <div class="reading-copy">
          <h3>${esc(lead.title)}</h3>
          <p>${esc(lead.body)}</p>
          ${source(lead)}
        </div>
      </article>
      <details class="reading-more">
        <summary>
          <span class="reading-expand">更多故事与访谈 · ${more.length} 则</span>
          <span class="reading-collapse">收起拓展阅读</span>
          <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m5 8 5 5 5-5"/></svg>
        </summary>
        ${more.map(item => `<article class="reading-copy">
          <span class="reading-topic">${esc(item.topic)}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
          ${source(item)}
        </article>`).join('')}
        <footer class="reading-note">
          <p>本栏为公开资料的中文转述。引用原话时，请核对所附原文。</p>
          <a class="link" data-act="reading-book" href="architect-readings.pdf" ${bookAction}>${icon(localBook?'external':'save')} ${localBook?'打开':'下载'}全部 ${ids.length} 组（PDF）</a>
        </footer>
      </details>
    </div>
  </section>`;
}
function downloadReading(){
  const contents = readingMarkdown(who,peopleReadings[who],'#') + '\n';
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(new Blob([contents],{type:'text/markdown;charset=utf-8'}));
  anchor.download = role().name + '-拓展阅读.md';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href),1000);
  toast('已导出当前人物的故事与出处。');
}
function selectArchitect(id){
  if (!ids.includes(id)) return;
  if (who !== id) { cancelJob('project'); invalidateProject(); }
  who = id;
  studyUrl = studyUrls[who] || '';
  historyThread = '';
  selectedTurn = null;
  persist();
  render();
  if (page === 'library') revealReadings();
}
function revealReadings(){
  if (matchMedia('(max-width:820px)').matches) {
    $('.library-reading')?.scrollIntoView({block:'start'});
  }
}
function libraryDesk(){
  return `${topbar('资料库','查阅建筑师故事、访谈与代表作品',out('https://www.gooood.cn/','谷德设计网'))}
  <div class="flow scroll"><div class="body wide">
    ${readingPanel()}
    <div class="section"><div><h2>${esc(role().name)} · 代表作品</h2><small>点击卡片查看详情</small></div></div>
    ${gallery()}
    <div class="detail-wrap">${detail(work())}</div>
    ${chatLog()}
  </div></div>${dock()}`;
}
function auditDesk(){
  return `${topbar('方案体检','定量评价与图纸核查',act('reset',icon('reset')+'清空勾选','btn ghost'))}
  <div class="flow scroll"><div class="body">
    <section class="hero compact"><div class="eyebrow">SCHEME CHECK / ${esc(role().name)}</div><h1>方案体检档案</h1><p class="lead">从材料提取指标，逐项核对证据。下方的图纸勾选台账单独记录，不计入定量得分。</p></section>
    ${projectPanel()}${planPanel()}${auditStatus()}${ledger()}${auditActions()}
    <div class="audit-cta"><div><strong>带着待补项继续交流</strong><p>回到对话台后，回答会引用当前核查结果。</p></div>${act('mode:review','去对话台追问 '+icon('arrow'),'btn primary')}</div>
  </div></div>`;
}
function contextCard(){
  if (page === 'library') return `<article class="context-card case-card"><span class="eyebrow">正在查看</span>${work().photo ? `<img src="${esc(work().photo)}" alt="">` : `<div class="missing-thumb">\u4e3b\u56fe\u5f85\u6536\u5f55</div>`}<strong>${esc(work().name)}</strong><small>${esc(work().city)} · ${esc(work().year)}</small></article>`;
  if (page === 'audit') return `<article class="context-card"><span class="eyebrow">当前任务</span><strong>方案体检</strong><small>已标注 ${evidenceCount()} / ${total} 项证据</small><p>优先核对${lens(who).priority.map(i=>rubric[i].title).join('与')}。得分需结合覆盖率阅读。</p></article>`;
  const hints = {idea:'提问会从已整理的公开资料与设计规则中组织回答。输入框在中间工作区底部。',review:'先勾选图纸证据，再让建筑师追问缺失的部分。',study:'围绕当前案例提问，回答会引用案例策略与可迁移的设计动作。'};
  return `<article class="context-card"><span class="eyebrow">当前模式</span><strong>${esc(modes[mode])}</strong><p>${esc(hints[mode])}</p></article>`;
}
function context(){
  return `<header class="bar"><div><h1 class="bar-title">请选择你要交流的建筑师</h1><small>切换右侧建筑师后，中央内容会同步更新</small></div></header>
  <div class="context-scroll">${whoCards()}
    <article class="context-card profile">
      <img class="profile-photo" src="images/architects/${who}.jpg" alt="${esc(role().name)}">
      <div class="profile-info"><strong>${esc(role().name)}</strong><span class="mono">${esc(role().en)}</span><small>${esc(role().focus)}</small></div>
      <p>${esc(role().bio)}</p>
      ${out(role().url,role().source)}
      <span class="role-tag">模拟角色 · 本地资料</span>
    </article>
    ${contextCard()}
    ${historyPanel()}
  </div>`;
}
function render(keepScroll=false){
  if (page !== 'library' && location.hash === '#reading') history.replaceState(history.state,'',location.href.split('#')[0]);
  if($('#manage').matches(':popover-open'))$('#manage').hidePopover();
  const current = $('#desk .flow');
  const top = keepScroll && current ? current.scrollTop : 0;
  $('#sidebar').innerHTML = sidebar();
  $('#desk').innerHTML = page === 'talk' ? talkDesk() : page === 'library' ? libraryDesk() : auditDesk();
  $('#context').innerHTML = context();
  const next = $('#desk .flow');
  if (next) next.scrollTop = top;
}
function appendMessage(key,q,a,source){
  (threads[key] ||= []).push({q,a,source,time:now()});
  persist();
}
function showTurn(){
  render(true);
  const flow=$('#desk .flow');
  flow.scrollTop=flow.scrollHeight;
  if(matchMedia('(max-width:820px)').matches) $('.turn-panel')?.lastElementChild?.scrollIntoView({block:'center'});
  $('[data-form="chat"] textarea')?.focus({preventScroll:true});
}
async function send(question){
  const value=String(question||'').trim(), key=thread();
  if(!value) return toast('先输入一个问题或补充说明。');
  if(jobs.has(key)) return toast('请等待本轮完成或取消请求。');
  historyThread=''; selectedTurn=null; chatErrors.delete(key);
  trackChat(key);
  drafts[key]='';
  const reading = page === 'library' || kind() === 'idea' ? readingAnswer(value,who) : '';
  if(!modelConfig.online){
    if (reading) {
      appendMessage(key,value,reading,'离线 · 人物资料转述');
      return showTurn();
    }
    const answer=kind()==='review'?auditAnswer():page==='library'?libraryAnswer(value):kind()==='study'?studyAnswer(value,studyUrl):answerQuestion(value);
    appendMessage(key,value,answer,'离线 · 本地资料');
    return showTurn();
  }
  const cfg={...modelConfig};
  const {system,history,prompt,images}=chatRequest(value,key,reading);
  const job=startJob(key);
  job.question=value;
  showTurn();
  let fallback='';
  try{
    const attachment=await authorizedText(key,value,cfg,job.signal);
    job.signal.throwIfAborted();
    // Only substitute a public reading for a failed model call, never a file or approval error.
    if (!attachment) fallback=reading;
    const answer=await callModel(cfg,system,history,prompt+attachment,images,job.signal);
    job.signal.throwIfAborted();
    appendMessage(key,value,answer,'在线 · '+cfg.model+(images.length?' · 含图纸':''));
  }catch(err){
    if (fallback && !job.signal.aborted) {
      appendMessage(key,value,fallback,'在线请求失败 · 已显示资料库原文转述');
      return;
    }
    const message=job.signal.aborted?'请求已取消':'在线请求失败：'+err.message;
    chatErrors.set(key,message);
    drafts[key] ||= value;
    persist();
    if(key===thread()) toast(message);
  }finally{
    jobs.delete(key);
    if(key===thread() && page!=='audit') showTurn();
  }
}
function clearDrawing(){
  for(const key of jobs.keys()) if(key.includes(':review:')) cancelJob(key);
  if(drawing.startsWith('blob:')) URL.revokeObjectURL(drawing);
  planRevision++;
  drawingData=''; drawing=''; filename=''; sample=false;
}
function resetEvidence(){ evidence = criteria.map(criterion => criterion.evidence.map(() => false)); }
function openViewer(source, title, asset) {
  const viewer = $('#viewer');
  const caption = esc(title || '图片预览');
  viewer.innerHTML = `<button class="viewer-close" data-act="close-viewer" aria-label="关闭">${icon('close')}</button>
    <div class="viewer-scroll"><button data-act="zoom-detail" aria-label="放大细节" aria-pressed="false"><img src="${esc(source)}" alt="${caption}"></button></div>
    <p>${caption} ${asset?.url ? out(asset.url, asset.source || '查看出处') : ''}</p>`;
  if (typeof viewer.showModal === 'function') viewer.showModal();
  else viewer.setAttribute('open','');
}

function downloadMarkdown(only){
  const sections = Object.entries(threads).filter(([k,items]) => items?.length&&(!only||k===only)).map(([key,items]) => `## ${chatTitle(key)} · ${chatContext(key)}\n\n${items.map(item => `### 提问 · ${item.time || ''}\n\n${item.q}\n\n**回答 · ${item.source||'离线 · 历史记录'}**\n\n${item.a}`).join('\n\n')}`).join('\n\n');
  if (!sections) { toast('暂无对话可导出。'); return; }
  const audit = `## 方案证据核查\n\n${criteria.map((criterion,index) => `- ${criterion.title}（${doneCount(evidence[index])}/${criterion.evidence.length}）${criterion.evidence.filter((_,item) => !evidence[index][item]).join('；') || '已齐备'}`).join('\n')}`;
  const text = `# 绿建大师智能体 · V2\n\n${sections}\n\n${only?'':audit}\n\n## 使用边界\n\n来源见各轮标记，回答是公开资料归纳与设计推演，不代表建筑师本人原话。证据核查为手动课堂自评，不代表能耗模拟、规范审查或绿建认证。`;
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));
  anchor.download = '绿建大师智能体-V2-对话记录.md';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href),1000);
  toast('已导出 Markdown 对话。');
}

document.addEventListener('click',event => {
  const button = event.target.closest('[data-act]'); if (!button) return;
  const action = button.dataset.act || ''; const [type,...rest] = action.split(':'); const value = rest.join(':');
  if (type === 'meeting') return meeting.open();
  if (type === 'consult') return meeting.consult(value);
  if (workspaceAction(type,value,button)||studioAction(type,value)) return;
  if (type === 'page') {
    page = value; historyThread = ''; selectedTurn = null;
    persist(); render();
    if (page === 'library') revealReadings();
    return;
  }
  if (type === 'mode') { mode = value; page = 'talk'; historyThread = ''; selectedTurn = null; persist(); render(); return; }
  if (type === 'who') { selectArchitect(value); return; }
  if (type === 'export-reading') { downloadReading(); return; }
  if (type === 'reading-book' && location.protocol !== 'file:' && navigator.onLine === false) {
    event.preventDefault();
    toast('下载整本 PDF 需要联网。离线时可用「导出人物资料」保存当前人物的故事和出处。');
    return;
  }
  if (type === 'history') { const index = Number(rest.pop()); historyThread = decodeURIComponent(rest.join(':')); selectedTurn = index; render(); return; }
  if (type === 'pick') {
    historyThread=''; selectedTurn=null;
    chosen[who] = Number(value);
    persist();
    render();
    jumpToCasePart('detail');
    return;
  }
  if (type === 'jump') { jumpToCasePart(value); return; }
  if (type === 'ask') { send(value); return; }
  if (type === 'check') { const [group,item] = rest.map(Number); if (!evidence[group] || item >= evidence[group].length) return; evidence[group][item] = !evidence[group][item]; persist(); render(true); return; }
  if (type === 'zoom') {
    if (value === 'plan' && drawing) openViewer(drawing, filename || '方案图纸');
    else {
      const project = projects[who].find(item => item.id === value);
      if (project?.photo) openViewer(project.photo, project.name, project.gallery?.find(item => item.path === project.photo) || project);
    }
    return;
  }
  if (type === 'zoom-asset') {
    const [projectId, group, index] = rest;
    const project = projects[who].find(item => item.id === projectId);
    const asset = project?.[group]?.[index];
    if (asset?.path) openViewer(asset.path, asset.title, asset);
    return;
  }
  if (type === 'zoom-detail') {
    const enlarged = button.getAttribute('aria-pressed') !== 'true';
    const viewport = button.parentElement;
    const point = button.getBoundingClientRect();
    const x = event.detail ? (event.clientX - point.left) / point.width : 0.5;
    const y = event.detail ? (event.clientY - point.top) / point.height : 0.5;
    button.setAttribute('aria-pressed', String(enlarged));
    button.setAttribute('aria-label', enlarged ? '适应窗口' : '放大细节');
    viewport.scrollLeft = x * button.offsetWidth - viewport.clientWidth / 2;
    viewport.scrollTop = y * button.offsetHeight - viewport.clientHeight / 2;
    return;
  }

  if (type === 'upload') { $('#upload').click(); return; }
  if (type === 'sample') { clearDrawing(); drawing='images/sample.svg'; filename='庭院住宅示例.svg'; sample=true; evidence=[[true,true,false],[true,false,false],[true,true,true],[true,false,false],[false,false,false]]; persist(); toast('已载入示例方案，勾选栏已按示例填写。'); render(); return; }
  if (type === 'remove') { clearDrawing(); resetEvidence(); persist(); render(); return; }
  if (type === 'reset') { resetEvidence(); persist(); toast('已清空证据勾选，图纸保留。'); render(true); return; }
  if (type === 'export') { downloadMarkdown(); return; }
  if (type === 'close-viewer') { $('#viewer').close?.(); $('#viewer').removeAttribute('open'); return; }
});
document.addEventListener('submit',event => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  if (form.dataset.form === 'study-url') {
    const input = form.querySelector('input[type="url"]');
    if (!input.checkValidity()) { input.reportValidity(); return; }
    studyUrl = input.value.trim();
    studyUrls[who] = studyUrl;
    historyThread = '';
    selectedTurn = null;
    persist();
    render();
    return;
  }
  send(form.querySelector('textarea').value);
});
// Keep the next story above the fixed composer, including on narrow phones.
document.addEventListener('toggle',event => {
  const more = event.target;
  if (!more.matches('.reading-more')) return;
  if (!more.open) {
    more.closest('.library-reading').scrollIntoView({block:'start'});
  } else if (more.querySelector('article').getBoundingClientRect().bottom > $('#desk .dock').getBoundingClientRect().top) {
    more.scrollIntoView({block:'start'});
  }
},true);
document.addEventListener('change',event => {
  if (event.target.matches('[data-reading-picker]')) {
    selectArchitect(event.target.value);
    $('[data-reading-picker]')?.focus({preventScroll:true});
    return;
  }
  if (!event.target.matches('[data-case-picker]')) return;
  const index = Number(event.target.value);
  if (!projects[who][index]) return;
  historyThread=''; selectedTurn=null;
  chosen[who] = index;
  persist();
  render();
  $('[data-case-picker]')?.focus();
});
document.addEventListener('input',event => { const textarea = event.target.closest('[data-form="chat"] textarea'); if (!textarea) return; drafts[thread()] = textarea.value; persist(); });
document.addEventListener('keydown',event => { if (!event.target.matches('[data-form="chat"] textarea') || event.key !== 'Enter' || event.shiftKey || event.isComposing) return; event.preventDefault(); send(event.target.value); });
$('#upload').addEventListener('change',async event => { const file=event.target.files?.[0]; event.target.value=''; if (!file) return; if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 12*1024*1024) { toast('请选择 12 MB 以内的 JPG、PNG 或 WebP 图片。'); return; } const revision=++planRevision, url=URL.createObjectURL(file); const image=new Image(); image.src=url; try { await image.decode(); const encoded=await planData(file); if(revision!==planRevision) return URL.revokeObjectURL(url); clearDrawing(); drawingData=encoded; drawing=url; filename=file.name; sample=false; resetEvidence(); persist(); toast(`已载入 ${file.name}。`); render(); } catch { URL.revokeObjectURL(url); toast('无法读取这张图，请更换图片。'); } });
$('#viewer').addEventListener('click',event => { if (event.target === $('#viewer')) { $('#viewer').close?.(); $('#viewer').removeAttribute('open'); } });

window.addEventListener('hashchange',() => {
  if (location.hash === '#reading') $('[data-act="page:library"]')?.click();
});
migrateLegacy();
persist();
restoreModel().then(()=>{render();if(modelNotice)toast(modelNotice);});
