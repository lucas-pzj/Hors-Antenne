'use strict';
// Toute la logique de la première année est indépendante du navigateur.
const Annee = (() => {
  const stats = ['Santé','Bonheur','Curiosité','Sociabilité','Maman','Papa','Mamie'];
  const months = 'Janvier Février Mars Avril Mai Juin Juillet Août Septembre Octobre Novembre Décembre'.split(' ');
  const actions = [
    ['Écouter les bruits',0,2,[
      'La pluie fait des petits claquements sur le volet. J’ouvre grand les yeux.',
      'Un bus soupire sous la fenêtre. Je tourne la tête vers la rue.',
      'J’ai reconnu le bruit des clés avant que la porte s’ouvre.']],
    ['Suivre la lumière',0,2,[
      'Une tache de soleil traverse mon drap. Mes yeux la suivent.',
      'L’ombre du rideau danse sur le plafond. Je la regarde jusqu’au soir.',
      'Le reflet d’une montre défile sur le mur. Je tends la main.']],
    ['Attraper le hochet',3,2,[
      'J’attrape enfin l’anneau. Je le lâche aussitôt, pour voir.',
      'Ça fait du bruit quand je secoue le poignet !',
      'Je tends mon hochet à papa. Il croit que je vais lui laisser.']],
    ['Jouer à coucou',5,3,[
      'Papa cache son visage. Son nez dépasse. Je suis mort de rire.',
      'Cette fois, c’est moi qui tire sur le tissu.',
      'Je cache un seul œil. Personne ne me voit, évidemment.']],
    ['Explorer le tapis',7,0,[
      'Je roule sur le ventre pour rejoindre le bord du tapis.',
      'La couture me chatouille le bout des doigts.',
      'Je traverse tout le tapis pour attraper une chaussette.']],
    ['Empiler des cubes',9,2,[
      'Deux cubes l’un sur l’autre. Ma première tour !',
      'Je fais tout tomber avec mon coude. C’est presque mieux.',
      'Je tends un cube à maman. À elle de trouver l’équilibre.']],
    ['Écouter maman chanter',0,4,[
      'Maman reprend le même refrain, tout bas. Mes paupières se ferment.',
      'Elle oublie la fin de la chanson et invente des mots.',
      'Je lui réponds par un grand « aaaah ». Elle recommence.']],
    ['Se blottir contre papa',0,5,[
      'J’entends le cœur de papa contre mon oreille.',
      'Sa barbe me pique la joue. Je replonge dans son pull.',
      'Papa s’endort avant moi. Je le réveille en tirant sur son col.']],
    ['Écouter mamie raconter',0,6,[
      'Mamie me raconte la première bêtise de maman.',
      'Elle imite le train qu’elle prenait pour venir ici.',
      'Elle me montre son vieil album. On a les mêmes joues.']]
  ];
  const scenes = [
    ['Mon premier soir','La lumière du couloir passe sous la porte. Deux voix me répondent. Que faire ?',[
      ['Écouter la chanson','La voix de maman tremble un peu. Je m’endors avant la fin.',4],
      ['Serrer le doigt de papa','Papa n’ose plus bouger. On reste là tous les deux.',5]]],
    ['La drôle de grimace','Mamie tire la langue au-dessus de mon berceau. Elle attend une réaction.',[
      ['Tenter de l’imiter','Je tire la langue. Mamie va le raconter à toute la famille.',6],
      ['Observer ses lunettes','Dans ses verres, je vois deux petits bébés qui me regardent.',2]]],
    ['Première sortie','Sur le marché, une vendeuse me fait un grand signe. Derrière elle, le store claque au vent.',[
      ['Répondre par un sourire','La vendeuse s’arrête en pleine phrase pour me sourire.',3],
      ['Regarder le store','Je suis des yeux les rayures du tissu jusqu’au bout de la rue.',2]]],
    ['Le grand déballage','Un colis pour moi ! Dedans, un lapin bleu et beaucoup trop de papier.',[
      ['Adopter le lapin','J’enfouis le nez dans son oreille. Il sent la lessive.',1],
      ['Froisser le papier','Je serre le papier. Ce bruit-là, je veux le refaire.',2]]],
    ['Dans le bus','Les portes se referment. Un autre bébé me fixe depuis sa poussette.',[
      ['Lancer un grand cri','Il me répond. Toute la rangée se retourne.',3],
      ['Suivre le paysage','Les platanes défilent et je finis par m’endormir.',0]]],
    ['La première purée','Une tache orange sur la cuillère. Papa a même mis un tablier.',[
      ['Ouvrir la bouche','La carotte gagne sa place au menu. Le bavoir aussi.',0],
      ['Prendre la cuillère','J’ai repeint le tablier de papa. Il appelle ça de l’art.',5]]],
    ['Le dimanche de mamie','Mamie a ressorti un vieil album et sa petite boîte à musique.',[
      ['Toucher les photos','Sur une photo maman a exactement ma tête. Mamie éclate de rire.',6],
      ['Faire tourner la boîte','Le petit cheval tourne moins vite à la fin. Je le pousse du doigt.',2]]],
    ['Mon premier copain','Au parc, un petit garçon roule une balle jusqu’à mes pieds. Il attend.',[
      ['Renvoyer la balle','Notre partie dure dix minutes. On se reverra au parc.',3],
      ['Examiner les coutures','J’inspecte la balle avant de la rendre. Il me prête aussi son seau.',2]]],
    ['Une nuit ailleurs','Je dors chez mamie. Son parquet craque au moindre pas.',[
      ['Appeler mamie','Elle me rejoint et me raconte une histoire dans le noir.',6],
      ['Chercher mon repère','Je retrouve l’odeur de la maison sur la manche de mon pyjama.',1]]],
    ['Le canapé','Je m’accroche au bord du canapé. Papa tend les bras. La table basse semble loin.',[
      ['Tendre les bras','Je me redresse et tombe dans ses bras. Il applaudit.',5],
      ['Me déplacer de côté','Deux pas le long du canapé et me voilà au bout !',0]]],
    ['La répétition','Maman et papa font de grands gestes pour me faire dire leur prénom. Mamie filme.',[
      ['Dire « ma »','Maman a déjà envoyé la vidéo à toute la famille.',4],
      ['Dire « pa »','Papa repasse la vidéo au ralenti, pour être sûr.',5],
      ['Dire « boum »','Fou rire général. Voilà mon premier mot officiel.',3]]],
    ['La veille de la fête','Une guirlande attend sur la table. La famille prépare mon premier anniversaire.',[
      ['Danser sur les genoux de maman','Elle suit mon rythme. On tient la danse de demain.',4],
      ['Montrer les décorations','Je pointe chaque couleur. Papa me les nomme une par une.',2]]]
  ];
  function create(name='Noé',city='Romans-sur-Isère',face=0){
    const s={name,city,face,m:0,coins:0,values:[84,72,48,54,67,65,41],history:[],used:{},totals:actions.map(()=>0),choices:[],logs:[]};
    log(s,'Ma naissance','Je viens de naître à '+city+'. Maman s’appelle Sarah, papa s’appelle Malik. Mamie Rose est arrivée avant même que j’ouvre les yeux.');
    s.history.push(s.values.slice());
    return s;
  }
  function log(s,title,body){s.logs.push({m:s.m,title,body});}
  function gain(s,k,n){s.values[k]=Math.min(100,s.values[k]+n);}
  function act(s,i){
    const a=actions[i], count=s.used[i]||0;
    if(!a||s.m<a[1]||s.m>=12||count>=3)return false;
    s.used[i]=count+1;
    s.totals[i]++;
    gain(s,a[2],1);
    if(a[2]>3)gain(s,1,1);
    log(s,a[0],a[3][count]);
    return true;
  }
  function decide(s,i){
    const scene=scenes[s.m], choice=scene?.[2][i];
    if(!choice||s.choices.length!==s.m)return false;
    s.choices.push(i);
    gain(s,choice[2],3);
    log(s,scene[0],choice[1]);
    return true;
  }
  function next(s){
    if(s.m>=12||s.choices.length!==s.m+1)return false;
    s.history.push(s.values.slice());
    s.m++;
    s.used={};
    const c=s.choices,t=s.totals;
    switch(s.m){
      case 1:log(s,'Un air familier',c[0]===0?'Trois notes suffisent. Je reconnais la chanson de mon premier soir.':'Je serre le doigt de papa dès qu’il me prend. C’est devenu notre façon de dire bonjour.');break;
      case 2:log(s,'Retour au travail','Papa reprend le travail. Mamie vient le mardi. '+(c[1]===0?'Elle a déjà préparé une nouvelle grimace.':'Cette fois, elle a mis ses lunettes rouges.'));break;
      case 3:log(s,'Un colis à mon nom','Le facteur connaît déjà mon prénom. Mon oncle m’a envoyé un cadeau.');break;
      case 4:log(s,'En route',c[3]===0?'Le lapin bleu a droit à sa place dans ma poussette.':'Maman a trouvé un petit livre en tissu qui crépite comme le papier du colis.');break;
      case 5:log(s,'À table','La chaise haute prend toute la place dans la cuisine. Papa a passé la soirée à la monter.');break;
      case 6:s.coins+=20;log(s,'Six mois déjà','Mamie glisse 20 € dans ma tirelire. '+(t[8]>=3?'Elle a apporté l’album dont elle me parle si souvent.':'Elle veut me montrer maman quand elle était petite.'));break;
      case 7:log(s,'La couverture du parc',t[2]>=3?'Je secoue mon hochet pour attirer les curieux.':'On m’installe dans l’herbe pour la première fois. Les brins me chatouillent les mollets.');break;
      case 8:log(s,'Le petit sac',c[3]===0?'Le lapin bleu dépasse de mon sac. Mamie a promis de ne pas l’oublier.':'Mon livre qui crépite est prêt pour ma première nuit chez mamie.');break;
      case 9:log(s,'Au parc',c[7]===0?'Mon copain me reconnaît. Cette fois, il a apporté deux balles.':'Mon copain me tend son seau. Il a gardé un caillou tout lisse pour moi.');break;
      case 10:log(s,'Je me lance',c[9]===0?'Papa recule un tout petit peu chaque fois qu’il me tend les bras.':'Le canapé ne suffit plus. Je vise le fauteuil, à trois pas.');break;
      case 11:log(s,'Une enveloppe','Mon oncle glisse 10 € dans ma tirelire et signe la carte « '+['Ma','Pa','Boum'][c[10]]+' ».');s.coins+=10;break;
      case 12:log(s,'Ma première bougie', (c[11]===0?'On refait notre danse devant toute la famille. ':'Papa accroche la guirlande juste au-dessus de ma chaise. ')+(c[0]===0?'Maman chante la chanson de mon premier soir. Cette fois je reste éveillé jusqu’au bout.':'Je serre le doigt de papa, comme le soir de ma naissance. Cette fois, c’est pour l’emmener jusqu’au gâteau.'));break;
    }
    return true;
  }
  return {create,act,decide,next,stats,months,scenes,actions};
})();
if(typeof module!=='undefined')module.exports=Annee;
