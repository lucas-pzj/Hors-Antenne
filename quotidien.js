"use strict";
const schoolSubjects=[['Français',107,54,'Rédiger une chronique','La prof a lu mon dernier paragraphe à toute la classe.'],['Maths',10,16,'Résoudre une énigme','Il m’a fallu deux brouillons. Je trouve enfin le bon résultat.'],['Langues',119,11,'Correspondre avec une autre classe','Je découvre les petits mots qu’on ne trouve pas dans le manuel.'],['Sport',2,57,'Préparer le tournoi scolaire','J’ai tenu le rythme jusqu’au dernier coup de sifflet.']];
const schoolState=()=>pathData().school??={effort:[0,0,0,0],reports:[]};
function marks(){
 const w=schoolState();
 return schoolSubjects.map(([,a,b],i)=>clamp(Math.round(5+(skill(a)+skill(b))*.05+skill(45)*.035+Math.min(5,w.effort[i])+rollIdentity(L.id+'school'+i+age())(3)),1,20))
}
const gradeAverage=marks=>marks.reduce((a,b)=>a+b)/marks.length;
function schoolPage(){
 if(age()<6||!young())return;
 const w=schoolState(),grades=marks();
 const tasks=schoolSubjects.map(([label,k,,name,line],j)=>{
  const task=act(name,line,{power:-6},1,()=>{w.effort[j]++;return label+' · '+marks()[j]+'/20.'});
  task.train=k;task.school=true;return task
 });
 const history=w.reports.slice().reverse().map(r=>'<details class="replay"><summary>'+r.age+' ans · '+r.mean.toLocaleString('fr-FR')+'/20</summary>'+schoolSubjects.map(([name],j)=>sub(name+' · '+r.marks[j]+'/20')).join('')+'</details>').join('');
 menuActions('Mon bulletin','book','<div class="vBanner"><b>Moyenne provisoire · '+gradeAverage(grades).toLocaleString('fr-FR')+'/20</b><p>'+phase(age())+' · Bilan au prochain anniversaire</p></div>'+
 schoolSubjects.map(([n],i)=>'<div class="skill"><span>'+n+bar(grades[i]*5,'mind')+'</span><b>'+grades[i]+'/20</b></div>').join('')+
 sub('Tes aptitudes, ta discipline et tes révisions déterminent tes notes. À partir de 15 de moyenne, ta famille te verse une prime.')+(history?'<details class="replay"><summary>Anciens bulletins</summary>'+history+'</details>':''),tasks,'learn')
}
function schoolYear(){
 if(age()<6||!young())return;
 const w=schoolState(),grades=marks(),mean=gradeAverage(grades);
 w.reports.push({age:age(),mean,marks:grades});
 w.effort.fill(0);
 let text=mean>=15?'Mes parents ont accroché le bulletin au frigo.':mean>=10?'Je passe avec les encouragements du prof principal.':'Je me suis engagé à reprendre les bases avec mes parents.';
 if(age()===17)text+=mean>=10?' Mon diplôme de fin de lycée est validé.':' Je suivrai une remise à niveau.';
 record('Bilan scolaire · '+mean.toLocaleString('fr-FR')+'/20. '+text,change(mean>=15?{money:35,joy:6,'@9':5}:mean>=10?{joy:3}:{joy:-3}),'book')
}
const networkStyles=[
 ['Le quotidien','Des abonnés fidèles · +15 % sur chaque partenariat',1,1.15],
 ['Le spectacle','+35 % de portée · −2 de réputation à chaque vidéo',1.35,1],
 ['Les coulisses TV','Portée doublée en tournage · −15 % hors tournage',.85,1.1],
 ['Les tutos','+20 % de portée dès 50 en création de contenu',1,1.25]
];
const mediaState=()=>pathData().media??={style:0,log:[],paid:0,done:0};
function reachMultiplier(){
 const i=mediaState().style;
 if(i===2&&L.turn)return 2;
 if(i===3&&skill(80)>=50)return 1.2;
 return networkStyles[i][2]
}
const sponsors=[
 ['Rook Athletics',500,'Un direct et deux vidéos',[2,1],450],
 ['Cabine 24',1500,'Trois vidéos et deux directs',[3,2],1100],
 ['Minuit Studio',5000,'Cinq vidéos et trois directs',[5,3],2800],
 ['Ligne Claire',25000,'Six vidéos et cinq directs',[6,5],7200]
];
function mediaPage(){
 const d=mediaState(),c=d.contract;
 let html='<div class="vBanner"><b>'+fr(L.fans)+' abonnés · '+networkStyles[d.style][0]+'</b><p>'+d.done+' campagnes livrées · '+euro(d.paid)+' encaissés</p></div>';
 if(universe().agency)html+=sub('Commission sur les campagnes · '+agencies[universe().agency.index][1]+' %');
 if(c){
  const [name,,brief,goals]=sponsors[c.i];
  html+='<h3>'+name+' · '+euro(c.fee)+'</h3>'+sub(brief+' avant '+dateAt(c.until)+'. Dans Réseaux, utilise « Poster une vidéo » et « Faire un direct ».')+['Vidéos','Directs'].map((n,j)=>'<b>'+n+' · '+c.finished[j]+'/'+goals[j]+'</b>'+bar(c.finished[j]*100/goals[j],'rep')).join('')+menu('network','Créer du contenu','network','Revenir dans Réseaux')
 }else{
  html+='<h3>Propositions de marques</h3>'+sub('Un contrat à la fois, à livrer ce mois-ci et le suivant. Un retard coûte 5 points de réputation. Les montants sont fictifs.')+
  sponsors.map(([name,min,brief,goals,fee],i)=>{
   const locked=d.last===L.m?'Prochain contrat le mois prochain':L.fans<min?fr(min)+' abonnés requis':L.rep<30?'30 de réputation requis':'';
   return menu('brand-'+i,name+' · '+euro(brandFee(i)),'money',locked||brief,locked?'disabled':'')
  }).join('')
 }
 html+='<h3>Ma ligne éditoriale</h3>'+networkStyles.map(([name,desc],i)=>menu('style-'+i,name,i===d.style?'check':'screen',desc,i===d.style||d.switched===L.m?'disabled':'')).join('');
 if(d.log.length)html+='<h3>Dernières publications</h3>'+d.log.slice().reverse().map(e=>sub(dateAt(e.m)+' · '+e.title+' · '+sign(e.gain)+fr(e.gain)+' abonnés')).join('');
 popup('Ma chaîne',html,'network','network')
}
const brandFee=i=>Math.round((universe().agency?.index===2?1.25:1)*sponsors[i][4]*networkStyles[mediaState().style][3]*(1+skill(90)/250));
function mediaClick(a,i){
 const d=mediaState();
 if(a==='style'&&networkStyles[i]&&d.switched!==L.m&&d.style!==i){
  d.switched=L.m;d.style=i;record('Ma chaîne change de ton. Je mise sur « '+networkStyles[i][0]+' ».',[],'network')
 }
 if(a==='brand'&&sponsors[i]&&!d.contract&&d.last!==L.m&&L.fans>=sponsors[i][1]&&L.rep>=30){
  d.contract={i,agent:universe().agency?.index??null,until:L.m+2,fee:brandFee(i),finished:[0,0]};
  record('Je signe avec '+sponsors[i][0]+'. '+sponsors[i][2]+' avant '+dateAt(L.m+2)+'.',[],'money')
 }
 keep();draw();mediaPage()
}
function mediaProgress(task){
 const d=mediaState(),c=d.contract;
 if(task.post!==undefined){
  d.log.push({m:L.m,title:task.title,gain:task.e.fans||0});
  d.log=d.log.slice(-8)
 }
 if(!c)return;
 const [name,,,goals]=sponsors[c.i];
 if(c.until<=L.m){
  record('Délai dépassé. '+name+' annule son contrat, sans paiement.',change({rep:-5}),'money');delete d.contract;return
 }
 if(task.post===0||task.post===1){
  const j=task.post;
  c.finished[j]=Math.min(goals[j],c.finished[j]+1);
  if(c.finished.every((n,i)=>n===goals[i])){
   const net=withCommission(c.fee,c.agent);d.paid+=net;d.done++;d.last=L.m;
   record('Campagne livrée. '+name+' a réglé ma facture.'+(net!==c.fee?' Commission · '+euro(c.fee-net)+'.':''),change({money:net,rep:4}),'money');delete d.contract
  }
 }
}
const secondTakes={
 'Dormir jusqu’à midi':['Je remets mon téléphone face contre table. Même pas vu les douze appels de Sam.','Je me réveille avec la marque de mon chargeur sur la joue et une pêche incroyable.'],
 'M’entraîner au MMA':['Aujourd’hui, on fait de la lutte. Je pensais avoir du cardio. Je pensais mal.','Mon coach me filme. Je découvre que je baisse les mains dès que je souris.'],
 'Faire un extra':['Le dernier client commande pour neuf personnes à deux minutes de la fermeture.','J’ai remplacé un collègue au pied levé. Le chef me file les clés pour samedi.'],
 'Prendre un cours de théâtre':['Le prof me fait rejouer la scène sans lever la voix. Le silence fait tout le boulot.','On joue devant des inconnus. Mon trou de mémoire devient une impro de trois minutes.'],
 'Organiser une soirée':['Sam a invité « deux potes ». J’ai arrêté de compter à dix-sept.','Dimanche matin. Il me reste un saladier, trois vestes et un voisin à réconcilier.'],
 'Aider une association':['Je trie les dons avec un ancien du quartier. Il connaît le prénom de tout le monde.','On livre les derniers cartons. Les familles viennent nous aider à plier les tables.'],
 'Poster une vidéo':['Mon premier tuto tourne au bêtisier. Je garde la version où je me marre.','Je montre les prises ratées. Le commentaire le plus liké vient de ma mère.'],
 'Faire un direct':['Une personne dans le chat me reconnaît du primaire. Le direct se transforme en réunion de classe.','J’ai laissé les abonnés choisir le thème. On vient de débattre une heure de la pire coupe de cheveux.'],
 'Lancer une polémique':['J’ai répondu à un commentaire à chaud. Maintenant tout le monde réclame les captures.','Les comptes de potins ont sorti des extraits de ma réponse dans le désordre.'],
 'Placement de produit':['J’ai envoyé la prise sans le nom de la marque. Retour devant la caméra.','J’ai essayé le produit en direct. Le chat a trouvé une utilité que la marque ignorait.'],
 'Faire une sieste':['On me croit endormi. J’attends juste que papa arrête de chanter.','Un rayon de soleil traverse mon lit. Je me rendors en lui tournant le dos.'],
 'Explorer les sons':['Je frotte deux cuillères. Tout le monde me regarde. Encore !','Je tape sur la table et je m’arrête. Papa continue tout seul.'],
 'Reconnaître les voix':['J’entends la clé dans la serrure et le premier mot de papa. Je tends les bras.','Maman fait une grosse voix. Ça ne marche pas, je la reconnais.'],
 'Faire un câlin à maman':['Je m’accroche à sa manche. Elle doit finir son café à une main.','Ma joue reste bien au chaud contre son pull.'],
 'Jouer à coucou avec papa':['Il se cache derrière un torchon transparent. Je le vois depuis le début.','C’est moi qui cache mes yeux. Papa me cherche jusque sous le canapé.'],
 'Attraper mon hochet':['Le hochet tombe. Papa le ramasse. Je crois avoir compris les règles.','Cette fois je l’attrape de la main gauche et je le passe à droite.']
};
function activityText(a){
 const n=countActivity(a.title);
 if(n<2)return a.txt;
 if(secondTakes[a.title])return secondTakes[a.title][n-2];
 if(a.tag!==undefined&&a.title==='Prendre des nouvelles')return people[a.tag][0]+(n===2?' m’a envoyé un vocal de neuf minutes. J’ai répondu en dix.':' a proposé de laisser les téléphones et de se voir en vrai.');
 if(a.title.startsWith('Atelier · '))return traitName(a.train)+(n===2?' · Je reprends le point qui me bloquait.':' · Je tente l’exercice sans aide.');
 return a.txt
}
function recoveryTasks(){
 return [['Marcher sans téléphone','J’ai laissé le téléphone à la maison. Personne n’a vu le coucher de soleil à part moi.',0,9,5,1],
 ['Faire le point avec un psy','On a parlé de la pression que je me mets pour plaire à tout le monde.',55,3,18,0],
 ['Prendre une journée de repos','J’ai annulé mes rendez-vous et rattrapé une partie de mon sommeil.',0,22,10,3],
 ['Passer un week-end au vert','Deux nuits loin de la ville, zéro réseau et des courbatures de randonnée.',145,28,21,6]].map(([label,line,price,power,calm,health])=>act(label,line,{money:-price,power,joy:5},1,()=>{
  const d=dataD();d.stress=clamp(d.stress-calm);d.health=clamp(d.health+health);
  return 'Stress '+d.stress+' % · Santé '+d.health+' %.'
 }))
}
// Ces événements partent de décisions déjà jouées et partagent la file mensuelle du journal.
function personalEvents(add){
 const d=pathData(),child=d.children.at(-1),u=d.union;
 const name=child?.name,partner=people[L.partner]?.[0],job=jobs[L.job][0],w=workState(),c=mediaState().contract;
 add(L.job&&w.months>=2,'Le planning de '+job,'On te propose une journée de tournage pile pendant ton service. Une collègue peut te couvrir si tu prends son dimanche.',
 ['Échanger nos journées','On a inversé nos horaires. Je découvre le réveil de quatre heures le dimanche.',{power:-12,rep:3},[1,'La journée de tournage est enfin payée.',{money:360,fans:230}]],
 ['Garder mon service','Je tiens mon engagement. La responsable me propose de former les nouveaux.',{money:120,rep:5}]);
 add(w.rank>0,'Le nouveau salaire','Depuis ma promotion, un collègue me demande combien je gagne. Il négocie demain.',
 ['Lui montrer ma fiche de paie','On a comparé nos primes en salle de pause.',{joy:4,rep:5},[2,'Mon collègue vient de décrocher sa première augmentation. Il m’invite à dîner.',{joy:8}]],
 ['L’aider à préparer ses arguments','On a joué l’entretien jusqu’à la fermeture.',{charm:5,power:-6}]);
 add(!!c,'Une clause de trop','La marque demande à garder tes images pendant dix ans. Ce point ne figurait pas dans ton contrat.',
 ['Négocier six mois','La marque me paie les six prochains mois de diffusion.',{money:240,rep:4}],
 ['Céder les droits','Le commercial a viré une belle somme. J’ai seulement gardé une copie du contrat.',{money:1100},[4,'Ma tête est sur une pub pour un produit que je critique depuis des mois.',{fans:-650,rep:-9}]]);
 add(mediaState().done>0,'Le test de loyauté','Une marque concurrente veut savoir combien tu as touché pour ta dernière campagne.',
 ['Donner une fourchette','Une créatrice me remercie de l’avoir aidée à négocier.',{rep:5,fans:185}],
 ['Parler du travail invisible','J’ai détaillé les coûts du tournage et les heures de montage.',{fans:420,charm:2}]);
 add(hasPath(12),'Retour dans la cage','Le club propose une revanche pendant la soirée anniversaire. Le coach te laisse choisir ton rôle.',
 ['Accepter la revanche','Les gradins scandent mon prénom. Je repars avec une prime de présence.',{money:500,power:-21,fans:310}],
 ['Rester dans le coin','J’ai accompagné un débutant sur son premier combat. Ses parents ont filmé tout le trajet.',{rep:7,joy:6}]);
 add(hasPath(13),'Le prix d’un couplet','Sam a reçu une proposition pour un festival. L’affiche ne porte que ton nom.',
 ['Exiger nos deux noms','L’affiche est réimprimée juste avant la vente des billets.',{'@7':14,rep:7},[1,'Sam m’envoie les chiffres de la billetterie. On partage notre premier cachet.',{money:570}]],
 ['Partir en solo','J’ai pris le créneau. Sam a quitté notre conversation de groupe.',{'@7':-18,money:1300,fans:750}]);
 add(hasPath(14),'Un rôle à contre-emploi','La réalisatrice de mon premier film veut me faire jouer une personne qui déteste la télé-réalité.',
 ['Passer les essais','J’ai repris mot pour mot une critique reçue sur mes réseaux.',{charm:6,fans:850}],
 ['Proposer de coécrire','On passe trois soirées à discuter des scènes de casting.',{rep:5,power:-9},[2,'Mon premier crédit au scénario. Mon nom défile vraiment trop vite.',{money:650,joy:9}]]);
 add(hasPath(16)&&L.known,'Double casquette','Malo veut que tu gères ses intérêts face à une prod qui te fait aussi travailler.',
 ['Présenter un autre agent','Malo a son propre conseil. On peut continuer à se parler.',{'@3':7,rep:5}],
 ['Prendre le dossier en toute transparence','Les deux parties ont validé ma commission par écrit.',{money:760,'@4':-4},[2,'Renégocier le contrat de Malo a pris deux semaines de plus que prévu.',{power:-13,'@3':9}]]);
 add(hasPath(17),'La saison zéro','Une chaîne locale veut tester ton pilote à minuit. Une plateforme te propose un achat définitif.',
 ['Garder le format','Ma famille est restée debout jusqu’à la fin du générique.',{fans:700,joy:5},[3,'Le pilote marche en replay. Une salle de cinéma nous propose une avant-première.',{money:1300,fans:1600}]],
 ['Vendre la première version','On a signé dans une gare. Le diffuseur changera le titre.',{money:2500,rep:-2}]);
 add(!!u&&u.stage>=1,'Chez nous, caméra coupée','Une chaîne veut filmer une journée chez vous. '+partner+' a déjà rangé tous les cadres de famille.',
 ['Proposer une reconstitution en studio','On a choisi les objets ensemble. La prod a fabriqué une copie du salon.',{money:350,['@'+L.partner]:7}],
 ['Refuser le tournage','Le jour prévu, on mange des pâtes sur le canapé. Sans micro.',{joy:10,['@'+L.partner]:12}]);
 if(child){
  const years=Math.floor((L.m-child.born)/12);
  add(years<3,'La première photo de '+name,'Un magazine t’offre la couverture pour une photo de famille. On te demande une réponse avant ce soir.',
  ['Proposer une photo de dos','Le magazine publie le portrait sans montrer le visage de mon enfant.',{money:630,rep:4}],
  ['Garder la photo chez nous','J’ai commandé trois tirages papier. Un pour chaque grand-parent présent et un pour nous.',{joy:10}]);
  add(years>=3&&years<11,'Le spectacle de '+name,'La fête de l’école tombe en même temps qu’une invitation en plateau.',
  ['Aller au spectacle','J’ai applaudi une réplique de quatre mots comme si on venait de remporter la finale.',{joy:12}],
  ['Enregistrer le passage la veille','Le plateau est vide mais j’ai réussi à me libérer pour le spectacle.',{money:230,power:-9}]);
  add(years>=11&&years<18,'Le nom de famille','Un camarade de '+name+' a retrouvé un de mes anciens clashs. La vidéo circule au collège.',
  ['En parler à la maison','On a regardé la scène ensemble. J’ai expliqué ce que je regrette.',{joy:5}],
  ['Appeler le collège','On a organisé un atelier avec les enseignants sur le montage des images.',{rep:6,power:-6}]);
  add(years>=18,'Le premier contrat de '+name,name+' hésite à utiliser son nom de famille pour un casting.',
  ['Faire une simulation d’entretien','On a tenu deux minutes avant de partir en fou rire.',{joy:9,charm:3}],
  ['Présenter mon réseau','Je passe quelques coups de fil. Pour la suite, ce sera à la nouvelle génération de jouer.',{rep:4}]);
 }
 for(const [index,v] of Object.entries(d.ventures)){
  const title=businesses[index][0];
  add(v.lvl>=1,'Une panne · '+title,'Une panne tombe en plein week-end. Un client important attend la livraison.',
  ['Payer le dépannage','La facture pique mais la commande arrive à l’heure.',{money:-180},[1,'Le client a recommandé mon équipe. La commande suivante couvre les frais.',{money:490,rep:3}]],
  ['Renégocier la date','J’ai passé deux heures au téléphone pour décaler la livraison.',{power:-9,rep:-2}]);
 }
}
