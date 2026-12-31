"use strict";
// Prix et revenus fictifs. L'indice est stable dans les anciennes sauvegardes.
const collections=['Garage','Immobilier','Dressing','Luxe'];
const goods=[
 ['Citadine d’occasion',0,2400,48,3,'Mes déplacements me rendent 3 points d’énergie par mois.'],
 ['Coupé sport',0,15500,175,6,'Mes déplacements me rendent 6 points d’énergie par mois.'],
 ['SUV de tournée',0,36000,290,9,'Mes déplacements me rendent 9 points d’énergie par mois.'],
 ['Supercar de collection',0,140000,690,14,'Mes déplacements me rendent 14 points d’énergie par mois.'],
 ['Studio étudiant',1,42000,135,440,'Un premier pied-à-terre ou un petit revenu locatif.'],
 ['Appartement en centre-ville',1,115000,250,990,'Un logement proche des studios.'],
 ['Maison avec jardin',1,220000,440,1670,'Un endroit où réunir toute la famille.'],
 ['Villa de tournage',1,480000,950,3400,'Une terrasse, un plateau et six chambres.'],
 ['Tenue vintage',2,80,0,1,'+1 point au casting.'],
 ['Ensemble sur mesure',2,550,0,3,'+3 points au casting.'],
 ['Look de prime',2,1200,0,5,'+5 points au casting.'],
 ['Haute couture',2,7200,0,8,'+8 points au casting.'],
 ['Lunettes de designer',3,300,0,3,'+3 % sur mes placements de produit.'],
 ['Sac de collection',3,1700,0,6,'+6 % sur mes placements de produit.'],
 ['Montre de prestige',3,8900,0,10,'+10 % sur mes placements de produit.'],
 ['Parure de gala',3,37000,0,15,'+15 % sur mes placements de produit.']
];
const assetsHeld=()=>Object.keys(universe().owned).map(Number);
const equipped=k=>universe().worn[k];
const itemBonus=k=>goods[equipped(k)]?.[4]||0;
const myPlace=()=>goods[equipped(1)]?.[0]||houses[L.home][0];
const rentDue=()=>equipped(1)===undefined?houses[L.home][1]:0;
const resale=i=>{
 const a=universe().owned[i],[,kind,price]=goods[i],months=L.m-a.at;
 return Math.round(price*(kind===1?Math.min(1.65,.91+months*.0018):Math.max(.22,[.85,0,.52,.76][kind]-months*(kind===0?.008:.002))))
};
const itemIncome=i=>goods[i][1]===1&&equipped(1)!==i?goods[i][4]:0;
const holdingFlow=i=>itemIncome(i)-goods[i][3];
const portfolioFlow=()=>assetsHeld().reduce((s,i)=>s+holdingFlow(i),0);
const netWorth=()=>L.money+assetsHeld().reduce((s,i)=>s+resale(i),0);
function assetMonth(){
 const owned=assetsHeld();if(!owned.length)return;
 let revenue=0,cost=0;
 for(const i of owned){
  const [,kind,,fees]=goods[i];cost+=fees;
  if(itemIncome(i)&&rollIdentity('rent'+L.id+i+':'+L.m)(12)===0)record(goods[i][0]+' · Un mois sans locataire.',[],'money');
  else revenue+=itemIncome(i);
  if(kind===0&&rollIdentity('car'+L.id+i+':'+L.m)(48)===0){
   const repair=fees*2;cost+=repair;record(goods[i][0]+' · Réparation imprévue de '+euro(repair)+' dans les charges.',[],'money')
  }
 }
 if(cost||revenue)record('Patrimoine · '+euro(revenue)+' de loyers et '+euro(cost)+' de charges.',change({money:revenue-cost,power:itemBonus(0),joy:equipped(1)!==undefined?2:0}),'money')
}
function portfolio(){
 const ids=assetsHeld(),flow=portfolioFlow();
 popup('Mon patrimoine','<div class="vBanner"><b>Fortune nette · '+euro(netWorth())+'</b><p>Compte '+euro(L.money)+' · Revente '+euro(netWorth()-L.money)+'</p><p>Biens · '+sign(flow)+euro(flow)+' / mois hors imprévus</p></div>'+
 sub('Prix simulés. Les voitures coûtent en entretien, les logements inoccupés peuvent se louer. Les valeurs de revente évoluent avec le temps.')+
 '<div class="collectionGrid">'+collections.map((s,k)=>button('collection-'+k,I(['star','money','team','crown'][k],22)+'<b>'+s+'</b><small>'+ids.filter(i=>goods[i][1]===k).length+' / 4</small>','shopTile')).join('')+'</div>'+
 (ids.length?'<h3>Mes biens</h3>'+ids.map(i=>menu('item-'+i,goods[i][0],equipped(goods[i][1])===i?'check':'money',euro(resale(i))+(itemIncome(i)?' · En location':''))).join(''):'')+
 menu('succession','Ma succession','book',willLabel()),'money')
}
function shop(k){
 popup(collections[k],sub('Disponible · '+euro(L.money))+goods.map(([name,kind,cost,fee],i)=>kind===k?menu('item-'+i,name,universe().owned[i]?'check':'star',(universe().owned[i]?'En ma possession':euro(cost))+(fee?' · Charges '+euro(fee)+'/mois':'')):'').join(''),'money','assets')
}
function showItem(i){
 const [name,k,price,fees,value,detail]=goods[i],u=universe(),mine=u.owned[i],on=equipped(k)===i;
 const plus=k===1?sub('Habiter ici remplace ton loyer. En location, le bien rapporte jusqu’à '+euro(value)+' par mois, avec un risque de vacance.'):sub('Un seul avantage actif dans cette catégorie.');
 popup(name,'<div class="vBanner"><b>'+euro(price)+'</b><p>Charges · '+euro(fees)+' / mois</p></div>'+sub(detail)+plus+
 (mine?sub('Acquisition · '+dateAt(mine.at)+' · Revente '+euro(resale(i)))+
 menu('equip-'+i,on?(k===1?'Déménager et mettre en location':'Ne plus utiliser'):['Conduire','Emménager','Porter','Porter'][k],'check',k===1?(on?'Retour au logement précédent':'Économie de loyer · '+euro(rentDue())):on?'Actuellement utilisé':'Activer cet avantage')+
 menu('sellitem-'+i,'Mettre en vente','money','Voir le prix et confirmer'):
 menu('buyitem-'+i,'Acheter pour '+euro(price),'money',L.money<price?'Solde insuffisant':k===1?'Mis en location à l’achat':'Équipé à l’achat',L.money<price?'disabled':'')),'money','collection-'+k)
}
function assetClick(a,i){
 if(a==='assets')return portfolio();
 if(a==='collection'&&collections[i])return shop(i);
 if(!goods[i])return;
 if(a==='item')return showItem(i);
 const [name,k,cost]=goods[i],u=universe(),mine=u.owned[i];
 if(a==='buyitem'&&!mine&&L.money>=cost){
  u.owned[i]={at:L.m};if(k!==1)u.worn[k]=i;
  record('J’achète « '+name+' ».',change({money:-cost,joy:6}),'money')
 }else if(a==='equip'&&mine){
  if(equipped(k)===i)delete u.worn[k];else u.worn[k]=i;
  record(k===1?'Mon logement · '+myPlace()+'.':name+(equipped(k)===i?' · Je l’utilise maintenant.':' · Je le range.'),[],'money')
 }else if(a==='sellitem'&&mine){
  return popup('Confirmer la vente',sub(name+' · '+euro(resale(i)))+(k===1&&equipped(1)===i?sub('Retour au logement précédent avec un loyer de '+euro(houses[L.home][1])+' par mois.'):'')+action('solditem-'+i,'Encaisser et vendre','money'),'money','item-'+i)
 }else if(a==='solditem'&&mine){
  const val=resale(i);delete u.owned[i];if(equipped(k)===i)delete u.worn[k];
  record('Je vends « '+name+' ».',change({money:val}),'money');keep();draw();return portfolio()
 }else return;
 keep();draw();showItem(i)
}
const willLabel=()=>pathData().children[universe().will]?.name||'Parts égales entre mes enfants';
function currentYear(){return (L.birthYear||2027)+Math.floor(L.m/12)}
function oldAge(){
 if(L.m%12||age()<55||L.closed)return;
 const d=dataD(),u=universe();
 d.health=clamp(d.health-(age()>=80?4:2));
 grow(2,-2);grow(19,1);grow(28,1);
 if([55,65,75,85,95].includes(age()))record('À '+age()+' ans, le rythme change. Je repense à ma famille et à ce que je vais transmettre.',[],'book');
 if(age()<75)return;
 const odds=clamp((age()-74)*.72+(100-d.health)*.065,1,100);
 if(age()>=105||rollIdentity(L.id+'end'+age())(100)<odds)u.lastYear=true
}
function finalizeLife(){
 const u=universe();if(!u.lastYear||L.closed||L.turn)return;
 const kids=pathData().children;
 const total=Math.max(0,netWorth()),split=!kids[u.will];
 u.estate={total,date:currentYear(),shares:kids.map((c,i)=>split?Math.floor(total/kids.length)+(i<total%kids.length?1:0):u.will===i?total:0)};
 u.estate.shares.forEach((amount,i)=>{
  const saved=lives.find(v=>v.id===kids[i].save);
  if(saved&&!saved.closed&&amount){
   (saved.inherit??=[]).push({from:L.name,date:u.estate.date,amount});
   u.heirs.push(i)
  }
 });
 dataD().enabled=false;if(dataD().studio)dataD().studio.paused=true;
 L.closed=true;L.inbox=null;
 record('Ma vie s’achève à '+age()+' ans. Je laisse '+euro(total)+' de patrimoine net et '+L.seasons.length+' saisons de souvenirs.',[],'book')
}
function inheritDue(){
 if(!L.inherit||L.closed)return;
 const pending=L.inherit;L.inherit=[];
 for(const gift of pending){
  if(currentYear()<gift.date)L.inherit.push(gift);
  else record('Succession de '+gift.from+' · Je reçois ma part de l’héritage.',change({money:gift.amount}),'money')
 }
}
function legacyPage(){
 const u=universe(),e=u.estate,kids=pathData().children;
 if(e)return popup('Une vie à l’écran','<div class="vBanner"><b>'+esc(L.name)+' · '+age()+' ans</b><p>'+e.date+' · '+euro(e.total)+' à transmettre</p><p>'+L.seasons.length+' saisons · '+fr(L.fans)+' abonnés · '+euro(L.bank)+' gagnés à la télé</p></div>'+
 sub(kids.length?'Les biens sont convertis en argent. Une vie déjà créée reçoit sa part à partir de '+e.date+'. Une nouvelle partie commence à l’âge atteint par l’enfant cette année-là.':'Sans enfant, le patrimoine est légué à une association locale.')+
 kids.map((c,i)=>menu('heir-'+i,c.name,'team',euro(e.shares[i])+' · '+(c.save?'Reprendre sa sauvegarde':'Incarner cet enfant'))).join('')+
 menu('archive','Relire le journal','book')+menu('new','Commencer une nouvelle vie','plus'),'book');
 popup('Temps et succession','<div class="vBanner"><b>'+age()+' ans · '+euro(netWorth())+'</b><p>'+esc(willLabel())+'</p></div>'+
 sub('Règles fictives. À partir de 75 ans, la santé et l’âge influencent le risque de décès à chaque anniversaire. La fin de vie intervient au plus tard à 105 ans hors tournage. Les biens personnels sont revendus, les entreprises ferment et les dettes réduisent la part disponible.')+
 (kids.length?menu('will-0','Répartir à parts égales',u.will===undefined?'check':'team')+kids.map((c,i)=>menu('will-'+(i+1),'Tout transmettre à '+c.name,u.will===i?'check':'team')).join(''):sub('Tu peux accueillir un enfant depuis Relations → Mon foyer. Sans enfant, tes biens vont à une association.'))+
 (u.retired?sub('Pension mensuelle · '+euro(u.pension)):menu('retire','Prendre ma retraite','flag','Quitter mon emploi et continuer à vivre'))+
 (L.closed?'':menu('fastyear','Avancer de 12 mois','calendar',L.turn?'Tournage en cours':L.inbox!==null?'Réponds à l’événement en cours':'Les revenus et les relations continuent à évoluer',L.turn||L.inbox!==null?'disabled':'')),'book')
}
function heirLife(i){
 const u=universe(),c=pathData().children[i];if(!c||!u.estate)return;
 if(c.save){
  const saved=lives.find(v=>v.id===c.save);if(saved){resume(saved);keep();closeDraw()}return
 }
 const next=fresh(c.name,L.city,0,c.face,L.cc),year=u.estate.date;
 next.birthYear=year-Math.floor((L.m-c.born)/12);next.m=(year-next.birthYear)*12;
 next.money=u.estate.shares[i];next.lineage=[...(L.lineage||[]),{name:L.name,other:nick(c.co),id:L.id}];
 const d=next.profileD;
 d.friends[8].scores=c.parent.slice();d.friends[9].scores=c.other.slice();
 d.skills=d.skills.map((v,k)=>constrain((c.parent[k]+c.other[k]+v)/3));
 if(next.m>=216){next.job=1;next.charm=48;next.rep=40}
 u.heirs.push(i);c.save=next.id;keep();resume(next);
 record('Je reprends l’histoire familiale en '+year+' avec '+euro(L.money)+' reçus en héritage.',[],'money');
 keep();closeDraw()
}
function legacyClick(a,i){
 const u=universe();
 if(a==='succession')return legacyPage();
 if(a==='heir')return heirLife(i);
 if(L.closed)return;
 if(a==='will'&&i>=0&&i<=pathData().children.length){
  if(i)u.will=i-1;else delete u.will;
  keep();return legacyPage()
 }
 if(a==='retire'&&!u.retired)return popup('Prendre ma retraite ?',sub('Ton emploi prend fin. Tu gardes tes entreprises, tes proches et la possibilité de tourner. À 60 ans ou plus, ta pension est fixée à 55 % du salaire actuel, avec un minimum de 480 €. Plus tôt, elle reste à 480 €. Reprendre un emploi mettra fin à ta retraite.')+action('retired','Confirmer ma retraite','flag'),'flag');
 if(a==='retired'&&!u.retired){
  u.pension=age()>=60?Math.max(480,Math.round(salary()*.55)):480;
  u.retired=true;L.job=0;record('Je prends ma retraite avec une pension mensuelle de '+euro(u.pension)+'.',[],'flag');keep();return closeDraw()
 }
 if(L.turn||L.inbox!==null)return;
 if(a==='fastyear')return popup('Passer une année ?',sub('Tu sautes les choix mensuels. Les loyers, les échéances, les contrats et les disputes continuent. Les messages peuvent expirer. À partir de 75 ans, ton personnage peut mourir pendant ce saut.')+action('skipyear','Avancer de 12 mois','calendar'),'calendar','succession');
 if(a==='skipyear'){
  const money=L.money,start=L.m;
  for(let n=0;n<12&&!L.closed;n++)monthly(false,true);
  keep();closeDraw();if(L.closed)return legacyPage();
  popup('Une année plus tard',sub(dateAt(start)+' → '+dateAt(L.m))+diff([['Solde',L.money-money]])+sub('Retrouve les faits marquants dans ton journal.')+menu('succession','Temps et succession','calendar'),'calendar')
 }
}
