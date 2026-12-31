"use strict";
// Décisions facultatives avant chaque scène. Le script de l'émission reste maître du verdict.
const prepByGenre={
 secret:[74,'La caméra vient de pivoter vers la cachette de ton indice.','Glisser un autre objet dans le cadre','Tout le salon enquête sur une cuillère.'],
 house:[79,'Les chambres se répartissent sans toi. Une place reste près de la porte.','Réunir les oubliés de la première sélection','Un groupe se forme dans le couloir.'],
 villa:[59,'Deux valises ont été vidées dans la piscine. Tout le monde attend ta réaction.','Chercher des témoins avant la dispute','Une vidéo montre enfin qui était sur la terrasse.'],
 date:[58,'Un dîner sans micro est possible avant le prochain rendez-vous.','Demander ce qui doit rester privé','Vous vous retrouvez devant les caméras avec un accord clair.'],
 wedding:[51,'La famille veut intervenir avant votre décision.','Prendre le temps de les écouter','Une vieille inquiétude remonte pendant le café.'],
 island:[2,'La marée va isoler le camp pendant deux heures.','Faire une réserve collective','La réserve évite une dispute pendant la nuit.'],
 race:[119,'Le prochain conducteur ne comprend pas ta destination.','Déchiffrer les panneaux avec lui','Le conducteur appelle un cousin qui connaît la route.'],
 traitor:[76,'Deux personnes racontent exactement le même alibi, à la minute près.','Tester séparément leurs versions','La couleur de la voiture change entre les récits.'],
 music:[100,'La balance se termine. La tonalité du retour a changé.','Recaler ma voix avec le pianiste','La première note tombe au bon endroit.'],
 mask:[74,'Le costume dévoile ta démarche au premier pas.','Répéter une démarche inventée','Le jury reconnaît maintenant un joueur de rugby.'],
 dance:[102,'Une marque au sol a bougé pendant le changement de décor.','Répéter la sortie à deux','Vous retombez pile sur le nouveau repère.'],
 talent:[77,'Le technicien ne trouve plus ton accessoire.','Inventer une version sans matériel','Le premier rang devient une partie du numéro.'],
 cook:[118,'Le jury est en retard, la sauce commence à figer.','Reprendre le dressage à la minute','Les trois assiettes partent ensemble.'],
 fashion:[32,'Un modèle a perdu ses chaussures dans le changement de loge.','Réinventer le bas de la silhouette','Les autres veulent essayer la nouvelle version.'],
 business:[91,'Un investisseur relit ton coût de fabrication.','Montrer le calcul par unité','Il annote le dossier au lieu de le refermer.'],
 sport:[2,'Le parcours a changé pendant la nuit.','Repérer les zones de récupération','Tu gardes des réserves pour la fin.'],
 fight:[110,'Ton adversaire change de rythme après chaque pause.','Revoir la séquence avec le coin','Ton équipe repère un signal juste avant la reprise.'],
 farm:[96,'Une livraison arrive en même temps que la traite.','Distribuer les postes','Le camion repart avant le lever du soleil.'],
 family:[53,'Un proche veut retirer une séquence de famille.','Trouver une autre entrée pour la scène','Le repas se passe enfin sans tension.'],
 build:[18,'Les meubles ne passent pas par la porte du décor.','Revoir les plans avec le menuisier','Une cloison amovible sauve le chantier.'],
 travel:[119,'Le marché ferme avant le passage de la caméra.','Demander un autre rendez-vous','Une commerçante vous invite à la première livraison.'],
 profile:[83,'Une photo de profil semble venir de deux comptes différents.','Comparer les récits publics','Un même détail change de date à chaque publication.'],
 mystery:[13,'Sur la photo du groupe, une horloge avance de quinze minutes.','Reconstruire la chronologie','La fenêtre de disparition se réduit.'],
 doc:[108,'La première interview ne ressemble pas à ce que tu as vécu.','Demander une question ouverte','Tu reprends ton récit depuis le début.']
};
const backstage=[
 [[75,'La prod veut ton avis sur le groupe. Une phrase peut faire le tour des réseaux.','Enregistrer un confessionnal tranchant','La phrase finit dans le teaser du soir.'],
 [79,'Une personne du casting demande à parler hors plateau.','Proposer un pacte discret','Vous convenez d’un signe à faire pendant le direct.'],
 [71,'Un chroniqueur te reproche de jouer un personnage.','Répondre du tac au tac','Le plateau éclate de rire avant la fin de la question.']],
 [[59,'Deux anciens refusent le même canapé. La prod te laisse trois minutes.','Organiser une rencontre sans public','Les deux acceptent de se saluer.'],
 [72,'Tout le monde pense connaître la raison de ta venue.','Changer mon entrée au dernier moment','Les caméras suivent la mauvaise porte avant de te trouver.'],
 [98,'Un membre du casting cherche du travail après le tournage.','Présenter un contact','Le téléphone sonne avant la fin de la pause.']],
 [[94,'Les cadreurs enchaînent les heures. Un second plateau réclame une équipe.','Réorganiser les rotations','Le réalisateur annonce enfin une vraie pause.'],
 [81,'La chaîne réclame un extrait pour le journal du soir.','Monter une bande-annonce','La chaîne la programme à l’heure de pointe.'],
 [91,'Le décor prend l’eau. Les techniciens ont une solution de repli.','Louer un plateau de secours','Les équipes déménagent et le direct part à l’heure.']]
];
function backstageOptions(g){
 const index=g.log.length,x=formats[g.show],id=(index+g.seed)%3;
 const role=backstage[g.role][id],theme=prepByGenre[x.genre]||prepByGenre.doc;
 const adapted=g.role? [g.role===1?59:94,theme[1],g.role===1?'Aider le groupe à trouver un compromis':'Réorganiser la séquence avec la régie',g.role===1?'Ton intervention donne une piste au groupe.':'La régie te confirme que le plan est prêt.']:theme;
 const person=step(g).person;
 return [
  {data:adapted,p:1,t:6,link:2,power:5,price:0,person},
  {data:role,p:id===1?4:6,t:id===1?3:-2,link:id===1?6:-3,power:4,price:g.role===2?1800:0,person},
  {data:[50,'Au catering, '+cast[person][0]+' relit ses notes sans toucher au café.','Prendre des nouvelles en privé','Vous repartez de la pause avec un peu plus de confiance.'],p:-1,t:2,link:9,power:0,price:0,person}
 ]
}
function backstagePage(){
 const g=L.turn;
 if(!g||g.stage!=='scene'||!step(g))return;
 const prev=g.extras?.[g.log.length];
 if(prev)return popup('Coulisses',sub(esc(prev.text))+action('scene','Retour au plateau','clap'),'career');
 const choices=backstageOptions(g);
 const info=choices.map(({data:[k,prompt,label],price,power},i)=>{
  const blocked=price>g.m||L.power<power;
  return '<p>'+prompt+'</p>'+menu('behind-'+i,label,null,traitName(k)+' · '+skill(k)+'/100'+(price?' · Budget −'+euro(price):'')+(power?' · −'+power+' énergie':'')+(blocked?' · Moyens insuffisants':''),blocked?'disabled':'')
 }).join('');
 popup('Coulisses','<div class="vBanner"><b>'+roles[g.role][0]+' · '+esc(formats[g.show].label)+'</b><p>Une décision facultative avant cet épisode. Ton aptitude et tes liens influencent le résultat.</p></div>'+info,'clap','scene')
}
function doBackstage(i){
 const g=L.turn;
 if(!g||g.stage!=='scene'||!step(g)||g.extras?.[g.log.length]||![0,1,2].includes(i))return;
 const {data:[k,,label,reply],p,t,link,power,price,person}=backstageOptions(g)[i];
 if(L.power<power||g.m<price)return;
 const chance=clamp(35+Math.round(skill(k)*.6+L.contacts[person]*.15),25,95);
 const hit=rollIdentity(g.id+'backstage'+g.log.length)(100)<chance;
 const text=hit?reply:[cast[person][0]+' a mal pris mon initiative. La prod a dû nous séparer pour la répétition.','Le teaser reste au montage. La chaîne demande de reprendre la séquence.','La discussion tourne court. Le café refroidit entre nous.'][i];
 const startP=g.p,startT=g.t;
 g.p=clamp(g.p+(hit?p:-2));g.t=clamp(g.t+(hit?t:-3));g.m-=price;
 const delta=change({power:-power,['@'+person]:hit?link:-4});
 delta.push(...grow(k,2));
 const names=statNames(g);
 const shifts=[[names[0],(g.p-startP)*(g.role===2?10000:1)],[names[1],g.t-startT],['Budget',-price]].filter(x=>x[1]);
 (g.extras??={})[g.log.length]={text,label,hit,person,shifts};
 remember(person,label+' · '+text);
 record('Coulisses · '+text,[...delta,...shifts],'clap');milestones();keep();draw();
 popup(hit?'Ça passe !':'Contretemps','<p>'+text+'</p>'+diff([...shifts,...delta])+action('scene','Retour au plateau','clap'),'clap')
}
function backstageLink(g){
 const e=g.extras?.[g.log.length];
 return e?sub('Coulisses · '+esc(e.text)):button('wings',I('clap',18)+' Coulisses · Décision facultative '+I('arrow',16),'wing')
}
function archiveSeason(g){
 return g.log.map((s,i)=>({name:s.title,pick:s.label,reply:s.reply,fans:s.gain,extra:g.extras?.[i]?.text}))
}
function episodeHistory(s){
 if(!s.episodes)return '';
 return '<h3>Revoir ma saison</h3>'+s.episodes.map((e,i)=>'<details class="replay"><summary>Ép. '+(i+1)+' · '+esc(e.name)+'</summary>'+(e.extra?sub('Coulisses · '+esc(e.extra)):'')+'<b>'+esc(e.pick)+'</b><p>'+esc(e.reply)+'</p>'+sub(sign(e.fans)+fr(e.fans)+' abonnés')+'</details>').join('')
}
function castingBoost(){
 const genre=formats[show].genre;
 const specialist=({music:13,mask:14,doc:20,profile:15,fight:12,sport:12,cook:18,business:11,fashion:19,talent:14})[genre];
 return (universe().agency?.index===0?12:0)+itemBonus(2)+Math.min(20,pathBonus(8)+pathBonus([14,16,17][role])+pathBonus(specialist)+(L.seasons.some(s=>s.win&&s.role===role)?3:0))
}
