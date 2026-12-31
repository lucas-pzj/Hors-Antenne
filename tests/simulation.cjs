const fs=require("fs"),vm=require("vm");let scriptTxt=['engine','catalog','world','directory','candidates','guests','producer','life','childhood','traits','intime','parcours','entourage','coulisses','quotidien','cercle','patrimoine','saisons'].map(name=>fs.readFileSync(name+".js","utf8")).join('\n');
vm.runInThisContext("const document={addEventListener(){}},readData=(key,b)=>b,storeData=()=>{};"+scriptTxt+`
let tests=0,fans=0,passed=0;
function sanity(){
for(const k of ['m','joy','power','charm','rep','money','fans','bank'])if(!Number.isFinite(L[k]))throw Error(k);
if(!L.contacts.every(x=>Number.isFinite(x)&&x>=0&&x<=100)||L.fans<0||L.turn&&L.turn.follow!==L.fans)throw Error(JSON.stringify(L).slice(-600));
}
for(let route=0;route<64;route++){
 lives=[];L=fresh();
 for(let a=0;a<18;a++){
  if(age()!==a||L.job||L.fans||L.money<0||!young())throw Error("child state "+a);
  startTV();monthly();if(L.turn||age()!==a)throw Error('age gate failed');
  if(route%2){
   for(const tab of ['learn','family','fun']){
    const x=kidTasks(tab)[0];
    for(let i=0;i<4;i++)doAction(x);
    if(countActivity(x.title)!==3)throw Error('child limit')
   }
   if(L.used.length!==9)throw Error('shared cap')
  }
  birthday((route>>(a%6))&1);if(L.used.length)throw Error('birthday reset');resume(JSON.parse(JSON.stringify(L)));sanity()
 }
 if(young()||L.m!==216||L.money<260||L.fans<=0||L.job!==1||dateAt(L.m)!=='Janvier 2027')throw Error('adult transition '+L.money);
 startTV();if(!L.turn)throw Error('first casting')
}
for(show=0;show<formats.length;show++)for(role=0;role<3;role++){
 lives=[];L=fresh("Alex","Lyon",21);bias=(show+role)%3;startTV();let n=0;
 while(L.turn){
 if(n++>18)throw Error("loop");
 let s=step(L.turn),inds=s.choices.map((o,i)=>[o,i]).filter(([o])=>L.turn.m+o.m>=0);
 if(!inds.length)throw Error("no options left "+show);
 tvChoice(inds[(show+role+n)%inds.length][1]);sanity();advanceTV();sanity();
 }
 if(L.seasons.length!==1||L.bank!==L.seasons[0].pay||L.m!==Math.ceil(n/2)) throw Error('mismatch');
 tests++;passed+=+!!L.seasons[0].win
}
L=fresh("Alex","Lyon",21);lives=[];
for(let m=0;m<480;m++){
 for(let j=0;j<3;j++){
 let options=[...relationship(6),...socialActions(),...activities()].filter(a=>!reason(a));if(options.length)doAction(pick(options));sanity();
 }
 monthly();let opt=currentEvent().slice(2).findIndex(e=>!(e[2].money<0&&-e[2].money>L.money));resolveEvent(opt);sanity()
 if(L.inbox!=null||L.m!==m+1)throw Error("blocked")
}
console.log({childhoodRoutes:64,tests,passed,history:L.history.length,age:age(),fans:L.fans,size:JSON.stringify(L).length})`);
