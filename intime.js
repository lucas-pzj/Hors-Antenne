"use strict";
// Les scènes de ce module ne passent jamais par les cartes d’événements de l’enfance.
const adultOn=()=>age()>=18&&dataD().enabled===true;
const allowedPrivate=i=>adultOn()&&!L.closed&&eligible(i)&&L.partner===i;
function adultMenu(){
 if(young())return '';
 return menu('adult','Mode adulte · '+(adultOn()?'activé':'désactivé'),'book','18+ · Dialogues intimes et plateformes privées')
}
function adultSettings(){
 if(young())return;
 popup('Mode adulte · 18+',sub('Ce réglage concerne uniquement cette vie. Dialogues crus, sexualité entre adultes consentants, vie de couple et activité de création sur abonnement. Tout est raconté en texte, sans image intime.')+
 sub('Dans Relations, ouvre la fiche de ton ou ta partenaire. Dans Réseaux, tu peux choisir une plateforme fictivement simulée. Aucun compte réel n’est créé.')+
 sub("Quand tu désactives ce mode, les passages privés sont masqués dans ton journal et l’activité payante est suspendue.")+
 (adultOn()?action('disableadult','Désactiver','close'):action('enableadult','J’ai 18 ans ou plus · Activer','check')),'book','lives')
}
function secretLog(text,delta=[]){
 record(text,delta,'book');L.history.at(-1).private=true
}
const shownLog=e=>e.private&&!adultOn()?'Souvenir privé · Mode adulte désactivé':e.txt;
const shownChanges=e=>e.private&&!adultOn()?[]:e.changes;
const privateStories=[
 ['Après la soirée','La porte se referme. Sur le palier, les autres chantent encore atrocement faux.','J’ai envie de coucher avec toi. Mais je veux que ça reste entre nous. Même demain au petit-déj.',
 ['« Moi aussi. J’ai des préservatifs. »','On s’est mis d’accord sur la protection et on a fait l’amour. Le lendemain, au petit-déj, on s’est contentés d’un sourire.',5,5],
 ['« Je veux juste dormir avec toi. »','On a dormi ensemble, sans sexe. Au réveil, on a commandé deux cafés et refait la soirée.',3,5],
 ['« J’ai changé d’avis. Je préfère rentrer. »','J’ai préféré rentrer. Un message m’attendait déjà. « Merci de me l’avoir dit. Dors bien. »',1,3]],
 ['La question qui pique','Deux cafés refroidissent sur la table. Le sujet tourne autour de nous depuis des semaines.','Quand on dit qu’on est ensemble, on parle de quoi ? Pour moi, coucher avec quelqu’un d’autre sans en parler, c’est tromper.',
 ['« Je veux une relation exclusive. »','On a décidé d’être exclusifs. Cette fois, la règle est claire pour nous deux.',4,6],
 ['« Je suis encore en contact avec mon ex. Parlons-en. »','On a parlé des messages de mon ex. Ça a piqué un peu, mais on a enfin posé nos limites.',1,4],
 ['« Je ne peux pas te promettre ça. »','Je n’ai pas promis l’exclusivité. On fait une pause dans nos nuits à deux, le temps de réfléchir.',0,2]],
 ['Le réveil','Un podcast people vient de lancer un sondage sur notre vie sexuelle. Le téléphone n’arrête plus de vibrer.','Ils veulent savoir si on a baisé. Putain, ça les regarde en quoi ?',
 ['« On ne leur doit rien. »','On a coupé les notifications. Notre vie sexuelle restera privée.',5,6],
 ['Proposer une réponse commune sans détail','On a publié « On vous dira juste que le matelas grince. » Les commentaires ont explosé.',3,2,210],
 ['Demander au podcast de retirer le sondage','On a appelé la rédaction ensemble. Le sondage a disparu dans la soirée.',2,5]],
 ['Le premier non','Je pose mon téléphone et je propose de finir la soirée dans la chambre.','Pas ce soir. J’ai pas envie de sexe. J’ai besoin que tu m’écoutes, là.',
 ['« Je t’écoute. Qu’est-ce qui se passe ? »','On a parlé de la pression du public pendant deux heures. On en avait besoin.',3,6],
 ['« Tu veux un peu de temps pour toi ? »','On a passé la fin de soirée chacun de notre côté, comme convenu.',2,4]],
 ['La suite de l’hôtel','Le dernier train vient de partir. Il reste une chambre double et deux chambres simples.','J’ai très envie de toi. Mais si l’un de nous change d’avis, on arrête. D’accord ?',
 ['« Évidemment. Et on se protège. »','On a choisi la chambre double. On a fait l’amour, puis on est restés à discuter jusqu’au petit matin.',5,5],
 ['« Une chambre ensemble, mais juste pour dormir. »','On a pris la chambre double pour dormir. On a fini par regarder un vieux film.',3,4],
 ['Prendre deux chambres','Chacun sa clé, chacun son lit. On se retrouve demain au buffet.',1,3]],
 ['Entre deux prises','Une question sur notre intimité apparaît sur la fiche du prochain entretien.','Je veux bien parler de nous. Mais raconter notre première nuit contre un chèque, c’est non.',
 ['Faire retirer la question','J’ai fait retirer la question sur notre vie sexuelle avant l’enregistrement.',4,6],
 ['Préparer une esquive à deux','On a répété une réponse ridicule sur un grille-pain. La journaliste a éclaté de rire.',4,4,125]],
 ['Mise au point','On se retrouve enfin seuls, loin du groupe.','On parle de sexe tout le temps et on parle jamais de ce qu’on aime vraiment. Ça te manque pas, à toi ?',
 ['« Si. On se dit ce qui nous plaît et ce qu’on refuse. »','On s’est confié nos envies et nos limites. Certaines m’ont surpris, et ça nous a rapprochés.',5,6],
 ['« Je veux y aller plus doucement. »','On a décidé de ralentir. Pas besoin de jouer au couple parfait une fois la porte fermée.',2,4]]
];
const dateTitle='En tête à tête';
const postStories=['J’ai raconté ma première rupture et mes galères de couple.','J’ai enregistré un récit audio sur mes fantasmes.','J’ai publié une série de photos de charme en solo, sans montrer mon visage.'];
const postTitles=['Journal intime écrit','Audio sensuel fictif','Séance de charme en solo'];
const privateActivities=[dateTitle,'Création privée',...postTitles];
function privateCard(i){
 if(!allowedPrivate(i))return;
 const f=acquaintance(i),name=people[i][0];
 if(atLimit(dateTitle))return popup('En tête à tête',sub('Vous pourrez vous retrouver le mois prochain.'),'relation','contact-'+i);
 const quiet=f.trust<40||f.jealousy>70||f.pauseUntil>L.m;
 const idx=quiet?3:f.privateVisits%privateStories.length;
 const [title,context,speech,...opts]=privateStories[idx];
 popup(title,'<p class="rubric">Vie privée · 18+ · '+activityCount(dateTitle)+' ce mois-ci</p><p>'+context+'</p><div class="payout"><div><b>'+name+' · '+npcAge(i)+' ans</b><p>— '+speech+'</p></div></div>'+
 opts.map(([s],n)=>menu('answer-'+(i*100+idx*10+n),s)).join('')+button('close','Revenir plus tard','secondary'),'relation','contact-'+i)
}
function privateChoice(code){
 const i=Math.floor(code/100),idx=Math.floor(code/10)%10,c=code%10;
 if(!allowedPrivate(i)||atLimit(dateTitle))return;
 const f=acquaintance(i),option=privateStories[idx]?.[3+c];
 const expected=f.trust<40||f.jealousy>70||f.pauseUntil>L.m?3:f.privateVisits%privateStories.length;
 if(!option||idx!==expected)return;
 const [label,reply,joy,trust,fans=0]=option;
 if(idx===1)f.pauseUntil=c===2?L.m+3:0;
 f.trust=constrain(f.trust+trust);f.jealousy=constrain(f.jealousy-12);
 f.privateVisits++;L.dates=[L.m];L.used.push(dateTitle);
 const delta=change({joy,fans,['@'+i]:2});
 secretLog(people[i][0]+' · '+reply,delta);
 remember(i,"On a pris du temps pour nous.");
 milestones();keep();draw();
 popup(privateStories[idx][0],'<p>'+reply+'</p>'+diff(delta)+action('close','Retour au journal','book'),'relation')
}
function studioMenu(){
 if(!adultOn()||L.closed)return;
 const d=dataD(),s=d.studio;
 if(!s)return popup('Création privée · 18+',sub('Simulation de carrière en solo. Les montants, tarifs et réactions sont fictifs. Aucun compte ni paiement réel. Tu décides ce que tu partages et tu peux arrêter à tout moment.')+['OnlyFans','MYM'].map((x,i)=>menu('platform-'+i,'Ouvrir mon profil '+x,'network','Sous pseudo · 0 abonné payant')).join(''),'network','network');
 const fee=s.fee;
 popup(s.name+' · 18+',sub(fr(s.subs)+' abonnés payants · '+euro(fee)+' par mois · '+euro(s.revenue)+' encaissés')+sub('Tes publications sont simulées par du texte. Tu travailles en solo. Chaque format permet trois publications par mois. La mise en pause coupe les revenus.')+
 menu('priced','Abonnement à '+euro(fee),'money','Changer de tarif')+
 (s.paused?'':postTitles.map((x,j)=>activityButton('privatepost-'+j,x,
  ['Parler de ma vie amoureuse','Raconter mes fantasmes','Publier sous pseudo, sans mon visage'][j]+' · −8 énergie',
  postBlock(j),'book')).join(''))+
 menu('pausepage',s.paused?'Reprendre':'Mettre en pause','network'),'network','network')
}
// En V7, une seule publication était possible, enregistrée sous un nom commun.
function restorePostTitle(){
 const index=L.used.indexOf('Création privée');
 if(index<0)return;
 const entry=L.history.find(e=>e.m===L.m&&e.private&&e.txt.includes('nouveaux abonnements.'));
 if(!entry)return;
 const type=postStories.findIndex(story=>entry.txt.includes(story));
 if(type>=0)L.used[index]=postTitles[type]
}
function postBlock(i){
 if(atLimit(postTitles[i]))return 'À nouveau le mois prochain';
 return L.power<8?'Pas assez d’énergie':''
}
function privatePost(i){
 if(!adultOn()||L.closed)return;
 const s=dataD().studio;
 if(!s||s.paused||!Number.isInteger(i)||!postTitles[i]||postBlock(i))return;
 const readers=Math.max(1,Math.round((6+Math.sqrt(L.fans)*.28+meanGroup(8)/6)*(1+i*.25)*10/s.fee));
 s.subs+=readers;s.last=L.m;L.used.push(postTitles[i]);
 secretLog(s.name+' · '+postStories[i]+' '+readers+' nouveaux abonnements. Paiement le mois prochain.',change({power:-8}));
 keep();closeDraw()
}
function studioPay(){
 const s=dataD().studio;if(!adultOn()||!s||s.paused||!s.subs)return;
 const money=Math.floor(s.subs*s.fee*.8);s.revenue+=money;
 secretLog(s.name+' · Paiement mensuel après la commission simulée de 20 %.',change({money}));
 s.subs=Math.floor(s.subs*(s.last===L.m-1?.97:.82))
}
function adultClick(a,i){
 if(young()||L.closed&&a!=='adult'&&a!=='disableadult')return;
 const d=dataD();
 if(a==='adult')return adultSettings();
 if(a==='enableadult'){d.enabled=true;keep();draw();return adultSettings()}
 if(a==='disableadult'){d.enabled=false;if(d.studio)d.studio.paused=true;keep();draw();return lifePicker()}
 if(!adultOn())return;
 const s=d.studio;
 switch(a){
 case 'private':return privateCard(i);
 case 'answer':return privateChoice(i);
 case 'studio':return studioMenu();
 case 'platform':if(!s&&[0,1].includes(i))d.studio={name:['OnlyFans','MYM'][i],fee:10,subs:0,revenue:0,paused:false};break;
 case 'priced':if(s)return popup('Tarif mensuel',sub("Un tarif plus bas attire davantage de monde.")+[5,10,20].map(n=>menu('rate-'+n,euro(n),n===s.fee?'check':'money')).join(''),'money','studio');return;
 case 'rate':if(s&&[5,10,20].includes(i))s.fee=i;break;
 case 'pausepage':if(s)s.paused=!s.paused;break;
 case 'privatepost':return privatePost(i);
 default:return
 }
 keep();studioMenu()
}
