'use strict';
const assert=require('node:assert/strict');
const G=require('../apercu/enfance.js'),V1=require('../apercu/vie.js');
function step(s,i=0){
  assert.ok(G.decide(s,i));
  assert.equal(G.decide(s,i),false);
  assert.ok(G.next(s));assert.deepEqual(s.used,{});
}
const worlds=[G.create(),G.create('Elisa','Lyon',3,{mere:'Nora',fratrie:'Léo',ms:1,ps:1,mjob:5,pjob:3,mt:3,pt:3,gt:3,budget:0})];
const untouched=structuredClone(worlds[0]);
for(let i=0;i<20;i++)step(worlds[1]);
assert.deepEqual(worlds[0],untouched);
for(let i=0;i<20;i++)step(worlds[0]);
assert.notDeepEqual(worlds[0].foyer.news,worlds[1].foyer.news);
assert.ok(worlds[1].logs.some(e=>e.body.includes('Léo')));
assert.ok(worlds[1].logs.some(e=>e.body.includes('cale en carton')));
for(let m=0;m<=12;m++){
  const old=V1.create('Cléo','Paris',1);
  while(old.m<m){V1.act(old,0);V1.decide(old,1);V1.next(old)}
  if(m<12)V1.decide(old,1);
  const logs=structuredClone(old.logs);
  const s=G.upgrade(structuredClone(old));
  assert.deepEqual(s.logs,logs);
  assert.deepEqual(G.upgrade(structuredClone(s)),s);
  assert.equal(s.coins,old.coins);
  if(m<12)assert.ok(G.next(s));
  while(s.m<60)step(s);
  assert.equal(s.coins,56);
}
const extras=new Set(),titles=new Set(),acts=new Set();
for(let run=0;run<144;run++){
  let s=G.create('Bébé','Romans',run%4,{budget:run%3,fratrie:run%2?'Milo':'',mjob:run%6,pjob:Math.floor(run/6)%6,ms:run%3,ps:Math.floor(run/4)%3});
  while(s.m<60){
    const m=s.m;
    if(run<2){
      for(const [i,a] of G.actions.entries()){
        if(!G.available(s,a)){assert.equal(G.act(s,i),false);continue}
        acts.add(i);
        for(let n=0;n<3;n++)assert.ok(G.act(s,i));
        const before=JSON.stringify(s);
        assert.equal(G.act(s,i),false);
        assert.equal(JSON.stringify(s),before);
      }
    }
    const [title,desc,options]=G.scene(s);
    titles.add(title);
    assert.ok(!desc.includes('undefined'));
    const idx=run<2?options.length-1:run%2;
    if(options.length>2&&m>=12)extras.add(m);
    assert.equal(G.next(s),false);
    step(s,idx);
    assert.ok(s.values.every(v=>Number.isFinite(v)&&v>=0&&v<=100));
    assert.equal(s.history.length,s.m+1);
    assert.equal(s.coinsLog.reduce((sum,[,v])=>sum+v,0),s.coins);
    if(m%12===0)s=JSON.parse(JSON.stringify(s));
  }
  assert.equal(G.scene(s),null);
  assert.equal(G.next(s),false);
  assert.equal(G.decide(s,0),false);
  assert.ok(G.actions.every((a,i)=>!G.act(s,i)));
  assert.equal(s.choices.length,60);
}
assert.equal(titles.size,60);assert.equal(extras.size,10);assert.equal(acts.size,26);
console.log('144 vies, 13 reprises, 60 scènes, 10 options à débloquer et 26 activités validées.');
