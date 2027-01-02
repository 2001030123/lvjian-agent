'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('../demo/markdown-it.min.js');
const {profiles,folders,sync,projects,card,peopleReadings} = require('../scripts/architect-archives.cjs');
const root = path.resolve(__dirname,'..');
const read = file=>fs.readFileSync(path.join(root,file),'utf8');
const base = '建筑师资料';
const list = dir=>fs.readdirSync(path.join(root,dir)).sort();

test('Every architect has an individual timeline, design notes, six works and attributed reading',()=>{
  assert.equal(profiles.length,9);
  assert.deepEqual(folders,['1. 生平经历','2. 设计理念','3. 经典作品','4. 拓展资源']);
  assert.deepEqual(list(base),['README.md',...profiles.map(r=>r.name)].sort());
  const cases = new Set(), stories = new Set(), images = new Set();
  for (const {id,name} of profiles) {
    const folder=base+'/'+name+'/';
    assert.deepEqual(list(folder),[...folders,'README.md'].sort());
    const section=n=>read(folder+folders[n]+'/README.md');
    for (const n of [0,1,2,3]) assert.ok(section(n).startsWith('# '+name+' · '),name);
    assert.ok((section(0).match(/\]\(https:\/\//g)||[]).length>=6,name);
    assert.ok(section(1).includes('两项作品对读'),name);
    const dir=folder+folders[2]+'/';
    assert.deepEqual(list(dir),['README.md',...projects[id].map(card)].sort());
    for (const [i,p] of projects[id].entries()) {
      const doc=read(dir+card(p,i));
      cases.add(p.id);
      assert.ok(doc.includes(p.url) && doc.includes(p.year) && doc.includes(p.strategy),p.name);
      if (!p.drawings.length) assert.ok(doc.includes('未收录原设计图纸'),p.name);
      for (const kind of ['gallery','drawings','maps','diagrams']) {
        for (const a of p[kind]||[]) {
          images.add(a.path);
          assert.ok(doc.includes('demo/'+a.path+')') && doc.includes(a.url),a.path);
        }
      }
    }
    for (const item of peopleReadings[id]) {
      stories.add(item.title);
      assert.ok(section(3).includes(item.body) && section(3).includes(item.url),item.title);
    }
  }
  assert.equal(cases.size,48);
  assert.equal(images.size,423);
  assert.equal(stories.size,24);
  assert.equal(sync(true),0);
});

test('Archive links and figures resolve with exact path casing, and every article is reachable',t=>{
  const md = new MarkdownIt();
  const docs = new Set(['README.md']);
  for (const name of fs.readdirSync(path.join(root,base),{recursive:true})) {
    if(name.endsWith('.md')) docs.add(base+'/'+name.split(path.sep).join('/'));
  }
  const seen = new Set(['README.md']);
  const entries = new Map();
  const sources = new Set(), figures = new Set();
  let count=0;
  for (const file of seen) {
    const raw = read(file);
    assert.doesNotMatch(raw,/\[object Object\]|\bundefined\b|\uFFFD/);
    const rendered = md.render(raw);
    for (const [,link] of rendered.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (link.startsWith('https://')) { sources.add(new URL(link.replaceAll('&amp;','&')).href); continue; }
      const target = path.posix.join(path.posix.dirname(file),decodeURIComponent(link.split('#')[0]));
      assert.ok(!target.startsWith('..') && !path.posix.isAbsolute(target),target);
      const dir=path.posix.dirname(target);
      if (!entries.has(dir)) entries.set(dir,new Set(list(dir)));
      assert.ok(entries.get(dir).has(path.posix.basename(target)),file+' → '+target);
      if (docs.has(target)) seen.add(target);
      if (target.startsWith('demo/images/projects/') && !target.endsWith('/')) figures.add(target);
      count++;
    }
  }
  assert.deepEqual([...seen].sort(),[...docs].sort());
  const archive = fs.readdirSync(path.join(root,'demo/images/projects'),{recursive:true,withFileTypes:true})
    .filter(e=>e.isFile()).map(e=>path.relative(root,path.join(e.parentPath,e.name)).split(path.sep).join('/'));
  assert.deepEqual([...figures].sort(),archive.sort());
  t.diagnostic((seen.size-1)+' archive pages, '+count+' local links and '+sources.size+' distinct external links, '+figures.size+' image files including legacy files');
});

test('Latapie House keeps its own description, source and drawings',()=>{
  const p=projects.lv[3];
  assert.equal(p.name,'拉达匹住宅');
  assert.match(p.url,/idp=25$/);
  assert.match(p.design,/185 平方米/);
  assert.doesNotMatch([p.design,p.site,p.concept,p.technical].join(''),/59 套|商铺|住宅组团/);
  assert.equal(p.drawings.length,5);
});
