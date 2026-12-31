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
 function reset(years=0){
  lives=[];resume(fresh("Jo","Romans",years));keep();draw();
 }
 function tick(){if(young())kidMonth();else monthly(true)}
 const reload=()=>{resume(JSON.parse(JSON.stringify(L)));draw()};
 const checkPopup=()=>assert.doesNotMatch(modal.innerHTML,/undefined|NaN|\[object Object\]/);
 const tryButton=(key,i)=>{tap(key,i);checkPopup()};
 assert.equal(paths.length,21);
 assert.equal(Object.keys(prepByGenre).length,Object.keys(worlds).length);
 assert.match(app.innerHTML,/Messages/);
 assert.equal(pathData().mail.length,1);
 for(let i=0;i<paths.length;i++){
  const p=paths[i];assert.equal(p.length,11);
  for(let route=0;route<8;route++){
   reset();L.m=p[1]*12;
   tryButton('projects');tryButton('path',i);assert.ok(pathOpen(i));
   for(let j=0;j<3;j++){
    if(route%2){
     for(let k=0;k<4;k++)tap('rehearse',i);
     assert.equal(progressOf(i).prep,3)
    }
    const code=i*10+((route>>j)&1);
    tryButton('route',code);tap('route',code);
    assert.equal(progressOf(i).choices.length,j+1);
    reload();tick()
   }
   assert.ok(hasPath(i));assert.ok(!pathOpen(i));tryButton('path',i);
   if(p[1]===18){const job=jobUnlocks.indexOf(i);assert.equal(jobLock(job),'');tap('job',job);assert.equal(L.job,job)}
  }
 }
 for(let i=0;i<conversations.length;i++){
  const [person,min]=conversations[i];
  for(let j=0;j<2;j++){
   reset();L.m=min*12;L.known=person<6;
   const d=pathData();d.mail=[i];
   tryButton('messages');tryButton('letter',i);
   tap('textback',i*10+j);tap('textback',i*10+j);
   assert.equal(d.answered.length,1);assert.equal(L.due.length,1);
   reload();tick();tick();assert.ok(L.history.some(e=>e.txt===conversations[i][j+5][4]))
  }
 }
 reset(21);L.money=100000;
 tap('job',5);assert.equal(L.job,1);
 tryButton('work');tryButton('money');
 for(let i=0;i<8;i++)tick();
 assert.equal(workState().rank,1);assert.equal(salary(),767);
 for(let i=0;i<businesses.length;i++){
  tap('openfirm',i);assert.ok(!venture(i));
  pathData().records[businesses[i][1]]={done:1,choices:[0,1,1]};
  tryButton('openfirm',i);tryButton('firm',i);tap('task',0);assert.equal(venture(i).clients,30);
  tap('expand',i);tap('expand',i);tap('expand',i);assert.equal(venture(i).lvl,3)
 }
 reload();tick();
 for(let i=0;i<businesses.length;i++){
  assert.ok(Number.isFinite(venture(i).total));assert.equal(venture(i).clients,25);
  tryButton('sellcheck',i);tap('sellfirm',i);assert.equal(venture(i),undefined)
 }
 reset(20);L.money=10000;L.partner=6;acquaintance(6).trust=95;L.contacts[6]=100;keep();
 tap('union',0);assert.equal(pathData().union.stage,0);
 for(let n=1;n<=12;n++){
  L.dates=[L.m];tick();tryButton('household');
  if(n===2)tap('union',0);
  if(n===5)tap('union',1);
  if(n===6)tap('welcome');
  if(n===9)tap('union',2);
  reload()
 }
 assert.equal(pathData().union.stage,3);
 assert.equal(pathData().children.length,1);
 const id=L.id,c=pathData().children[0];
 tryButton('child',0);tap('task',0);assert.ok(c.bond>65);
 tryButton('confirmchild',0);tap('newchild',0);
 assert.equal(L.lineage[0].id,id);assert.equal(age(),0);assert.equal(dataD().enabled,false);
 assert.equal(lives.length,2);assert.equal(L.id,c.save);assert.equal(L.money,Math.floor(lives[1].money/10));
 tap('load',1);tap('againchild',0);assert.equal(lives.length,2);assert.equal(L.id,c.save);
 reset();L.m=72;tryButton('learn');tryButton('school');
 for(let i=0;i<4;i++){tap('school');tap('task',0)}
 assert.equal(schoolState().effort[0],3);reload();birthday(0);
 assert.equal(schoolState().reports.length,1);assert.equal(schoolState().effort[0],0);
 tryButton('school');assert.match(modal.innerHTML,/Anciens bulletins/);
 reset(20);L.fans=40000;L.rep=70;
 tryButton('media');tryButton('style',3);tap('style',0);assert.equal(mediaState().style,3);
 tap('brand',3);const guaranteed=mediaState().contract.fee;
 assert.ok(specialEvents().some(e=>e[0]==='Une clause de trop'));
 for(let month=0;month<2;month++){
  L.power=100;
  for(let i=0;i<6;i++){tap('network');tap('task',i%2)}
  reload();tryButton('media');tick()
 }
 assert.equal(mediaState().paid,guaranteed);assert.equal(mediaState().done,1);
 tap('brand',1);tick();tick();assert.ok(!mediaState().contract);
 assert.equal(mediaState().paid,guaranteed);assert.equal(mediaState().log.length,8);
 tryButton('recover');L.power=0;tap('task',2);assert.equal(L.power,22);
 const old=fresh('Test','Lyon',21);delete old.journey;old.used=['Poster une vidéo'];resume(old);keep();draw();
 assert.equal(countActivity('Poster une vidéo'),1);tryButton('projects');tryButton('messages');
 const genres=new Set();
 for(show=0;show<formats.length;show++){
  if(genres.has(formats[show].genre))continue;
  genres.add(formats[show].genre);
  for(role=0;role<3;role++){
   reset(24);startTV();let n=0;
   while(L.turn){
    const t=L.turn;tryButton('scene');tryButton('wings');
    const option=backstageOptions(t)[n%3];tryButton('behind',option.price>t.m||option.power>L.power?2:n%3);const count=L.history.length;
    tap('behind',2);assert.equal(L.history.length,count);
    assert.ok(t.extras[n]);assert.equal(t.links[t.extras[n].person],L.contacts[t.extras[n].person]);
    reload();const k=step(L.turn).choices.findIndex(o=>o.m+L.turn.m>=0);
    tap('choice',k);tap('next');n++;assert.ok(n<=18)
   }
   assert.equal(L.seasons[0].episodes.length,n);tryButton('season',0);assert.match(modal.innerHTML,/Revoir ma saison/);
   assert.equal(L.bank,L.seasons[0].pay)
  }
 }
 console.log({routes:paths.length*8,replies:conversations.length*2,jobs:jobs.length-1,ventures:businesses.length,generations:2,backstage:genres.size*3})
}
