'use strict';
// Une scène par mois à partir du premier anniversaire. Chaque option porte
// une aptitude, une conséquence immédiate et parfois un lien à faire évoluer.
const Histoires = s => {
  const mois=s.m, c=s.choices, f=s.foyer;
  const doudou=c[3]===0?'mon lapin bleu':'mon livre en tissu';
  const grand=f.fratrie||'Mamie', lien=f.fratrie?7:6;
  const retour=c[7]===0?'C’est le copain de la balle !':'Je reconnais le garçon au seau.';
  const partenaire=c[49]===0?'Sacha':'Inès';
  const complice=s.values[c[49]===0?8:9]>=50;
  const rythme=f.jauge>=60?'Maman pose son sac et vient à ma hauteur.':'Maman est encore au téléphone avec le travail.';
  const scene=(titre,texte,...choix)=>[titre,texte,choix];
  switch(mois){
    case 12:return scene('La boîte du gâteau','Les invités sont partis. Il reste un énorme carton sur le tapis.',
      ['M’installer dedans','Je tiens tout juste. Papa ajoute deux roues au feutre. Voilà ma voiture.',0,5],
      ['Taper dessus','La boîte sonne mieux que mon tambour. Maman prend une cuillère pour m’accompagner.',1,4]);
    case 13:return scene('À petits pas','Une main sur le canapé, l’autre dans le vide. De l’autre côté du tapis, il y a '+doudou+'.',
      ['Lâcher le canapé','Trois pas, puis mes fesses touchent le sol. Tout le monde applaudit.',0],
      ['Appeler papa','Papa me tend un seul doigt. On traverse le salon sans se presser.',2,5]);
    case 14:return scene('Pas touche','Un garçon veut prendre '+doudou+'. '+retour,
      ['Lui montrer comment jouer','Il s’appelle Sacha. Sa mère note notre prénom au dos de son ticket de caisse.',3,8,7],
      ['Le garder contre moi','« Pas maintenant », traduit mamie. Le garçon, Sacha, retourne à son seau.',2,8,-3]);
    case 15:return scene('Le mot magique','Mamie coupe une poire. Je tends la main pour une autre tranche.',
      ['Essayer de dire « encore »','Ça sort en deux morceaux. Mamie me comprend du premier coup.',2,6],
      ['Montrer mon assiette','Mamie pose une petite tranche à côté de la grande. J’essaie de les emboîter.',3]);
    case 16:return scene('Le tunnel',c[12]===0?'Papa ressort ma voiture en carton. Le fond vient de lâcher.':'Mon tambour en carton est percé des deux côtés.',
      ['Passer à travers','Le chat du voisin me regarde sortir, franchement vexé de perdre sa cachette.',0],
      ['Regarder par le trou','Je joue au guichet. Papa me donne des tickets imaginaires.',1,5]);
    case 17:return scene('Deux maisons','Je passe la matinée avec d’autres petits pour la première fois. '+rythme,
      ['Demander un dernier câlin','Je touche la poche de son manteau. Elle me laisse son mouchoir pour la matinée.',2,4],
      ['Rejoindre le coin cuisine','Je sers un café à un ours. Il en reprend trois fois.',1]);
    case 18:return scene('La flaque','Après l’orage, le trottoir est devenu un miroir. '+grand+' me montre le reflet du clocher.',
      ['Sauter à pieds joints','On rentre avec les chaussettes trempées et la même tête de coupable.',0,lien],
      ['Faire flotter une feuille','On suit notre bateau jusqu’à la grille. Il disparaît sous la rue.',3,lien]);
    case 19:return scene('Pas sommeil','Un trait de lumière traverse le volet de ma chambre. Les grands parlent encore dans la cuisine.',
      ['Inventer une chanson','Je fredonne la même berceuse en boucle. Au troisième couplet, plus personne ne parle.',1],
      ['Appeler maman','Elle s’assoit à côté du lit. Je lui raconte ma journée avec quatre mots et mes mains.',2,4]);
    case 20:return scene('Le bac à sable',c[14]===0?'Sacha m’a gardé une pelle.':'Sacha serre son seau. Il me regarde avancer.',
      ['Creuser avec lui','On se rejoint au milieu. Sacha décide qu’on vient de creuser un tunnel.',3,8,8],
      ['Construire une route','Ma route contourne son château. Il pose une feuille au passage piéton.',0,8,1]);
    case 21:return scene('Le tabouret','Papa répare une chaise. Il me confie une boîte de gros bouchons en liège.',
      ['Les trier par taille','Papa réclame un petit bouchon. Je lui tends le bon.',3,5],
      ['Les transformer en bonshommes','Le plus gros a droit à une moustache au feutre. On dirait papa.',1,5]);
    case 22:return scene('Le manteau','Il reste une manche à enfiler et tout le monde attend devant la porte.',
      ['Essayer sans aide','Je trouve enfin la sortie. Ma main surgit sous les applaudissements.',0],
      ['Demander de l’aide','« Aide, s’il te plaît. » Je viens de dire une phrase entière.',2,4]);
    case 23:return scene('La boîte à souvenirs','Mamie veut garder une trace de ma deuxième année. Elle a du papier et un vieux cahier.',
      ['Laisser mon empreinte','Ma main bleue sèche sur la première page. Mamie inscrit la date.',1,6],
      ['Choisir une photo','Sur celle que je choisis, personne ne regarde l’objectif. Tout le monde rit.',3,6]);
    case 24:return scene('Deux bougies','Sacha croit que c’est aussi son anniversaire. Il approche déjà sa bouche du gâteau.',
      ['Souffler ensemble','Il me donne la moitié de son biscuit comme cadeau. Notre premier marché.',2,8,7],
      ['Lui confier le tambour','Je souffle au roulement de tambour. Sacha en redemande.',1,8,3]);
    case 25:return scene('Mon coin à moi',grand+' a tendu un drap entre deux chaises. On peut en faire ce qu’on veut.',
      ['Construire une cabane','Avec deux coussins et une chaussette en guise de sonnette, on est chez nous.',0,lien],
      ['Ouvrir un théâtre','Mon premier spectateur exige une seconde représentation. Je facture un bisou.',1,lien]);
    case 26:return scene('Le camion rouge','Au square, Sacha rentre chez lui avec mon camion. Je l’avais oublié dans son seau.',
      ['Courir pour le rattraper','Sa mère s’arrête. Je récupère le camion et Sacha baisse les yeux.',0,8,-4],
      ['Lui prêter jusqu’à demain','Il promet de me le rendre. C’est la première fois que je prête un truc aussi important.',2,8,6]);
    case 27:return scene('Une roue en moins',c[26]===1?'Sacha revient avec mon camion. Il manque une roue. Il a l’air au bord des larmes.':'En rentrant du square, je découvre qu’une roue manque à mon camion.',
      ['Chercher la roue avec Sacha','On la retrouve sous le banc. Sacha la tient pendant que papa la remet.',3,8,5],
      ['En faire une dépanneuse','Je fixe un bout de ficelle au pare-chocs. Même sur trois roues, mon camion peut aider.',1]);
    case 28:return scene('Le marché du dimanche','La marchande me reconnaît et me propose de choisir le fruit du goûter.',
      ['Commander des fraises','Je demande « une montagne ». Elle me vend une petite colline.',2],
      ['Comparer les abricots','Je cherche les plus parfumés. Mamie me laisse remplir le sachet.',3,6]);
    case 29:return scene('Jour de lessive','Tout le linge propre forme une montagne au milieu du lit.',
      ['Retrouver les paires','Il manque une chaussette. On finit par la retrouver dans la manche de papa.',3,5],
      ['Faire parler les chaussettes','Une chaussette demande l’autre en mariage. Maman filme la cérémonie.',1,4]);
    case 30:return scene('Le grand toboggan','Sacha est déjà en bas. Vu d’ici, c’est drôlement haut.',
      ['Glisser sur les genoux de papa','On atterrit dans le sable, morts de rire. Je veux recommencer.',0,5],
      ['Dire que j’ai peur','Sacha remonte. On choisit le petit toboggan tous les deux.',2,8,5]);
    case 31:return scene('Le soir sans lumière','Une panne plonge le quartier dans le noir. Papa allume sa lampe de poche.',
      ['Inventer des monstres gentils','Le lapin géant sur le mur a la voix de papa. Il a peur des carottes.',1,5],
      ['Écouter le quartier','Le frigo se tait. Pour la première fois j’entends la rivière depuis ma chambre.',3]);
    case 32:return scene('La grande table','Au repas de famille, les adultes se coupent la parole. Je veux raconter ma matinée.',
      ['Lever la main','Mamie me laisse finir. Les autres écoutent mon histoire de flaque du début à la fin.',2,6],
      ['Mimer ma matinée','Je saute par-dessus une flaque imaginaire. Même les cousins veulent essayer.',0]);
    case 33:return scene('Un mur tout blanc','Un feutre ouvert, un mur vide. J’ai dessiné une petite fenêtre. Papa vient d’entrer.',
      ['Tout raconter','Je lui montre le feutre. Il me donne une éponge et on frotte à deux.',2,5],
      ['Cacher le feutre','La pointe dépasse de ma poche. Papa soupire et range les feutres en hauteur.',3,5,-5]);
    case 34:return scene('L’atelier du salon',c[33]===0?'Papa a scotché du papier au mur. Cette fois, il me confie les feutres.':'Papa a sorti les crayons. Il reste à côté de moi pour le premier dessin.',
      ['Dessiner notre famille','Tout le monde a de très longues jambes. Même le chat.',1,5],
      ['Tracer le chemin du parc','Je dessine le pont et les trois bancs. Papa reconnaît le chemin.',3,5]);
    case 35:return scene('Une place à table',f.jauge<45?'Maman finit tard. Papa commence le repas sans elle.':'Maman doit rentrer d’une minute à l’autre.',
      ['Préparer sa place','Je porte sa serviette à deux mains et je choisis sa plus belle cuillère.',0,4],
      ['Lui laisser un message','« On t’a gardé la dernière crêpe. » Je le répète trois fois pour être sûr.',2,4]);
    case 36:return scene('Trois ans et une promesse','Mamie ouvre son cahier. '+(c[23]===0?'Ma main dépasse déjà de l’empreinte bleue.':'Je reconnais toute la famille sur la vieille photo.'),
      ['Dessiner la suite','Je dessine une maison avec une porte assez grande pour faire entrer tout le monde.',1,6],
      ['Dicter un souvenir','Mamie note mes mots, même ceux que j’invente. Le cahier devient notre livre.',2,6]);
    case 37:return scene('Le vélo sans pédales','Papa a trouvé une draisienne d’occasion. Le guidon penche un peu.',
      ['L’essayer sur le plat','Sur trois mètres, mes pieds ne touchent plus le sol !',0,5],
      ['Regarder papa la régler','Je tiens la lampe et je dis quand le guidon est droit.',3,5]);
    case 38:return scene('Le trésor de la poche','Je trouve une pièce de 2 € dans mon manteau. Mamie me dit que je peux la garder.',
      ['Remplir ma tirelire','La pièce fait un bruit énorme. Je la garde pour un projet.',3],
      ['Partager un goûter','J’offre à Sacha la moitié de mon pain au chocolat. Il me laisse le dernier carré.',2,8,6]);
    case 39:return scene('Une cabane à réparer',c[25]===0?'Ma cabane s’est effondrée. Il faut revoir la toiture.':'Le rideau de mon théâtre tombe au beau milieu du spectacle.',
      ['Recommencer avec des pinces','Cette fois, le drap tient. J’invite toute la famille à vérifier.',0,lien],
      ['En faire un bateau','Le drap devient une voile. On part chercher des baleines dans le couloir.',1,lien]);
    case 40:return scene('La porte bleue','La future école ouvre ses portes. Dans la cour, une petite fille nommée Inès ne quitte pas sa mère.',
      ['Lui montrer la dinette','Elle me sert un café qui fait soi-disant pousser les moustaches.',2,9,9],
      ['Faire le tour des lieux','Je trouve les toilettes, le dortoir et une cachette derrière le rideau.',3]);
    case 41:return scene('Un cadeau pour mamie','Il me faut une idée pour remercier mamie de ses mercredis.',
      ['Fabriquer un collier','Elle porte mes grosses perles jusque chez la boulangère.',0,6],
      ['Inventer une histoire','Mon héroïne conduit un train et s’appelle Mamie. Elle exige une suite.',1,6]);
    case 42:return scene('Les billets de train',f.jauge>=55?'On prend le train pour voir mon oncle.':'Le voyage est reporté. Papa transforme le salon en gare pour la journée.',
      ['Contrôler les billets','Je demande même son billet à mon reflet dans la vitre.',2,5],
      ['Compter les arrêts','Après quatre, j’annonce sept. Personne ne veut descendre au sixième de toute façon.',3]);
    case 43:return scene('La veille de la rentrée','Mon sac est presque prêt. Il reste une petite poche libre.',
      ['Y glisser mon souvenir','Je cale '+doudou+' tout au fond. Le sac ferme de justesse.',1],
      ['Y mettre un dessin pour Inès','Je dessine la cour et deux enfants qui se tiennent par la main.',0,9,3]);
    case 44:return scene('Mon premier jour',c[43]===0?'Je serre '+doudou+' dans ma poche. Inès me fait signe depuis la porte.':'Je donne mon dessin à Inès. Elle me propose la place à côté d’elle.',
      ['Me mettre avec Inès','On partage la pâte à modeler. Elle fait les oreilles du lapin, moi les pattes.',2,9,7],
      ['Essayer les puzzles','Je commence par le bord. La maîtresse me laisse finir avant la récré.',3]);
    case 45:return scene('Le nouveau jeu','Dans la cour, Inès propose une course. Sacha voudrait qu’on joue aux pompiers.',
      ['Courir avec Inès','Elle m’attend au virage pour franchir la ligne ensemble.',0,9,6],
      ['Construire une caserne','Sacha décide que le bac à sable est en feu. Toute la cour vient aider.',1,8,6]);
    case 46:return scene('L’accusation','La tour d’Inès vient de tomber. Elle accuse Sacha. J’ai vu la manche de la maîtresse accrocher le toit.',
      ['Dire ce que j’ai vu','La maîtresse s’excuse. Sacha me donne un petit coup de coude complice.',2,8,7],
      ['Aider Inès à reconstruire','On remonte la tour avec une base plus large. Sacha reste dans son coin.',3,8,-6]);
    case 47:return scene('Le goûter de la classe',c[46]!==1?'Sacha a apporté une part de gâteau à Inès.':'Sacha et Inès s’assoient encore à deux tables différentes.',
      ['Les réunir à ma table','Il faut deux tentatives. On finit par échanger les desserts.',2,8,6],
      ['Rester avec Inès','Elle me montre son carnet de monstres. Le plus affreux porte mon prénom.',1,9,4]);
    case 48:return scene('Quatre bougies','Mamie a ressorti notre livre. Il reste juste assez de pages pour raconter une aventure à la fête de l’école.',
      ['Choisir un spectacle','Notre histoire aura une scène, des costumes et un rideau trop grand.',1,6],
      ['Choisir une chasse au trésor','On dessine une croix sur la dernière page. Il faudra trouver ce qu’elle cache.',3,6]);
    case 49:return scene('La distribution',s.values[8]>=s.values[9]?'Sacha veut qu’on fasse équipe comme au square.':'Inès a déjà préparé une liste de rôles pour nous deux.',
      ['Choisir Sacha','Il refuse de se séparer de son camion rouge. On lui trouve un rôle.',2,8,5],
      ['Choisir Inès','Elle sort ses crayons. Tous les monstres du carnet vont participer.',1,9,5]);
    case 50:return scene('Une pièce manquante',c[48]===0?'Il manque du tissu pour le rideau.':'On n’a rien pour cacher nos indices.',
      ['Recycler des cartons','On découpe et on plie. Ça ressemble enfin à ce que j’avais imaginé.',0],
      ['Acheter du matériel · 4 €','Je dépense quatre euros de ma tirelire. Je garde le ticket dans le cahier.',3]);
    case 51:return scene('Le désaccord',c[49]===0?'Sacha veut tout peindre en rouge.':'Inès veut des monstres partout. Même sur les invitations.',
      ['Trouver un compromis','On partage la feuille et les idées. Le résultat est complètement fou.',2,c[49]===0?8:9,6],
      ['Imposer mon idée','J’ai le décor que je voulais. Mon partenaire range ses crayons sans rien dire.',1,c[49]===0?8:9,-9]);
    case 52:return scene('La répétition générale',c[51]!==1?'On connaît chacun notre rôle. Les petits s’installent pour regarder.':'Je commence sans mon partenaire. Il manque tout un morceau de notre histoire.',
      ['Demander du renfort','On recommence ensemble. On a même le temps d’inventer un salut.',2,c[49]===0?8:9,5],
      ['Improviser la suite','Un coussin devient le personnage manquant. Les petits réclament son nom.',1]);
    case 53:return scene('Le jour de la fête',c[48]===0?'Le rideau se coince juste avant mon entrée. Les parents attendent.':'Un coup de vent emporte notre premier indice. Les équipes attendent.',
      ['Faire signe à mon équipe',complice?partenaire+' comprend mon regard. En un instant, la fête reprend.':partenaire+' se demande si je plaisante. On perd quelques minutes avant de repartir.',0,c[49]===0?8:9,complice?5:1],
      ['Raconter ce qui se passe','Tout le monde croit que c’était prévu. Même la maîtresse.',2]);
    case 54:return scene('Un dimanche libre',f.jauge>=60?'Les parents ont enfin deux jours libres ensemble.':'Papa a pris un service de plus. Mamie vient nous chercher.',
      ['Retourner au square','La grande glissade me semble toute petite. J’aide un petit à monter.',0],
      ['Chercher les traces de la fête','Je retrouve un bout de notre décor accroché au grillage. Je le rapporte à mamie.',3,6]);
    case 55:return scene('La lettre',c[49]===0?'Sacha part en vacances et me laisse son adresse.':'Inès m’envoie une carte couverte de monstres marins.',
      ['Dicter ma réponse','Maman écrit tout, même « tu as écrit tout ? ».',2,4],
      ['Dessiner nos vacances','Sur ma carte il y a la mer, des montagnes et notre cuisine au milieu.',1,c[49]===0?8:9]);
    case 56:return scene('La classe des moyens','Une petite nouvelle attend à la porte. Elle tient son sac aussi fort que moi l’an dernier.',
      ['Lui faire visiter la classe','Je connais tous les coins. Elle préfère le rideau, comme moi.',2],
      ['Lui laisser une place','Je pousse les boîtes de crayons pour faire de la place à son cahier.',3]);
    case 57:return scene('Le défi de la récré','Sur le sol, une ligne de craie fait tout le tour de la cour. Qui arrivera au bout sans en sortir ?',
      ['Tenter le parcours','Je rate un virage. Au troisième tour, tout le monde compte mes pas.',0],
      ['Ajouter des énigmes','On doit maintenant donner un nom d’animal à chaque virage.',3]);
    case 58:return scene('Le secret du cahier','Une enveloppe tombe du cahier de mamie. Sur le devant, il y a le prénom de maman.',
      ['La lui rapporter','C’est un dessin de maman à mon âge. Elle me montre sa signature à l’envers.',2,4],
      ['Interroger mamie','Elle me raconte le jour où maman a essayé de poster une lettre sans timbre.',3,6]);
    case 59:return scene('La dernière page','Au fond du cahier, une seule page blanche. Mamie me passe le crayon.',
      ['Y dessiner ma bande','Je nous dessine au square. Sacha et Inès signent à côté de moi.',1],
      ['La garder pour plus tard','J’écris un grand point d’interrogation. Mamie me promet un deuxième cahier.',2,6]);
  }
};
if(typeof module!=='undefined')module.exports=Histoires;
