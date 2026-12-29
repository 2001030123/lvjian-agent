'use strict';

projectState.rows = rubric.map(emptyRow);
const projectRules = '内部教学量表，不是绿建认证，也不是建筑师本人制定的权重。低于 C 为 D，D / C / B / A 对应 0 / 40 / 70 / 100 分。得分 = Σ（已确认等级分 × 权重）÷ 已确认权重；覆盖率 = 已确认权重 ÷ 适用权重。缺失不按零分计，不适用需填写原因才排除。';

function projectScore({score,coverage,covered,possible}){
  return `<div>已确认项得分 <b>${score}</b></div><div>覆盖率 <b>${coverage}</b></div><span>确认权重 ${covered} / ${possible} · ${!possible?'无适用项':covered===possible?'全部复核':'仅反映已确认项'}</span>`;
}
function metricStatus(m,r){
  if(r.na && !m.excluded) return '请填写不适用原因';
  if(!r.na && r.value!=='' && m.n===null) return m.min===null?'请输入不超过 100 的数字':'请输入 0 至 100 的数字';
  if(!r.na && m.n!==null && !r.proof.trim()) return '请补充证据';
  return m.grade;
}
function metricRow(m,i){
  const r=projectState.rows[i], [c,b,a]=m.cuts;
  const field=(key,title)=>`data-metric="${i}" data-field="${key}" aria-label="${m.title} · ${title}"`;
  return `<article class="metric-row" id="metric-${i}">
    <div class="project-line"><h3>${m.title} <span>${m.weight===2?'重点 · ':''}权重 ${m.weight}</span></h3><output>${metricStatus(m,r)}</output></div>
    <p>${m.definition}</p><p>建议证据：${m.proof}</p>
    <div class="metric-cuts">C ≥ ${c}%　 B ≥ ${b}%　 A ≥ ${a}%</div>
    <div class="metric-fields"><label>数值（%）<input type="text" inputmode="${i===1?'text':'decimal'}" maxlength="24" ${field('value','数值')} value="${esc(r.value)}" ${r.na?'disabled':''}></label>
      <label><span>${r.na?'不适用原因':'实际证据与出处'}</span><input type="text" maxlength="600" ${field('proof','证据或原因')} value="${esc(r.proof)}"></label>
      <div class="metric-checks"><label><input type="checkbox" ${field('confirmed','确认')} ${r.confirmed?'checked':''} ${r.na||m.n===null||!r.proof.trim()?'disabled':''}>确认</label>
      <label><input type="checkbox" ${field('na','不适用')} ${r.na?'checked':''}>不适用</label></div>
    </div><p class="metric-note">${esc(r.note)}</p></article>`;
}
function projectFiles(){
  return projectState.files.map((f,i)=>`<div class="project-file">${f.image?`<img src="${f.image}" alt="材料缩略图">`:''}<span>${esc(f.name)} · ${Math.ceil(f.size/1024)} KiB · ${!modelConfig.online?'仅本页':f.image&&!modelConfig.vision?'不发送':'将发送'}</span>${act('project-remove:'+i,'移除','btn','aria-label="移除 '+esc(f.name)+'"')}</div>`).join('');
}
function projectNotice(){
  if(!modelConfig.online) return '离线模式不发送或解析材料。可直接填写下方指标，按本地规则生成报告。';
  return `在线提取和报告会将项目说明、文本附件${modelConfig.vision?'及图片':'（不发送图片）'}和对应文件名发送至 ${esc(modelConfig.model)} · ${esc(modelConfig.base)}。报告另发送已确认值、证据、不适用原因与本地评分。请先脱敏。`;
}
function projectReportView(){
  const report=projectState.report;
  if(!report) return '';
  return `<div class="project-line"><h3>${esc(report.source)}</h3>${act('project-download',icon('save')+'下载 Markdown')}</div>${report.sections.map(([title,text])=>`<h3>${esc(title)}</h3><p>${esc(text)}</p>`).join('')}`;
}
function projectPanel(){
  const result=evaluateProject(projectState.rows,who);
  return `<section id="project-panel" class="plan-panel">
    <div class="project-line"><h2>项目定量分析</h2>${act('project-reset','清空定量项目','btn ghost')}</div>
    <label for="project-text">项目说明 · 最多 12000 字符，刷新后清空本区</label>
    <textarea id="project-text" rows="3" maxlength="12000" placeholder="粘贴项目背景、指标原文与资料出处，或直接在下方填写。">${esc(projectState.text)}</textarea>
    <p>最多 5 份附件。UTF-8 TXT / MD / CSV 每份 ≤ 100 KiB，合计 ≤ 30000 字符；JPG / JPEG / PNG / WebP 每份 ≤ 4 MiB，图片合计 ≤ 8 MiB。</p>
    <div id="project-files">${projectFiles()}</div><p class="project-notice">${projectNotice()}</p>
    <div class="plan-actions">${act('project-add',icon('upload')+'添加材料')}${act('project-extract','在线提取指标','btn primary',modelConfig.online?'':'disabled')}${act('project-clear','清空材料')}${act('settings','模型设置')}</div>
    <div id="project-extract-status" role="status">${projectStatus('extract')}</div>
    <h2>指标复核 · ${esc(role().name)}</h2><p>${projectRules}</p>
    <p>输入百分数，不带 %，仅运行能耗降低率可为负。核对出处后逐项确认；改动数值或证据需重新确认。</p>
    ${result.items.map(metricRow).join('')}
    <div id="project-score" aria-live="polite">${projectScore(result)}</div>
    <p class="project-notice">${projectNotice()}</p>
    <div class="plan-actions">${act('project-report',modelConfig.online?'生成在线报告':'生成本地报告','btn primary')}</div>
    <div id="project-report-status" role="status">${projectStatus('report')}</div>
    <div id="project-report">${projectReportView()}</div></section>`;
}
function projectStatus(kind){
  const job=jobs.get('project');
  if(job?.kind===kind) return `${esc(job.label)}… ${act('project-cancel','取消请求')}`;
  if(kind==='extract' && projectState.reading) return '正在读取材料…';
  return esc(projectState[kind+'Status']);
}
function updateProject(){
  if(!$('#project-panel')) return;
  const result=evaluateProject(projectState.rows,who);
  $('#project-score').innerHTML=projectScore(result);
  $('#project-report').innerHTML=projectReportView();
  for(const kind of ['extract','report']) $('#project-'+kind+'-status').innerHTML=projectStatus(kind);
  result.items.forEach((m,i)=>{
    const r=projectState.rows[i], row=$('#metric-'+i);
    const field=key=>row.querySelector(`[data-field="${key}"]`);
    for(const key of ['value','proof']) if(field(key).value!==r[key]) field(key).value=r[key];
    field('value').disabled=r.na;
    field('proof').previousElementSibling.textContent=r.na?'不适用原因':'实际证据与出处';
    field('confirmed').checked=r.confirmed;
    field('confirmed').disabled=r.na||m.n===null||!r.proof.trim();
    row.querySelector('output').textContent=metricStatus(m,r);
    row.querySelector('.metric-note').textContent=r.note||'';
  });
}
function projectChanged(materials=false){
  cancelJob('project');
  invalidateProject();
  projectState.reportStatus='';
  if(materials){
    projectState.extractStatus='';
    for(const r of projectState.rows){
      if(r.candidate && !r.confirmed) Object.assign(r,emptyRow());
      r.candidate=false; r.note='';
    }
  }
  updateProject();
}
document.addEventListener('input',({target})=>{
  if(target.id==='project-text'){
    projectState.text=target.value;
    projectChanged(true);
  }else if(target.matches('#project-panel [data-metric]')){
    const {metric,field}=target.dataset, r=projectState.rows[metric];
    if(field==='na'){
      // Do not treat an evidence citation as a reason to exclude the metric.
      [r.proof,r.otherProof]=[r.otherProof||'',r.proof];
      r.na=target.checked;
    }else if(field==='confirmed') r.confirmed=target.checked;
    else r[field]=target.value;
    if(field!=='confirmed'){
      r.confirmed=false; r.candidate=false; r.note='';
    }
    projectChanged();
  }
});

async function readProjectFile(file){
  const {name,size}=file;
  if(!size) throw Error('文件为空');
  if(/\.(txt|csv|md)$/i.test(name)){
    if(size>100*1024) throw Error('单份文本不能超过 100 KiB');
    let text;
    try{text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());}
    catch{throw Error('请检查文件并另存为 UTF-8 文本');}
    if(!text.trim() || text.includes('\0')) throw Error('请使用非空纯文本');
    return {name,size,text};
  }
  if(!/\.(jpe?g|png|webp)$/i.test(name)) throw Error('文件格式不支持');
  if(size>4*1024*1024) throw Error('单张图片不能超过 4 MiB');
  const type='image/'+name.split('.').pop().toLowerCase().replace(/^jpg$/,'jpeg');
  const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
  const signature=String.fromCharCode(...bytes);
  if(!(type==='image/png'?signature.startsWith('\x89PNG'):type==='image/jpeg'?signature.startsWith('\xff\xd8\xff'):signature.startsWith('RIFF')&&signature.slice(8)==='WEBP')) throw Error('图片格式与扩展名不符');
  const image=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(Error('图片读取失败'));
    reader.readAsDataURL(file.slice(0,size,type));
  });
  const preview=new Image(); preview.src=image;
  try{await preview.decode();}catch{throw Error('图片解码失败');}
  return {name,size,image};
}
document.querySelector('#materials').addEventListener('change',async ({target})=>{
  const selected=Array.from(target.files); target.value='';
  if(!selected.length || projectState.reading) return;
  if(selected.length+projectState.files.length>5) return toast('最多添加 5 份材料。');
  projectState.reading=true; cancelJob('project'); updateProject();
  const files=[...projectState.files];
  let name='';
  try{
    for(const file of selected){
      name=file.name;
      files.push(await readProjectFile(file));
      if(files.reduce((n,f)=>n+(f.image?f.size:0),0)>8*1024*1024) throw Error('图片合计不能超过 8 MiB');
      if(files.reduce((n,f)=>n+(f.text?.length||0),0)>30000) throw Error('文本附件合计不能超过 30000 字符');
    }
    projectState.files=files;
    if($('#project-files')) $('#project-files').innerHTML=projectFiles();
    projectChanged(true);
  }catch(e){projectState.extractStatus=`本批未添加。${name}：${e.message}`;}
  finally{projectState.reading=false; updateProject();}
});

function parseProjectItems(answer){
  let data;
  try{data=JSON.parse(answer.replace(/^```(?:json)?\s*|\s*```$/gi,''));}
  catch{throw Error('模型没有返回有效 JSON，请重试或手动填写。');}
  const seen=new Set();
  if(!Array.isArray(data?.items) || !data.items.length || data.items.length>rubric.length) throw Error('模型未返回有效的指标列表。');
  return data.items.map(item=>{
    const {index,value,proof,gap}=item||{};
    if(!Number.isInteger(index)||!rubric[index]||seen.has(index)||typeof proof!=='string'||typeof gap!=='string'||proof.length>600||gap.length>600) throw Error('指标索引、证据或缺口格式不正确，未写入。');
    seen.add(index);
    if(value!==null && (typeof value!=='number'||metricValue(index,value)===null||!proof.trim())) throw Error(`${rubric[index].title} 数值无效或缺少出处，未写入。`);
    return {index,value:value??'',proof:proof.replace(/\s+/g,' ').trim(),gap:gap.trim()};
  });
}
function applyProjectItems(items,model){
  let filled=0;
  projectState.rows.forEach((r,i)=>{
    if(r.confirmed || r.na) return;
    const item=items.find(item=>item.index===i);
    if(r.candidate) Object.assign(r,emptyRow());
    r.candidate=false;
    r.note=`${model} · ${item?.gap||(!item||item.value===''?'资料不足，请补充'+rubric[i].proof:'候选值，需核对出处')}`;
    if(!item) return;
    if(r.value!==''||r.proof){
      if(item.value!=='') r.note+=`；另提取到 ${item.value}%：${item.proof}（保留手填内容）`;
      return;
    }
    Object.assign(r,{value:item.value===''?'':String(item.value),proof:item.proof,candidate:true});
    if(item.value!=='') filled++;
  });
  invalidateProject(); projectState.reportStatus='';
  projectState.extractStatus=`${model} · 已填入 ${filled} 项候选值，保留手填、已确认及不适用项。请逐项复核。`;
}
function projectReport(result,source,analysis){
  const {items,score,coverage,covered,possible}=result, l=lens(who);
  const pending=items.filter(m=>!m.confirmed&&!m.excluded).sort((a,b)=>b.weight-a.weight);
  const focus=l.priority.map(i=>items[i].title+'（'+items[i].grade+'）').join('、');
  const weak=items.filter(m=>m.confirmed && m.n<m.cuts[2]).sort((a,b)=>b.weight-a.weight);
  const evidence=items.map((m,i)=>`${m.title} ×${m.weight} · ${m.grade} · ${m.confirmed?m.n+'% · ':''}${m.confirmed||m.excluded?projectState.rows[i].proof:'尚未复核'}`);
  const sections=[
    ['核心判断',`已确认项得分 ${score} / 100，覆盖率 ${coverage}（权重 ${covered}/${possible}）。${!possible?'没有适用项，请核对项目范围。':!covered?'暂无可计分的证据。':pending.length?'仅代表已确认部分，不能推断整体表现。':'适用项均已人工确认。'}`],
    ['建筑师视角 · '+role().name,`${l.principle}\n教学重点：${focus}。`],
    ['作用机制',l.mechanism],['证据与排除理由',evidence.join('\n')],
    ['证据缺口',pending.map(m=>`${m.title}：核对 ${m.proof}`).join('\n')||'无待确认项，仍需独立核实资料。'],
    ['风险与边界',l.limit],
    ['行动顺序',[pending.length?'先补证：'+pending[0].title+'，核实适用性与计算口径。':'',...weak.map(m=>`${m.title}：对照下一档下限 ${m.cuts.find(c=>c>m.n)}%，用${m.proof}复算。`),l.process,l.test].filter(Boolean).map((s,i)=>`${i+1}. ${s}`).join('\n')],
    ['拓展思考',l.extend],['计分说明',projectRules]
  ];
  if(analysis) sections.splice(1,0,['在线模型解读 · 以本地计分为准',analysis]);
  return {source,sections};
}
async function runProject(kind){
  if(projectState.reading || jobs.has('project')) return toast('请等待当前任务完成。');
  const {revision,text,files,rows}=projectState, id=who, cfg={...modelConfig}, extract=kind==='extract';
  const result=evaluateProject(rows,id);
  if(!cfg.online){
    if(extract) return toast('请先在模型设置中启用在线模式。');
    projectState.report=projectReport(result,'离线 · 本地规则报告');
    projectState.reportStatus=''; updateProject(); return;
  }
  const images=cfg.vision?files.filter(f=>f.image):[], documents=files.filter(f=>f.text);
  if(extract && !text.trim()&&!images.length&&!documents.length) return toast('请添加文本材料或启用视觉输入后添加图片。');
  const ctrl=startJob('project'), status=kind+'Status';
  ctrl.kind=kind; ctrl.label=cfg.model+(extract?' 正在提取指标':' 正在分析项目');
  projectState[status]=''; updateProject();
  const current=()=>revision===projectState.revision && who===id && jobs.get('project')===ctrl;
  try{
    const task=extract?'只返回 JSON 对象 {"items":[{"index":0,"value":null,"proof":"","gap":"缺口说明"}]}。逐项给出 0–4 索引，value 为百分数数字或 null，proof 写文件名和原文位置、计算依据；无充分证据或口径冲突必须填 null。proof 和 gap 都是字符串，各不超过 600 字符。不得确认或打分。':'以本地评分和人工确认项为准，不重算分数。用纯文本依次给出核心判断、建筑师视角、作用机制、证据、缺口、风险、行动顺序和拓展思考。结合本项目，说明优先改动和验证办法，未确认信息只作待核验线索。';
    const system=roleNotes(id,'项目定量分析',extract?'指标提取':'项目报告')+'\n仅依据用户项目材料，不能把案例指标移植到项目，不能从效果图推测精确性能。'+task;
    const prompt={说明:text,文本附件:documents.map(({name,text})=>({name,text})),图片顺序:images.map(f=>f.name),指标:rubric.map(({title,definition,min},index)=>({index,title,definition,min,max:100}))};
    if(!extract) prompt.本地复核={得分:result.score,覆盖率:result.coverage,明细:result.items.map((m,i)=>({指标:m.title,等级:m.grade,权重:m.weight,数值:m.confirmed?m.n:null,证据或原因:m.confirmed||m.excluded?rows[i].proof:''}))};
    const answer=await callModel(cfg,system,[],JSON.stringify(prompt),images.map(f=>f.image),ctrl.signal);
    if(!current() || ctrl.signal.aborted) return;
    if(extract) applyProjectItems(parseProjectItems(answer),cfg.model);
    else projectState.report=projectReport(result,'在线 · '+cfg.model+' / 本地计分',answer);
  }catch(e){if(current()) projectState[status]=ctrl.signal.aborted?'请求已取消。':'在线请求失败：'+e.message;}
  finally{
    if(jobs.get('project')===ctrl){
      jobs.delete('project'); updateProject();
    }
  }
}
function downloadProject(){
  const {source,sections}=projectState.report;
  const plain=s=>s.replace(/[\\`*_{}\[\]<>#!|~]/g,'\\$&').replace(/\n/g,'  \n');
  const md=`# 绿建大师 V2 · 项目定量分析\n\n${plain(source)}\n\n`+sections.map(([title,text])=>`## ${plain(title)}\n\n${plain(text)}`).join('\n\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));
  a.download='绿建大师-V2-项目定量报告.md'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function projectAction(type,value){
  switch(type){
    case 'project-add': if(!projectState.reading) $('#materials').click(); break;
    case 'project-clear': case 'project-remove': case 'project-reset':
      if(projectState.reading){toast('请等待文件读取完成。'); break;}
      if(type==='project-reset'){
        cancelJob('project'); projectState.extractStatus=projectState.reportStatus=''; resetProject(); break;
      }
      if(type==='project-clear'){projectState.text=''; $('#project-text').value=''; projectState.files=[];}
      else projectState.files.splice(Number(value),1);
      $('#project-files').innerHTML=projectFiles(); projectChanged(true); break;
    case 'project-extract': runProject('extract'); break;
    case 'project-report': runProject('report'); break;
    case 'project-cancel': cancelJob('project'); break;
    case 'project-download': if(projectState.report) downloadProject(); break;
    default:return false;
  }
  return true;
}
