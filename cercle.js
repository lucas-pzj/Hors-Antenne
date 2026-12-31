"use strict";
// Tout est local à une seule vie. Les couples du cercle sont formés entre adultes fictifs.
function universe(){
 return L.v9??={people:people.map((_,i)=>({mate:-1,job:0,followers:i<6?800+rollIdentity(L.id+'audience'+i)(12000):0,news:[],since:L.m})),feed:[],headlines:[],tension:0,agency:null,owned:{},worn:{},heirs:[],brief:false};
}
const peer=i=>universe().people[i];
const knownPeople=()=>[6,7,...(L.known?[0,1,2,3,4,5]:[]),8,9];
const nick=i=>people[i][0];
const peerJobs=[
 ['Figuration','Comédie','Direction de casting'],['Entraînement','Coaching privé','Direction de salle'],
 ['Stylisme','Défilés','Direction artistique'],['Montage','Chroniques web','Animation TV'],
 ['Régie','Production','Direction de chaîne'],['Animation','Événementiel','Direction de festival'],
 ['Photo','Reportages','Direction de studio'],['Musique','Concerts','Production musicale'],
 ['Librairie','Édition','Écriture'],['Mécanique','Chef d’atelier','Formation']
];
function bulletin(line,ids=[],publicNews=false){
 const u=universe(),item={m:L.m,line,ids};
 u.feed.unshift(item);u.feed.length=Math.min(36,u.feed.length);
 for(const i of ids){const p=peer(i);p.news.unshift(item);p.news.length=Math.min(6,p.news.length)}
 if(publicNews)headline(line)
}
function headline(line){
 const u=universe();u.headlines.unshift({m:L.m,line});u.headlines.length=Math.min(24,u.headlines.length)
}
const inCouple=i=>peer(i).mate!==-1||L.partner===i;
function separatePeers(i,j){
 for(const k of [i,j]){peer(k).mate=-1;peer(k).since=L.m}
 bulletin(nick(i)+' et '+nick(j)+' se séparent. Les photos à deux ont disparu.',[i,j],i<6||j<6)
}
function circleMonth(){
 const u=universe(),ids=knownPeople(),rng=rollIdentity(L.id+'neighbours'+L.m);
 for(const i of ids){
  const p=peer(i),f=acquaintance(i);
  p.followers=Math.max(0,Math.round(p.followers*(.98+rng(7)/100))+rng(15+p.job*35));
  if(i===L.partner&&p.mate>=0)separatePeers(i,p.mate);
  if(p.mate>i&&L.m-p.since>=4&&rng(100)<(f.jealousy>55?14:4))separatePeers(i,p.mate);

 }
 const single=ids.filter(i=>i<8&&i!==4&&!inCouple(i)&&L.m-peer(i).since>=2&&u.affair?.other!==i);
 if(single.length>1&&rng(100)<24){
  const i=single.splice(rng(single.length),1)[0],j=single[rng(single.length)];
  peer(i).mate=j;peer(j).mate=i;peer(i).since=peer(j).since=L.m;
  bulletin(nick(i)+' et '+nick(j)+' viennent d’officialiser leur histoire après un week-end à deux.',[i,j],i<6||j<6)
 }
 const pool=ids.filter(i=>i<8||age()<48);
 const i=pool[rng(pool.length)],p=peer(i);
 if(L.m%2===0){
  const news=rng(5);
  if(news===0&&p.job<2){
   p.job++;p.followers+=rng(3500);
   bulletin(nick(i)+' change de poste. Nouveau domaine · '+peerJobs[i][p.job]+'.',[i],i<6)
  }else if(news===1&&p.job>0){
   p.job--;bulletin(nick(i)+' perd un gros contrat et revient à son ancienne activité. Ça fait mal au moral.',[i])
  }else if(news===2&&i<8){
   const j=ids.filter(j=>j!==i&&j<8)[rng(ids.filter(j=>j!==i&&j<8).length)];
   if(p.rival!==undefined){
    const old=p.rival;delete p.rival;if(peer(old).rival===i)delete peer(old).rival;
    bulletin(nick(i)+' et '+nick(old)+' ont enfin enterré la hache de guerre autour d’un café.',[i,old])
   }else if(peer(j).rival===undefined&&p.mate!==j){
    p.rival=j;peer(j).rival=i;
    bulletin(nick(i)+' accuse '+nick(j)+' de lui avoir piqué une idée. Le groupe de discussion est en feu.',[i,j],true)
   }
  }else{
   const lines=[' a déménagé. Il manque encore trois bras pour le canapé.',' prépare un projet surprise et refuse de lâcher le moindre indice.',' vient de battre son record de vues avec une vidéo filmée dans le bus.',' annule une sortie à la dernière minute pour filer à un entretien.',' veut organiser une soirée sans téléphone. Le sondage se fait sur le groupe.'];
   bulletin(nick(i)+lines[rng(lines.length)],[i])
  }
 }
 if(!u.dispute&&L.contacts[i]<43&&rng(100)<24)startDispute(i,'Un message laissé sans réponse depuis des jours.');
 if(u.dispute&&L.m-u.dispute.at>=3){
  const j=u.dispute.i;
  record('À force de ne pas se parler, '+nick(j)+' et moi avons pris nos distances.',change({['@'+j]:-9,joy:-4}),'relation');delete u.dispute
 }
 if(u.affair){
  const a=u.affair;
  if(L.partner!==a.partner){delete u.affair}
  else if(L.m-a.at>=2||rng(100)<30)revealAffair(false)
 }
 if(u.crisis&&L.m-u.crisis.at>=2)resolvePress(3);
 if(u.agency&&L.m>=u.agency.until&&!L.turn&&!mediaState().contract){
  record('Fin de mon contrat chez '+agencies[u.agency.index][0]+'. L’agence a perçu '+euro(u.agency.paid)+' de commissions.',[],'career');u.agency=null
 }
 u.tension=clamp(u.tension-5);
 if(!u.crisis&&u.tension>=35){u.tension=15;startScandal('Mon dernier passage en vidéo divise le public.')}
}
function startDispute(i,why){
 if(universe().dispute)return;
 universe().dispute={i,at:L.m,why};
 record('Ça chauffe avec '+nick(i)+'. '+why+' Je peux encore régler ça dans Mon cercle.',[],'relation')
}
function startScandal(title){
 const u=universe();
 u.tension=clamp(u.tension+18);
 headline(title);
 if(u.crisis)return;
 u.crisis={at:L.m,title};
 record('La presse me demande une réaction. J’ai deux mois pour répondre dans À la une.',change({rep:-4,joy:-3}),'network')
}
function resolvePress(i){
 const u=universe();if(!u.crisis||![0,1,2,3].includes(i))return;
 const protectedByAgent=u.agency?.index===1,eloquent=skill(54)+skill(88)>=95;
 if(i===1&&!protectedByAgent&&L.money<250)return;
 const [line,e,heat]=[
  [eloquent?'Mon interview remet les faits dans l’ordre.':'Ma réponse hésitante devient un mème.',{rep:eloquent?10:-3,fans:eloquent?380:750,power:-6},eloquent?-45:-15],
  ['Un communiqué documenté calme le jeu.',{money:protectedByAgent?0:-250,rep:8,joy:4},-55],
  ['Je balance les coulisses en direct. Les comptes de potins relaient tout.',{fans:1700,rep:-10,joy:-6},-10],
  ['Mon silence laisse le champ libre aux rumeurs.',{rep:-7,fans:-165},-35]
 ][i];
 if((i===2||i===3)&&mediaState().contract&&!protectedByAgent){
  delete mediaState().contract;record('La marque met fin à notre campagne avant le paiement.',[],'money')
 }
 record(line,change(e),'network');headline(line);delete u.crisis;u.tension=clamp(u.tension+heat);
 if(i===2)schedule(2,'Mon live a refait surface dans un best of. Les critiques repartent.',{rep:-4,joy:-3});
 milestones()
}
function afterSocial(a){
 const u=universe();
 if(a.post===2)startScandal('Mon coup de gueule tourne en boucle. Une marque exige des explications.');
 if(a.tag!==undefined&&a.title==='Vider mon sac')startDispute(a.tag,'La dernière discussion a viré au règlement de comptes.');
 if(a.post===1&&u.agency?.index===2)record('L’agence a relayé mon direct.',change({fans:Math.round(a.e.fans*.3)}),'network')
}
function affairPossible(i){
 return L.partner>=0&&universe().honest!==L.m&&eligible(i)&&i!==L.partner&&!inCouple(i)&&!universe().affair&&L.lineage?.at(-1)?.other!==nick(i)&&L.contacts[i]>=60&&acquaintance(i).attraction>=35
}
function affairPage(i){
 if(!affairPossible(i))return;
 popup('Franchir la limite ?',sub(nick(i)+' propose un rendez-vous. Tu es en couple avec '+nick(L.partner)+'. Une histoire cachée peut éclater dès le mois suivant.')+
 menu('cheat-'+i,'Accepter en cachette','relation','Risque de rupture et de scandale')+menu('honest-'+i,'Dire que je suis déjà en couple','check','Poser une limite'),'relation','contact-'+i)
}
function revealAffair(confess){
 const u=universe(),a=u.affair;if(!a)return;
 delete u.affair;
 if(a.partner!==L.partner)return;
 const j=a.partner,f=acquaintance(j);
 const line=confess?'J’avoue à '+nick(j)+' avoir embrassé '+nick(a.other)+'.':nick(j)+' a découvert mon rendez-vous secret avec '+nick(a.other)+'.';
 f.jealousy=clamp(f.jealousy+(confess?15:36));
 record(line,change({['@'+j]:confess?-21:-40,joy:-10}),'relation');remember(j,line);
 if(!confess&&(L.known||L.fans>=1000))startScandal('Une photo de mon rendez-vous avec '+nick(a.other)+' vient de fuiter.');
 if(f.trust<33||L.contacts[j]<35){L.partner=-1;record(nick(j)+' met fin à notre couple.',change({joy:-12}),'relation')}
 else{u.dispute={i:j,at:L.m,why:'La confiance a pris un coup. Il faut parler de ce rendez-vous.'}}
}
function relationshipDecisions(i){
 const p=peer(i),u=universe();
 const status=L.partner===i?'En couple avec moi':p.mate>=0?'En couple avec '+nick(p.mate):i<8?'Célibataire':'Famille';
 return sub(peerJobs[i][p.job]+' · '+status+' · '+fr(p.followers)+' abonnés'+(p.rival!==undefined?' · En froid avec '+nick(p.rival):''))+
 (p.news[0]?sub(esc(p.news[0].line)):'')+
 (u.dispute?.i===i?menu('circle','Régler notre dispute','relation',esc(u.dispute.why)):'')+
 (affairPossible(i)?menu('tempt-'+i,'Un rendez-vous ambigu','relation','Choisir mes limites'):'')
}
function fightChoice(i){
 const u=universe(),d=u.dispute;if(!d||![0,1,2].includes(i))return;
 const j=d.i,f=acquaintance(j);
 const forgiven=f.trust+skill(59)+f.scores[65]>=118;
 const [txt,amount]=[
  [forgiven?'On a parlé jusqu’à deux heures du matin. On repart sur de meilleures bases.':'Mes excuses sont entendues. Il faudra du temps pour réparer.',forgiven?18:6],
  ['On décide de prendre un peu de recul. Je proposerai un café dans un mois.',1],
  ['J’ai étalé notre dispute devant tout le monde.',-19]
 ][i];
 delete u.dispute;remember(j,txt);
 if(i===1)schedule(1,nick(j)+' accepte finalement de me revoir autour d’un café.',{['@'+j]:9,joy:3});
 if(i===2)startScandal('Mon clash avec '+nick(j)+' est repris par les comptes de potins.');
 else f.jealousy=clamp(f.jealousy-12);
 record(nick(j)+' · '+txt,change({['@'+j]:amount,rep:i===2?-6:2}),'relation');milestones()
}
function feedRows(items){
 return items.map(x=>'<article class="news"><b>'+dateAt(x.m)+'</b><p>'+esc(x.line)+'</p></article>').join('')||sub('Rien de neuf pour le moment.')
}
function circlePage(){
 const u=universe(),d=u.dispute;
 popup('Mon cercle',(u.affair?'<h3>Ma double vie</h3>'+sub('Rendez-vous secret avec '+nick(u.affair.other)+'. Le temps joue contre moi.')+menu('confess','Avouer à '+nick(u.affair.partner),'relation','Accepter les conséquences'):'')+
 (d?'<h3>Conflit avec '+nick(d.i)+'</h3>'+sub(esc(d.why)+' Réagir avant '+dateAt(d.at+3)+'.')+['Présenter mes excuses','Laisser retomber la pression','Lancer le clash en public'].map((v,j)=>menu('resolvefight-'+j,v,'relation')).join(''):'')+
 '<h3>Autour de moi</h3>'+knownPeople().map(i=>menu('contact-'+i,nick(i),'team',peerJobs[i][peer(i).job]+(peer(i).mate>=0?' · Avec '+nick(peer(i).mate):'')+' · '+fr(peer(i).followers)+' abonnés')).join('')+
 '<h3>Dernières nouvelles</h3>'+feedRows(u.feed),'team','relation')
}
const agencies=[
 ['Cadre Libre',12,6,'+12 points au casting et +35 % sur le forfait de présence.'],
 ['Pare-feu',8,6,'Communiqués gratuits et protection des campagnes en cas de scandale.'],
 ['Plein Écran',15,4,'+30 % d’abonnés gagnés en direct et +25 % sur les campagnes de marque.']
];
function agencyPage(){
 const u=universe(),a=u.agency;
 popup('Mon agence',sub('Les agences sont fictives. La commission porte sur les gains TV et les campagnes signées pendant le contrat. Un tournage ou une campagne en cours prolonge le mandat jusqu’au bilan.')+
 (a?'<div class="vBanner"><b>'+agencies[a.index][0]+' · '+agencies[a.index][1]+' %</b><p>Jusqu’en '+dateAt(a.until)+' · '+euro(a.paid)+' de commissions</p></div>'+sub(agencies[a.index][3])+menu('endagent','Quitter l’agence','close',L.turn?'Termine le tournage':mediaState().contract?'Termine ta campagne':'Indemnité · 180 €',L.turn||mediaState().contract||L.money<180?'disabled':''):
 agencies.map(([n,cut,time,pitch],i)=>menu('agencydeal-'+i,n+' · '+cut+' %','career',pitch+' Mandat de '+time+' mois.',L.turn||mediaState().contract?'disabled':'')).join('')+(L.turn||mediaState().contract?sub('Tu pourras changer de représentation à la fin de tes engagements.'):''))
 ,'team','career')
}
function withCommission(gross,a=universe().agency){
 if(typeof a==='number'){
  if(universe().agency?.index===a)a=universe().agency;
  else a={index:a,paid:0}
 }
 if(!a)return gross;
 const fee=Math.round(gross*agencies[a.index][1]/100);
 a.paid+=fee;return gross-fee
}
function pressPage(){
 const u=universe(),c=u.crisis;
 popup('À la une','<div class="vBanner"><b>Pression médiatique · '+u.tension+'/100</b>'+bar(u.tension,'joy')+'<p>'+fr(L.fans)+' abonnés · Réputation '+L.rep+'/100</p></div>'+
 (c?'<h3>Réagir avant '+dateAt(c.at+2)+'</h3>'+sub(esc(c.title))+
 menu('respond-0','Donner une interview','screen','Éloquence et gestion des critiques')+
 menu('respond-1','Publier un communiqué','book',u.agency?.index===1?'Couvert par mon agence':'250 €',u.agency?.index!==1&&L.money<250?'disabled':'')+
 menu('respond-2','Tout déballer en direct','network','Gros buzz · Risque de perdre une campagne')+menu('respond-3','Garder le silence','close','La rumeur peut me coûter des abonnés'):'')+
 menu('agency','Mon agence','career',u.agency?agencies[u.agency.index][0]:'Trouver un agent')+
 menu('circle','Mon cercle','team',u.dispute?'Une dispute à régler':u.affair?'Un secret à gérer':'Couples, rivaux et actualités')+menu('assets','Mon patrimoine','money',euro(netWorth()))+
 '<h3>La presse people</h3>'+feedRows(u.headlines),'network')
}
function circleClick(a,i){
 const u=universe();
 if(a==='circle')return circlePage();
 if(a==='press')return pressPage();
 if(a==='agency')return agencyPage();
 if(a==='tempt')return affairPage(i);
 if(a==='respond'&&u.crisis){resolvePress(i);keep();draw();return pressPage()}
 if(a==='agencydeal'&&!u.agency&&agencies[i]&&!L.turn&&!mediaState().contract){
  u.agency={index:i,until:L.m+agencies[i][2],paid:0};
  record('Je signe avec '+agencies[i][0]+' pour '+agencies[i][2]+' mois.',[],'career');keep();draw();return agencyPage()
 }
 if(a==='endagent'&&u.agency&&!L.turn&&!mediaState().contract&&L.money>=180){
  u.agency=null;record('Je quitte mon agence.',change({money:-180}),'career');keep();draw();return agencyPage()
 }
 if(a==='cheat'&&affairPossible(i)){
  u.affair={partner:L.partner,other:i,at:L.m};
  record('On s’est embrassés avec '+nick(i)+'. Personne ne sait encore pour nous.',change({joy:5,['@'+i]:6}),'relation')
 }else if(a==='honest'&&affairPossible(i)&&u.honest!==L.m){
  u.honest=L.m;record('Je pose mes limites avec '+nick(i)+'.',change({['@'+L.partner]:4}),'relation')
 }else if(a==='confess')revealAffair(true);
 else if(a==='resolvefight')fightChoice(i);else return;
 keep();closeDraw()
}
// Album de famille accessible à tous les âges, y compris depuis une partie terminée.
function familyAlbum(){
 const u=universe(),d=pathData(),parents=L.lineage?.at(-1);
 const ageTag=age()<3?'Petite enfance':age()<18?phase(age()):age()<35?'Jeune adulte':age()<55?'Vie adulte':age()<75?'Maturité':'Grand âge';
 const line=(portrait,name,info)=>'<div class="familyLine">'+portrait+'<div><b>'+esc(name)+'</b><small>'+esc(info)+'</small></div></div>';
 const past=L.history.filter(e=>!e.private&&['cake','crown','flag','relation','team'].includes(e.mark)).slice(-10).reverse();
 const current=parents?parents.name+' et '+parents.other:'Maman et Papa';
 popup('Album de famille','<div class="vBanner"><b>Génération '+((L.lineage?.length||0)+1)+' · '+ageTag+'</b><p>'+esc(L.city)+' · '+dateAt(L.m)+'</p></div>'+
 (L.lineage||[]).slice(0,-1).map((v,i)=>line(I('book',26),v.name+' et '+v.other,'Génération '+(i+1))).join('')+
 line(I('team',26),current,'Mes parents · '+familyMeans[dataD().family])+
 line(childPortrait(L),L.name,yearsText(age())+' · '+d.children.length+' enfant(s)')+
 (L.partner>=0?line(avatar(L.partner),nick(L.partner),unionLabels[d.union?.stage||0]):'')+
 d.children.map(c=>line(childPortrait({startAge:0,m:L.m-c.born,face:c.face}),c.name,childAge(c)+' · Lien '+c.bond+'/100')).join('')+
 (L.inherit||[]).map(g=>sub('Héritage de '+esc(g.from)+' prévu en '+g.date+' · '+euro(g.amount))).join('')+
 menu('genes','Mes aptitudes héritées','star','Comparer avec mes parents')+
 (young()?menu('family','Passer du temps ensemble','team'):!L.closed?menu('household','Mon foyer','team',familyInfo()):'')+
 (!young()&&(!L.closed||u.estate)?menu('succession','Temps et succession','book',willLabel()):'')+
 '<h3>Derniers souvenirs</h3>'+(past.map(e=>'<article class="news"><b>'+dateAt(e.m)+'</b><p>'+esc(e.txt)+'</p></article>').join('')||sub('Le premier chapitre commence aujourd’hui.')),'book')
}
function peerActions(i){
 const p=peer(i),j=p.rival,actions=[];
 if(j!==undefined){
  const task=act('Réconcilier '+nick(i)+' et '+nick(j),'J’organise une discussion entre '+nick(i)+' et '+nick(j)+'.',{power:-10},1,()=>{
   const sum=skill(59)+acquaintance(i).trust+acquaintance(j).trust;
   if(sum+rollIdentity(L.id+'pact'+L.m+countActivity(task.title))(35)<155){
    change({['@'+i]:-3});return 'La discussion tourne en rond. Il va falloir gagner leur confiance.'
   }
   delete p.rival;delete peer(j).rival;
   const news=nick(i)+' et '+nick(j)+' font la paix grâce à ma médiation.';
   bulletin(news,[i,j],i<6||j<6);change({['@'+i]:8,['@'+j]:8,rep:3});return news
  });
  actions.push(task)
 }
 if(p.followers>250){
  const projected=Math.round(Math.sqrt(p.followers)*3);
  actions.push(act('Tourner une interview avec '+nick(i),'On parle de son quotidien dans le domaine « '+peerJobs[i][p.job]+' ».',{power:-9,['@'+i]:4,fans:projected},1,()=>{
   p.followers+=Math.max(15,Math.round(Math.sqrt(L.fans)));
   return 'Notre collaboration aide aussi son compte à grandir.'
  }))
 }
 return actions
}
