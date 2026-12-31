"use strict";
// Défis originaux pour la simulation. Les jauges et les primes sont propres au jeu.
// Titre, aptitude, ressource, situation, deux tactiques, conséquence de la première, de la seconde, enjeu final.
const editionsPlus=[
 [/secret story/,74,'Indices','Un reçu daté du jour de ton entrée dépasse de la poche de Jade. Le nom est effacé.','Comparer les signatures du livre d’or','Échanger une fausse piste contre une photo','Les signatures ont la même boucle au J.','La photo montre un double de la clé de Jade.','la confrontation dans le sas'],
 [/les marseillais/,96,'Réservations','Le patron du club attend deux équipes. Le minibus repart dans dix minutes, sans la moitié de la villa.','Répartir le boulot entre bar et accueil','Faire venir les clients depuis la plage','Le service commence pile à l’heure.','Une file se forme devant la terrasse.','la deuxième soirée test du club'],
 [/les cinquante/,73,'Soutiens','Dans l’arène, les joueurs sauvés peuvent encore faire basculer le vote. Le bloc de Malo réclame un nom.','Compter les promesses du petit groupe','Proposer un échange entre clans','Trois bulletins jusque-là incertains changent de camp.','Le clan adverse rend la pareille, mais demande un autre nom.','le vote de sauvetage'],
 [/les anges/,98,'Contacts pro','Un directeur artistique arrive demain. Deux talents réclament la dernière séance photo.','Préparer un dossier commun','Obtenir une seconde série de photos en extérieur','Le book montre enfin une identité commune.','Le soleil se couche juste après la dernière prise.','le rendez-vous avec le directeur artistique'],
 [/koh lanta/,2,'Réserves du camp','Une averse vient de tremper le bois. Un parcours de confort commence à marée haute.','Sécher le bois sous la bâche','Faire le parcours pour gagner du matériel','Le petit feu tient enfin pendant une nuit.','Le panier de confort contient une corde et un sac de riz.','la traversée avant le conseil'],
 [/survivor/,79,'Voix du jury','À la fusion, deux anciens de la tribu veulent retourner le vote. Une personne affirme avoir une idole.','Répartir les votes entre deux cibles','Vérifier qui accepterait de jouer son idole','Le plan de secours survit au premier dépouillement.','Une fausse idole finit dans les braises.','le discours devant le jury'],
 [/pekin express/,119,'Minutes gagnées','Le chauffeur s’arrête à une bifurcation. Le drapeau rouge vient de passer dans la voiture de tête.','Demander le raccourci au marché','Chercher un camion qui va directement à l’étape','Une marchande trace la route au dos d’une facture.','Un chauffeur libère deux places dans sa cabine.','le sprint jusqu’au drapeau'],
 [/les traitres|the traitors/,58,'Alibis','Un siège reste vide au petit déjeuner. Deux joueurs répètent exactement les mots de la victime.','Recouper les horaires avant la table ronde','Tester une fausse confidence en tête à tête','Les horaires écartent la moitié des suspects.','La confidence revient en moins de dix minutes.','le bannissement à la table ronde'],
 [/big brother/,79,'Appuis dans la maison','La chambre la plus influente se referme. Le groupe de la cuisine veut peser sur les nominations.','Former une coalition avec les isolés','Négocier avec la chambre adverse','La cuisine tient une majorité fragile.','La chambre accepte de protéger une personne.','la cérémonie de nomination'],
 [/love island/,58,'Compatibilité','Un nouveau célibataire peut choisir en premier. Les binômes doivent se prononcer ce soir.','Demander ce que le duo veut après la villa','Proposer une dernière rencontre avant le choix','Les réponses sur la vie à distance se rejoignent.','Le rendez-vous change le classement des affinités.','la cérémonie des couples'],
 [/too hot to handle|brincando com fogo/,25,'Confiance collective','Une suite privée est ouverte. Toute la villa s’inquiète pour la cagnotte collective.','Fixer des limites à deux avant la soirée','Proposer un pacte à toute la villa','Le duo annonce avoir respecté ses limites.','Le groupe compte lui-même les écarts.','le bilan de la cagnotte'],
 [/love is blind|casamento as cegas/,51,'Complicité','Les rencontres derrière la cloison touchent à leur fin. Il manque encore une discussion sur la vie commune.','Parler des finances du foyer','Partager un enregistrement de sa famille','Le budget du futur foyer tient sur deux serviettes.','Une voix familière fait tomber les défenses.','la rencontre des familles'],
 [/the voice|la voz|la voix/,100,'Soutien des coachs','Deux voix répètent le même passage. Au prochain duel, une seule peut rester dans cette équipe.','Ajuster les harmonies à deux','Garder une montée pour la fin','Les coachs entendent les deux timbres distinctement.','Toute la salle se tourne vers les fauteuils.','le duel vocal'],
 [/star academy/,100,'Points d’évaluation','L’évaluation du château tombe juste avant les répétitions du prime. Le piano est libre une heure.','Reprendre le texte avec le répétiteur','Travailler la chorégraphie du tableau collectif','Le professeur laisse une note manuscrite sur le pupitre.','La troupe finit ensemble pour la première fois.','le rattrapage au prime'],
 [/danse avec les stars|dancing with the stars|strictly come dancing/,102,'Notes techniques','Une figure du duo ne passe plus depuis le changement de tempo. Le parquet est glissant.','Sécuriser les appuis du binôme','Repenser les huit derniers temps','La transition redevient fluide.','La nouvelle fin déclenche une ovation en répétition.','le face-à-face des couples'],
 [/top chef/,118,'Assiettes validées','La brigade doit mettre le poireau au centre du plat. Il reste trente minutes et une plaque chaude.','Caraméliser les blancs à la poêle','Faire une sauce avec les verts','Les blancs tiennent leur cuisson jusqu’au dressage.','Le chef de brigade demande une deuxième cuillère.','la dégustation à l’aveugle'],
 [/masterchef/,118,'Ingrédients maîtrisés','La boîte mystère révèle une poire, du piment et du fromage frais. Le garde-manger ferme dans une minute.','Composer une entrée acidulée','Travailler un dessert épicé','La première bouchée réveille le jury.','Le jury revient sur le dosage du piment.','le test sous pression'],
 [/the circle/,83,'Influence','Un profil se contredit sur sa ville. Le prochain classement désignera les influenceurs.','Recouper ses réponses en discussion privée','Lancer un quiz sur les villes du groupe','Un ancien message refait surface.','Le profil donne deux noms différents pour la même place.','le blocage par les influenceurs'],
 [/les apprentis aventuriers/,57,'Perles','Le binôme hésite entre dépenser ses perles à l’épicerie et les garder pour plus tard.','Négocier un partage de provisions','Garder toutes les perles pour la suite','Le repas partagé ressoude les équipes.','Le stock reste intact malgré les tentations.','le duel des binômes'],
 [/les princes|les princesses/,61,'Affinités','Deux prétendants veulent une dernière discussion. La famille arrive et il reste un seul créneau.','Préparer une rencontre de groupe','Laisser chacun enregistrer un message','Le dîner révèle un point commun inattendu.','Les deux messages donnent deux versions du même rendez-vous.','la décision de départ']
];
function challengeFor(x){
 const row=editionsPlus.find(r=>r[0].test(x.searchKey));
 if(row)return row;
 const t=prepByGenre[x.genre]||prepByGenre.doc,w=worlds[x.genre];
 return [null,t[0],w[2]+' · défi',w[5],w[6],w[8],w[7],w[9],w[10]]
}
function newSeries(t){
 const [match,ability,label]=challengeFor(formats[t.show]);
 t.arc={points:0,title:label,ability,custom:!!match,partner:[0,1,2,3,5][t.seed%5],finished:false};
}
function extendedSeason(g,base){
 if(!g.arc)return base;
 const a=g.arc,f=g.flags,j=a.partner,name=cast[j][0],tag=shortNames[j],against=tag.toLowerCase(),producer=g.role===2,guest=g.role===1;
 const [,,label,problem,planA,planB,resultA,resultB,final]=challengeFor(formats[g.show]);
 const angle=producer?'À toi de choisir ce que la régie suit.':guest?'Tu es là pour conseiller le groupe.':'À toi de jouer.';
 const pace=producer?3:0;
 const opt9=(title,body,p,t,link,points,flag='')=>({...opt(title,body,p+pace,t,0,link,flag),points});
 const rival=peer(j).rival;
 const option=(choice)=>producer?'Filmer cette stratégie · '+choice:guest?'Conseiller cette stratégie · '+choice:choice;
 const currentBond=g.links[j],trusted=currentBond>=58;
 const team=f.arcTeam?'Vous avez promis de vous couvrir.':f.arcSolo?'Tu as choisi de garder tes distances.':'La promesse faite devant les autres vous lie.';
 const result=f.arcA?resultA:resultB;
 const draw=rollIdentity(g.id+'trial')(35)+35;
 const aptitude=skill(a.ability);
 const success=aptitude+(trusted?12:0)+(f.arcPrep?16:0)>=draw;
 const vote=g.links.reduce((n,x,k)=>n+Number(k!==4&&x>=55),0);
 const qualifies=a.points>=8;
 const extra=[
 scene('Accès privé','Le premier pacte',name+' t’attend au pied de la régie avant la réunion du groupe. '+(rival!==undefined?'La tension avec '+nick(rival)+' est palpable. ':'')+angle,j,'Tu veux marquer cette saison ou juste passer dans le générique ?',
 opt9('Sceller un accord en privé','Un signe de tête suffit. Il faudra tenir parole.',-2,4,tag,2,'arcTeam'),
 opt9('Annoncer le duo devant tout le monde','Le groupe applaudit. Impossible désormais de se défiler.',5,-2,'',1,'arcPublic'),
 opt9('Avancer sans alliance','Tu gardes les mains libres. La porte se referme un peu fort.',2,2,against,1,'arcSolo')),
 scene('Défi de saison',label,problem+' '+angle,j,'Si ça foire, tu assumes avec moi ?',
 opt9(option(planA),resultA,-1,4,tag,2,'arcA'),
 opt9(option(planB),resultB,5,-2,'',1,'arcB')),
 scene('Répétition','Une heure de rab',result+' Le planning vient de changer. On peut préparer '+final+' ou passer tout de suite en interview.',4,'Je te garde le créneau ou je le donne à quelqu’un d’autre ?',
 opt9('Travailler la technique','Tu découpes la séquence en petits gestes. Bonus de préparation au prochain test.',-3,5,'E',1,'arcPrep'),
 opt9('Prendre le micro','Tout le monde a entendu ta promesse. Il faut maintenant la tenir.',7,-3,'',2,'arcPromo')),
 scene('Séance décisive','À toi de trancher',team+' Il faut maintenant réussir le test de '+traitName(a.ability).toLowerCase()+'. Niveau '+aptitude+'/100'+(f.arcPrep?' · Préparation +16':'')+(trusted?' · Appui +12':'')+'.',j,'On tente le coup ou on joue la sécurité ?',
 opt9('Tenter la version difficile',success?'Tout s’enchaîne. Même Clara quitte son écran pour applaudir.':'Ça coince au dernier instant. La prod doit couper et reprendre.',success?6:-5,success?4:-6,success?tag:against,success?3:-1,'arcRisk'),
 opt9('Privilégier la régularité','Le rythme est moins spectaculaire. La séquence passe sans incident.',0,3,'',1,'arcSafe')),
 scene('La quotidienne','La version de '+name,'Un extrait coupe ta phrase en plein milieu. '+name+' passe pour la seule personne responsable du choix. '+team,j,'Tu vas vraiment les laisser raconter ça ?',
 opt9('Faire diffuser la phrase entière','Le plateau entend enfin la fin. La discussion prend un autre tour.',-2,5,tag,2,'arcFair'),
 opt9('Laisser le montage faire du bruit','La vidéo monte dans les tendances. '+name+' te tourne le dos.',9,-6,against,-1,'arcLeak')),
 scene('Salle des votes','Le bulletin décisif','Le groupe attribue son coup de cœur. Il te faut trois soutiens à 55 ou plus. Tu peux aussi défendre le projet de '+name+'.',2,'Je déteste les votes à main levée. Au moins là on voit qui assume.',
 opt9('Compter sur mes soutiens',vote+' sur 5 te soutiennent. '+(vote>=3?'La majorité valide ton choix.':'Il manque des mains quand tu te retournes.'),vote>=3?5:-3,vote>=3?3:-4,'',vote>=3?3:-1,'arcVote'),
 opt9('Soutenir '+name,trusted?'Vous partagez le mérite de cette manche.':'Le geste arrive tard mais vous reprenez le dialogue.',-1,4,tag,trusted?2:1,'arcSupport')),
 scene('Dernier virage','Un appel de la chaîne','La chaîne veut une bande-annonce autour de '+final+'. '+(f.arcLeak?name+' refuse de partager le cadre.':'Tu peux encore laisser une place à ton équipe.'),4,'Il me faut un titre pour ce soir, même si on refait tout demain.',
 opt9('Défendre le collectif','Chaque personne choisit une image. L’équipe s’y retrouve.',-2,4,'E',2,'arcGroup'),
 opt9('Vendre une revanche','Le public attend un règlement de comptes.',7,-4,against,1,'arcRevenge')),
 scene('Prime bonus',final.charAt(0).toUpperCase()+final.slice(1),'Ton défi « '+label+' » arrive au bout. Tu as '+a.points+' points. Il en faut huit pour décrocher une prime personnelle. '+(qualifies?'Tu peux la jouer en solo ou partager.':'Un dernier pari reste possible avec un allié solide.'),j,'Tu te souviens de notre première discussion ?',
 opt9(qualifies?'Encaisser la prime en solo':'Tenter le repêchage avec '+name,qualifies?'La chaîne te réserve la prime. '+name+' espérait une part.':trusted?'Ton allié sauve la séquence. La prime sera partagée.':'Personne ne se lève. La prime reste à la chaîne.',4,-3,qualifies?against:tag,0,qualifies?'arcFull':trusted?'arcHalf':'arcMiss'),
 opt9(qualifies?'Partager la prime':'Laisser la place à l’équipe',qualifies?'La production note vos deux noms sur la feuille de paie.':'Pas de prime, mais le groupe salue ton geste.',-1,6,tag,0,qualifies?'arcHalf':'arcMiss'))
 ];
 // Répartir les épisodes supplémentaires sans déplacer le dénouement original.
 extra[3]=formatRound(g,extra[3]);
 const out=[];let n=0;
 for(let i=0;i<base.length-1;i++){
  out.push(base[i]);
  const limit=Math.ceil((i+1)*extra.length/(base.length-1));
  while(n<limit)out.push(extra[n++])
 }
 out.push(base.at(-1));return out
}
function arcChoice(g,o){
 if(!g.arc||o.points===undefined)return;
 g.arc.points=Math.max(0,g.arc.points+o.points);
 if(['arcFull','arcHalf','arcMiss'].includes(o.tag))g.arc.finished=true;
 if(o.tag==='arcLeak')startScandal('Un extrait de '+formats[g.show].name+' déclenche une guerre de versions avec '+nick(g.arc.partner)+'.')
}
function arcPayout(g){
 if(!g.arc)return 0;
 const full=[1400,950,2200][g.role];
 return g.flags.arcFull?full:g.flags.arcHalf?full/2:0
}
function arcStatus(g){
 if(!g.arc)return '';
 const a=g.arc;
 return '<div class="arcLine"><b>'+esc(a.title)+'</b><span>'+(a.finished?'Prime · '+euro(arcPayout(g)):a.points+' / 8 pts')+'</span></div>'+bar(Math.min(100,a.points*12.5),'charm')
}
function formatSettings(x){
 const info=challengeFor(x),compact=universe().brief;
 const base=script(start(role,show,L.name,bias,null,1)).length;
 return '<h3>Durée de la saison</h3>'+menu('duration-0','Intégrale · '+(base+8)+' épisodes',!compact?'check':'screen',esc(info[2])+' · '+traitName(info[1])+' · Prime possible')+
 menu('duration-1','Express · '+base+' épisodes',compact?'check':'screen','Scénario initial, sans défi supplémentaire')+sub('Durée maximale avant élimination. Les défis et primes sont inventés pour le jeu.')
}
// Manche ciblée. Le résultat dépend de la préparation, des indices ou des ressources propres à ce dossier.
function formatRound(g,fallback){
 const a=g.arc,kind=editionsPlus.findIndex(r=>r[0].test(formats[g.show].searchKey));
 if(kind<0)return fallback;
 const ally=a.partner,bond=g.links[ally],friend=nick(ally),p=g.flags,first=!!p.arcA;
 const stat=skill(a.ability),prepared=p.arcPrep?15:0,help=bond>=60?10:0;
 const chance=clamp(stat+prepared+help,15,95);
 const rng=rollIdentity(g.id+'trial'),pass=rng(100)<chance;
 const choice=(label,reply,win,points=3,cost=0)=>({...opt(label,reply,win?5:-3,win?3:-4,cost,win?shortNames[ally]:shortNames[ally].toLowerCase(),win?'arcWon':'arcLost'),points:win?points:-1});
 const host=(title,body,line,...actions)=>scene(a.title,title,[body,'À toi de guider le groupe. '+body,'En régie, choisis la version qui passe à l’écran. '+body][g.role],ally,line,...actions);
 const safe=choice('Assurer un point sans prendre de risque','La production valide le minimum. Il faudra se rattraper ailleurs.',true,1);
 const duel=(title,setup,label,yes,no)=>host(title,setup,'On estime nos chances à '+chance+' %. On le fait ?',choice(label,pass?yes:no,pass),safe);
 if(kind===0){
  const right=g.seed%3,items=['un ticket de ferry','une médaille','un bulletin de notes'];
  return host('La pièce manquante','Jade nie toute relation avec Malo. La photo montre '+items[right]+'. La confrontation engage 500 € de la réserve de jeu.','Tu confirmes ou tu abandonnes ?',
  ...['Ils ont travaillé sur le même bateau','Ils ont gagné un tournoi en duo','Ils étaient dans la même classe'].map((t,j)=>choice(t,j===right?'Jade confirme. La mise est rendue avec 500 € de bonus.':'Mauvaise piste. La mise est perdue.',j===right,3,j===right?500:-500)),safe)
 }
 if(kind===1){
  const seats=first?36:54,staff=first?4:2;
  return host('La liste du club',seats+' réservations. '+staff+' personnes au service, chacune peut gérer douze couverts.','Je confirme toute la liste ?',choice('Ouvrir toutes les tables',staff*12>=seats?'La terrasse est servie à temps.':'Le service déborde. Plusieurs clients repartent.',staff*12>=seats),choice('Garder seulement 24 places','Tout le monde mange chaud. Le patron valide un service réduit.',true,2))
 }
 if(kind===2||kind===8){
  const votes=g.links.filter((v,j)=>v>=58&&j!==4).length;
  return host(kind===2?'Le dernier sauvetage':'Nominations croisées','Tu disposes de '+votes+' voix sur cinq. Avec trois voix, tu peux sauver ton allié. Une campagne de dernière minute ajoute une voix si le public atteint 60.','Je veux savoir si tu peux tenir parole.',
  choice('Rester sur le pacte initial',votes>=3?'Le bloc a tenu. '+friend+' reste.':'Le groupe adverse fait basculer le vote.',votes>=3,4),
  choice('Mobiliser le public',votes+(g.p>=60?1:0)>=3?'La dernière voix suffit.':'Pas assez de soutien malgré la campagne.',votes+(g.p>=60?1:0)>=3,2),safe)
 }
 if(kind===3)return duel('Le rendez-vous pro','Le book est ouvert à la dernière page. Le client veut une démonstration maintenant.','Lancer le pitch sans filet','Le client exige un second rendez-vous avec toute l’équipe.','Le client referme le livre à mi-parcours.');
 if(kind===4||kind===18){
  const stock=first?4:2,need=2+g.seed%3;
  return host(kind===4?'Confort ou immunité':'Le prix du bivouac','Il reste '+stock+' réserves. La marche de nuit en demande '+need+'. Une halte rapporte deux réserves mais fait perdre du temps.','On part maintenant ?',choice('Départ immédiat',stock>=need?'La torche arrive encore allumée.':'Tout le monde doit rentrer avant la dernière balise.',stock>=need,4),choice('Faire une halte','Ravitaillement réussi, vous terminez derrière la tête de course.',true,2))
 }
 if(kind===5||kind===7){
  const liar=g.seed%3;
  const clues=['Le reçu de 22 h porte le nom de la personne qui jurait dormir.','La caméra du hall contredit le départ annoncé en taxi.','Le gardien nie avoir ouvert le portail à la personne qui dit être sortie.'];
  return host(kind===5?'Le bluff au conseil':'Le mensonge de minuit',clues[liar],'On expose quelle contradiction ?',
   ...['La nuit de sommeil','Le trajet en taxi','Le passage du portail'].map((s,i)=>choice(s,i===liar?'La personne craque avant le dépouillement.':'Tu viens de défendre la mauvaise version.',i===liar)))
 }
 if(kind===6){
  const advance=first?6:11,limit=28+advance;
  return host('La course au drapeau','Il reste '+limit+' minutes. Le bus arrive dans 5 minutes et roule 31 minutes. En stop, le temps de route est de 24 minutes, l’attente est inconnue.','On ne peut pas se permettre un détour.',choice('Attendre le bus',limit>=36?'On passe avec trois minutes de marge.':'Le bus arrive deux minutes trop tard.',limit>=36),choice('Faire du stop · '+chance+' %',pass?'Une camionnette pile devant vous.':'Le premier chauffeur allait dans l’autre sens.',pass),safe)
 }
 if(kind===9||kind===11||kind===19){
  const matched=(first&&bond>=55)||(!first&&g.t>=55);
  return host('Deux réponses sous enveloppe',first?'Le duo veut être rassuré. Il faut au moins 55 de lien avec '+friend+'.':'Le duo cherche de la stabilité. La deuxième jauge doit atteindre 55.','On a écrit nos réponses chacun de notre côté.',choice('Conserver le duo · lien '+bond,matched?'Les deux enveloppes contiennent le même prénom.':'Deux prénoms différents. Personne n’ose relire les cartes.',matched,4),choice('Assumer un nouveau départ','Les deux personnes acceptent une dernière discussion.',true,1))
 }
 if(kind===10)return host('La tentation du soir','Une invitation privée peut entamer le budget collectif. Le choix reste public au retour.','Tu préfères partager ou garder pour demain ?',choice('Renoncer au rendez-vous','La réserve est sauve. Le groupe vous remercie.',true,2),choice('Accepter le dîner à 250 €','Le dîner est filmé et coûte 250 € sur le budget de jeu.',true,3,-250));
 if(kind===12||kind===13||kind===14){
  const score=Math.round((stat+prepared+g.t+g.p)/3);
  return host(['Le duel à deux voix','Le bulletin du château','La note du jury'][kind-12],'Les répétitions donnent '+score+'/100. Il faut 60 pour défendre la version travaillée. Une improvisation peut renverser le verdict.','La régie attend notre choix.',choice('Garder la version répétée',score>=60?'Le jury se lève.':'Le jury attendait plus de précision.',score>=60,3),choice('Improviser · '+chance+' %',pass?'La variation fait mouche.':'Le dernier enchaînement est à contretemps.',pass,4),safe)
 }
 if(kind===15||kind===16){
  const left=first?16:12;
  return host('Le coup de feu','Il reste '+left+' minutes. La cuisson prend 11 minutes et le dressage 4. '+friend+' peut dresser en deux minutes, mais demande une assiette en échange.','On n’a qu’une seule poêle.',choice('Cuisson complète',left>=15?'La dernière assiette quitte le passe à temps.':'La cloche retentit en plein dressage.',left>=15),choice('Revoir la recette · '+chance+' %',pass?'La version crue sauve le plat.':'La texture ne convainc pas le jury.',pass,4),safe)
 }
 if(kind===17)return duel('Le classement anonyme','Le profil le plus populaire peut inviter un autre influenceur pour le blocage.','Révéler une incohérence au groupe','Les captures remettent le classement en jeu.','Le groupe a préféré croire le faux profil.');
 return fallback
}
