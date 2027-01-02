'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname,'..','demo',file),'utf8');

function library(overrides={}){
  const stub = {addEventListener(){}};
  const env = {
    document:{...stub,querySelector:()=>stub}, window:stub,
    location:{hash:'#reading'}, currentChat:()=>'', restoreModel:()=>({then(){}}),
    localStorage:{getItem:()=>null,setItem(){}},trackChat(){},...overrides
  };
  const js = ['roles.js','data.js','people.js','knowledge.js','studio.js','app.js'].map(read).join('\n');
  return vm.runInNewContext(js + `
    showTurn = toast = ()=>{};
    ({page,roles,peopleReadings,readingAnswer,readingMarkdown,esc,
      async ask(q,cancel=false){
        const run = send(q);
        if (cancel) cancelJob(thread());
        await run;
        return {messages:threads[thread()]||[],error:chatErrors.get(thread())};
      },
      renderFor(id) {who = id; return readingPanel();}})
  `,env,{timeout:5000});
}

test('The direct library link loads all readings in the standalone demo',()=>{
  const files = [...read('index.html').matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(files.includes('roles.js') && files.includes('people.js') && files.includes('app.js'));
  assert.ok(files.indexOf('roles.js') < files.indexOf('people.js') && files.indexOf('people.js') < files.indexOf('app.js'));
  const {page,roles,peopleReadings} = library();
  assert.equal(page,'library');
  assert.deepEqual(Object.keys(peopleReadings).sort(),Object.keys(roles).sort());
  assert.equal(Object.keys(roles).length,8);
  const titles = new Set();
  for (const stories of Object.values(peopleReadings)) {
    assert.equal(stories.length,3);
    assert.ok(stories.some(row=>/访谈|专访|演讲|自述/.test(row.topic)));
    for (const item of stories) {
      assert.ok(item.title && item.topic && item.reference && item.publisher && item.keywords);
      assert.ok(item.body.length > 40);
      assert.match(item.date,/^(19|20)\d\d/);
      const url = new URL(item.url);
      assert.equal(url.protocol,'https:');
      if (url.pathname.endsWith('.pdf')) assert.match(url.hash,/^#page=\d+$/);
      titles.add(item.title);
    }
  }
  assert.equal(titles.size,24);
});

test('Each portrait, source and Markdown export belongs to the selected architect',()=>{
  const {roles,peopleReadings,readingMarkdown,renderFor,esc} = library();
  for (const [id,stories] of Object.entries(peopleReadings)) {
    const panel = renderFor(id);
    const md = readingMarkdown(id,stories,'#');
    assert.ok(panel.includes('images/architects/'+id+'.jpg'));
    assert.ok(panel.includes('value="'+id+'" selected'));
    assert.ok(md.startsWith('# '+roles[id].name));
    assert.match(md,/转述/);
    assert.equal((panel.match(/target="_blank" rel="noopener noreferrer"/g)||[]).length,3);
    assert.equal((md.match(/^## /gm)||[]).length,3);
    for (const {title,body,url,reference} of stories) {
      for (const value of [title,body,url,reference]) assert.ok(panel.includes(esc(value)),title);
      assert.ok(md.includes(title) && md.includes(body) && md.includes(url) && md.includes(reference));
    }
    for (const [other,rows] of Object.entries(peopleReadings)) {
      if (other !== id) assert.ok(rows.every(row=>!md.includes(row.body)));
    }
  }
  peopleReadings.lv[0].body = '<em>原文 & 访谈</em>';
  assert.match(renderFor('lv'),/&lt;em&gt;原文 &amp; 访谈&lt;\/em&gt;/);
});

test('Offline questions cite personal stories without diverting design or case questions',()=>{
  const {readingAnswer} = library();
  for (const [id,q,expected] of [
    ['lv','拉卡顿怎么看电影？','剪辑'], ['gm','他提到的七架钢琴是怎么回事？','五个孩子'],
    ['wm','他妈妈插花时说了什么？','花与花之间'], ['lv','皮亚诺怎么造出第一条帆船？','车库'],
    ['syh','宋晔皓和邮局的故事','核研院'], ['ky','杨经文为什么上夜校？','管理'],
    ['nf','他喜欢什么运动，有什么爱好？','滑雪'], ['fk','祖母讲故事的房间','灯光']
  ]) {
    const a = readingAnswer(q,id);
    assert.ok(a.includes(expected),q);
    assert.match(a,/\]\(https:\/\//);
  }
  for (const q of ['甘多小学怎样通风？','如何设计教堂？','我的方案需要什么图纸？','采访提纲怎么做？','如何安排骑行路线的遮阳策略？','你好']) {
    assert.equal(readingAnswer(q,'fk'),'');
  }
});

test('All collections offer the shared PDF and its template uses the same data',()=>{
  const pdf = 'architect-readings.pdf';
  const book = fs.readFileSync(path.join(__dirname,'..','demo',pdf));
  assert.equal(book.subarray(0,5).toString(),'%PDF-');
  assert.equal((book.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length,8);
  const template = fs.readFileSync(path.join(__dirname,'..','scripts','reading-book.html'),'utf8');
  for (const data of ['roles.js','people.js']) assert.ok(template.includes('src="../demo/'+data+'"'));
  const {roles,renderFor} = library();
  for (const id of Object.keys(roles)) {
    const panel = renderFor(id);
    assert.equal(panel.split('href="'+pdf+'"').length,2);
    assert.ok(panel.includes('download="绿建大师-建筑师拓展阅读.pdf"'));
  }
  const local = library({location:{hash:'#reading',protocol:'file:'}}).renderFor('lv');
  assert.match(local,/href="architect-readings.pdf" target="_blank" rel="noopener noreferrer"/);
  assert.match(local,/打开全部 8 组/);
});

test('The configured chat receives only matched readings and preserves cancellation and file errors',async()=>{
  const calls = [];
  let attachment = '';
  const {ask,peopleReadings} = library({
    modelConfig:{online:true,model:'test'}, AbortController,
    authorizedText:async()=>{ if (attachment instanceof Error) throw attachment; return attachment; },
    callModel:async(cfg,system,history,prompt,images,signal)=>{
      calls.push({system,history,prompt,images});
      if (calls.length===1) return 'model text';
      if (signal.aborted) signal.throwIfAborted();
      throw Error('provider unavailable');
    }
  });
  const q = '拉卡顿怎么看电影？';
  const {body,url} = peopleReadings.lv[1];
  const first = await ask(q);
  assert.equal(first.messages[0].a,'model text');
  assert.equal(calls[0].prompt,q);
  assert.equal(calls[0].images.length,0);
  assert.ok(calls[0].system.includes(body) && calls[0].system.includes(url));
  assert.equal(Object.values(peopleReadings).flat().filter(r=>calls[0].system.includes(r.body)).length,1);
  const failed = await ask('皮亚诺怎样造出第一条帆船？');
  assert.equal(calls[1].history.length,2);
  assert.match(failed.messages[1].source,/在线请求失败/);
  assert.ok(failed.messages[1].a.includes(peopleReadings.rp[0].url));
  const cancelled = await ask(q,true);
  assert.match(cancelled.error,/取消/);
  assert.equal(cancelled.messages.length,2);
  attachment = Error('access denied');
  assert.match((await ask(q)).error,/access denied/);
  assert.equal(calls.length,2);
  attachment = 'file text';
  assert.match((await ask(q)).error,/provider unavailable/);
  assert.equal(calls.length,3);
  attachment = '';
  const general = await ask('这个项目怎样通风？');
  assert.match(general.error,/provider unavailable/);
  assert.match(calls[3].system,/案例解读/);
  assert.ok(!calls[3].system.includes(body));
  assert.equal(general.messages.length,2);
});
