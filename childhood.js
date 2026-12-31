"use strict";
const young=()=>age()<18;
const yearsText=n=>n===0?'Naissance':n===1?'1 an':n+' ans';
const phase=n=>n<3?'Tout-petit':n<6?'Maternelle':n<11?'Primaire':n<15?'Collège':n<18?'Lycée':'Vie adulte';
const memories=[
 ['Le premier fou rire','Papa éternue pendant que maman filme. Tout le monde me regarde.',['Éclater de rire','Mon premier fou rire est sur la vidéo. Papa a dû éternuer huit fois pour refaire la prise.',{joy:5,charm:4},'rire'],['Imiter le bruit','J’ai fait « atchoum » avant de savoir dire maman. Elle en rigole encore.',{'@8':7,charm:2}]],
 ['Mes premiers pas','Ma peluche est à trois pas du canapé. Papa me tend la main.',['Lâcher le canapé','Trois pas, une chute sur les fesses et une ovation dans le salon.',{power:5,charm:3}],['Attraper sa main','Papa et moi, on a fait six fois le tour de la table.',{'@9':7,joy:4}]],
 ['Le mot magique','Je viens de comprendre que quand je dis « encore », il se passe un truc.',['Encore une histoire','Maman a lu trois fois le même livre. La quatrième, je tournais les pages avant elle.',{rep:3,'@8':4}],['Encore une chanson','J’ai transformé ma cuillère en micro. Les voisins connaissent le refrain.',{charm:5},'micro']],
 ['Premier jour de classe','Nina pleure derrière son cartable. Mon ourson dépasse du mien.',['Lui prêter mon ours','Nina lui a donné un nom. Depuis, Caramel fait une semaine chez chacun de nous.',{'@6':15,rep:3},'ours'],['Proposer de dessiner','On a colorié nos mains au feutre pour faire des empreintes. Ça part mal au savon.',{'@6':8,joy:5}]],
 ['La fête de l’école','Il reste deux rôles dans le spectacle. Un arbre qui danse ou le vent qui fait tomber toutes les feuilles.',['Danser avec les arbres','Ma branche en carton est tombée. J’ai improvisé un solo.',{charm:5,joy:2}],['Faire le bruit du vent','Ma tempête a décoiffé le premier rang. Les parents ont applaudi.',{rep:4,charm:2}]],
 ['Une cabane à deux','Sam a une couverture et zéro plan. Moi, j’ai quatre chaises.',['Construire un studio','Notre première émission a duré onze secondes. Le toit a lâché au générique.',{'@7':9,charm:4},'studio'],['En faire un refuge','On a invité Nina et partagé le goûter dans la cabane.',{'@6':7,'@7':8,joy:4}]],
 ['La photo de classe','Le photographe nous demande de faire sérieux. Sam gonfle déjà les joues.',['Faire la même tête','Même la maîtresse a craqué. On a gardé la photo ratée.',{charm:3,'@7':6,rep:-2}],['Sauver la photo','J’ai chuchoté « les parents paient pour ça ». On a tenu deux secondes.',{rep:4,'@7':2}]],
 ['La pièce rare','J’ai trouvé deux euros près du préau. Nina cherche justement de quoi payer sa sortie.',['Les lui rendre','Nina a tenu à partager le goûter du car avec moi.',{rep:5,'@6':8}],['Garder les deux euros','Ma tirelire fait du bruit. Nina me parle moins.',{money:2,'@6':-6,rep:-2}]],
 ['La télé du salon','Il y a un concours de chant à la télé. La télécommande fait un micro parfait.',['Présenter la finale','J’ai annoncé la victoire du chat. Il a quitté le plateau sans un mot.',{charm:5,joy:4},'micro'],['Compter les votes','J’ai refait le classement sur un cahier. Papa avait voté trois fois.',{rep:4,'@9':5},'votes']],
 ['La cour de récré','On choisit les équipes pour le tournoi. Sam reste tout seul.',['Le prendre avec moi','Sam a arrêté le dernier tir avec son cartable. On en parle encore.',{'@7':11,rep:3}],['Commenter le match','Mes commentaires ont attiré plus de monde que le match.',{charm:6,'@7':-5}]],
 ['Le journal de l’école','La directrice accepte de répondre à une seule question au micro.',['Parler des frites à la cantine','On aura des frites jeudi. On me demande déjà de me présenter aux élections.',{rep:5,charm:3}],['Demander son pire souvenir','Elle a avoué avoir redoublé. La classe a écouté sans faire un bruit.',{charm:4,rep:2},'interview']],
 ['La rentrée au collège','Nina n’est plus dans ma classe. À midi, une table me fait signe pendant qu’elle attend à la porte.',['L’inviter à la table','Nina a raconté ma pire honte en maternelle. On a gagné quatre potes.',{'@6':8,charm:3}],['Rester en tête à tête','On a dessiné le plan du collège sur une serviette pour arrêter de se perdre.',{'@6':12,joy:5}]],
 ['Le spectacle du collège','Le présentateur a perdu sa voix la veille de la première.',['Prendre le micro','J’ai tenu toute la soirée avec trois fiches et beaucoup de culot.',{charm:7,power:-6},'micro'],['Diriger la régie','J’ai coupé la musique pile au bon moment. Toute la salle a éclaté de rire.',{rep:6,power:-3},'regie']],
 ['Le vocal qui tourne','Quelqu’un a enregistré Sam en train de chanter faux. Le groupe de classe me réclame le fichier.',['Supprimer le vocal','Je l’ai effacé devant Sam. Il m’a confié le vrai morceau le lendemain.',{'@7':12,rep:5},'loyal'],['Enregistrer un duo avec son accord','On a assumé le dernier refrain ensemble. Les autres ont réclamé une suite.',{'@7':6,charm:5}]],
 ['Une minute pour convaincre','On a soixante secondes pour proposer une émission à la fête du collège.',['Un jeu de stratégie','J’ai imaginé un vote secret. Le prof de maths a éliminé le principal.',{rep:5,charm:2},'votes'],['Des interviews surprises','J’ai découvert que le surveillant faisait du stand-up le week-end.',{charm:6},'interview']],
 ['Premier projet au lycée','Le club vidéo cherche une équipe. Nina propose de jouer deux ex qui se retrouvent dans un ascenseur.',['Tourner le sketch ensemble','On a joué les retrouvailles dans un placard. Nina a gardé le montage.',{'@6':9,charm:5},'sketch'],['Monter la bande-annonce','J’ai réussi à transformer une porte coincée en thriller.',{rep:5,power:-4},'regie']],
 ['Une soirée pour aider','Le club de sport organise une tombola. Il manque quelqu’un pour animer et quelqu’un pour installer le matériel.',['Improviser sur scène','J’ai vendu le dernier carnet en imitant le coach. Il a acheté deux tickets.',{charm:5,rep:3},'micro'],['Préparer la salle','J’ai aidé à installer les enceintes. Le club m’a payé la prestation.',{money:90,rep:4},'regie']],
 ['La vidéo de fin d’année','Sam pose son téléphone sur un banc. « Fais comme si on te demandait pourquoi toi, et pas les autres. »',['Tout miser sur la vanne','On a gardé la première prise. Les quinze suivantes étaient moins drôles.',{charm:6,'@7':5},'vanne'],['Montrer ce que je sais organiser','J’ai raconté nos tournages en montrant les ratés. Même Sam y croit.',{rep:5,'@7':6},'dossier']]
];
function yearStory(){
 const n=age(),[t,body,...options]=memories[n];let intro='';
 if(n===2&&L.flags.includes('rire'))intro='Ma famille me repasse la vidéo de mon fou rire. ';
 if(n===4&&L.flags.includes('ours'))intro='Nina a installé Caramel au premier rang. ';
 if(n===8&&L.flags.includes('studio'))intro='Sam veut reconstruire notre cabane. ';
 if(n===12&&L.flags.includes('micro'))intro='Cette fois, le micro est un vrai. ';
 if(n===14&&L.flags.includes('interview'))intro='La directrice de mon ancienne école a fait tourner mon interview. ';
 if(n===15&&L.flags.includes('loyal'))intro='Sam nous confie sa chanson pour le générique. ';
 if(n===17&&L.flags.includes('regie'))intro='J’ai déjà quelques montages à montrer. ';
 return [t,intro+body,...options]
}
function birthday(i){
 if(!young())return;
 const [,,...opts]=yearStory(),o=opts[i];if(!o)return;
 schoolYear();
 record(o[1],change(o[2]),'event');if(o[3])L.flags.push(o[3]);
 L.m+=12-L.m%12;L.used=[];let n=age();
 applyPending();pathMonth();entourageMonth();
 const gift=Math.round((n>=15?60:n>=11?35:n>=6?15:0)*[.6,1,1.8][dataD().family]);
 const newStage={3:'Je rentre en maternelle et je rencontre Nina.',5:'Sam rejoint notre petite bande.',6:'Direction la grande école. Ma tirelire commence à se remplir.',11:'J’entre au collège.',15:'Premier jour au lycée.'};
 const delta=change({power:18,money:gift,joy:-2});
 delta.push(...grow(10+(n%10),2),...grow(n>10?70+(n%10):50+(n%10),2));
 if(n<18)record(newStage[n]||('Je fête '+(n===1?'mon premier anniversaire':'mes '+n+' ans')+'.'),delta,'cake');
 else {
  L.job=1;L.home=0;
  record('J’ai 18 ans ! Je commence à bosser dans un resto et je participe aux frais de la maison. Mes économies restent sur mon compte.',delta,'cake');
  const sketch=L.flags.includes('sketch'),ready=L.flags.includes('regie')||L.flags.includes('dossier'),loyal=L.contacts[7]>=80;
  record(sketch?'Nina m’a proposé de ressortir notre sketch du lycée. On le publie ensemble et une boîte de prod me contacte.':ready?'J’ai envoyé ma bande démo à une boîte de prod. On me propose de venir rencontrer l’équipe.':'J’ai publié ma vidéo de fin d’année. Un message de casting vient de tomber.',change({fans:(sketch?450:120)+(L.flags.includes('vanne')?100:0),rep:(ready?4:1)+(L.flags.includes('votes')?2:0)}),'career');
  if(loyal)record('Sam a partagé la vidéo avec toute notre ancienne promo.',change({fans:150}),'relation');
 }
 keep()
}
function kidTasks(tab){
 let n=age(),baby=n<3;
 if(tab==='family'){
 const options=[act(baby?'Faire un câlin à maman':'Cuisiner avec maman',baby?'Maman m’a bercé et mes yeux se sont fermés.':'Maman m’a laissé choisir le dessert.',{'@8':6,joy:4}),act(baby?'Jouer à coucou avec papa':'Sortir avec papa',baby?'À la sixième grimace, j’ai fini par rire.':'On a refait le monde sur le chemin du retour.',{'@9':6,power:4})];
 if(n>=3)options.push(act('Retrouver Nina','Nina et moi, on invente une langue secrète.',{'@6':7,joy:3}));
 if(n>=5)options.push(act('Passer du temps avec Sam','Sam a inventé un jeu dont les règles changent quand il perd.',{'@7':7,charm:2}));
 return options
 }
 if(tab==='learn')return baby?[act('Explorer les sons','Je tape sur une boîte en rythme. Papa accompagne à la casserole.',{charm:2,power:-4}),act('Reconnaître les voix','Je reconnais la voix de maman même derrière la porte.',{'@8':4,joy:3})]:[
 act(n<6?'Raconter une histoire':n<11?'Lire devant la classe':'Faire du théâtre',n<6?'Mon histoire de dragon a duré tout le goûter.':'Ma voix tremble un peu moins devant les autres.',{charm:3,power:-6}),
 act(n<6?'Partager mes crayons':'Aider un camarade','On a fini notre travail à deux.',{rep:3,power:-4}),
 ...(n<11?[]:[act('Rejoindre le club vidéo','J’ai appris à couper les silences au montage.',{charm:2,rep:2,power:-8})])];
 return [act(baby?'Faire une sieste':'Prendre du temps pour moi','Je reprends des forces.',{power:12,joy:2}),act(baby?'Attraper mon hochet':n<6?'Faire un dessin':'Pratiquer un sport',baby?'J’ai enfin attrapé ce truc qui fait du bruit !':n<6?'Mon dessin est sur le frigo.':'J’ai couru au parc.',{power:-6,joy:6}),
 ...(n<6?[]:[act('Offrir un goûter','On a partagé mes économies en parts de gâteau.',{money:-5,'@6':4,'@7':4,joy:3})])]
}
function childPortrait(v,cls=''){
 const n=v.startAge+Math.floor(v.m/12);
 if(n>=18)return face(v.face,cls);
 const idx=n<3?[0,1,2,1,0,2,3,3,0,0,2,1,0,0,0,0][v.face]:4+[0,1,2,3,4,5,6,7,8,9,10,11,8,9,8,4][v.face];
 return face(idx,cls+' kid3d')
}
function kidPanel(){
 if(!age())return journalLink('year',L.m===0?'Mon premier souvenir · 1 an':'Mon premier anniversaire');
 return '<section class="notice"><b class="rubric">'+phase(age())+'</b><h2>'+yearStory()[0]+'</h2>'+sub(yearStory()[1])+action('year','Choix de fin d’année','event')+'</section>'
}
function yearPopup(){
 let [t,desc,...choices]=yearStory();
 popup(t,sub(yearsText(age())+' · '+phase(age()))+'<p>'+desc+'</p>'+choices.map(([label],i)=>menu('birthday-'+i,label)).join('')+sub('Ce choix te fait avancer directement à ton prochain anniversaire. Ferme pour continuer mois par mois.'),'cake')
}
function kidClick(a,i){
 switch(a){
 case 'year':return yearPopup();
 case 'month':if(L.m%12===11)return yearPopup();kidMonth();return closeDraw();
 case 'birthday':birthday(i);closeDraw();if(!young())popup('18 ans · Premier casting',sub('Tu peux désormais participer à une émission, venir en guest ou passer en régie. Ta première vidéo est en ligne. Découvre aussi le mode adulte facultatif dans Mes vies.')+'<div class="payout">'+I('money',24)+euro(L.money)+' · '+fr(L.fans)+' abonnés</div>'+action('roles','Voir les castings','career')+button('close','Continuer ma vie','secondary'),'career');return;
 case 'calendar':case 'growth':return popup('Mes étapes',activitySummary()+sub('Tu peux passer les mois restants avec le choix de fin d’année.')+[0,3,6,11,15,18].map(n=>'<p>'+I(age()>=n?'check':'calendar')+' <b>'+yearsText(n)+'</b> · '+(n===18?'Castings, réseaux et emploi':phase(n))+'</p>').join('')+action('year','Anniversaire suivant','cake'),'calendar');
 case 'pocket':return popup("Ma tirelire",'<div class="payout">'+I('money',24)+euro(L.money)+'</div>'+sub("Tes proches prennent en charge tes dépenses. Dès 6 ans, tu reçois de l’argent à ton anniversaire. Tu garderas tes économies à 18 ans."),'money');
 case 'family':case 'learn':case 'fun':{
  choices=kidTasks(a);let family=a==='family';
  let intro=family?[8,9,...(age()>=3?[6]:[]),...(age()>=5?[7]:[])].map(j=>'<div class="childTie"><b>'+people[j][0]+'</b>'+bar(L.contacts[j],'rep')+'<b>'+L.contacts[j]+'</b></div>').join(''):'';
  if(a==='learn'&&age()>=6)intro=menu('school','Mon bulletin','book','Moyenne · '+gradeAverage(marks()).toLocaleString('fr-FR')+'/20 · Réviser');
  popup(family?'Mes proches':a==='learn'?(age()<3?'Éveil':'École'):'Loisirs',intro+sub(activityHint)+taskRows(choices,'kidtask')+action('year','Anniversaire suivant','cake'),family?'relation':a==='learn'?'book':'hobby');return
 }
 case 'kidtask':if(choices[i]&&!reason(choices[i]))doAction(choices[i]);return closeDraw()
 }
}
const kidMonths=[
 ['Je reconnais la voix de maman.','Papa fait danser mon doudou.','Je retourne la tête au moindre bruit.','Mon rire fait rire tout le salon.','J’ai découvert mes pieds. Grande journée.','Je tape sur ma tablette de chaise haute.','J’ai vidé un panier de chaussettes.','Je fais tomber ma cuillère pour la quatrième fois.','Je me déplace plus vite que prévu.','Je dis au revoir de la main.','J’essaie de me lever en tenant le canapé.'],
 ['Je refais la déco au crayon.','On apprend à compter les marches.','Je découvre les flaques.','Papa cherche sa télécommande. Je sais où elle est.','Je collectionne les cailloux.','Une chanson tourne en boucle dans la voiture.','Je refuse de quitter le parc.','J’apprends à mettre mes chaussures.','J’essaie de dessiner notre famille.','Je goûte un fruit inconnu.','Je choisis le gâteau de mon anniversaire.'],
 ['On a changé de place en classe.','On invente un jeu à la récré.','Je raconte une histoire devant ma classe.','Je prépare un spectacle.','La maîtresse adore mon dessin.','Je cours sous les jets d’eau.','Mes parents ressortent les albums de famille.','C’est la rentrée. Nouveau cartable.','On prend la photo de classe.','La pluie a réveillé toute la maison.','Je prépare un cadeau en cachette.'],
 ['Je joue dans la cour après les cours.','Je révise avec Nina.','Notre exposé se transforme en spectacle.','Sam invente un tournoi de foot.','Je choisis un livre à la bibliothèque.','On répète pour la fête de l’école.','J’organise une chasse au trésor.','On échange nos souvenirs de vacances.','Je rejoins un jeu à la récré.','Je négocie une sortie avec mes parents.','Sam m’aide à décorer le salon.'],
 ['Notre groupe de classe débat du voyage scolaire.','On monte un projet à trois.','Le prof me demande de passer au tableau.','Je trouve un nouveau morceau à écouter.','On tourne une vidéo avec Sam.','Les résultats de fin d’année arrivent.','Nina me fait découvrir une série.','Je compare les emplois du temps.','On s’inscrit à un club.','Je prépare une présentation.','Ma famille ressort mes vidéos de bébé.']
];
function kidMonth(){
 if(!young()||L.m%12===11)return;
 const a=age(),phaseId=a===0?0:a<3?1:a<6?2:a<11?3:4;
 const month=L.m%12,story=kidMonths[phaseId][month];
 L.m++;L.used=[];
 applyPending();pathMonth();entourageMonth();
 const delta=change({power:14,joy:month%3===0?1:0});
 if(month%3===1)delta.push(...grow(10+(month+a)%10,1));
 if(a>=6&&month===5){
  const n=gradeAverage(marks()).toLocaleString('fr-FR');
  record(story+' Ma moyenne est de '+n+'/20.',delta,'book')
 }else record(story,delta,'book');
 keep()
}
