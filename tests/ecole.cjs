'use strict';
const assert=require('node:assert/strict');
const G=require('../apercu/ecole.js'),old=require('../apercu/enfance.js');
const run=(s,i=0)=>{
  assert(G.decide(s,i),s.m+' '+i);
  assert(!G.decide(s,i));
  assert(G.next(s));
  assert.deepEqual(s.used,{});
  assert.equal(s.history.length,s.m+1);
};
const sceneCount=new Set(),awards=new Set(),extra=new Set(),orientation=new Set();
for(let seed=0;seed<54;seed++){
  let s=G.create('Léa','Valence',seed%4,{budget:seed%3,fratrie:seed%2?'Ali':'',mjob:seed%6,ms:seed%3});
  const q=s.school;
  const to=[0,60,80,140][seed%4];
  assert.equal(G.jump(s,to),to>0);
  assert.equal(s.m,to);
  while(s.m<186){
    const m=s.m;
    const [title,desc,options]=G.scene(s);
    assert(!desc.includes('undefined'),desc);
    assert(!G.next(s));
    if(m>=60){
      sceneCount.add(title);
      assert(options.length>=2);
      if(options[2]?.[5])extra.add(m);
      assert(options.every(x=>x[2]>=0&&x[2]<8&&x[0]&&x[1]&&(!x[3]||G.known(s,Math.abs(x[3])))),title);
      if(seed%4===0||seed<8){
        if(m>=80&&s.school.club<0)assert(G.join(s,seed%6));
        for(let i=0;i<3;i++)for(let n=0;n<4;n++)assert.equal(G.train(s,i),m>=80&&n<3);
        for(let i=0;i<8;i++)for(let n=0;n<4;n++)assert.equal(G.study(s,i),G.active(s)&&i<G.count(m)&&n<3);
        for(let i=0;i<18;i++)assert.equal(G.social(s,i),m>=G.met[Math.floor(i/3)]);
        assert(G.relax(s,4));
        assert(G.relax(s,7));
        assert.equal(G.relax(s,3),!!s.foyer.fratrie);
      }
    }
    const choice=m===184?seed%3:seed<8?options.length-1:(seed+m)%2;
    run(s,choice);
    if(m%12===1)s=G.upgrade(JSON.parse(JSON.stringify(s)));
    assert(s.values.every(x=>Number.isFinite(x)&&x>=0&&x<=100));
  }
  assert.equal(G.scene(s),null);
  assert(!G.next(s)&&!G.study(s,1)&&!G.train(s,1)&&!G.social(s,1)&&!G.goal(s,3)&&!G.relax(s,1));
  assert.equal(s.school.reports.length,27);
  assert.equal(s.school.marks.length,90);
  assert.equal(s.school.growth.length,11);
  for(const report of s.school.reports){
    assert(report.grades.every(v=>Number.isFinite(v)&&v>=0&&v<=20));
    assert.deepEqual(report.grades.length,G.count(report.m));
  }
  assert(s.school.exam.score<=20&&s.school.exam.score>=0);
  orientation.add(s.school.orientation);
  for(const award of s.school.awards)if(award.mastered)awards.add(award.title);
  assert.equal(s.coins,s.coinsLog.reduce((a,r)=>a+r[1],0));
}
assert.equal(orientation.size,3);assert.equal(sceneCount.size,126);assert.equal(awards.size,6);assert.equal(extra.size,6);
for(const m of [0,12,59,60]){
  const original=old.create();
  while(original.m<m){old.decide(original,0);old.next(original)}
  if(m===59)old.decide(original,0);
  const s=G.upgrade(structuredClone(original));
  assert.deepEqual(s.logs,original.logs);
  assert.deepEqual(G.upgrade(structuredClone(s)),s);
  if(m===59)assert(G.next(s));
  while(s.m<186)run(s);
}
const a=G.create();G.jump(a,140);
const b=structuredClone(a);
for(let n=0;n<3;n++)assert(G.study(b,0));
const frozen=JSON.stringify(b);assert(!G.study(b,0));assert.equal(JSON.stringify(b),frozen);
run(a);run(b);assert(b.school.marks.at(-1).marks[0]>a.school.marks.at(-1).marks[0]);
assert.deepEqual(a.school.marks.at(-1).marks.slice(1).length,b.school.marks.at(-1).marks.slice(1).length);
console.log('54 parties, 126 scènes, 27 bulletins par vie, 6 clubs, 3 orientations, 4 reprises de sauvegarde.');
const elections=G.create();
G.jump(elections,80);
run(elections);
const def=elections.school.challenge;
assert(def);
assert(!def.done);
G.study(elections,def.j);G.study(elections,def.j);
assert(def.done);
const standing=new Set(),results=new Set();
for(let i=0;i<4;i++){
  const w=G.create('Anna','Lyon',i);
  G.jump(w,140);
  standing.add(w.school.standing);
  while(w.m<G.end){
    if(i===2&&G.active(w))G.study(w,0);
    run(w,i%2);
  }
  results.add(w.school.exam.passed);
}
assert(standing.size>1);
assert(results.size===2);
