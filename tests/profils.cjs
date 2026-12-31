const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=[...fs.readFileSync('index.html','utf8').matchAll(/<script defer src="(\w+\.js)/g)]
 .map(([,s])=>fs.readFileSync(s,'utf8')).join('\n');
const elements={};
function element(q){
 return elements[q]??={innerHTML:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){}}
}
const api={assert,console,document:{querySelector:element,querySelectorAll:()=>[],body:element('body'),documentElement:element('html'),addEventListener(){}},requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}}};
vm.runInNewContext(script+'\n;('+tests.toString()+')()',api);
function tests(){
 const tap=(k,i)=>clickAction(k,i);
 assert.equal(traitsCount,120);
 assert.equal(new Set(domains.flatMap(g=>g.labels)).size,120);
 assert.equal(Object.keys(coreGauges).length,8);
 assert.equal(dataD().friends.length,10);
 assert.ok(dataD().friends.every(f=>f.scores.length===120));
 assert.match(app.innerHTML,/Ma naissance/);
 tap('stats');assert.match(modal.innerHTML,/120 caractéristiques/);
 for(let i=0;i<12;i++){
  tap('domain',i);assert.ok(modal.innerHTML.includes(domains[i].labels[9]));
 }
 tap('genes');assert.match(modal.innerHTML,/Mon héritage/);
 for(let j=0;j<216;j++){
  assert.equal(L.m,j);tap('enableadult');assert.equal(adultOn(),false);
  assert.equal(eligible(6),false);assert.equal(adultMenu(),'');
  if(j===72){tap('train',11);assert.equal(L.used.length,1);tap('train',11);assert.equal(L.used.length,1)}
  tap('month');if(j%12===11)tap('birthday',0);
 }
 assert.equal(age(),18);assert.ok(!adultOn());
 tap('enableadult');assert.ok(adultOn());
 tap('platform',0);tap('privatepost',1);
 const subs=dataD().studio.subs;
 assert.ok(subs>0);tap('privatepost',2);assert.equal(dataD().studio.subs,subs);
 const saved=JSON.parse(JSON.stringify(L));resume(saved);
 assert.equal(dataD().studio.subs,subs);
 monthly();assert.equal(dataD().studio.revenue,subs*8);
 resolveEvent(0);
 L.partner=6;acquaintance(6).trust=80;
 for(let i=0;i<privateStories.length;i++){
  tap('private',6);assert.ok(modal.innerHTML.includes(privateStories[i][0]));
  const n=acquaintance(6).privateVisits;
  tap('answer',600+i*10);tap('answer',600+i*10);
  assert.equal(acquaintance(6).privateVisits,n+1);
  monthly();resolveEvent(0)
 }
 assert.ok([4,8,9].every(i=>!eligible(i)));
 tap('disableadult');assert.ok(!adultOn());
 assert.ok(dataD().studio.paused);
 tap('archive');assert.ok(!modal.innerHTML.includes('fait l’amour'));assert.ok(!app.innerHTML.includes('fait l’amour'));
 assert.ok(!modal.innerHTML.includes('OnlyFans'));
 const old=fresh('Avant','Paris',21);delete old.profileD;old.money=2389;old.history=[{m:0,txt:'Journal conservé',changes:[]}];
 resume(old);draw();assert.equal(L.money,2389);assert.equal(L.history.length,1);assert.equal(skill(11),L.profileD.skills[11]);
 assert.match(app.innerHTML,/Journal conservé/);
 tap('contact',7);assert.match(modal.innerHTML,/Confiance/);tap('task',0);tap('memory',7);assert.equal(acquaintance(7).known.length,1);
 let passes=0,declines=0;
 for(let n=0;n<45;n++){
  L=fresh("Alex","Lyon",21);L.id='stable'+n;L.fans=0;
  role=n%3;show=n%5;bias=0;
  if(n<9){dataD().skills.fill(0)}else if(n>35)dataD().skills.fill(100);
  tap('apply');tap('interview',1);tap('audition',3);
  if(!application){declines++;tap('apply');assert.match(modal.innerHTML,/déjà examiné/);continue}
  tap('negotiate',n%3);tap('start');assert.ok(L.turn);passes++;
  const fee=L.turn.contractFee;
  while(L.turn){
   const t=L.turn,k=step(t).choices.findIndex(o=>o.m+t.m>=0);
   tap('choice',k);tap('next')
  }
  assert.ok(L.bank>=fee);assert.equal(L.seasons[0].pay,L.bank);
 }
 assert.ok(declines&&passes);
 console.log({profiles:traitsCount,months:216,privateStories:privateStories.length,passes,declines,oldSave:'ok'})
}
