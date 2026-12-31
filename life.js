"use strict";
const months="Janvier Février Mars Avril Mai Juin Juillet Août Septembre Octobre Novembre Décembre".split(" ");
const dateAt=(m,v=L)=>months[m%12]+" "+((v.birthYear||2027)+Math.floor(m/12));
const lifeStats={joy:"Bonheur",power:"Énergie",charm:"Charisme",rep:"Réputation"};
const statsLabels={...lifeStats,money:'Solde',fans:'Abonnés'};
const people=[...cast,["Nina","Amie d’enfance"],["Sam","Meilleur pote"],["Maman","Famille"],["Papa","Famille"]];
const faceIndex=[8,9,10,11,12,13,5,4,14,15];
const jobs=[["Temps libre",0,0],["Équipier en resto",650,10],["Montage vidéo",1050,15,48],["Animateur événementiel",1500,18,65],["Chroniqueur TV",2800,20,75]];
const houses=[["Chez un proche",240],["En colocation",490],["Studio en ville",780],["Loft avec terrasse",1560]];
let lives=readData("lives",[]),L,role=0,show=0,bias=0;
const age=()=>L.startAge+Math.floor(L.m/12);
const pick=a=>a[Math.floor(Math.random()*a.length)];
function fresh(name='Alex',city='Lyon',years=0,face=0,cc='FR',focus=0){
 const v={id:Date.now().toString(36)+Math.random().toString(36).slice(3,8),name,city,startAge:years,face,cc,m:0,money:1250,fans:420,joy:83,power:92,charm:64,rep:42,job:1,home:0,
 contacts:[43,41,46,44,50,45,68,76,88,77],partner:-1,known:false,used:[],seen:[],due:[],inbox:null,badges:[],history:[],seasons:[],bank:0,turn:null,tvCount:0,notes:[],closed:false};
 if(years===0)Object.assign(v,{birthYear:2009,flags:[],money:0,fans:0,job:0,charm:20,rep:25,history:[]});
 identity(v,focus);return v
}
function record(txt,changes=[],mark=''){
 L.history.push({m:L.m,txt,changes,mark});
}
function keep(){
 if(!young()&&!L.closed){
  checkUnion();
  const u=universe();
  if(u.affair&&u.affair.partner!==L.partner)delete u.affair
 }
 if(!L.closed&&pathData().sent===undefined)sendMail();
 L.modified=Date.now();lives=[L,...lives.filter(x=>x.id!==L.id)];storeData("lives",lives);
}
function resume(v){
 L=v;identity(v);restorePostTitle();inheritDue();
 if(L.turn?.edition&&byEdition.has(L.turn.edition))L.turn.show=byEdition.get(L.turn.edition);
 if(L.turn) L.turn.follow=L.fans;
}
function change(e){
 const delta=[];
 for(let [k,d] of Object.entries(e)){
  if(!d)continue;
  const rel=k.charAt(0)==='@',obj=rel?L.contacts:L,a=rel?+k.slice(1):k,before=obj[a];
  obj[a]=clamp(before+d,k==='money'?-Infinity:0,(k==='money'||k==='fans')?Infinity:100);
  if(before!==obj[a])delta.push([rel?people[a][0]:statsLabels[k],obj[a]-before]);
  if(rel)bondShift(a,obj[a]-before);
  if(rel&&a<6&&L.turn)L.turn.links[a]=obj[a]
 }
 if(L.turn)L.turn.follow=L.fans;
 return delta
}
function milestones(){
 for(const n of [1000,10000,50000,100000,500000,1000000,5000000])if(L.fans>=n&&!L.badges.includes(n)){
  L.badges.push(n);record("J’ai dépassé les "+fr(n)+" abonnés !",[],'star')
 }
 if(L.partner>=0&&L.contacts[L.partner]<26){
  record(people[L.partner][0]+" a mis fin à notre histoire. On ne se parlait presque plus.",change({joy:-12}));L.partner=-1;
 }
}
function schedule(months,txt,e){L.due.push({at:L.m+months,txt,e})}
function act(title,txt,e={},cost=1,fn=null){return {title,txt,e,cost,fn}}
const cash=()=>L.money;
// Les sauvegardes V7 conservent déjà le nom de chaque activité du mois.
const monthlyLimit=3;
const countActivity=title=>L.used.filter(name=>name===title).length;
const atLimit=title=>countActivity(title)>=monthlyLimit;
const activityCount=title=>countActivity(title)+'/'+monthlyLimit;
function reason(a){
 if(L.closed)return 'Vie terminée';
 if(a.cost&&atLimit(a.title))return 'À nouveau le mois prochain';
 if(a.e.money<0&&cash()<-a.e.money)return 'Solde insuffisant';
 if(a.e.power<0&&L.power<-a.e.power)return 'Pas assez d’énergie';
 return a.lock||''
}
function doAction(a){
 if(reason(a))return;
 if(a.cost)L.used.push(a.title);
 const d=change(a.e);d.push(...practice(a));
 const extra=(a.fn?.()||'')+(a.tag!==undefined?' '+learnFriend(a.tag,a):'');
 record(activityText(a)+(extra?' '+extra:''),d);
 if(a.post!==undefined)mediaProgress(a);
 if(!young())afterSocial(a);
 milestones();keep()
}
function applyPending(){
 const fallout=L.due.filter(s=>s.at<=L.m);L.due=L.due.filter(s=>s.at>L.m);
 for(let f of fallout)record(f.txt,change(f.e),'book')
}
function monthly(inShow=false,skip=false){
 if(young()||L.closed)return;
 L.m++;L.used=[];
 const j=jobs[L.job],rent=rentDue(),pay=salary()-rent-familyCost();
 const loss=L.fans>2500?Math.floor(L.fans*.006):0;
 let low=L.money+pay<0;
 const diff=change({money:pay,power:24+Math.round(skill(1)/5)-j[2],joy:low?-6:equipped(1)!==undefined?0:L.home-1,fans:inShow?0:-loss});

 let title=L.m%12===0?"Aujourd’hui, j’ai "+age()+" ans ! ":"";
 let spend=pay>=0?"Il me reste "+euro(pay)+" après mes dépenses du mois.":"J’ai dépensé "+euro(-pay)+" de plus que mes revenus.";
 record(title+(inShow?'Le tournage avance. ':'')+spend+(low?" Mon compte est à découvert.":""),diff,L.m%12===0?'cake':'');
 if(L.m%12===0){record("Pour mon anniversaire, mes proches ont fait une cagnotte.",change({money:100,joy:5}));}
 applyPending();pathMonth();entourageMonth();householdMonth();workMonth();businessMonth();mediaProgress({});
 lifestyle(inShow);socialMonth();studioPay();
 inheritDue();assetMonth();circleMonth();oldAge();finalizeLife();
 if(!inShow&&!skip&&!L.closed){
  if(L.m%5===0&&L.seasons.length){const last=L.seasons.at(-1);record("Une ancienne séquence de "+last.name+" tourne à nouveau.",change({fans:last.win?540:110,rep:last.win?3:1}))}
  drawEvent();
 }
 milestones();keep();
}
function relationship(i){
 const n=people[i][0],k='@'+i,r=L.contacts[i],lover=L.partner===i;
 const arr=[
 act("Prendre des nouvelles","J’ai passé une heure au téléphone avec "+n+". On a fini par se raconter nos pires hontes.",{[k]:8,joy:4}),
 act("Inviter au resto","On a refait le monde avec "+n+" jusqu’à la fermeture.",{[k]:15,joy:9,money:-44,power:-6}),
 act("Poster une vidéo ensemble","J’ai proposé à "+n+" de rejouer notre première rencontre.",{[k]:r>=55?5:-9,fans:r>=55?310:30,rep:r>=55?2:-2,power:-8}),
 act("Vider mon sac","J’ai dit ses quatre vérités à "+n+". Ça fait du bien sur le moment.",{[k]:-17,joy:3,charm:2})];
 if(eligible(i)){
  if(lover)arr.push(act("Rompre","J’ai mis fin à mon histoire avec "+n+".",{[k]:-25,joy:-6},1,()=>{L.partner=-1}));
  else if(L.partner===-1&&!inCouple(i)&&L.lineage?.at(-1)?.other!==n){
   const f=acquaintance(i);
   const yes=f.trust>=40&&r>=52&&(r*2+L.charm+meanGroup(5)+f.attraction+skill(61)+f.scores[61]>=352||r>=80);
   arr.push(act("Proposer un rendez-vous amoureux",yes?n+" a accepté. On a décidé de se mettre ensemble !":n+" préfère qu’on reste amis.",{[k]:yes?8:-6,joy:yes?14:-5},1,()=>{if(yes)L.partner=i}))
  }
 }
 return arr.map(a=>{let fn=a.fn;a.fn=()=>{fn?.();if(L.partner===i)L.dates=[L.m]};a.tag=i;return a}).concat(helpFriend(i),peerActions(i))
}
function activities(){
 return [
 act("Dormir jusqu’à midi","J’ai coupé toutes les notifications. Même le voisin qui perce les murs ne m’a pas réveillé.",{power:35,joy:5}),
 act("Faire un extra","J’ai assuré le rush et récupéré le pourboire de toute la terrasse.",{power:-17,money:155,charm:1}),
 act("M’entraîner au MMA","Trois reprises au sac. Le coach m’a enfin laissé choisir la playlist.",{power:-13,joy:9,charm:3}),
 act("Prendre un cours de théâtre","En impro, j’ai dû larguer une chaise devant quinze personnes. J’y ai presque cru.",{money:-55,power:-8,charm:8}),
 act("Aider une association","Une journée à distribuer des repas. J’ai promis de revenir.",{power:-12,rep:7,joy:6}),
 act("Organiser une soirée","J’ai réuni toute la bande. Sam a fait le DJ avec son portable à 3 %.",{money:-120,power:-15,joy:15,'@7':9,'@6':9,charm:4})]
}
function partnerFee(){return Math.round((1+itemBonus(3)/100)*(100+L.fans*.022)*(.65+skill(90)/200+meanGroup(9)/500)*networkStyles[mediaState().style][3])}
function socialActions(){
 const base=Math.round(reachMultiplier()*(50+L.charm*2+L.fans*.018/(1+L.fans/150000)+L.rep)*(.65+meanGroup(8)/125)),sponsor=L.fans>=1000,fee=partnerFee();
 return [
 act("Poster une vidéo","J’ai publié les coulisses de ma journée.",{power:-8,fans:base,charm:1,rep:mediaState().style===1?-2:0},1,()=>{if(Math.random()<.22)schedule(1,"Ma vidéo a fini dans les recommandations.",{fans:base*4,rep:3})}),
 act("Faire un direct","J’ai répondu aux questions sans filtre. On m’a même demandé la marque de mon canapé.",{power:-14,fans:Math.round(base*1.35),rep:4,joy:3}),
 act("Lancer une polémique","Mon coup de gueule a fait le tour des réseaux. Le téléphone de mon agent n’arrête plus de sonner.",{power:-10,fans:base*3,rep:-12,joy:-4},1,()=>schedule(2,"Une marque vient de ressortir mon coup de gueule. Le contrat tombe à l’eau.",{rep:-5,joy:-4})),
 Object.assign(act("Placement de produit","J’ai tourné une pub pour des écouteurs. La marque a payé ce matin.",{money:fee,rep:-4,power:-5,fans:-Math.round(L.fans*.015)}),{lock:!sponsor?'1 000 abonnés requis':L.rep<30?'30 de réputation requis':''}),
 act("Préparer une série de vidéos","J’ai réservé un petit studio pour tourner trois épisodes à la suite.",{money:-140,power:-12},1,()=>{for(let n=1;n<4;n++)schedule(n,"L’épisode "+n+" de ma mini-série vient de sortir.",{fans:base+n*75,rep:2})})].map((a,i)=>Object.assign(a,{post:i}))
}

// Chaque rencontre reste en mémoire tant que la décision n’a pas été prise.
const encounters=[
 ["Le message de trop","Sam a envoyé son avis sur ton dernier post dans la conversation de groupe. Il pensait écrire à Nina.",["L’appeler en privé","Sam s’est excusé. J’ai enfin eu une critique utile.",{'@7':9,charm:4}],["Mettre la capture en story","On a beaucoup ri. Sam a quitté la conversation.",{fans:400,'@7':-16,rep:-4}],["Prendre du recul","Je suis sorti marcher et j’ai coupé mon téléphone.",{power:12,joy:3}]],
 ["Un billet pour deux","Nina a gagné un week-end à Lisbonne. Son binôme vient d’annuler. Tu n’as que le billet à payer.",["Partir avec elle","On a raté le tram et découvert le meilleur resto du quartier.",{money:-120,'@6':16,joy:13}],["Lui présenter Sam","Mes deux potes ont passé le week-end à m’envoyer des photos floues.",{'@6':4,'@7':7}],["Rester pour bosser","J’ai pris un extra le dimanche.",{power:-8,money:130}]],
 ["Le sosie","Un compte reprend tes vidéos et les signe de son nom. Il a déjà plus de vues que toi.",["Montrer les vidéos originales","J’ai rétabli la chronologie. Ses abonnés ont trouvé mon compte.",{fans:600,rep:5}],["Proposer une collab","Le type est venu avec la même veste que moi. La vidéo a cartonné.",{fans:1100,rep:-6}],["Demander le retrait","La plateforme a retiré ses copies.",{joy:5}]],
 ["Un micro ouvert","Un comedy club cherche quelqu’un pour remplacer un artiste en retard. Il reste exactement trois minutes avant le début.",["Monter sur scène","J’ai raconté mon pire entretien. Même la serveuse a lâché son plateau.",{charm:8,joy:6,fans:95}],["Filmer Sam à la place","Sam a improvisé sept minutes sur un seul mot. On ne sait toujours pas lequel.",{'@7':10,fans:110}],["Rester dans la salle","J’ai ri jusqu’à en avoir mal au ventre.",{joy:10}]],
 ["À table !","Au repas de famille, ton père dit que la télé c’est bien joli, mais que ça ne paie pas les factures.",["Lui montrer mon budget","On a sorti une calculatrice et trouvé un abonnement oublié.",{money:49,'@9':12}],["Transformer ça en sketch","Ma mère a fait la voix off. Mon père a beaucoup moins aimé.",{fans:380,'@8':7,'@9':-9}],["Changer de sujet","On a parlé du chien des voisins pendant une heure.",{joy:3}]],
 ["Le téléphone en miettes","Ton écran a rencontré le carrelage juste avant un appel important.",["Payer la réparation","J’ai récupéré mon téléphone avant midi.",{money:-90,joy:5}],["Emprunter celui de Nina","Je dois une fière chandelle à Nina.",{'@6':-3,charm:2}],["Garder les fissures","Deux semaines à deviner si je lis un 3 ou un 8.",{joy:-3,power:4}]],
 ["L’invitation mystère","Une soirée privée, un mot de passe et aucun détail sur le lieu. C’est à côté de chez toi.",["Venir avec Nina","C’était une soirée karaoké. On a fini en duo sur une table.",{joy:10,'@6':9,power:-7}],["Y aller pour le réseau","J’ai rencontré une personne du casting qui adore mon profil.",{rep:5,charm:4}],["Faire une soirée canapé","J’ai commandé de quoi nourrir trois personnes et dormi comme un bébé.",{power:20,money:-21}]],
 ["Le petit contrat","Un photographe cherche un modèle pour une publicité locale. La photo sera sur tous les bus pendant un mois.",["Accepter le shooting","Ma tête est passée devant ma fenêtre sur la ligne 4.",{money:280,fans:160}],["Négocier un pourcentage","On a signé un accord sur les ventes.",{charm:4},[2,"La campagne des bus vient de me rapporter une commission.",{money:460}]],["Refuser","Je garde mon image pour un projet qui me ressemble.",{rep:3}]],
 ["Les commentaires","Quelqu’un a fait un montage de tous tes blancs face caméra. La vidéo tourne déjà en boucle.",["En faire une suite","J’ai publié une minute de silence avec des sous-titres.",{fans:850,charm:3}],["Tout couper deux jours","J’ai coupé les notifications. Je respire enfin.",{power:20,joy:6}],["Répondre à chaud","J’ai passé ma soirée à argumenter avec un compte qui avait une frite pour avatar.",{fans:310,joy:-6,rep:-5}]],
 ["Le sac de sport","Un club propose une semaine d’essai. Le coach veut que tu filmes ta progression.",["Relever le défi","Au cinquième jour je pouvais enfin monter les escaliers sans grimacer.",{power:-12,joy:10,fans:270}],["Venir sans caméra","J’ai trouvé un endroit où personne ne me demande de sourire.",{joy:6,rep:3}]],
 ["Une offre louche","Une agence te promet dix mille abonnés en une nuit contre un virement. Son adresse est un garage fermé depuis dix ans.",["Signaler l’annonce","J’ai évité à trois potes de se faire avoir.",{rep:7}],["Passer mon chemin","J’ai gardé mon argent et ma matinée.",{power:6}],["Tenter le coup","J’ai reçu une facture et aucun abonné.",{money:-240,joy:-6}]],
 ["Coup de projecteur","Une radio locale t’invite pour parler de ton parcours. L’animateur veut une anecdote exclusive.",["Raconter mon plus gros flop","Le standard a explosé. Des auditeurs ont partagé leurs propres galères.",{fans:520,charm:5}],["Parler de mon prochain projet","J’ai promis une surprise pour le mois prochain.",{rep:4},[1,"La radio a partagé mon interview sur ses réseaux.",{fans:360}]],["Laisser la place à Nina","Nina m’a dédié sa première chronique.",{'@6':18,joy:4}]],
 ["Le mariage","Le cousin de Sam veut que tu animes son mariage. Le DJ vient de se désister.",["Prendre le micro","J’ai fait danser quatre générations et perdu ma voix.",{money:330,power:-12,charm:5}],["Proposer le numéro d’un pro","J’ai sauvé le mariage et mon samedi.",{'@7':12,rep:4}]],
 ["Le carton oublié","Ta mère a retrouvé tes premiers essais vidéo. Il y a même une fausse météo tournée devant le frigo.",["Publier le bêtisier","Le frigo a maintenant son propre fan-club.",{fans:490,'@8':6}],["Organiser une projection en famille","On a refait la météo au même endroit, avec le même frigo.",{joy:11,'@8':9,'@9':5}]],
 ["Le pari","Sam pense que tu ne tiendras pas une semaine sans réseaux. Le perdant offre le dîner.",["Relever le défi","Sept jours plus tard, Sam m’a payé une pizza.",{fans:-35,power:16,joy:4}],["Filmer une fausse déconnexion","Sam a repéré le reflet du téléphone sur mes lunettes.",{fans:280,'@7':-5}],["Lui offrir le dîner direct","On a mangé sur la terrasse jusqu’à la fermeture.",{money:-42,'@7':12}]],
 ["Deux places au premier rang","Ton artiste préféré passe en concert. L’organisateur propose deux places contre une story.",["Inviter Sam","On a fini aphones devant la scène.",{joy:13,power:-8,'@7':12}],["Préférer un cachet","J’ai couvert le concert pour la salle.",{money:170,fans:115}],["Offrir les places à mes parents","Ils ont envoyé cinquante photos de leurs pieds et une du concert.",{'@8':10,'@9':10,joy:6}]],
 ["Retour sur le plateau","Une émission veut réunir les anciens du casting. Malo exige que tu racontes ce qui s’est passé hors caméra.",["Déballer les dossiers","Je fais la une des comptes de potins. Malo ne sait plus où se mettre.",{fans:1800,'@3':-15,rep:-9}],["Protéger l’équipe","Personne ne saura ce qui s’est passé dans ce minibus.",{'@3':10,rep:7}],["Négocier une interview solo","J’ai pu raconter ma version sans être interrompu.",{money:440,charm:4}]],
 ["Le dîner des anciens","Clara réunit l’équipe pour un nouveau projet. Jade ne veut pas s’asseoir près de Sofiane.",["Faire le médiateur","Après deux entrées et un dessert, ils ont accepté de se reparler.",{'@1':6,'@2':8,charm:5}],["Proposer un tournage","Clara adore l’idée et demande un pilote.",{'@4':9,rep:4},[2,"La production a acheté mon pilote.",{money:720}]],["Rentrer tôt","J’ai échappé au débat sur qui devait payer les cafés.",{power:14}]]
];
function specialEvents(){
 const love=people[L.partner]?.[0]||'Mon amour',latest=L.seasons.at(-1),em=latest?.name||"la télé",h=L.city;
 let events=[];
 const add=(when,...event)=>{if(when&&!L.seen.includes(event[0]))events.push(event)};
 personalEvents(add);
 add(L.partner>=0,"Ça reste entre nous ?","Un photographe vous a vus ensemble à "+h+". "+love+" veut décider à deux avant que la photo ne circule.",
 ["Officialiser en couple","On a posté notre première photo ensemble.",{fans:1300,joy:10,['@'+L.partner]:8}],
 ["Garder notre vie privée","On garde cette histoire pour nous. On a même éteint nos téléphones.",{rep:5,['@'+L.partner]:15}],
 ["Vendre la photo","Le magazine a payé. Notre dîner a duré six minutes.",{money:700,['@'+L.partner]:-35,rep:-7}]);
 add(L.partner>=0&&L.contacts[L.partner]>75,"Un tiroir de plus",love+" a laissé une brosse à dents chez toi. Maintenant, il est question de partager une clé.",
 ["Donner le double des clés","On s’est offert deux porte-clés assortis. Ça devient sérieux.",{joy:15,money:-26,['@'+L.partner]:9}],
 ["Attendre la fin de la saison","On prend le temps de réfléchir.",{power:8,['@'+L.partner]:-4}]);
 add(L.fans>=1000,"La première dédicace","Quelqu’un te reconnaît à la caisse et te tend un ticket de caisse à signer. La file s’allonge.",
 ["Proposer un selfie dehors","Le selfie est devenu sa photo de profil.",{fans:280,rep:7}],["Signer le ticket","Ma toute première signature valait le prix de trois yaourts et un paquet de riz.",{joy:8,charm:4}] );
 add(L.fans>=10000,"Le prix de l’exclusivité","Une marque veut réserver ta prochaine vidéo. Elle insiste pour choisir ton texte au mot près.",
 ["Accepter le script","J’ai dû faire douze prises pour prononcer le nom du produit.",{money:1200,power:-10,rep:-5}],
 ["Garder le ton de ma chaîne","Ils ont coupé le budget en deux, j’ai gardé ma vanne.",{money:600,rep:5}],
 ["Faire ma vidéo sans eux","Mon audience a apprécié la liberté de ton.",{fans:1800,joy:5}]);
 add(L.fans>=50000,"La première équipe","Une monteuse te propose de tester un format hebdomadaire. Tu dois avancer le premier cachet.",
 ["Produire un pilote","On a lancé une nouvelle émission sur mon compte.",{money:-620,power:-5},[2,"Notre pilote a été repris par un média national !",{fans:7400,money:1550}]],
 ["Monter tout moi-même","J’ai appris les raccourcis du logiciel à force de passer mes soirées dessus.",{fans:1100,power:-10,charm:6}] );
 add(!!latest,"Retour à "+h,"La mairie de "+h+" organise une projection de "+em+". Tes proches sont invités au premier rang.",
 ["Faire un discours","J’ai remercié toute la bande, même Sam qui avait déjà englouti mon petit four.",{rep:6,'@7':9,charm:4}],
 ["Dédier la soirée à mes parents","Ils ont gardé les affiches de la soirée.",{'@8':9,'@9':9,joy:12}]);
 add(latest?.win,"Un appel du casting","Après ma réussite dans "+em+", je peux parrainer une nouvelle tête.",
 ["Recommander Nina","Nina a passé sa première audition.",{'@6':12,rep:5},[1,"Nina a signé son contrat. Elle veut qu’on tourne une annonce ensemble.",{fans:600,joy:9}]],
 ["Lancer un appel aux abonnés","Mon téléphone a vibré jusqu’à quatre heures du matin.",{fans:900,power:-9}]);
 add(latest&&!latest.win,"Le bêtisier","La prod de "+em+" veut rediffuser ton pire moment dans une émission spéciale.",
 ["Me moquer de moi en plateau","J’ai fait rire le public. Même le réalisateur m’a demandé une photo.",{charm:8,fans:930,money:250}],
 ["Refuser le replay","Une fois, ça suffit.",{joy:6,rep:4}]);
 add(L.job===1,"Un collègue au casting","Un collègue du resto hésite à envoyer sa vidéo. Il te demande un coup de main après la fermeture.",
 ["L’aider à répéter","On a filmé quinze essais entre deux piles de plateaux.",{charm:6,rep:4,power:-5}],
 ["Lui remplacer son service","Il est parti au casting. J’ai récupéré ses heures.",{money:115,power:-9}]);
 add(L.money<0,"Fin de mois difficile","Le prélèvement du loyer est passé. Ton compte est dans le rouge.",
 ["Accepter une mission de nuit","Je rentre avec de quoi couvrir une partie du découvert.",{money:420,power:-18}],
 ["Appeler mes parents","Ils m’ont dépanné. Je rembourse dans trois mois.",{money:480,'@9':-5},[3,"J’ai rendu l’argent à mes parents.",{money:-480,'@9':8}]]);
 add(L.rep<25,"Il faut qu’on parle","Une compilation de mes coups de gueule tourne chez les producteurs. Mon agent demande une mise au point.",
 ["Reconnaître mes torts","J’ai présenté mes excuses à l’équipe.",{rep:15,joy:5}],
 ["Remettre une pièce","Mon live a explosé. L’agent beaucoup moins.",{fans:1300,rep:-6}]);
 add(L.m>=(L.birthYear?228:12),"La capsule temporelle","J’ai retrouvé une vidéo enregistrée à "+(L.startAge||18)+" ans. Je pariais sur mon nombre d’abonnés. Aujourd’hui on est "+fr(L.fans)+".",
 ["Publier la comparaison","Les anciens ont ressorti mes premières vidéos.",{fans:440,joy:8}],
 ["Refaire le pari pour dans un an","J’ai mis une alarme dans douze mois.",{charm:4},[12,"Mon pari d’il y a un an est ressorti. Quel chemin parcouru !",{joy:12}]]);
 return events
}
function currentEvent(){return Array.isArray(L.inbox)?L.inbox:encounters[L.inbox]}
function drawEvent(){
 const extra=specialEvents();
 if(extra.length&&Math.random()<.54){L.inbox=pick(extra);L.seen.push(L.inbox[0]);return}
 
 let ids=encounters.map((_,i)=>i).filter(i=>i<16||L.known);
 let pool=ids.filter(i=>!L.seen.includes(i));
 if(!pool.length){L.seen=L.seen.slice(-3);pool=ids.filter(i=>!L.seen.includes(i))}
 L.inbox=pick(pool);L.seen.push(L.inbox)
}
function resolveEvent(i){
 const [title,body,...choices]=currentEvent(),o=choices[i];if(!o||o[2].money<0&&-o[2].money>L.money)return;
 L.inbox=null;if(o[3])schedule(...o[3]);record(o[1],change(o[2]),'event');milestones();keep()
}
function startTV(fee=0){
 if(young()||L.closed||L.turn)return;
 let t=start(role,show,L.name,bias,{season:L.tvCount,follow:L.fans,bank:L.bank});
 t.p=clamp(t.p+Math.round((L.charm-50)/6+(showAptitude()-45)/4));t.t=clamp(t.t+Math.round((L.rep+L.power+L.joy-180)/8+(skill(78)-50-dataD().stress)/10));
 t.links=t.links.map((n,i)=>clamp(L.contacts[i]+n-50));L.contacts.splice(0,6,...t.links);L.known=true;
 if(!universe().brief)newSeries(t);
 t.contractFee=fee;L.turn=t;L.tvCount=t.season;record("Je rejoins "+formats[show].name+" en tant que "+roles[role][0].toLowerCase()+".",change({power:-6}),'clap');keep()
}
function tvChoice(i){
 let g=L.turn;if(!g||!choose(g,i))return;
 let line=g.log.at(-1),delta=change({fans:line.gain,power:-5,joy:g.p>=line.before.p?2:-2});
 g.links.forEach((v,i)=>bondShift(i,v-L.contacts[i]));L.contacts.splice(0,6,...g.links);
 delta.push(...grow(70+(g.log.length-1)%10,2));
 record(formats[g.show].name+" • "+line.title+" — "+line.reply,delta,"clap");milestones();keep()
}
function advanceTV(){
 let g=L.turn;if(!g||g.stage!=='reply')return;advance(g);
 if(g.log.length%2===0||g.ending)monthly(true);
 if(g.ending){
  let e=g.ending,x=formats[g.show];L.bank=g.bank;
  if(g.contractFee){e.pay+=g.contractFee;L.bank+=g.contractFee;e.detail+=' Forfait de présence inclus · '+g.contractFee+' €.'}
  const prize=arcPayout(g);
  if(prize)e.detail+=' Défi de saison · '+euro(prize)+'.';
  const gross=e.pay+prize;
  e.pay=withCommission(gross);L.bank+=prize-(gross-e.pay);
  if(gross!==e.pay)e.detail+=' Commission d’agence · '+euro(gross-e.pay)+'.';
  headline(x.name+' · '+e.heading);
  L.seasons.push({name:x.name,region:regionText(x),role:g.role,m:L.m,episodes:archiveSeason(g),...e});
  record(e.heading+" — "+e.detail,change({money:e.pay,rep:e.win?10:-3,joy:e.win?15:-6,charm:3}),e.win?'crown':'clap');L.turn=null;
  schedule(1,"Les rediffusions de "+x.name+" m’ont ramené du monde.",{fans:e.win?800:180});
 }
 milestones();finalizeLife();keep();return g.ending
}
