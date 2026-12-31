"use strict";
// Messages privés du jeu. Les réponses et leurs suites sont enregistrées dans la vie active.
const conversations=[
 [8,0,2,'Une boîte pour plus tard','Je garde quoi du jour où tu es né ?',
 ['Mon premier bracelet','Je l’ai rangé dans la boîte du haut. Ton poignet était tout petit.',4,11,'On ressort le bracelet de la maternité. Maman le met dans notre album.'],
 ['La vidéo de papa','Même le passage où il filme ses pompes ? Bon, je le garde.',3,44,'Papa a collé une étiquette sur la vidéo. « Premier film, premier bide. »']],
 [9,1,3,'Le parc','Ce matin, direction le parc. Tu préfères quoi ?',
 ['Les canards','Il y en a un qui marche exactement comme toi.',5,13,'Au retour, je reconnais le canard qui boite. Il vient nous voir.'],
 ['Le toboggan','Je reste en bas pour te rattraper.',4,41,'Je descends sans fermer les yeux. Papa est plus impressionné que moi.']],
 [6,3,6,'Le goûter','J’ai deux gâteaux mais celui du fond est cassé. Tu veux lequel ?',
 ['Partager les deux','Comme ça on a chacun un grand et des miettes.',7,48,'Nina m’attend à la grille avec deux moitiés de gâteau.'],
 ['Prendre le plus gros','Bon… moi je prendrai les miettes.',-3,40,'Nina a mis son goûter dans une boîte à cadenas.']],
 [7,5,9,'La cabane','Faut un mot de passe. Nina a failli nous griller.',
 ['Inviter Nina','OK mais elle apporte ses coussins.',4,57,'Nina a bâti un toit assez solide pour tenir toute la récré.'],
 ['Inventer un code','Deux coups sur la porte, un coup par terre.',6,73,'Sam a oublié le code et me demande de lui ouvrir depuis dix minutes.']],
 [9,6,11,'Le bulletin','La maîtresse dit que tu parles pendant les exercices. Tu m’expliques ?',
 ['Je voulais aider','Alors tu lui demandes avant la prochaine fois.',4,51,'J’aide les petits à lire après la classe. Papa vient me chercher un peu plus tard.'],
 ['J’avais déjà fini','Essaie les problèmes de la page suivante.',1,10,'Mon père et moi, on a passé le dimanche sur une division.']],
 [6,7,12,'Le nouveau','Ils rigolent de son accent. Je vais manger avec lui, tu viens ?',
 ['Je vous rejoins','Garde une place pour Sam aussi.',7,50,'À la cantine, on s’apprend des expressions de nos familles.'],
 ['Je vais voir la maîtresse','Je reste avec lui en attendant.',3,59,'La classe prépare un atelier sur les langues parlées à la maison.']],
 [7,10,14,'Le groupe de classe','Ils ont mis ta chute au ralenti. J’ai demandé de la retirer. Tu veux que je fasse autre chose ?',
 ['Merci, viens à la maison','J’amène les manettes.',9,21,'Sam a passé la soirée à me faire penser à autre chose.'],
 ['Je vais répondre moi-même','Vas-y doucement quand même.',1,25,'Mon message a calmé la discussion. La vidéo a disparu.']],
 [8,11,17,'Réunion parents-profs','Tu veux que je demande pourquoi tu ne passes jamais au tableau ?',
 ['Oui, ça me stresse','On peut essayer tous les deux ce soir.',6,22,'Je lève la main en classe pour la première fois depuis la réunion.'],
 ['Je préfère gérer','D’accord. Si tu bloques, je suis là.',2,66,'Je suis allé voir le prof. Prochain exposé en petit groupe.']],
 [6,13,17,'L’orientation','Tout le monde a l’air de savoir quoi faire après le bac. Moi je flippe.',
 ['On va aux portes ouvertes','Sam nous rejoint devant le lycée.',8,19,'Nina a récupéré six brochures. Moi, trois stylos et une idée pour la suite.'],
 ['Moi aussi, je te jure','Ça me rassure que tu le dises.',5,58,'On a fait une liste de métiers à tester. Nina a mis « dompteur de pigeons » en premier.']],
 [7,15,17,'Le dernier bus','On a raté le dernier bus. Je peux appeler ton père ?',
 ['Je l’appelle','Dis-lui qu’on attend devant la salle.',6,96,'Papa nous a fait promettre de l’appeler, même tard, pour rentrer en sécurité.'],
 ['Ma sœur peut nous chercher, attends','Elle est d’accord. On lui paie le petit-déj.',3,53,'On passe le samedi à laver sa voiture pour la remercier.']],
 [7,18,99,'Une clé du local','On a trouvé un local pour bosser nos vidéos. J’ai une clé en rab. Tu passes quand ?',
 ['Tous les mercredis','Je marque ton nom sur la porte.',9,81,'Nos mercredis ont donné une série de portraits. Le café du coin sponsorise la suite.',{fans:560,money:125}],
 ['Quand il y aura un cachet','Au moins je sais à quoi m’en tenir.',-8,90,'Sam a monté son collectif avec Nina. J’apprends leur lancement dans une story.',{joy:-5}]],
 [6,18,99,'Une place au casting','On m’a demandé de venir avec quelqu’un. Tu veux qu’on se fasse passer pour des ex ?',
 ['Autant raconter la vérité','On a assez de dossiers comme ça.',8,49,'Notre vraie histoire a intéressé la réalisatrice. Elle nous offre un essai.',{rep:5,fans:270}],
 ['On joue le jeu','OK, alors tu m’as quitté pour une friteuse.',-2,77,'Le montage nous a présentés comme un vrai couple. Nos proches demandent des comptes.',{fans:1500,rep:-7}]],
 [8,18,99,'Ton premier salaire','T’as gardé un peu de côté ? Ça va vite, les dépenses.',
 ['Tu peux me montrer ton budget ?','Je t’envoie mon tableau, enlève la ligne « croquettes ».',6,91,'Une facture oubliée dans mes comptes vient de me sauter aux yeux. J’évite la pénalité.',{money:75}],
 ['J’ai invité toute la bande','Tout le monde, vraiment ? Même le voisin ?',1,52,'Sam a insisté pour nous rendre l’invitation. Il a fait son premier gratin.',{joy:9}]],
 [9,18,99,'Le garage','Je vide le garage. Il reste ta caméra et un carton de trucs bizarres.',
 ['Je viens trier avec toi','Mets de vieux vêtements.',9,96,'On a vendu du matériel au vide-grenier. Papa m’a laissé la recette.',{money:145}],
 ['Garde la caméra','D’accord. Je te préviens, elle tient avec du ruban adhésif.',3,82,'On a projeté les vacances de famille sur le mur du garage.',{joy:8}]],
 [6,18,99,'On monte une asso ?','La salle de quartier va fermer. Il nous faut du monde pour la prochaine réunion.',
 ['Je mobilise mes abonnés','Fais tourner le lien, on compte les places.',6,97,'La mairie nous accorde six mois de plus pour remplir la salle.',{rep:7,fans:180}],
 ['Je prépare les comptes','Je te fais suivre les factures.',8,91,'On a trouvé un prestataire moins cher. L’association me paie pour la gestion.',{money:270}]],
 [7,18,99,'Tu m’as oublié ?','Ça fait deux fois que tu me laisses en vu. Je commence à le prendre mal.',
 ['Je passe ce soir','Je garde ta place sur le canapé.',10,51,'Sam a fini par me dire ce qui se passait au boulot. On prépare son entretien.',{joy:6}],
 ['J’ai besoin de souffler','OK. J’attends que tu rappelles.',-5,20,'Un week-end sans écran, ça m’a fait du bien. Il faudra rappeler Sam.',{power:15}]],
 [0,18,99,'La coupure au montage','Ils ont coupé la phrase où tu me défends. Tu confirmes si je raconte ?',
 ['Je témoigne','Merci. Je vais rester sur les faits.',11,49,'Inès a montré la chronologie. La prod a publié la séquence complète.',{rep:8,fans:320}],
 ['Je reste en dehors','Compris. Moi je réponds quand même.',-12,74,'Mon silence passe mal. Les abonnés d’Inès remontent mes vieux commentaires.',{fans:-230,rep:-5}]],
 [1,18,99,'Le combat de charité','On a besoin d’un présentateur et de quelqu’un pour organiser les entrées. Tu prends quoi ?',
 ['Je chauffe la salle','Je te réserve le micro sans fil.',7,109,'La salle reprend mon annonce en chœur. Un speaker me propose une date.',{fans:620,money:240}],
 ['Je gère les entrées','Je t’envoie la feuille des invités.',5,94,'Aucun retard. On nous confie aussi la prochaine soirée.',{money:380,rep:3}]],
 [2,18,99,'Le faux compte','Un compte utilise mon nom pour vendre des places. Tes abonnés lui font confiance.',
 ['Je passe l’alerte','Je te fais suivre les infos publiques.',8,88,'Plusieurs personnes nous remercient d’avoir prévenu à temps.',{rep:7}],
 ['Je contacte la salle','Dis-leur de m’appeler aussi.',5,59,'La salle affiche le lien officiel et nous invite au premier rang.',{joy:7}]],
 [3,18,99,'Le prix du buzz','On nous paie si on se clashe en direct. Tout serait écrit. Tu marches ?',
 ['On annonce que c’est joué','Bon, va falloir être drôles alors.',5,42,'Notre dispute parodique se termine avec un fou rire.',{money:300,fans:520}],
 ['On garde ça pour nous','Efface le vocal alors.',-3,72,'Une capture dévoile la mise en scène. Le chèque est passé, la confiance beaucoup moins.',{money:850,rep:-14}]],
 [4,18,99,'Dans la salle de montage','Il me reste une place sur un pilote. Tu veux être devant ou derrière la caméra ?',
 ['Derrière, pour une fois','Prends de quoi noter.',7,95,'Clara me rappelle pour organiser deux jours de tournage.',{money:630}],
 ['Je veux ouvrir le pilote','Apprends le lancement pour vendredi.',4,70,'Mon lancement passe à l’antenne. Même papa a enregistré le replay.',{fans:1350}]],
 [5,18,99,'La tournée des anciens','On part en minibus retrouver les fans. Tu peux assurer deux dates ?',
 ['Je prends les deux','Parfait, on se relaie pour les photos.',8,52,'On a signé des t-shirts jusqu’à la fermeture du centre commercial.',{money:360,power:-10,fans:750}],
 ['Une date et une interview','Je te bloque le créneau du dimanche.',4,108,'L’interview sort le jour de la dernière date. La billetterie ferme en une heure.',{money:180,rep:5}]]
];
function sendMail(){
 const d=pathData(),n=age();
 if(d.mail.length>=4||d.sent===L.m)return;
 const options=conversations.map((_,i)=>i).filter(i=>{
  const [person,min,max]=conversations[i];
  return n>=min&&n<=max&&(person>=6||L.known)&&!d.answered.includes(i)&&!d.mail.includes(i)
 });
 if(!options.length)return;
 const index=options[rollIdentity(L.id+'mail'+L.m)(options.length)];
 d.mail.push(index);d.sent=L.m
}
function mailPage(){
 const d=pathData();
 const card=(i,answered)=>{
  const [person,,,title,body]=conversations[i];
  return button('letter-'+i,avatar(person)+'<span><b>'+people[person][0]+' · '+title+'</b><small>'+esc(answered?'Conversation terminée':body)+'</small></span>','option')
 };
 popup('Messages',sub('Tes choix peuvent avoir des suites plusieurs mois après. Les conversations de jeunesse se ferment quand tu passes à l’âge suivant.')+
 (d.mail.map(i=>card(i,false)).join('')||sub('Aucun nouveau message.'))+
 (d.answered.length?'<h3>Historique</h3>'+d.answered.slice().reverse().map(i=>card(i,true)).join(''):''),'team')
}
function letterPage(i){
 const d=pathData(),entry=conversations[i];
 if(!entry||!d.mail.includes(i)&&!d.answered.includes(i))return;
 const [person,,,title,body,...opts]=entry;
 const selected=d.replies?.[i];
 popup(title,'<div class="talk">'+avatar(person)+'<b>'+people[person][0]+'</b></div><div class="bubble">'+body+'</div>'+
 (selected===undefined?opts.map(([text],j)=>menu('textback-'+(10*i+j),text)).join(''):'<div class="bubble mine">'+opts[selected][0]+'</div><div class="bubble">'+opts[selected][1]+'</div>'+action('messages','Retour aux messages','team')),'team','messages')
}
function replyLetter(code){
 const i=Math.floor(code/10),j=code%10,d=pathData();
 if(!d.mail.includes(i)||![0,1].includes(j))return;
 const [person,,,title]=conversations[i],[answer,reply,bond,s,after,effect]=conversations[i][5+j];
 d.mail=d.mail.filter(n=>n!==i);d.answered.push(i);(d.replies??={})[i]=j;
 remember(person,title+' · '+answer);
 record(people[person][0]+' · « '+reply+' »',[...change({['@'+person]:bond}),...grow(s,3)],'team');
 schedule(young()?1:2,after,effect||{joy:4});
 milestones();keep();draw();letterPage(i)
}
const ambitions=[
 ['Inès','son podcast','son premier invité','sa tournée de podcasts'],
 ['Sofiane','sa salle de sport','un premier groupe','sa deuxième salle'],
 ['Jade','son atelier','sa première vente','sa collection nationale'],
 ['Malo','sa chaîne de débriefs','son premier sponsor','sa propre émission'],
 ['Clara','son studio','son pilote','sa nouvelle série'],
 ['Eli','son association','sa première collecte','sa première tournée'],
 ['Nina','son agence photo','son premier mariage','son exposition'],
 ['Sam','son collectif','sa première scène','son festival'],
 ['Maman','son club de lecture','sa première rencontre','son salon du livre'],
 ['Papa','son atelier de réparation','sa première commande','son équipe']
];
function entourageMonth(){
 const d=pathData();
 d.mail=d.mail.filter(i=>conversations[i][2]>=age());
 if(young()||L.m%2===0)sendMail();
 if(young()||L.m%3)return;
 const i=(L.known?0:6)+rollIdentity(L.id+'peer'+L.m)(L.known?10:4);
 const f=acquaintance(i),[name,...steps]=ambitions[i],stage=d.npc[i]||0;
 if(stage>=3)return;
 const success=f.scores[47]+f.trust+rollIdentity('goal'+L.id+L.m)(100)>105;
 const line=success?name+' vient de lancer '+steps[stage]+'.':name+' doit repousser ses plans pour '+steps[stage]+'.';
 if(success){d.npc[i]=stage+1;if(d.efforts)d.efforts[i]=0}
 remember(i,line);
 record(line+(success&&f.trust>65?' On fête ça ensemble.':''),change({['@'+i]:success&&f.trust>65?3:-1}),'relation')
}
function helpFriend(i){
 const d=pathData(),stage=d.npc[i]||0;
 if(stage>=3)return [];
 const objective=ambitions[i][stage+1];
 const a=act('Donner un coup de main à '+people[i][0],'J’aide '+people[i][0]+' à préparer '+objective+'.',{['@'+i]:6,power:-8},1,()=>{
  const efforts=d.efforts??={};efforts[i]=(efforts[i]||0)+1;
  if(efforts[i]%3)return 'Il nous reste '+(3-efforts[i]%3)+' séances.';
  d.npc[i]=stage+1;remember(i,'On a réussi ensemble.');
  schedule(1,people[i][0]+' me recommande pour une mission après notre travail ensemble.',{money:90*(stage+1),rep:2});
  return 'Ça y est, le projet est lancé !'
 });
 a.tag=i;return [a]
}
const unionLabels=['En couple','Vie commune','Fiançailles','Mariage'];
function checkUnion(){
 const d=pathData();
 if(d.union&&d.union.i!==L.partner){
  if(d.union.stage>0)record('On a séparé nos affaires avec '+people[d.union.i][0]+'. Les souvenirs restent.',[],'relation');
  delete d.union
 }
 if(L.partner>=0&&!d.union)d.union={i:L.partner,start:L.m,stage:0}
}
const familyCost=()=>pathData().children.length*95;
const familyInfo=()=>[L.partner>=0?unionLabels[pathData().union?.stage||0]:'Célibataire',pathData().children.length+' enfant(s)'].join(' · ');
function familyPage(){
 const d=pathData(),u=d.union;
 let html=menu('album','Album de famille','book','Lignée et souvenirs')+sub('Les grandes décisions se prennent à deux. La confiance et le temps passé ensemble comptent.');
 if(u){
  const who=people[u.i][0],months=L.m-u.start;
  html+='<div class="vBanner"><b>'+who+' · '+unionLabels[u.stage]+'</b><p>'+months+' mois ensemble · Confiance '+acquaintance(u.i).trust+'/100</p></div>';
  if(u.stage<3){
   const fee=[150,230,1100][u.stage],time=[2,5,9][u.stage],trust=[50,62,70][u.stage];
   html+=menu('union-'+u.stage,['Proposer de vivre ensemble','Faire ma demande','Organiser le mariage'][u.stage],'relation',time+' mois ensemble · Confiance '+trust+' · '+euro(fee),months<time||u.last===L.m||L.money<fee?'disabled':'')
  }
  if(u.stage>=1&&d.children.length<3&&!d.arrival)html+=menu('welcome','Accueillir un enfant','team','Projet familial · 6 mois de couple · 300 € puis 95 €/mois',months<6||L.money<300||u.last===L.m?'disabled':'')
  html+=menu('contact-'+u.i,'Voir '+who,'relation','Prendre du temps à deux')
 }else html+=menu('relation','Mes relations','team','Un projet à deux commence par une rencontre');
 if(d.arrival)html+=sub('Arrivée de l’enfant prévue en '+dateAt(d.arrival.at)+'.');
 if(d.children.length)html+='<h3>Mes enfants</h3>'+sub('Budget familial · '+euro(familyCost())+' par mois. Tu peux aussi ouvrir une autre partie à la naissance de chaque enfant.')+d.children.map((c,i)=>menu('child-'+i,c.name,'team',childAge(c)+' · Lien '+c.bond+'/100')).join('');
 popup('Mon foyer',html,'relation','relation')
}
function unionAction(a,i){
 const d=pathData(),u=d.union;
 if(!u||u.i!==L.partner||u.last===L.m)return;
 const kid=a==='welcome',stage=u.stage;
 if(kid?(stage<1||d.children.length>=3||d.arrival):(i!==stage||stage>=3))return;
 const [time,trust,fee]=kid?[6,65,300]:[[2,50,150],[5,62,230],[9,70,1100]][stage];
 if(L.m-u.start<time||L.money<fee)return;
 const who=people[u.i][0];u.last=L.m;
 if(acquaintance(u.i).trust<trust||L.contacts[u.i]<55){
  record(who+' veut attendre. On va d’abord se retrouver à deux.',change({joy:-2}),'relation');
 }else{
  if(kid)d.arrival={at:L.m+3,co:u.i};
  else u.stage++;
  const line=kid?'On prépare l’arrivée d’un enfant.':['On vit sous le même toit. On a mis deux heures à monter un lit à l’envers.','On se fiance ! On l’a annoncé à nos proches avant de sortir les téléphones.','On se marie ! Sam a dû finir son discours debout sur une chaise.'][stage];
  record(who+' et moi · '+line,change({money:-fee,joy:12,['@'+u.i]:5}),'relation');remember(u.i,line)
 }
 keep();closeDraw()
}
const childAge=c=>L.m-c.born<12?(L.m-c.born)+' mois':yearsText(Math.floor((L.m-c.born)/12));
function householdMonth(){
 const d=pathData();
 if(d.arrival&&d.arrival.at<=L.m){
  const co=d.arrival.co,index=d.children.length;
  const name=['Lou','Charlie','Camille','Sacha','Noa','Alix'][(rollIdentity(L.id+'kids')(6)+index)%6];
  const draw=rollIdentity(L.id+'dna'+index);
  const c={co,name,born:L.m,bond:65,face:draw(14),parent:[...dataD().skills],other:[...acquaintance(co).scores]};
  d.children.push(c);delete d.arrival;
  record('Bienvenue dans la famille, '+name+' ! La première nuit dure environ quatre minutes.',change({power:-18,joy:18}),'cake')
 }
 for(const c of d.children){
  const m=L.m-c.born;
  if(m&&m%12===0){
   const line=({1:'Premiers pas au milieu des cadeaux.',3:'La rentrée approche déjà.',6:'Un cartable presque aussi grand que la personne qui le porte.',11:'On a fait le trajet du collège ensemble.',18:'On a ressorti les images de la première nuit.'})[m/12]||'On fête ça à la maison.';
   record(c.name+' fête ses '+childAge(c)+'. '+line,change({joy:5}),'cake')
  }
  if(m%3===0&&m&&L.m-(c.visit??c.born)>2)c.bond=clamp(c.bond-3)
 }
}
function childPage(i){
 const c=pathData().children[i];if(!c)return;
 const n=Math.floor((L.m-c.born)/12);
 const tasks=[[n<3?'Raconter une histoire':n<12?'Construire une cabane':'Se raconter nos journées',0,5],[n<3?'Faire une promenade':n<12?'Organiser une sortie':'Inviter à déjeuner',22,9],[n<3?'Préparer un album photo':n<18?'Aider à préparer un exposé':'Soutenir un projet',10,7]].map(([label,price,gain])=>act(label+' · '+c.name,'Avec '+c.name+', on prend le temps de se retrouver. On en oublie nos téléphones.',{power:-6,money:-price,joy:4},1,()=>{c.bond=clamp(c.bond+gain);c.visit=L.m;return 'Lien familial · '+c.bond+'/100.'}));
 menuActions(c.name,'team',sub(childAge(c)+' · Autre parent · '+people[c.co][0]+' · Lien '+c.bond+'/100')+bar(c.bond,'joy')+
 (c.save?menu('againchild-'+i,'Reprendre sa vie','book','Sauvegarde indépendante'):menu('confirmchild-'+i,'Jouer sa vie depuis la naissance','star','Créer une partie liée à celle de '+esc(L.name))),tasks,'household')
}
function childLife(a,i){
 const c=pathData().children[i];if(!c)return;
 if(c.save){
  const saved=lives.find(v=>v.id===c.save);if(saved){resume(saved);keep();closeDraw()}return
 }
 const gift=Math.min(5000,Math.floor(Math.max(0,L.money)*.1));
 if(a!=='newchild')return popup('Nouvelle génération',sub('La partie de '+esc(L.name)+' reste accessible. Tu repars à la naissance de '+c.name+' avec ses aptitudes familiales et une tirelire de '+euro(gift)+'. Les deux histoires évolueront séparément. La tirelire est un bonus de départ.')+action('newchild-'+i,'Commencer cette vie','star'),'book','child-'+i);
 const next=fresh(c.name,L.city,0,c.face,L.cc);
 next.birthYear=(L.birthYear||2027)+Math.floor(c.born/12);
 next.money=gift;
 next.lineage=[...(L.lineage||[]),{name:L.name,other:people[c.co][0],id:L.id}];
 const d=next.profileD;
 d.friends[8].scores=c.parent.slice();d.friends[9].scores=c.other.slice();
 const draw=rollIdentity(next.id+'genes'),giftIndex=d.gift<=10?39+d.gift:49+d.gift;
 d.skills=d.skills.map((v,k)=>k===giftIndex?v:constrain(((c.parent[k]+c.other[k])*.5+draw(31)-15)*(k>=70?.35:1)));
 c.save=next.id;keep();resume(next);
 record('Ma famille · '+next.lineage.at(-1).name+' et '+people[c.co][0]+'. Je suis la génération '+(next.lineage.length+1)+'.',[],'team');
 keep();closeDraw()
}
