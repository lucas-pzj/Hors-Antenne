"use strict";
function candidate(g){
 const {flags:f,links:l,seed,p,t,m,name:n}=g,S=scene,O=opt;
 if(g.show===0){
 const twin=seed%2===0,place=twin?"sur deux carnets de santé":"au dos d’une affiche de tournée",answer=twin?"sa jumelle":"sa doublure de scène";
 const protectedBy=l[0]>=62||l[5]>=62,nom=(allyCount(g)<2||p<54)&&!f.shield,score=pct(18+p*.45+allyCount(g)*4+seed%5);
 const lost=t<39, boost=f.hit?7:0;
 const guess=(label,truth)=>O(label,truth?"Sofiane craque. « Ouais, c’est bien "+answer+". Comment t’as capté ça ? » Tu rafles 8 000 € de sa cagnotte.":"Sofiane se marre. Fausse piste. Il récupère les 5 000 € de ton buzz.",truth?10:-3,truth?4:-5,truth?8000:-5000,truth?"bC":"B",truth?"hit":"miss");
 return [
 S("Jour 1 · Le sas","Deux voix, une seule personne","Ton secret tient en une phrase. Tu prêtes ta voix à deux personnages d’un dessin animé culte. À peine la porte ouverte, Malo te demande d’imiter le cri d’un canard pour sa vidéo de bienvenue.",3,"Allez "+n+", tout le monde l’a fait. Même Clara derrière sa caméra.",
 O("Faire le canard avec ma vraie voix de cartoon.","Inès éclate de rire. Puis elle se fige. « Attends… je connais cette voix, moi. »",13,-23,0,"AD","duck"),
 O("Lancer un concours de mimes.","Tout le salon finit à quatre pattes. Ta voix passe au second plan.",6,8,0,"D"),
 O("Demander à Eli de doubler ma scène.","Eli comprend que t’as un truc à planquer. Pour une fois, il se tait.",-2,12,0,"FF","eli")),
 S("Jour 2 · Buanderie","Le micro qui traîne",f.duck?"Inès fredonne le générique de ton dessin animé en pliant son linge.":"Inès cale la porte avec une panière. Personne ne vous entend, sauf les micros.",0,"J’ai un truc sur Sofiane. On échange un indice chacun, et je te couvre aux nominations.",
 O("Lâcher que je bosse avec des enfants.","Elle te prend pour un animateur de colo. Elle note ton nom dans la colonne des gens à garder.",4,-10,0,"AA","pact"),
 O("Lui proposer un pacte sans échange d’indices.","Elle hésite puis te serre la main. « Je retiens ce que tu viens de promettre. »",1,6,0,"A","pact"),
 O("Prévenir Sofiane qu’on enquête sur lui.","Il te prête son sweat. À la télé, on voit surtout Inès vous regarder depuis la cuisine.",7,0,0,"aBB","warn")),
 S("Jour 3 · Confessionnal","Opération grasse matinée","La prod te propose 3 000 € si tu fais croire à trois habitants que le prime a été avancé à ce matin. Malo dort encore avec son masque sur les yeux.",4,"Si quelqu’un prononce le mot « mission » devant toi, c’est mort.",
 O("Débarquer en tenue de gala avec une poêle.","Six réveils en sursaut. Trois personnes se maquillent en courant. La prod valide.",11,-11,3000,"d","alarm"),
 O("Convaincre Inès de repasser ma chemise du prime.",l[0]>55?"Inès file réveiller tout le dortoir. Mission validée.":"Elle lève un sourcil. « C’est une mission, ça. » Raté.",l[0]>55?7:-2,4,l[0]>55?3000:0,"A"),
 O("Refuser et profiter du calme pour fouiller le salon.","Tu repères un double fond sous une table basse. Une enveloppe y attend le premier curieux.",0,8,0,"","drawer")),
 S("Jour 4 · Salon","Le prénom en double",(f.drawer?"Dans le double fond, tu trouves":"Une photo apparaît sur l’écran. Tu y vois")+" deux fois le même prénom, Nina, "+place+". Sofiane attrape la télécommande. Trop tard.",1,"Vous vous faites des films. Nina c’est même pas de ma famille.",
 O("Questionner Jade, qui l’a vu réagir.","Elle t’emmène sous la pergola. « "+(twin?"Il m’a déjà parlé d’une fille née le même jour que lui, dans la même maternité.":"Il m’a raconté qu’une fille en perruque le remplaçait sur les cascades.")+" »",2,1,0,"C","info"),
 O("Acheter le second indice pour 1 000 €.","Sur la carte, tu lis « "+(twin?"Même mère, même date, sept minutes d’écart.":"Deux contrats, un seul rôle à l’affiche.")+" »",0,6,-1000,"","info"),
 O("Faire courir le bruit que j’ai déjà trouvé.","Sofiane fait les cent pas. Son stress attire les autres enquêteurs.",9,-6,0,"bD")),
 S("Jour 5 · Salle des secrets","Tu confirmes ton buzz ?",(f.info?(twin?"Tu repenses aux deux naissances le même jour.":"Tu repenses au métier de celle qui le remplace sur scène."):"Ton indice porte sur Nina, "+place+".")+" Une erreur coûte 5 000 €. Si tu vises juste, tu prends sa cagnotte de 8 000 €.",1,"Si tu te plantes, je vais me régaler.",
 guess("Nina est sa sœur jumelle.",twin),guess("Nina est sa doublure de scène.",!twin),
 O("Me rétracter avant de miser.","Le buzzer s’éteint. Sofiane te souffle merci du bout des lèvres.",-2,7,0,"B")),
 S("Jour 6 · Cuisine","La voix du canard",f.duck?"Inès vient de refaire ton imitation à table. Malo a retrouvé le titre du dessin animé.":"Un extrait du dessin animé passe pendant le déjeuner. Malo te tend une cuillère en guise de micro.",3,"Tu peux me dire « où sont mes plumes ? » juste une fois ?",
 O("Détourner la conversation sur le secret de Jade.","Jade voit clair dans ton jeu. Le reste de la table mord à l’hameçon.",2,11,0,"c"),
 O("Rejouer les deux personnages devant tout le monde.","Malo part au confessionnal comme un fou. L’extrait tourne déjà sur les réseaux.",17,-37,0,"D"),
 O("Miser sur la diversion d’un allié.",protectedBy?"Une dispute de vaisselle éclate sur commande. Personne ne revient sur ta voix.":"Grand silence. Ta voix résonne encore dans la cuisine.",protectedBy?6:-4,protectedBy?12:-16,0,"F")),
 S("Jour 7 · Nominations","Le dernier bulletin",(lost?"Malo a trouvé ton secret. Ta cagnotte lui revient.":"Malo a buzzé « animateur radio ». Il te doit 5 000 €.")+" Il te reste un nom à donner pour les nominations. "+(f.pact?"Tu as promis de protéger Inès.":"Inès et Sofiane se disputent ton vote."),0,"Si tu me balances dans le sas après ça, viens plus me parler.",
 O("Donner le nom de Sofiane.","Inès rallie Eli à ton camp. Sofiane apprend ton vote pendant le dîner.",3,0,lost?-m:5000,"AFb",lost?"exposed":"safe"),
 O("Nommer Inès.",f.pact?"La prod remonte votre poignée de main juste avant ton vote. Ça pique.":"Sofiane apprécie. Inès, beaucoup moins.",f.pact?-10:5,0,lost?-m:5000,"aaB",lost?"exposed":"safe"),
 O("Viser Malo et défendre ma place en face.","Malo te respecte assez pour ne pas te rendre ton vote.",6,0,lost?-m:5000,"D",lost?"exposed":"safe")),
 S("Jour 8 · Prime",nom?"Ton prénom s’affiche":"À l’abri du sas",nom?"Tu es face à Sofiane dans le sas. Les votes sont encore ouverts. La présentatrice te donne trente secondes.":"Tu échappes aux nominations. La caméra te trouve seul devant l’écran. Il faut prendre position.",2,nom?"T’as plus que trente secondes. Parle-leur comme tu nous parles.":"Fais gaffe, ils vont garder la phrase qui fait mal.",
 ...[["Assumer mes coups de bluff.",5],["Remercier les gens qui m’ont couvert.",protectedBy?9:2],["Dire que le public n’a encore rien vu.",f.hit?8:-3]].map(([x,b])=>{
 let v=pct(score+b+boost);if(v===50)v=51;return O(x,nom?"Le vote est clos. Tu obtiens "+v+" % des voix. "+(v>50?"La porte se rouvre côté maison !":"Tu sors rejoindre le plateau."):"Le public réagit "+(b>3?"très bien à ton intervention.":"à peine. Le prime continue."),b,0,0,"","",nom&&v<=50?"Avec "+v+" % des suffrages, ton parcours s’arrête au premier prime.":"")
 })),
 S("Finale · Plateau","La dernière image","Trois semaines plus tard, il ne reste que Jade et toi. L’écran géant repasse "+(f.hit?"ton buzz contre Sofiane.":f.alarm?"le réveil à la poêle.":"la chanson du canard.")+" Le public doit trancher.",2,"On s’est tout dit dans la maison. Tu veux qu’ils retiennent quoi, dehors ?",
 O("Raconter la première fois où j’ai failli me griller.","Le public reprend en chœur la réplique du canard. Le compteur se fige.",9),
 O("Dédier mon aventure à mes alliés.","Les anciens se lèvent dans les gradins.",Math.min(14,allyCount(g)*4),2),
 O("Jouer la gagne et détailler ma stratégie.",f.hit?"Ton enquête devient le grand moment du prime.":"Le public attendait un coup plus marquant.",f.hit?14:2))
 ]}
 if(g.show===1){
 const friend=l[5]>=62;
 return [
 S("Miami · Arrivée","La chambre à dix mille vues","Quatre heures de retard, une roue de valise en moins. Quand tu arrives, Malo a mis tes affaires sur le canapé pour garder le lit avec vue. Il filme ta réaction.",3,"Bienvenue à Miami, "+n+". Si tu veux, y a même un coussin.",
 O("Le remercier et installer mon lit sur sa terrasse.","À minuit vous êtes six à ramener des matelas sur la terrasse. Le clip explose.",12,-4,0,"AD","patio"),
 O("Lui demander de couper la caméra et de partager.","Deux lits simples, zéro embrouille. Eli t’aide à rentrer les valises.",2,6,0,"F"),
 O("Vider sa valise dans la baignoire, à sec.","Il rigole jusqu’à ce qu’il voie sa collection de baskets. Il prépare sa revanche.",15,-8,0,"dd","case")),
 S("Jour 2 · Le booking","Qui prend les platines ?","Un club de South Beach teste deux DJ pour sa résidence du vendredi. Eli branche déjà son ordinateur. Il n’y a qu’une prise qui fonctionne.",4,"J’ai promis un vrai set au patron, pas un concours d’ego.",
 O("Préparer un passage à deux avec Eli.","Vous calez une transition au millimètre. Eli t’envoie une copie de son set.",5,9,180,"FF","duet"),
 O("Me proposer pour ouvrir seul.","Le patron aime ton culot. Eli range son casque en silence.",10,4,300,"fE","solo"),
 O("Faire le service et observer le DJ maison.","Le DJ t’explique comment relancer la piste après la fermeture de la terrasse.",-2,13,130,"E","tip")),
 S("Jour 3 · Piscine","Le jeu des vérités","Malo a fabriqué une roue avec une assiette en carton. L’aiguille s’arrête entre Inès et toi. Jade sort un sachet de pop-corn de son sac de plage.",0,"Tu m’aurais proposé un date si on s’était croisés sans les caméras ?",
 O("« Oui. Et si on y allait maintenant ? »","Inès prend tes lunettes et t’embarque au bout du ponton. Elle veut garder la suite pour elle.",10,0,0,"AA","crush"),
 O("« J’aime bien notre amitié comme elle est. »","Elle t’envoie une bouée en pleine tête et vous finissez à l’eau, morts de rire.",4,3,0,"AC"),
 O("Retourner la question devant tout le monde.","Inès repose l’assiette. « C’était une question, pas une audition. »",8,-4,0,"aD")),
 S("Jour 4 · Le frigo","Un vocal à 3 h du mat’",f.case?"Malo tient sa revanche. Il a fait écouter un vocal tronqué de toi à Eli.":"Quelqu’un a fait tourner un extrait de ton vocal sur Eli. Il manque la fin de la phrase.",5,"J’entends « Eli, derrière les platines, c’est un danger ». Tu m’expliques ?",
 O("Rejouer la fin. « … il va tous nous enterrer. »","Le silence dure trois secondes. Puis Eli t’attrape l’épaule en riant.",4,7,0,"FF","clear"),
 O("Demander à Malo de s’expliquer devant la villa.","Il avoue avoir coupé le vocal. La dispute dure jusqu’à l’aube.",14,-10,0,"Fd","clash"),
 O("Laisser courir et partir en repérage au club.","Tu récupères la fiche technique. Eli, lui, reste persuadé que tu veux sa place.",-3,10,0,"ffE","tech")),
 S("Jour 5 · Terrasse",f.crush?"Un sourire hors champ":"La soirée blanche",f.crush?"Inès a réservé une table loin des caméras. Au même moment, Clara cherche un volontaire pour la balance du club.":"Toute la villa s’habille en blanc. Au même moment, Clara cherche un volontaire pour la balance du club.",0,"J’ai pris une place pour toi. Dis-moi juste si je t’attends.",
 O("Rester avec Inès.","Elle se confie sur son retour en France. Le lendemain, tu rates le premier van.",8,-10,0,"AAe","date"),
 O("Filer à la balance après l’avoir prévenue.","Le technicien colle ton prénom sur la table de mixage.",0,12,120,"E","tech"),
 O("Proposer à tout le monde de venir aider.",friend?"Eli organise un convoi. La balance et la soirée se font au même endroit.":"Personne ne se lève. Tu arrives en retard aux deux.",friend?9:-2,friend?10:-6,0,"F")),
 S("Jour 6 · Cabine","Une clé USB pleine de photos","Deux minutes avant l’ouverture, tu branches ta clé. À l’écran, trente-sept photos de mariage et zéro morceau. Le régisseur commence son décompte.",5,"Dis-moi que t’as une copie, là.",
 O("Faire signe à Eli.",friend||f.duet?"Il te tend son disque de secours. La première transition passe crème.":"Il est déjà en terrasse. Le régisseur lance une playlist de secours.",friend||f.duet?9:-5,friend||f.duet?14:-9,0,"F"),
 O("Rebrancher le système de la salle.",f.tech||f.tip?"Tu connais la console. La piste repart en vingt secondes.":"Tu coupes le son du bar pendant quatre minutes.",3,f.tech||f.tip?15:-8,0,"E"),
 O("Lancer un concours de danse pendant le dépannage.","Malo improvise une choré de l’enfer. Le public adore, le régisseur un peu moins.",14,-3,0,"D")),
 S("Jour 7 · South Beach","La dernière demi-heure","Le DJ résident est coincé sur le pont de Miami Beach. Le patron demande si tu peux tenir jusqu’à son arrivée.",4,"C’est maintenant qu’il choisit qui il veut revoir vendredi.",
 O("Prendre les trente minutes en solo.",t>=58?"Personne ne quitte la piste. Le patron note ton nom.":"Deux trous dans le set. Le patron regarde sa montre.",10,t>=58?10:-5,450,"E","set"),
 O("Appeler Eli pour finir en duo.",friend?"Vous faites lever le carré VIP. Le patron demande vos deux numéros.":"Eli arrive à la dernière minute. Vous terminez sans incident.",8,friend?16:5,250,"F","set"),
 O("Prendre le cachet d’animation du carré VIP.","Tu gagnes bien ta soirée, mais quelqu’un d’autre prend les platines.",13,1,750,"C","vip")),
 S("Dernier soir · Villa","Les comptes du départ",(f.date?"Inès porte encore tes lunettes. ":"")+"Clara pose une enveloppe sur la table. Le patron du club va l’appeler. Il ne reste que le temps d’un dernier verre en terrasse.",4,"Si le patron demande comment ça s’est passé, je lui raconte tout ?",
 O("Tout assumer, même le coup de la clé.","Clara hoche la tête et décroche. Elle commence par ce que tu as réglé au lieu de parler de la panne.",4,9,0,"E"),
 O("Laisser Eli témoigner.",friend?"Il défend ton nom mieux que son propre dossier.":"Il raconte sa soirée et oublie de parler de toi.",friend?8:0,friend?12:-4,0,"F"),
 O("Montrer les vidéos qui ont le plus tourné.","Clara transmet les chiffres. Le club aime la visibilité.",9,p>=75?7:0,0,"D"))
 ]}

 if(g.show===2){
 const r=seed%3,pins=["corail","bleu","vert"],keys=["cercle","triangle","carré"],right=(r+1)%3;
 const endangered=f.fall, rescued=allyCount(g)>=2||l[1]>=78||l[0]>=78, pals=allyCount(g);
 const meet=(i)=>{const ok=right===i;return O("Appuyer sur le bouton "+pins[i]+".",ok?"Le voyant devient vert. Tu gardes ta place et ton droit de vote.":"Un claquement. Ta plaque s’éteint. Tu passes sur le banc des perdants.",ok?8:-3,ok?6:-4,0,"",ok?"ready":"fall")};
 const last=[["triangle","cercle","carré"],["carré","triangle","cercle"],["cercle","carré","triangle"]][r];
 const duel=i=>{const ok=i===2;return O(i===0?last[0]+" · "+last[1]+" · "+last[2]:i===1?last[1]+" · "+last[0]+" · "+last[2]:last[2]+" · "+last[1]+" · "+last[0],ok?"Les trois dalles s’allument. Jade est encore sur la deuxième. Tu viens de le faire !":"La deuxième porte se bloque. De l’autre côté du mur, tu entends Jade crier de joie.",ok?10:-3,0,0,"",ok?"won":"second")};
 return [
 S("Château · Arrivée","Cinquante joueurs, deux tables","Dans la cour, deux groupes se forment. Inès et Eli jurent de se sauver mutuellement. Sofiane a déjà fait circuler une liste de douze noms. Ta valise bloque la porte.",1,"T’es avec nous, "+n+" ? Après, je ferme la liste.",
 O("Signer avec Sofiane et Malo.","Sofiane ajoute ton prénom. Malo te glisse le code de leur chambre.",3,5,0,"BBDe","list"),
 O("Promettre mon vote à Inès et Eli.","Inès dessine une étoile au stylo sur ton poignet. Votre signe de ralliement.",5,0,0,"AF","star"),
 O("Rester libre de mon vote.","Jade sourit. Elle non plus n’a rien signé.",9,4,0,"C")),
 S("Jour 2 · Antichambre","Le prix d’un tuyau","Une tablette propose un avantage personnel contre 2 000 € de la cagnotte commune. Ce montant est destiné à un abonné du club du vainqueur.",2,"C’est facile de jouer avec les sous des autres. Tu fais quoi, toi ?",
 O("Acheter l’indice et le partager.","La carte dit « Pour l’arène, retiens la deuxième couleur. » Ta table en profite aussi.",-3,8,-2000,"AB","clue"),
 O("Refuser et compléter le défi collectif.","Vous empilez les 50 jetons avant la sonnerie. La cagnotte grimpe.",9,-6,3500,"C"),
 O("Acheter l’indice et le garder pour moi.","Tu caches le papier qui dit « Deuxième couleur ». Une caméra a tout vu.",-7,14,-2000,"c","clue")),
 S("Jour 3 · Arène","La consigne à l’envers","Un panneau clignote. « Ignorez la première et la dernière couleur annoncées. » Les haut-parleurs enchaînent « "+[pins[r],pins[right],pins[(r+2)%3]].join(", ")+" ». Une seule tentative.",3,f.clue?"C’est le moment de te servir de l’indice.":"J’ai rien écouté, j’ai cru que c’était encore les essais son !",
 meet(0),meet(1),meet(2)),
 endangered?S("Jour 3 · Banc des perdants","Il manque un vote","Seuls les vainqueurs peuvent voter. Cinq personnes sur le banc vont sortir. Tu as le droit de faire passer un message avant que la porte se referme.",0,"Une phrase. Pas un discours. À qui je la donne ?",
 ...[["À mon premier groupe. On tient parole.",rescued||f.star||f.list,"AF"],["À Jade. Rappelle-lui la cagnotte.",l[2]>=64,"C"],["À Sofiane. Je lui dois mon prochain vote.",l[1]>=50,"B"]].map(([x,ok,b])=>O(x,ok?"Ton médaillon se rallume à la dernière voix. Tu reviens au château.":"Il te manque une voix. La grille se referme et on vient décrocher ton micro.",ok?7:0,ok?1:0,0,b,"",ok?"":"Sur le banc des perdants, il t’a manqué une voix. Tes anciennes alliances n’ont pas suffi."))):
 S("Jour 3 · Salle des votes","Deux noms pour une place","Ton bulletin va départager Inès et Sofiane pour la dernière place sauvée. "+(f.star?"L’étoile est encore sur ton poignet.":f.list?"Ton prénom est en bas de la liste de Sofiane.":"Tu n’as promis ton vote à personne."),2,"J’ai voté. On verra vite qui a tenu parole.",
 O("Sauver Inès.","Inès rentre en courant. Le lit de Sofiane est vide le soir même.",f.list?-6:7,3,0,"AAbF","outB"),
 O("Sauver Sofiane.","Sofiane te serre dans ses bras. Eli emballe les affaires d’Inès.",f.star?-6:7,3,0,"BBaf","outA")),
 S("Jour 6 · Bibliothèque","Le coffre de la cagnotte","Il reste vingt joueurs. Tu trouves une serrure avec trois molettes. Le premier chiffre est 2, le deuxième son double, le dernier est la somme des deux. Une erreur coûte 1 500 €.",3,"Vas-y, j’ai les mains qui tremblent.",
 O("Composer 246.","Un bruit de pièces résonne dans toutes les chambres. Ton club adore.",10,7,5000,"D"),
 O("Composer 248.","Le coffre se verrouille. On entend les cris de l’autre côté de la porte.",-4,-3,-1500,"d"),
 O("Confier le code à Malo.",l[3]>=62?"Il t’écoute et entre 246. Le coffre est ouvert !":"Il entre 248 sans attendre ta réponse. La serrure se bloque.",3,6,l[3]>=62?5000:-1500,"D")),
 S("Jour 10 · Escalier","Un pacte pour la demi-finale","Plus que huit joueurs. Eli promet de t’expliquer une règle qu’il a comprise avant les autres. En échange, il te demande de mentir à Jade sur le signal de départ.",5,"Je t’ai vu hésiter, là. Ça veut dire oui ou ça veut dire non ?",
 O("Faire croire à Jade qu’il y a deux sonneries.","Jade comprend la combine. Eli te montre comment régler ton appui sur la bascule.",-9,15,0,"Fc","lie"),
 O("Refuser et m’entraîner seul.","Tes chevilles brûlent. Au cinquième essai, la bascule reste droite.",5,7,0,"C"),
 O("Réunir tout le monde pour un entraînement.",pals>=2?"Deux alliés te corrigent. Tu trouves le point d’équilibre.":"Personne n’a envie de livrer ses astuces.",10,pals>=2?11:-5,0,"D")),
 S("Demi-finale · Arène","Le poids d’une promesse","Un plateau, une bille et deux poignées. Tu dois garder la bille au centre plus longtemps que Malo. Tes appuis sont "+(t>=58?"solides.":"encore fébriles."),3,"Je te préviens, j’ai fait dix ans de baby-foot.",
 ...[["Prendre une grande inspiration et bloquer mes coudes.",t>=47],["Imiter la posture de Malo.",l[3]>=62&&t>=43],["Changer de main dès le premier tremblement.",t>=62]].map(([x,ok])=>O(x,ok?"La bille de Malo tombe la première. Jade t’attend déjà pour la finale.":"Ta bille frappe le sol. Malo te tend la main.",ok?9:2,0,0,"","",ok?"":"La bille a touché le sol en demi-finale. Ici, personne ne peut te sauver par un vote."))),
 S("Finale · Château","Le chemin du retour","À l’aller, les dalles se sont allumées dans cet ordre. "+last.join(" · ")+". Pour ouvrir la porte, refais le trajet à l’envers. Le club qui t’a soutenu joue pour "+euro(m)+".",2,f.lie?"Tu vas pas me refaire le coup de la sonnerie, hein ?":"On se revoit de l’autre côté.",
 duel(0),duel(1),duel(2))]}
 const ready=f.sample&&t>=60;
 return [
 S("Miami · Villa","Ton logo sur un post-it","Tu poses ta première veste sur la table. Dans la doublure, tu as cousu une poche pour garder un téléphone pendant l’entraînement. Ton objectif à Miami est de vendre une première série.",4,"Une boutique te reçoit vendredi. En dix secondes, tu lui vends quoi, "+n+" ?",
 O("Une veste testée par les clubs de sport.","Clara appelle une salle du quartier pour organiser un essai en conditions réelles.",3,11,0,"E","sport"),
 O("Une pièce de collection portée par la villa.","Trois candidats la réclament pour la soirée. La boutique attend de voir les chiffres.",13,3,0,"AD","limited"),
 O("Une coupe sur mesure pour les danseurs.","Jade tente un tour sur elle-même. La fermeture lui remonte jusqu’au menton.",5,6,0,"C","dance")),
 S("Jour 2 · Atelier","Le prix de la première pièce","L’atelier ne peut lancer qu’un prototype aujourd’hui. Ta veste actuelle, cousue à la main, n’a pas les finitions demandées par la boutique.",2,"Si tu veux, j’ai une machine dans ma chambre. Bon, y a juste deux réglages.",
 O("Réserver l’atelier pro pour 1 400 €.","Un prototype doublé, avec étiquette et coutures renforcées, arrive le matin suivant.",1,18,-1400,"E","sample"),
 O("Acheter du tissu et le faire avec Jade pour 500 €.","Vous livrez une pièce unique à trois heures du matin. Vous êtes rincés.",6,8,-500,"CC","sample"),
 O("Dépenser 800 € pour un shooting de la maquette.","Les photos sont superbes. Il te reste à faire fabriquer le prototype.",16,-1,-800,"D","photo")),
 S("Jour 3 · Terrasse","Un nom de trop","Malo poste un extrait de tes essayages sous le titre « Ma nouvelle collection ». Dans les commentaires, tout le monde le félicite. Tu es juste tagué sur la dernière photo.",3,"C’est une façon de parler, calme-toi. Tu veux que je marque quoi ?",
 O("Demander une correction avec le lien de la marque.","Il republie. Plusieurs clients te demandent déjà si les poches ferment.",7,8,0,"D","link"),
 O("Le confronter au petit déjeuner.","Sa vidéo et ta réponse explosent. Le mentor annule la séance du matin.",18,-8,0,"d"),
 O("Lui proposer un vrai rôle de modèle.","Il remplace son titre et bloque son jeudi pour les photos.",5,6,0,"DD","model")),
 S("Jour 4 · Coaching","La couture qui lâche",f.sample?"Sur le premier essayage filmé, un fil pend sous l’aisselle.":"Le coach te fait remarquer qu’il manque une pièce finie pour le rendez-vous.",4,"Tu peux passer à la télé en expliquant tes galères. Vendredi, il faut du concret.",
 O(f.sample?"Faire reprendre la pièce pour 600 €.":"Commander un prototype express pour 1 500 €.", "L’atelier livre juste avant la fermeture. Même Jade n’arrive plus à faire craquer les coutures.",2,13,f.sample?-600:-1500,"C","sample"),
 O("Demander à Jade de m’aider.",l[2]>=62?"Elle reprend la veste avec toi. Le prototype est prêt.":"Elle est en rendez-vous jusqu’à demain. Tu fais des fiches de taille en attendant.",3,l[2]>=62?12:5,0,"C",l[2]>=62?"sample":"sizes"),
 O("Tourner une vidéo sur les ratés du métier.","Le public se reconnaît dans l’histoire. L’acheteuse te rappelle sa date limite.",14,1,0,"F")),
 S("Jour 5 · Studio","Vingt minutes de lumière",(f.sport?"Les boxeurs ont réservé le ring.":f.dance?"Jade a trouvé un studio de danse.":"La villa t’attend sur le toit.")+" Le photographe demande qui doit apparaître sur l’affiche.",2,"Je préviens, si c’est encore une photo avec une voiture de location, je m’en vais.",
 O("Montrer la veste en mouvement.","La vidéo montre le téléphone bien calé dans la poche pendant une roulade. L’acheteuse demande à la voir.",7,12,0,"C","demo"),
 O("Prendre la pose avec Malo.",f.model||l[3]>60?"Malo a répété ses poses. La boutique repartage le portrait.":"Malo passe la moitié du temps à chercher sa bonne lumière.",12,f.model||l[3]>60?9:-3,0,"D"),
 O("Payer 400 € pour un catalogue de gros plans.","Les détails de la poche rassurent l’équipe de la boutique.",0,14,-400,"E")),
 S("Jour 6 · Showroom","Le chiffre qui coince","Le devis de l’atelier est de 35 € par veste. La livraison coûte 5 € de plus par pièce. L’acheteuse envisage 50 vestes à 50 € l’unité.",4,"Elle veut vérifier que tu connais ton dossier. Il te reste combien sur les 50 pièces, avant les autres frais ?",
 O("500 €.","Elle entoure le chiffre et passe aux couleurs. Bien joué.",4,13,0,"E"),
 O("750 €.","Tu as oublié la livraison. Le mentor rectifie le devis avec toi.",-1,-9,0,"e"),
 O("Laisser le mentor répondre.","Il annonce 500 €. L’acheteuse voudra te voir sans lui au prochain rendez-vous.",1,2)),
 S("Jour 7 · Boutique","Le moment de signer",ready?"L’acheteuse essaie le prototype et revient avec un bon de commande.":"L’acheteuse a encore des réserves. Elle veut voir une pièce finie et un plan de livraison.",4,"Tu veux faire du volume ou sécuriser une petite série ?",
 O("Proposer 50 vestes à 50 €.","Tu laisses un calendrier précis. La boutique étudie ton dossier ce soir.",4,11,0,"E","small"),
 O("Négocier le double pour deux magasins.",ready&&p>=60?"Le second magasin rappelle. On accepte ton dossier groupé.":"La deuxième adresse se retire. Le bon de commande reste en blanc.",9,ready?5:-4,0,"",ready&&p>=60?"bulk":"refused"),
 O("Refuser de céder la distribution.","Tu préfères rentrer avec ton stock et ouvrir ta propre boutique en ligne.",14,5,0,"","indie")),
 S("Dernier soir · Villa","Le coup de fil",f.small||f.bulk?"La boutique t’envoie la dernière version de la commande. Jade t’installe dans le dressing, seul endroit où le Wi-Fi passe.":"Ton mentor propose de retenter une petite commande juste avant le départ.",2,"Mets le haut-parleur, là. Je veux savoir si je sors les confettis.",
 O("Valider le dossier et envoyer mes mesures.",f.small||f.bulk?"Le dossier est complet. Le verdict tombe dans ta boîte mail.":"Tu envoies tes coordonnées. Il n’y a pas encore d’accord commercial.",2,7,0,"C",f.small||f.bulk?"deal":"wait"),
 O("Proposer 50 pièces et une livraison échelonnée.","La boutique ouvre un dossier de petite série avec ton prototype comme condition de vente.",3,10,0,"E","rescue"),
 O("Garder ma liberté et vendre plus tard.","Le mentor note ton numéro pour un futur salon en France.",8,1,0,"F"))
 ]}

