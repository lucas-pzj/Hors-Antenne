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
 function setup(age=21){
  lives=[];resume(fresh('Alex','Lyon',age));keep();draw();
 }
 function check(a,i){
  tap(a,i);
  assert.doesNotMatch(modal.innerHTML,/undefined|NaN|\[object Object\]/);
  assert.doesNotMatch(app.innerHTML,/undefined|NaN|\[object Object\]/)
 }
 const reload=()=>{resume(JSON.parse(JSON.stringify(L)));draw()};
 const stepMonth=()=>monthly(false,true);
 setup();
 for(const a of ['press','circle','agency','assets','succession','money','career','relation','network','contact'])check(a,6);
 check('buyitem',4);assert.equal(assetsHeld().length,0);
 L.money=2e6;
 for(let i=0;i<16;i++){
  check('collection',goods[i][1]);check('item',i);tap('buyitem',i);
  const money=L.money;tap('buyitem',i);assert.equal(L.money,money);
 }
 assert.equal(assetsHeld().length,16);assert.equal(itemBonus(3),15);
 tap('equip',4);assert.equal(rentDue(),0);assert.equal(itemIncome(4),0);
 reload();assert.equal(myPlace(),goods[4][0]);assert.ok(netWorth()>L.money);
 stepMonth();assert.ok(Number.isFinite(L.money));tap('sellitem',4);tap('solditem',4);assert.equal(rentDue(),240);
 setup();L.partner=6;L.contacts[6]=100;acquaintance(6).trust=100;acquaintance(7).attraction=80;keep();
 check('tempt',7);tap('cheat',7);assert.equal(universe().affair.other,7);
 reload();tap('confess');assert.ok(universe().dispute);tap('resolvefight',0);assert.ok(!universe().dispute);
 L.fans=6000;tap('cheat',7);stepMonth();stepMonth();assert.ok(universe().crisis);
 check('respond',1);assert.ok(!universe().crisis);
 setup();L.fans=5000;tap('agencydeal',1);tap('brand',0);startScandal('Test');tap('respond',2);
 assert.ok(mediaState().contract);assert.ok(universe().agency);assert.equal(universe().agency.index,1);
 setup();L.known=true;
 for(let m=0;m<36;m++){
  stepMonth();for(let i of knownPeople()){const p=peer(i);if(p.mate!==-1)assert.equal(peer(p.mate).mate,i)}
 }
 assert.ok(universe().feed.length>0);
 setup(65);tap('retire');tap('retired');assert.ok(!L.closed);assert.equal(salary(),480);
 tap('skipyear');assert.equal(age(),66);tap('job',1);assert.equal(salary(),650);assert.ok(!universe().retired);
 const kids=pathData().children;
 for(let i=0;i<2;i++)kids.push({co:6,name:['Lou','Noa'][i],born:L.m-(18+i)*12,bond:80,face:i,parent:[...dataD().skills],other:[...acquaintance(6).scores]});
 const parent=L.id;
 tap('newchild',0);const baby=L.id;tap('load',1);assert.equal(parent,L.id);
 tap('will',2);tap('will',0);
 for(let n=0;n<41&&!L.closed;n++)tap('skipyear');
 assert.ok(L.closed&&universe().estate);assert.ok(age()>=75&&age()<=105);
 const estate=universe().estate;
 assert.equal(estate.shares[0]+estate.shares[1],estate.total);
 check('succession');tap('heir',1);assert.ok(age()>=18);assert.equal(L.money,estate.shares[1]);
 assert.equal(currentYear(),estate.date);
 tap('load',lives.findIndex(v=>v.id===parent));tap('heir',0);assert.equal(L.id,baby);
 assert.equal(L.inherit[0].amount,estate.shares[0]);
 const before=L.money;L.m=(estate.date-L.birthYear)*12;inheritDue();inheritDue();assert.equal(L.money,before+estate.shares[0]);
 const matched=new Set();
 for(show=0;show<formats.length;show++){
  const id=editionsPlus.findIndex(e=>e[0].test(formats[show].searchKey));
  if(id<0||matched.has(id))continue;
  matched.add(id);
  for(role=0;role<3;role++){
   setup();tap('agencydeal',0);check('format',show);tap('duration',1);startTV();const basic=script(L.turn).length;
   L.turn=null;tap('duration',0);startTV(1000);let n=0;
   assert.equal(script(L.turn).length,basic+8);
   while(L.turn){
    const t=L.turn;check('scene');const s=step(t);
    const o=s.choices.findIndex(o=>o.m+t.m>=0);
    check('choice',o);reload();check('next');
    assert.ok(++n<=18)
   }
   const season=L.seasons[0];assert.equal(season.pay,L.bank);assert.ok(season.pay>=880);assert.ok(universe().agency.paid>=120)
  }
 }
 assert.equal(matched.size,20);
 setup(0);check("album");assert.ok(modal.innerHTML.includes("Génération 1"));assert.ok(!app.innerHTML.includes("À la une"));
 setup();show=0;role=0;L.turn=start(0,0,'Alex',0);delete L.v9;reload();assert.ok(!L.turn.arc);check('scene');
 console.log({assets:16,agency:'ok',relations:'ok',estate:'ok',familyFormats:matched.size,extendedRoles:matched.size*3,oldSeason:'ok'})
}
