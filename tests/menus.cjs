const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const storage=new Map();
function page(){
 let els={};const shell={console,document:{querySelector(sel){return els[sel]??={showModal(){this.open=true},close(){this.open=false},querySelector(){return null},querySelectorAll(){return []}}},addEventListener(){}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},setTimeout(){},clearTimeout(){},FormData:function(){return [['prenom','Ari'],['ville','Grenoble'],['fratrie','Camille']]}};
 const cx=vm.createContext(shell);
 for(const file of ['vie','histoires','enfance','rentrees','ecole','carnet','ecran'])vm.runInContext(fs.readFileSync('apercu/'+file+'.js','utf8'),cx);
 return x=>vm.runInContext(x,cx);
}
let p=page();p("handle('new');sheet.onsubmit({preventDefault(){},target:{}})");assert.equal(p('s.name'),'Ari');
for(let m=0;m<186;m++){
 if(m%7===0)p=page();
 assert.equal(p('s.m'),m);
 for(let a of [...(m>=60?['group','school','growth','reports','clubs']:[]),'profil','album','proches','home','loisirs','next','univers','help']){
   p("handle('"+a+"')");assert(!/undefined|NaN/.test(p('sheet.innerHTML')),a+' '+m);
 }
 p("handle('stat',0);handle('close');handle('pick',1);handle('next')");
}
p=page();
assert.equal(p('s.m'),186);p("handle('bilan')");assert(p('sheet.innerHTML').toLowerCase().includes("brevet"));
p("handle('world',0)");assert.equal(p('s.m'),0);
console.log('Rendu JS, sauvegarde et reprise OK');
