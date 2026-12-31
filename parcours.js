"use strict";
// Un parcours conserve ses embranchements et ses acquis après chaque changement d’âge.
// Les deux routes ont des effets différents. Les phrases de retour sont jouées au chapitre suivant.
const paths=[
 ['La boîte à bruits',0,2,7,14,'Oreille musicale',0,0,
 ['Papa a laissé trois boîtes sur le tapis. La plus petite fait un bruit dingue.','Taper en rythme','Papa tape la réponse sur le parquet.','Secouer les trois','Le chat file sous le lit. Je viens de découvrir le solo de batterie.'],
 ['Maman cache une clochette sous une couverture.','Suivre le son','Je soulève le bon coin. Maman a l’air encore plus surpris que moi.','Me cacher dessous','Maman soulève la couverture. Je lui colle la clochette sur le nez.'],
 ['Tout le monde est à table. La boîte fait le tour de la famille.','Faire un duo avec papa','On nous a enregistrés. On entend surtout les rires.','Faire durer le silence','J’attends que tout le monde se taise. Un petit coup et la table explose de rire.']],
 ['Mon coin secret',0,2,11,44,'Mémoire des lieux',0,0,
 ['Mon doudou disparaît derrière le canapé. Une oreille dépasse.','Tirer doucement','Je récupère une chaussette et mon doudou.','Passer la tête','Il y a tout un monde de miettes là-dessous.'],
 ['Papa empile des coussins devant ma cachette.','Construire une entrée','Je laisse juste la place pour ramper.','Faire tomber la tour','Les coussins sur papa, c’est beaucoup plus drôle.'],
 ['On démonte le canapé pour le nettoyer. Mon royaume est à découvert.','Rapporter mes trésors','Je retrouve le hochet que tout le monde cherchait.','Inviter maman','On reste dix minutes sous le plaid à écouter la pluie.']],
 ['La ville en carton',3,5,18,57,'Sens du décor',0,0,
 ['Nina pose une boîte à chaussures sur la table. « Ça, c’est ma maison. »','Tracer les rues','On a utilisé toutes les règles de la classe.','Construire une piscine','On a vidé les confettis bleus dans une boîte.'],
 ['Il manque de la place pour la gare. Nina refuse de bouger sa maison.','Faire un pont','On peut maintenant aller chez Nina en train.','Mettre des roues à la maison','La maison roule. Nina aussi, par terre, de rire.'],
 ['La classe doit présenter la maquette. La pluie fait gondoler le toit.','Réparer avec les copains','Le toit tient grâce à treize doigts et un bout de scotch.','Inventer une tempête','La maîtresse a joué les secours en faisant la sirène.']],
 ['Le cirque du salon',3,5,6,37,'Goût de la piste',0,0,
 ['Il faut passer sur une ligne de scotch sans toucher le tapis.','M’entraîner pieds nus','Je peux faire trois pas sans regarder mes pieds.','Jouer la chute','Maman en redemande. Je tombe cinq fois de suite.'],
 ['Le voisin se plaint du bruit. Le spectacle est compromis.','Créer un mime','Je tire une corde invisible. Papa vient m’aider.','Faire de lui le jury','Le voisin sort une pancarte avec un énorme dix.'],
 ['Le rideau se coince au premier salut.','Passer sous le rideau','J’arrive à genoux. Tout le monde se met à ma hauteur.','Faire parler le rideau','Le rideau est devenu la vedette du salon.']],
 ['La radio de la cour',6,10,54,108,'Première interview',0,0,
 ['Nina a un vieux dictaphone. Sam veut commenter la récré comme une finale.','Écrire un conducteur','Nina a calé une interview entre deux matchs de billes.','Ouvrir le micro à Sam','Sam a passé six minutes à imiter la sonnerie.'],
 ['Le directeur accepte une question. Les copains veulent savoir pourquoi les buts ont disparu.','Apporter les photos du terrain','Le directeur a promis des filets neufs.','Lancer un débat en récré','Même les CM2 ont défendu les petits.'],
 ['Une autre classe veut reprendre notre émission.','Former la relève','Le premier épisode sans nous me rend bizarrement fier.','Faire un direct dans la cour','On a eu trente auditeurs et deux pigeons.']],
 ['Le tournoi du quartier',6,10,112,57,'Esprit collectif',0,0,
 ['Personne ne veut prendre les cages. Le père de Sam attend avec son sifflet.','Enfiler les gants','La première frappe finit dans mon goûter. La deuxième, dans mes mains.','Organiser une rotation','Quatre gardiens, et pour une fois personne sur le banc.'],
 ['Nina se fait chambrer après un penalty raté.','Répéter les tirs avec elle','Elle vise le même angle vingt fois de suite.','Lui filer le brassard','Nina refait toute la compo sur un carton de pizza.'],
 ['Dernière minute. Sam crie devant le but.','Chercher la passe','Sam marque avec le genou. Il jure que c’était voulu.','Tenter le lob','Le ballon tape la barre. Nina a suivi et pousse au fond.']],
 ['L’atelier des inventions',6,10,10,14,'Prix des sciences',0,0,
 ['Le concours de sciences interdit les piles. Il nous faut une voiture.','Monter une voile','On a testé la voiture devant le ventilateur de la classe.','Essayer un ballon gonflé','La voiture tourne en rond et finit sous une étagère.'],
 ['Le prototype part à gauche. Sam veut lui donner un nom de fusée.','Recentrer les roues','La fusée tient enfin la ligne droite.','Construire un circuit courbe','On présente maintenant un manège miniature.'],
 ['Le jury nous demande à quoi ça sert.','Montrer les essais ratés','La prof veut garder notre carnet de bord.','Faire participer les parents','Mon père a couru après la voiture dans tout le préau.']],
 ['Le conseil des élèves',11,17,53,97,'Délégué de classe',0,0,
 ['La cour reste fermée entre midi et deux. Tout le monde râle, personne ne se présente.','Faire signer une pétition','On arrive avec quinze signatures et un dessin de mouton.','Prendre la parole en classe','La prof nous laisse cinq minutes. Il en faut deux pour calmer Sam.'],
 ['La direction demande qui va ranger après la pause.','Établir un roulement','Pour une fois les volontaires viennent de trois classes différentes.','Défier les autres classes','La classe la plus propre choisit le prochain tournoi.'],
 ['Le conseil veut un bilan devant les parents.','Présenter nos chiffres','Même le principal garde une copie de notre tableau.','Laisser parler les plus timides','La salle applaudit quand Nina prend enfin le micro.']],
 ['Le court métrage',11,17,81,104,'Bande démo',0,0,
 ['Le festival du bahut accepte les films de trois minutes. On n’a qu’une cage d’escalier.','Écrire un plan séquence','Chaque étage devient une année de notre vie.','Improviser avec Nina','Le voisin qui rentre des courses nous offre la meilleure réplique.'],
 ['Un sac en plastique couvre le son de la scène finale.','Refaire les voix en classe','Sam arrive à reproduire le bruit exact de la porte.','Passer au cinéma muet','On dessine les répliques sur des feuilles de maths.'],
 ['Le projecteur s’éteint avant le générique.','Présenter les coulisses','Les ratés font plus rire que le film.','Rejouer la fin en direct','Debout sur une chaise, Nina salue le public.']],
 ['La salle de boxe',11,17,111,45,'Licence de club',0,0,
 ['Au premier cours, le coach voit mes gants neufs et me tend une corde.','Tenir le rythme','Mes mollets me rappellent la séance dans les escaliers.','Observer les déplacements','Je découvre qu’on peut gagner du terrain en reculant.'],
 ['Mon binôme arrive en retard depuis deux semaines.','Adapter nos horaires','Son petit frère vient regarder la séance après l’école.','Répéter avec le groupe','Trois partenaires et trois façons de lire une feinte.'],
 ['Le club demande une démonstration pour les portes ouvertes.','Faire un exercice en duo','On finit ensemble sur le dernier bip.','Animer l’échauffement','Le coach me confie le prochain groupe de débutants.']],
 ['Le premier job d’été',15,17,92,96,'Expérience en vente',180,0,
 ['La boulangerie cherche du renfort. À six heures, la file atteint déjà la rue.','Préparer les commandes','J’ai rangé les sacs par prénom avant le premier café.','Passer en caisse','Je connais les habitués par leur viennoiserie.'],
 ['Un client veut quarante sandwichs pour midi. Il est onze heures vingt.','Répartir le boulot','On finit avec trois minutes d’avance.','Négocier un second retrait','Le client repart en deux fois et apporte un jeu de caisses.'],
 ['La patronne me demande ce qu’on pourrait améliorer.','Montrer mon carnet de ruptures','Les derniers arrivés ont enfin du pain aux noix.','Proposer un goûter du quartier','Les plateaux reviennent vides. Je touche ma première enveloppe.']],
 ['BTS MCO en alternance',18,99,94,92,'Diplôme de commerce',650,120,
 ['Premier rush à la caisse. Ta tutrice te demande pourquoi les clients abandonnent leur commande.','Chronométrer les files','Le vrai bouchon, c’est le retrait des boissons.','Questionner les habitués','Trois clients sur cinq ne trouvent pas le menu enfant.'],
 ['Ton équipe doit tester une opération commerciale pendant une semaine.','Revoir le parcours client','La file avance et on sert les cafés encore chauds.','Briefer sur la vente complémentaire','Tout le monde propose le dessert du jour. On tombe en rupture à 14 h.'],
 ['À l’oral, le jury te coupe. « Et ça rapporte combien, votre idée ? »','Sortir le tableau de marge','J’ai expliqué pourquoi le panier moyen seul pouvait nous tromper.','Raconter le rush du samedi','J’ai rejoué la vente devant le jury. Une examinatrice a demandé la carte.']],
 ['Premier combat de MMA',18,99,110,25,'Combat amateur',420,450,
 ['Six semaines avant le gala. On te propose un adversaire qui avance tout le temps.','Bosser la lutte au grillage','Au bout de dix reprises, je sais enfin sortir du coin.','Répéter les contres','Mon coach pose les pattes d’ours. « Là, tu commences à lire. »'],
 ['La salle du gala est pleine. Ton adversaire change de garde à l’échauffement.','Revoir les images avec le coach','Il change surtout quand il fatigue. On garde le plan.','Couper mon téléphone','J’entends la salle chanter mon prénom à travers le mur.'],
 ['Dernière reprise. Ton coin pense que les juges sont partagés.','Tenir le centre et contrôler','Je finis debout, le regard fixé sur la table des juges.','Accélérer sur la fin','Le public se lève. Au gong, on se serre dans les bras.']],
 ['Du texte à la scène',18,99,101,107,'Premier EP',350,850,
 ['Le studio te laisse deux heures. Il reste à choisir le premier titre.','Enregistrer le texte le plus personnel','Je garde la prise où ma voix se casse.','Passer le refrain à Sam','Sam arrive avec une idée que personne n’avait osé proposer.'],
 ['Un extrait fuite avec le mauvais mix. On entend les voisins en fond.','Publier la bonne prise','Les commentaires comparent les deux versions mot à mot.','Garder les bruits de la rue','La fenêtre ouverte devient le fil rouge du disque.'],
 ['La première partie saute. Tu dois tenir vingt minutes de plus.','Raconter les histoires des morceaux','Un gars au premier rang connaît déjà la fin.','Inviter les artistes du coin','La scène est pleine et le patron nous réclame les noms.']],
 ['Face caméra',18,99,103,104,'Premier rôle',800,510,
 ['Un casting de série cherche quelqu’un pour une scène de rupture, sans dialogue.','Préparer une intention par geste','Je plie son pull sans jamais lever les yeux.','Improviser avec une tasse','Le réalisateur me demande de refaire exactement le même silence.'],
 ['La réplique de ton partenaire change au dernier moment.','Demander une répétition','On trouve une pause qui fait respirer la scène.','Garder ma première réaction','Le réal vient me montrer la prise sur son écran.'],
 ['Le festival veut une anecdote de plateau.','Mettre en avant ma doublure','On finit à deux devant les photographes.','Rejouer la scène en comédie','Le public explose quand je sors la tasse de ma poche.']],
 ['Ma chaîne vidéo',18,99,80,85,'Chaîne partenaire',490,1250,
 ['À la sortie de la salle, un abonné te reproche tes vidéos trop lisses.','Filmer une semaine de galères','Le passage où je rate le dernier bus devient un mème.','L’inviter à choisir le prochain sujet','Il veut voir comment on gagne de l’argent avec une caméra.'],
 ['Une marque veut un épisode entier pour elle.','Négocier une coupure annoncée','La pub fait vingt secondes. La marque accepte après trois appels.','Tester son produit en direct','Le produit tombe en panne. La marque en renvoie deux.'],
 ['Ton épisode décolle à minuit. Les abonnés réclament la suite.','Préparer une série','Mon calendrier de tournage est complet pour deux mois.','Faire un direct surprise','Sam répond aux questions pendant que je lis les messages.']],
 ['Mon agence de talents',18,99,90,98,'Carte d’agent',970,370,
 ['Un talent veut te confier son premier contrat. On lui promet de la visibilité pour seul salaire.','Négocier un minimum garanti','La première facture tient en deux lignes. Elle est payée.','Demander une part des recettes','Le diffuseur ouvre ses chiffres. La petite ligne en bas change tout.'],
 ['Deux marques concurrentes veulent le même visage.','Limiter l’exclusivité dans le temps','Les deux campagnes sortent à trois mois d’écart.','Proposer un deuxième talent','On tourne deux campagnes et personne ne change de camp.'],
 ['Un animateur tente de court-circuiter ton agence.','Présenter le contrat signé','Le producteur rappelle dans l’heure. On reprend la discussion à trois.','Faire parler le talent','Son premier mot est « nous ». J’encadre le contrat.']],
 ['Le pilote de ma télé-réalité',18,99,95,79,'Pilote vendu',1450,900,
 ['La chaîne te laisse une seule journée pour tourner un pilote dans un hôtel vide.','Écrire une mécanique de votes','Les chambres changent de propriétaire à chaque vote.','Caster des binômes qui se connaissent','Deux sœurs se disputent déjà la suite avant le premier clap.'],
 ['Un micro capte une confidence que personne ne devait entendre.','Écarter la prise','Le monteur trouve une autre façon d’expliquer le départ.','Demander une interview volontaire','La personne choisit ses mots et demande une deuxième prise.'],
 ['La chaîne veut couper douze minutes de ton épisode préféré.','Monter une version courte','Le directeur demande aussitôt la suite.','Défendre deux épisodes','On coupe en plein vote. La chaîne teste deux soirées.']],
 ['Mon food truck',18,99,118,91,'Cuisine mobile',900,270,
 ['Un marché de nuit te propose le dernier emplacement. Il est derrière les toilettes.','Miser sur une carte courte','Trois plats. Aucun client ne cherche son choix plus de dix secondes.','Faire goûter dans la file','Les premiers clients indiquent le chemin aux suivants.'],
 ['La plancha tombe en panne à 20 h. Il reste la moitié du service.','Partager la cuisine du voisin','Je lui envoie mes clients pour le dessert.','Passer au menu froid','La recette improvisée finit sur l’ardoise du lendemain.'],
 ['La ville t’offre un emplacement fixe à l’année.','Revoir mes coûts avant de signer','Le loyer laisse assez pour embaucher le samedi.','Proposer une tournée des quartiers','Le camion change de place. Les habitués nous suivent à vélo.']],
 ['La marque de fringues',18,99,32,93,'Première collection',1100,680,
 ['Un atelier accepte un prototype. Tu as de quoi faire un seul modèle.','Travailler la coupe','La couturière a repris les épaules quatre fois.','Faire dessiner les abonnés','Le croquis gagnant a été envoyé depuis un arrêt de bus.'],
 ['Le fournisseur décale la livraison juste avant la vente.','Ouvrir des précommandes datées','Je connais chaque taille avant de lancer la fabrication.','Monter une boutique éphémère','Les clients essayent la pièce unique et laissent leur adresse.'],
 ['Un revendeur demande ton stock entier avec une grosse remise.','Garder ma vente directe','Je passe le dimanche à écrire des mots dans les colis.','Négocier une vitrine dédiée','Mon nom se retrouve sur la devanture du centre-ville.']],
 ['Le micro du dimanche',18,99,108,109,'Carte de chroniqueur',720,620,
 ['Un ancien candidat accepte enfin une interview. Il ne veut pas parler de son ex.','Enquêter sur son retour au boulot','La séquence sur son premier lundi au bureau fait réagir.','Le laisser mener le début','Il ouvre l’émission avec une question sur mon propre salaire.'],
 ['Un auditeur contredit ton invité en direct.','Vérifier pendant la pause','La date était fausse. On corrige tous les deux à l’antenne.','Faire dialoguer les deux','L’auditeur reconnaît sa voix. Ils ont bossé ensemble.'],
 ['La rédaction veut ta propre rubrique.','Proposer une enquête mensuelle','Mon premier sujet tient dans un classeur de factures.','Proposer une ligne ouverte','Le standard reçoit son premier appel avant le générique.']]
];
const pathData=()=>L.journey??={records:{},work:{},ventures:{},children:[],mail:[],answered:[],npc:{}};
const progressOf=i=>pathData().records[i]||{choices:[],prep:0,ready:0,score:0};
const hasPath=i=>!!progressOf(i).done;
const pathOpen=i=>!!paths[i]&&age()>=paths[i][1]&&age()<=paths[i][2]&&!hasPath(i)&&!L.closed;
const routeIcons=['book','team','star','clap','money','career'];
const pathIcons=[0,0,1,2,3,2,0,1,3,2,4,0,2,3,3,5,1,5,4,4,5];
const pathTitle=i=>paths[i][0];
const visiblePaths=()=>paths.map((_,i)=>i).filter(pathOpen).sort((a,b)=>progressOf(b).choices.length-progressOf(a).choices.length);
const pathBonus=i=>hasPath(i)?(progressOf(i).distinction?6:3):0;
const mentors=[[],[],[1],[0],[0],[3],[1],[4],[4],[5],[6],[7,10],[9,5],[4,0],[8,3],[8,4],[7,10],[8,7],[6,10],[10,2],[4,7]];
const prior=i=>mentors[i].reduce((n,j)=>n+pathBonus(j),0)+(i===11&&(pathData().school?.reports.at(-1)?.mean||0)>=10?5:0);
function pathHub(){
 const done=paths.map((_,i)=>i).filter(hasPath);
 const list=visiblePaths();
 const ready=list.filter(i=>progressOf(i).ready<=L.m);
 let html='<div class="vBanner"><b>'+phase(age())+' · '+yearsText(age())+'</b><p>'+ready.length+' parcours disponibles · '+done.length+' terminés</p></div>'+
 sub('Avance sur plusieurs projets à la fois. Chaque décision ouvre la suite un mois plus tard. Termine les projets d’enfance avant de dépasser l’âge indiqué.');
 if(!young())html+=menu('business','Mes entreprises','money',businessLine())+menu('work','Ma carrière professionnelle','career',workLine());
 html+='<h3>Mes projets</h3>';
 for(const i of list){
  const r=progressOf(i),p=paths[i],n=r.choices.length;
  html+=menu('path-'+i,p[0],routeIcons[pathIcons[i]],(r.ready>L.m?'Suite en '+dateAt(r.ready):n?'Étape '+(n+1)+' sur 3':traitName(p[3])+' · '+traitName(p[4]))+(young()?' · Jusqu’à '+p[2]+' ans':'')+bar(n*100/3,'mind'));
 }
 if(!list.length)html+=sub('Tous les projets de cette période sont terminés.');
 if(done.length)html+='<h3>Mes souvenirs et titres</h3>'+done.reverse().map(i=>menu('path-'+i,paths[i][5],progressOf(i).distinction?'crown':'check',pathTitle(i)+' · '+dateAt(progressOf(i).done-1))).join('');
 popup('Mes projets',html,'flag')
}
function prepareTask(i){
 const p=paths[i],r=progressOf(i);
 const a=act('Préparer · '+p[0],'Je prends du temps pour mon projet « '+p[0]+' ». Je progresse en '+traitName(p[3]).toLowerCase()+'.',{power:-5});
 a.train=p[3];
 if(!pathOpen(i)||r.prep>=3)a.lock='Préparation terminée';
 return a
}
function pathCard(i){
 const p=paths[i],r=progressOf(i),n=r.choices.length;
 if(!p||(!pathOpen(i)&&!hasPath(i)))return;
 let html='<div class="vBanner"><b>'+(r.done?p[5]:'Étape '+(n+1)+' sur 3')+'</b>'+bar(n*100/3,'rep')+'</div>';
 if(r.done){
  html+=sub(r.summary);
  r.choices.forEach((v,k)=>html+='<div class="log"><b>'+p[8+k][1+2*v]+'</b><p>'+p[8+k][2+2*v]+'</p></div>');
  return popup(p[0],html,'crown','projects')
 }
 if(n)html+='<div class="bubble">'+p[7+n][2+2*r.choices[n-1]]+'</div>';
 const [q,a,,b]=p[8+n];
 const bonus=mentors[i].filter(hasPath).map(j=>paths[j][5]);
 if(i===11&&(pathData().school?.reports.at(-1)?.mean||0)>=10)bonus.push('Bulletin scolaire');
 if(bonus.length)html+=sub('Coup de pouce · '+bonus.join(', '));
 const reward=jobUnlocks.indexOf(i),biz=businesses.find(b=>b[1]===i);
 html+=sub('À la clé · '+p[5]+(reward>=0?' · Métier de '+jobs[reward][0].toLowerCase():'')+(biz?' · '+biz[0]:''));
 if(r.ready>L.m)html+='<h3>La suite en '+dateAt(r.ready)+'</h3>'+sub('Tu peux déjà préparer la prochaine étape.');
 else html+='<h3>'+q+'</h3>'+[a,b].map((s,j)=>menu('route-'+(i*10+j),s,null,traitName(p[3+j])+' · '+skill(p[3+j])+'/100')).join('');
 const task=prepareTask(i);
 html+='<h3>Préparation facultative</h3>'+sub('Chaque séance améliore ton résultat. '+r.prep+'/3 pour cette étape.')+activityButton('rehearse-'+i,task.title,'−5 énergie · '+traitName(p[3]),reason(task));
 popup(p[0],html,'flag','projects')
}
function rehearse(i){
 if(!pathOpen(i))return;
 const task=prepareTask(i),r=progressOf(i);
 if(reason(task))return;
 pathData().records[i]=r;r.prep++;doAction(task);draw();pathCard(i)
}
function decideRoute(code){
 const i=Math.floor(code/10),v=code%10;
 if(!pathOpen(i)||![0,1].includes(v))return;
 const p=paths[i],r=progressOf(i),n=r.choices.length;
 if(r.ready>L.m||n>=3)return;
 pathData().records[i]=r;
 const trait=p[3+v],chapter=p[8+n];
 r.score+=skill(trait)+r.prep*10;
 r.prep=0;r.choices.push(v);r.ready=L.m+1;
 const delta=[...grow(trait,5),...change(v?{joy:4,charm:2}:{rep:2,power:4})];
 record(p[0]+' · '+chapter[2+2*v],delta,'flag');
 if(n===2){
  r.done=L.m+1;
  const bold=r.choices.reduce((a,b)=>a+b,0)>=2;
  r.distinction=r.score/3+prior(i)>=55;
  const mult=r.distinction?1.5:1;
  const gain={joy:8,rep:bold?2:6,charm:bold?5:1,money:Math.round(p[6]*mult*(bold?1:1.35)),fans:Math.round(p[7]*mult*(bold?1.7:1))};
  r.summary=(i===12?(r.distinction?'Victoire aux points. ':'Défaite à la décision. '):r.distinction?'Mention spéciale du jury. ':'Projet terminé. ')+p[5]+' · '+(bold?'Audace':'Méthode')+(p[6]?' · '+euro(gain.money)+' · '+fr(gain.fans)+' abonnés':'');
  if(i<11)r.summary=(r.distinction?'Souvenir marquant · ':'Souvenir · ')+p[5]+(gain.money?' · '+euro(gain.money):'');
  record(r.summary,change(gain),'crown');
 }else{
  const actor=[8,9,6,8,7,6,9,6,6,9,8,9,7,7,6,7,4,4,8,6,7][i];
  const who=actor===4&&!L.known?7:actor;
  const effect=v?{['@'+who]:4,joy:2}:{['@'+who]:2,power:5};
  r.echo={at:L.m+1,text:people[who][0]+' me reparle de mon projet « '+p[0]+' ». '+(v?'On a ri en repensant à mon improvisation.':'On a pris le temps de préparer la suite.'),effect};
 }
 milestones();keep();draw();pathCard(i)
}
function pathMonth(){
 for(const [index,r] of Object.entries(pathData().records)){
  if(r.echo&&r.echo.at<=L.m){
   if(pathOpen(+index))record(r.echo.text,change(r.echo.effect),'flag');
   delete r.echo
  }
  if(age()>paths[index][2]&&!r.done&&!r.archived){
   r.archived=true;record('Je range mon projet « '+pathTitle(index)+' ». Je garde ce que j’ai appris.',[],'book')
  }
 }
}
// La progression appartient au métier et suit le personnage entre deux contrats.
const jobUnlocks=[-1,-1,-1,-1,-1,11,12,13,14,15,16,17,18,19,20];
jobs.push(['Manager de restaurant',1920,21],['Coach de MMA',1890,23],['Artiste en tournée',2100,24],['Comédien',2350,19],['Vidéaste',1900,16],['Agent de talents',2640,18],['Producteur exécutif',3500,26],['Chef de cuisine',2070,22],['Styliste',2200,16],['Journaliste TV',2510,21]);
function jobLock(i){
 if(!jobs[i])return 'Poste inconnu';
 const required=jobUnlocks[i];
 if(required>=0&&!hasPath(required))return 'Termine « '+pathTitle(required)+' »';
 if(jobs[i][3]>L.charm)return jobs[i][3]+' de charisme requis';
 return i===4&&!L.seasons.length?'Termine une saison':''
}
const workState=(i=L.job)=>pathData().work[i]??={months:0,xp:0,rank:0};
const rankTitles=['Début','Confirmé','Senior','Référence'];
const salary=(i=L.job)=>i===0&&universe().retired?universe().pension:Math.round(jobs[i][1]*(1+(pathData().work[i]?.rank||0)*.18));
const workLine=()=>(universe().retired?'Retraite':jobs[L.job][0])+' · '+euro(salary())+' / mois';
function workMonth(){
 if(!L.job)return;
 const w=workState();
 w.months++;w.xp+=L.power<15?1:2;
 if(w.rank<3&&w.xp>=(w.rank+1)*16){
  w.rank++;
  record('Promotion · '+jobs[L.job][0]+' · '+rankTitles[w.rank]+'. Mon salaire passe à '+euro(salary())+' par mois.',change({rep:4,joy:8}),'career')
 }
}
function workTasks(){
 if(!L.job)return [];
 const w=workState(),id=jobUnlocks[L.job];
 const skillId=id>=0?paths[id][3]:[0,92,81,109,108][L.job];
 return [['Former un collègue','On a inversé les rôles. Mon collègue a trouvé une astuce que je ne connaissais pas.',57,2,-9],['Prendre une mission difficile','J’ai mené le dossier jusqu’au bout. Mon responsable m’a confié la présentation.',skillId,3,-14],['Préparer mon entretien annuel','J’ai rassemblé des résultats concrets à montrer au prochain entretien.',90,1,-5]].map(([t,line,s,xp,power])=>{
  const task=act(t,line,{power},1,()=>{w.xp+=xp;return '+'+xp+' points de carrière.'});
  task.train=s;return task
 })
}
function workPage(){
 const w=workState();
 menuActions('Ma carrière','career','<div class="vBanner"><b>'+workLine()+'</b>'+(L.job?'<p>'+rankTitles[w.rank]+' · '+w.months+' mois dans ce métier</p>'+(w.rank===3?'Échelon maximal':bar(w.xp/((w.rank+1)*16)*100,'rep')+'<p>'+w.xp+' / '+(w.rank+1)*16+' points · Promotion en fin de mois</p>'):'')+'</div>'+
 menu('money','Changer de métier ou de logement','money','14 emplois · 4 logements')+menu('projects','Études et formations','book','Débloquer de nouveaux métiers')+menu('business','Gérer mes entreprises','money',businessLine()),workTasks(),'career')
}
const businesses=[
 ['Studio de création',15,850,180,460,85],['Agence de talents',16,1850,350,920,98],['Société de production',17,3200,670,1560,95],['Food truck',18,1250,280,610,118],['Marque de vêtements',19,1600,320,780,93]
];
const venture=i=>pathData().ventures[i];
const businessLine=()=>Object.keys(pathData().ventures).length+' / '+businesses.length+' en activité';
function businessHub(){
 popup('Mes entreprises',sub('Chaque fin de mois, la demande, ta compétence et la clientèle font varier tes ventes. Les charges tombent même si les ventes chutent. Les montants sont simulés.')+businesses.map(([title,p,cost],i)=>{
  const v=venture(i);
  return menu('firm-'+i,title,v?'check':'money',v?'Niveau '+v.lvl+' · Dernier résultat '+euro(v.last):!hasPath(p)?'Parcours requis · '+pathTitle(p):'Ouverture · '+euro(cost))
 }).join(''),'money','projects')
}
function businessPage(i){
 const [title,p,cost,fixed,base,k]=businesses[i],v=venture(i);
 if(!v)return popup(title,sub('Ouverture · '+euro(cost)+' · Charges mensuelles '+euro(fixed))+sub('Ventes de référence · '+euro(base)+' · '+traitName(k))+
 (!hasPath(p)?menu('path-'+p,'Suivre le parcours requis','flag',pathTitle(p)):menu('openfirm-'+i,'Ouvrir pour '+euro(cost),'money',L.money<cost?'Solde insuffisant':'Solde · '+euro(L.money),L.money<cost?'disabled':'')),'money','business');
 const tasks=[['Démarcher des clients',-9,0,5],['Acheter une campagne locale',-4,-75,10],['Améliorer mon offre',-12,-30,8]].map(([label,power,money,gain])=>act(label+' · '+title,'Je développe mon entreprise « '+title+' ».',{power,money},1,()=>{v.clients=clamp(v.clients+gain);return 'Fidélité · '+v.clients+'/100.'}));
 const next=cost*v.lvl;
 menuActions(title,'money','<div class="vBanner"><b>Niveau '+v.lvl+' · Trésorerie personnelle '+euro(L.money)+'</b><p>Résultat cumulé '+euro(v.total)+' · Dernier mois '+euro(v.last)+'</p>'+bar(v.clients,'rep')+'<p>Fidélité '+v.clients+'/100 · Charges '+euro(fixed*v.lvl)+'</p></div>'+
 (v.lvl<3?menu('expand-'+i,'Agrandir pour '+euro(next),'plus','Ventes et charges passent au niveau '+(v.lvl+1),L.money<next?'disabled':''):'')+menu('sellcheck-'+i,'Céder mon entreprise','money','Voir le prix de reprise'),tasks,'business')
}
function businessDecision(a,i){
 const [title,p,cost]=businesses[i],v=venture(i);
 let amount=0,line='';
 if(a==='openfirm'&&!v&&hasPath(p)&&L.money>=cost){
  pathData().ventures[i]={lvl:1,clients:25,last:0,total:0};amount=-cost;line='Je lance mon entreprise'
 }else if(a==='expand'&&v&&v.lvl<3&&L.money>=cost*v.lvl){
  amount=-cost*v.lvl;v.lvl++;line='J’agrandis mon entreprise'
 }else if(v&&(a==='sellcheck'||a==='sellfirm')){
  amount=Math.round(cost*v.lvl*(.35+v.clients/200));
  if(a==='sellcheck')return popup('Cession',sub('Tu perds la clientèle et les améliorations. Prix proposé · '+euro(amount))+action('sellfirm-'+i,'Confirmer la vente','money'),'money','firm-'+i);
  delete pathData().ventures[i];line='Je cède mon entreprise'
 }else return;
 record(line+' · '+title+'.',change({money:amount}),'money');keep();draw();businessHub()
}
function businessMonth(){
 businesses.forEach(([title,p,cost,fixed,base,k],i)=>{
  const v=venture(i);if(!v)return;
  const market=rollIdentity(L.id+'shop'+i+'m'+L.m)(100);
  const sales=Math.round(base*v.lvl*(.12+market/160+skill(k)/320+v.clients/210+Math.min(.2,L.fans/200000)));
  v.last=sales-fixed*v.lvl;v.total+=v.last;v.clients=clamp(v.clients-5);
  record(title+' · '+(market<20?'Mois creux. ':market>85?'Grosse demande. ':'')+euro(sales)+' de ventes pour '+euro(fixed*v.lvl)+' de charges.',change({money:v.last}),'money')
 })
}
function projectNav(){
 if(L.closed)return '';
 const d=pathData(),active=visiblePaths().filter(i=>progressOf(i).choices.length>0),next=active.find(i=>progressOf(i).ready<=L.m);
 return '<div class="journeyNav">'+button('projects',I('flag',17)+' Projets'+(next!==undefined?'<i></i>':''),'projects')+button('messages',I('team',17)+' Messages'+(d.mail.length?'<strong>'+d.mail.length+'</strong>':''),'letters')+(!young()?button('press',I('screen',17)+' À la une'+(universe().crisis||universe().affair||universe().dispute?'<strong>!</strong>':''),'pressBtn'):button('album',I('book',17)+' Album','albumBtn'))+'</div>'
}
function projectClicks(a,i){
 switch(a){
 case 'projects':return pathHub();
 case 'path':return pathCard(i);
 case 'route':return decideRoute(i);
 case 'rehearse':return rehearse(i);
 case 'messages':return mailPage();
 case 'letter':return letterPage(i);
 case 'textback':return replyLetter(i);
 }
 if(young())return;
 switch(a){
 case 'work':return workPage();
 case 'business':return businessHub();
 case 'firm':return businessPage(i);
 case 'expand':case 'openfirm':case 'sellcheck':case 'sellfirm':return businessDecision(a,i);
 case 'household':return familyPage();
 case 'union':case 'welcome':return unionAction(a,i);
 case 'child':return childPage(i);
 case 'confirmchild':case 'againchild':case 'newchild':return childLife(a,i);
 case 'wings':return backstagePage();
 case 'behind':return doBackstage(i)
 }
}
const projectActions='projects path route rehearse messages letter textback work business firm expand openfirm sellcheck sellfirm household union welcome child confirmchild againchild newchild wings behind'.split(' ');
