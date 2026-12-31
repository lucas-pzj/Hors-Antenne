"use strict";
function guest(g){
 const {flags:f,links:l,seed,p,t,m,name:n}=g,S=scene,O=opt;
 if(g.show===0){
 const fake=seed%2===0;
 const spot=(i)=>{const ok=i===fake;return O(i?"Désigner le ticket de cinéma.":"Désigner le billet de train.",ok?"Clara retourne l’objet. Un tampon de la production confirme que tu as raison.":"Clara ouvre une enveloppe. C’est l’autre objet que la prod a fabriqué.",ok?12:-2,ok?9:-6,0,"",ok?"debunk":"wrong")};
 return [
 S("Jour 18 · Hôtel","Un ticket pour la maison","L’équipe de Secret Story t’attend au parking. Tu connais Inès depuis le lycée. Elle t’a fait venir pour démasquer un faux indice, à condition de ne jamais révéler votre lien.",4,"Tu as vingt-quatre heures, "+n+". Si on découvre qui t’a invité, tu perds sa confiance.",
 O("Entrer comme un touriste qui s’est trompé de porte.","Malo ouvre en peignoir. Tu lui demandes où est la réception. Il t’y conduit vraiment.",15,-2,0,"D"),
 O("Me présenter en spécialiste des enquêtes.","Jade pose trois photos sur la table avant même que tu aies enlevé ta veste.",6,6,0,"C"),
 O("Faire une entrée surprise pendant le dîner.","Inès manque de crier ton surnom du lycée. Eli vous observe.",11,-6,300,"aF","caught")),
 S("19 h · Salon","Le soir de l’avant-première","Deux billets portent la date du 14 mai. Un cinéma à Nice à 20 h 30 et un train au départ de Lille à 20 h 40. Sofiane jure qu’il était seul ce soir-là.",1,"Y en a forcément un de faux. Et je crois que c’est Inès qui l’a fabriqué.",
 O("Vérifier les images des caméras extérieures.",fake?"On voit clairement Sofiane monter dans le train à Lille.":"La caméra du cinéma de Nice le filme en train de renverser son pop-corn.",3,10,0,"","proof"),
 O("Négocier un indice avec Jade.",fake?"Elle te montre un selfie de Sofiane dans le train. L’horloge indique 20 h 41.":"Sur un selfie de 20 h 32, Sofiane est dans la salle de cinéma à Nice.",7,3,0,"C","proof"),
 O("Interroger tout le monde en criant « contrôles ! ».","L’imitation est excellente. Personne n’a de preuve à te donner.",15,-4,150,"D")),
 S("21 h · Couloir","La photo de classe","Malo reconnaît la bague que tu portes. Il a vu la même sur une vieille photo dans la chambre d’Inès.",3,"Tu connais qui ici, en vrai ?",
 O("Détourner le sujet avec une anecdote de casting.","Il veut connaître le nom de la personne qui a raté sa cascade. Tu souffles.",5,5,0,"A"),
 O("Avouer que je connais Inès depuis le lycée.","Inès se lève et quitte la table. Le lien qui devait rester discret est dans le teaser du prime.",16,-26,400,"aa","betray"),
 O("Demander à Jade d’intervenir.",l[2]>=62?"Jade lance une partie de cache-cache et t’arrache au couloir.":"Jade aussi veut une réponse. Tu files au confessionnal.",8,l[2]>=62?11:-6,0,"C")),
 S("23 h · Confessionnal","Lequel est faux ?",f.proof?"Tu as vu une preuve qui situe Sofiane "+(fake?"dans le train à Lille.":"dans le cinéma de Nice."):"Tu n’as que les deux billets et ton intuition.",4,"À toi de désigner l’indice fabriqué par la production.",
 spot(true),spot(false),O("Passer la main à Inès.","Inès refuse de prendre le risque. Le faux reste en jeu.",-6,5,0,"A")),
 S("Lendemain · Sas","Une dernière question","Au moment de la sortie, l’écran affiche un message du public. « Est-ce que tout le monde joue franc jeu dans cette maison ? »",0,f.betray?"Tu leur as déjà raconté pas mal de trucs sur moi.":"Tu peux répondre sans donner de nom. Enfin, si tu veux.",
 O("Rendre hommage à l’enquête de la maison.","Inès te glisse sa bague dans la main. Le sas s’ouvre.",5,10,0,"A"),
 O("Faire mon classement des meilleurs bluffeurs.","La vidéo devient le morceau le plus repris du prime.",14,-8,300,"d"),
 O("Donner ma version à Clara hors micro.","Elle s’engage à la transmettre aux habitants après le prime.",-2,14,0,"E"))
 ]}
 if(g.show===1){
 const av=l[1]>=62,bv=l[5]>=62;
 return [
 S("Miami · Jour 12","La table des ex-potes","Tu débarques pour un set unique avec deux anciens potes, Sofiane et Eli. Depuis qu’ils se disputent le crédit d’une soirée, ils ne peuvent plus se voir. Le club veut les deux ou rien.",4,"Tu les connais, "+n+". Si j’envoie le même van, y en a un qui rentre à pied.",
 O("Aller chercher Sofiane à l’aéroport.","Il te raconte sa version pendant une heure. Il ne parle jamais d’argent, seulement d’un nom effacé.",4,6,0,"BB"),
 O("Retrouver Eli aux platines.","Eli te montre la vieille affiche. Un des deux noms a été recouvert d’un autocollant.",6,5,0,"FF"),
 O("Les convier à une soirée surprise.","Ils se toisent pendant tout le dîner. Malo a mis la table en forme de ring.",14,-5,250,"D")),
 S("Villa · 17 h","Le troisième nom","Jade retrouve l’affiche originale sur son téléphone. Les deux DJ figuraient dessus. C’est le club qui a fait imprimer une deuxième version pour sa tournée.",2,"On peut leur montrer ça, ou les laisser continuer à se faire la guerre pour un fichier mal recadré.",
 O("Montrer l’original aux deux en privé.","Ils comparent les deux versions. Pour la première fois depuis des mois, ils parlent au lieu de s’engueuler.",3,12,0,"BF","proof"),
 O("Projeter les deux affiches à l’apéro.","Toute la villa hue le mauvais cadrage. Sofiane n’aime pas qu’on se mêle de ses histoires.",17,-8,200,"bF","proof"),
 O("Confier l’affiche à Jade.","Elle fait le tour des chambres avec son téléphone. Chacun a le temps de réfléchir.",5,5,0,"BCF")),
 S("Plage · 19 h","Un seul micro","Le club appelle. Le régisseur a deux platines mais un seul retour casque. Eli n’a aucune envie de le lâcher.",5,"Je peux partager si on répète. Je veux pas découvrir sa transition devant six cents personnes.",
 O("Faire une répétition à trois sur la plage.","À la quatrième tentative ils se tapent dans la main. Pas de témoin à part un type en paddle.",6,12,0,"BF","prep"),
 O("Promettre le casque à Eli.","Il accepte de venir. Sofiane exige le premier passage.",8,-5,350,"FFb"),
 O("Faire ouvrir la soirée par Sofiane.","Il envoie sa playlist à l’équipe. Eli n’a toujours pas confirmé.",10,0,100,"BBf")),
 S("Minuit · Loges","Le pacte du parking",av&&bv?"Les deux sont dans ta loge. Ils attendent ton signal.":"Il manque encore une signature sur le contrat du duo.",1,"Tu nous présentes comment sur scène ? Et réfléchis bien.",
 O("Annoncer les deux noms au même niveau.",av&&bv?"Ils entrent ensemble et prennent la salle par surprise.":"Ils ne s’accordent pas sur l’ordre de passage. Tu ouvres en solo.",11,6,250,"BF",av&&bv?"duo":"alone"),
 O("Partager mon cachet pour payer une répétition.",f.proof||f.prep?"Le dernier doute disparaît. Les deux s’installent derrière les platines.":"La répétition finit en débat sur l’affiche. Tu dois ouvrir sans eux.",6,12,-400,"BF",f.proof||f.prep?"duo":"alone"),
 O("Faire mon set seul et les laisser décider.","Tu sauves la soirée en solo. Les deux restent au fond de la salle.",18,-10,650,"D")),
 S("Aube · Piscine","Le lendemain sans filtre",f.duo?"Les deux compères mangent des céréales dans le même saladier.":"Les deux DJ sont encore assis aux deux bouts de la piscine.",5,"On est obligés de faire une interview sur l’embrouille ?",
 O("Leur laisser choisir ce qui part en interview.","La prod récupère un récit plus calme. Les deux se parlent sans micro.",3,14,0,"BF"),
 O("Débriefer avec toute la villa.","Le débat repart dès que Malo ressort l’affiche. Le public en redemande.",16,-10,180,"D"),
 O("Raconter seulement les coulisses du club.","Clara garde le moment où tout le monde cherchait le retour casque.",9,4,0,"E"))
 ]}
 if(g.show===2){
 const level=t>=50;
 return [
 S("Jour 11 · Grille","Un invité chez les stratèges","Le château est coupé en deux. Tu entres avec une mallette qui peut rapporter 10 000 € à la cagnotte des abonnés. Tu dois convaincre deux camps de se prêter au même défi.",4,"Pas de vote pour toi. Ton billet retour est déjà pris pour demain.",
 O("Ouvrir la mallette devant le groupe.","Le bruit des jetons attire les deux camps au pied de l’escalier.",13,2,0,"D"),
 O("Réunir les capitaines au calme.","Inès et Sofiane s’accordent pour écouter les règles ensemble.",3,12,0,"AB"),
 O("Faire durer le suspense jusqu’au dîner.","Le château passe trois heures à t’inventer des missions.",17,-8,250,"c")),
 S("Salon · 16 h","Le choix du duo","Un joueur doit guider l’autre à l’aveugle. Ils seront séparés par un rideau et n’auront que six mots pour communiquer.",0,"Si tu prends Sofiane, tu le préviens qu’il parle déjà trop avec les mains.",
 O("Désigner les deux capitaines.","Inès et Sofiane répètent six mots. Ils en disputent déjà quatre.",13,-3,0,"AB"),
 O("Faire tirer un nom par chaque camp.","Malo et Jade sont choisis. Ils inventent un code à base de prénoms de cousins.",4,10,0,"CD"),
 O("Faire voter le château.","Le tirage finit à égalité. Les capitaines désignent deux volontaires.",8,5,150,"C")),
 S("Arène · 18 h","La répétition","Le duo va devoir reproduire un motif. Les trois dalles portent les numéros 2, 4 et 8. La quatrième doit poursuivre la même progression.",3,"Si on se plante à la répétition, ça compte pas, si ?",
 O("Répondre 16 et expliquer le doublement.","Ils mémorisent la logique sans perdre un mot de leur code.",4,12,0,"D","math"),
 O("Répondre 12 à toute vitesse.","Jade reprend le calcul au tableau. Le chrono des essais est passé.",11,-8),
 O("Laisser les joueurs s’entraîner seuls.","Ils trouvent la réponse juste avant le gong.",3,4,0,"C")),
 S("Arène · 19 h","Doubler ou assurer ?",level?"Les deux camps échangent enfin leurs astuces.":"Personne n’ose demander le code de l’autre groupe.",4,"Le parcours court vaut 5 000 €. Sur le long, il vous faut le bon code et un duo qui se fait confiance.",
 O("Assurer le parcours court.","Les cinq portes s’ouvrent. La cagnotte grimpe de 5 000 €.",5,8,0,"","pot"),
 O("Choisir le parcours long.",level&&f.math?"Ils doublent à chaque marche. Les dix portes s’ouvrent. 10 000 € de plus !":"Le duo perd le fil en cours de route. Aucune somme n’est ajoutée.",level&&f.math?18:6,level&&f.math?7:-9,300,"",level&&f.math?"potBig":"fail"),
 O("Donner mon droit de décision aux joueurs.",level?"Ils optent pour le court et rapportent 5 000 €.":"Les capitaines n’arrivent pas à se départager dans le temps imparti.",8,4,0,"AB",level?"pot":"fail")),
 S("Départ · Cour","L’enveloppe vide","Malo te tend une enveloppe. À l’intérieur, une feuille blanche. Au dos, il demande si tu as compris qui trahissait qui.",3,"Un conseil pour la prochaine arène, avant que tu partes ?",
 O("Lui rappeler qui a partagé son code.","Le conseil circule et détend les deux tables.",6,7,0,"D"),
 O("Donner mon pronostic face caméra.","Les joueurs se ruent au confessionnal pour répondre.",16,-8,300,"a"),
 O("Garder le silence sur les alliances.","La prod apprécie que tu gardes ton rôle d’arbitre.",0,12,0,"E"))
 ]}
 const who=f.jade?2:3,student=cast[who][0],good=l[who]>=62;
 return [
 S("Miami · Jour 15","Le billet pour le défilé","Une agence t’envoie coacher un seul talent de la villa avant le casting de vendredi. Jade a déjà défilé. Malo a cousu son premier pantalon hier soir.",4,"J’ai un créneau, "+n+". Une personne. Tu embarques qui ?",
 O("Choisir Jade pour son expérience.","Jade te montre son book. Sa meilleure photo date de ses 19 ans.",5,7,0,"C","jade"),
 O("Parier sur le premier défilé de Malo.","Malo se filme en marchant dans le couloir. Même les voisins regardent.",13,-2,0,"D","malo")),
 S("Villa · Dressing","Trois tenues et un fer cassé",student+" arrive avec une valise froissée. Le styliste a demandé une tenue simple qui laisse voir la démarche.",who,"Je peux garder les lunettes ? Je vois rien avec, mais ça fait pro.",
 O("Faire un essai en jean et débardeur.","Le styliste voit enfin la silhouette qu’il cherchait.",5,10,0,f.jade?"C":"D","look"),
 O("Garder les lunettes pour une vidéo d’arrivée.","La vidéo est reprise par toute la villa. Le styliste attend toujours les essais.",16,-6,250),
 O("Payer un styliste local pour le dernier essayage.","Il emprunte une veste à l’agence et obtient les mesures demandées.",3,14,-250,"","look")),
 S("Studio · 11 h","Le trou noir","À deux pas de la fin du podium, "+student+" oublie le demi-tour. Le directeur de casting pose son café. Ça arrive au pire moment.",who,"J’ai le cœur qui tape jusque dans les genoux.",
 O("Compter les pas à voix basse depuis les coulisses.","Le rythme revient, le sourire aussi.",4,10,0,f.jade?"C":"D","walkprep"),
 O("Prendre la place sur le podium pour montrer.","Tout le monde regarde ta démarche. Ton élève reste derrière le rideau.",15,-8,300,f.jade?"c":"d"),
 O("Demander une pause au directeur.","L’agence accorde cinq minutes pour reprendre son souffle.",4,5,0,"E")),
 S("Casting · 14 h","La dernière place",student+" peut repasser une seule fois. L’agence veut une entrée sobre et une sortie nette.",who,"Tu crois que je peux le faire sans toi ?",
 O("Laisser le podium à mon élève.",good&&(f.look||f.walkprep)?"Le directeur appose une étoile sur la fiche. Une place au défilé !":"La sortie hésitante laisse le directeur sur sa faim.",11,5,0,"",good&&(f.look||f.walkprep)?"walk":"no"),
 O("Proposer un duo de démonstration.",t>=58?"L’agence accepte. Ton élève entre au programme.":"Le directeur préfère un passage solo et clôt les essais.",9,4,150,"",t>=58?"walk":"no"),
 O("Retirer la candidature pour protéger son image.","Le book revient dans le sac. Le casting est terminé.",-2,10,0,"E")),
 S("Villa · Retour",f.walk?"Le nom sur la liste":"Le premier refus","La villa veut tout savoir. "+student+" te passe son téléphone pour enregistrer un message à sa famille.",who,"On garde le moment où j’ai buggé ?",
 O("Demander son avis avant de publier.","La famille reçoit une version privée et le public une photo du studio.",5,12,0,"E"),
 O("Monter les meilleurs moments avec son accord.","La vidéo montre les essais et les progrès. Elle fait le tour des comptes mode.",12,1,100),
 O("Proposer une interview croisée à la prod.","Vous passez deux heures à raconter la journée depuis le début.",9,5,240,"E"))
 ]}

