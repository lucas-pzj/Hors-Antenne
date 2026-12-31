'use strict';
const Enfance = ((base,recit)=>{
  const stats=[...base.stats,'Fratrie','Sacha','Inès'];
  const skills=['Motricité','Imagination','Langage','Observation'];
  const talents=['Le geste sûr','Une idée à la seconde','Le sens du récit','Un œil de lynx'];
  const roads=['sur les terrains de sport','dans un atelier de dessin','sur une scène de théâtre','au fond d’un laboratoire'];
  const jobs=['Commerce','Soins','Restauration','Enseignement','Transport','Artisanat'];
  const careers=['responsable de rayon','responsable d’équipe','chef de service','responsable de projet','responsable de secteur','responsable d’atelier'];
  const centers=['du magasin','du centre de soins','du restaurant','de l’école','du dépôt','de l’atelier'];
  const habits=['À l’écoute','Goût du défi','Aventure'];
  const bonus={
    17:[2,'Expliquer ce qui me rassure','Je demande à maman de revenir après la sieste. Cette fois je sais à quoi m’attendre.',4],
    20:[0,'Faire un pont en sable','Je tasse du sable humide autour du seau. Sacha fait passer sa voiture dessous.',8],
    27:[1,'Transformer le camion en fusée','Un compte à rebours plus tard, la roue perdue est déjà loin derrière nous.',8],
    31:[3,'Reconnaître le chant du merle','Je le pointe du doigt avant que la lumière revienne. Papa l’a entendu aussi.',5],
    37:[0,'Faire un petit slalom','Je contourne deux bouteilles sans poser les pieds. Papa se met à courir derrière moi.',5],
    40:[2,'Inventer un mot de passe','Inès me souffle « cornichon ». On a déjà un secret pour la rentrée.',9],
    46:[3,'Retrouver le fil accroché au toit','Un fil du gilet de la maîtresse dépasse des briques. Inès s’excuse auprès de Sacha.',8],
    51:[1,'Déplier un décor réversible','On retourne le carton. Chaque côté raconte une version différente de l’histoire.',-1],
    53:[2,'Lancer une devinette au public','Pendant que les parents cherchent la réponse, mon équipe répare tout.',-1],
    57:[0,'Marcher à reculons','Je recule tout doucement jusqu’à la ligne. Les petits s’inventent un nouveau jeu.']
  };
  // label, âge de début, âge de fin exclusif, axe de pratique, lien, récits
  const plus=[
    ['Faire rouler un ballon',12,36,0,null,'Je vise les pieds de la table. Le ballon trouve le panier à linge.|Je dose mon geste. Il revient pile dans mes mains.|Je traverse le couloir avec mon ballon sous le bras.'],
    ['Imiter les animaux',12,36,2,null,'Je miaule devant la fenêtre. Un vrai chat me répond.|Je fais la vache en montrant un cheval. On y est presque.|Je connais même le cri du canard. Toute la maison aussi.'],
    ['Peindre avec les doigts',12,60,1,null,'Je laisse des empreintes bleues sur la feuille.|Je mélange du jaune et du bleu. De l’herbe !|Je transforme les taches en un troupeau de tortues.'],
    ['Chercher les différences',12,60,3,null,'Je compare deux pages de mon livre préféré.|Une chaussure a changé de pied. Je la pointe du doigt.|Bingo, le chien a perdu une tache !'],
    ['Danser sur le tapis',18,60,0,null,'Je me balance en suivant le rythme.|J’ajoute un tour sur moi-même. Le canapé amortit mon arrivée.|Je termine les bras en l’air comme une vraie star.'],
    ['Modeler une figurine',24,60,1,null,'Je roule la pâte en boule.|J’ajoute de toutes petites oreilles.|Ce qui devait être un lion est finalement un hamster.'],
    ['Jouer à la marchande',24,60,2,null,'Je range les fruits et j’annonce les prix.|Je négocie une banane contre deux chaussettes.|Le magasin ferme pour cause de goûter.'],
    ['Planter des graines',30,60,3,null,'Je cherche un coin ensoleillé.|Je fais trois trous dans le terreau.|Je plante une étiquette à côté de chaque graine.'],
    ['Faire un parcours',36,60,0,null,'Les coussins sont des îles. Le sol, de la lave.|Je saute en gardant les deux pieds joints.|Je termine sans renverser ma tour de coussins.'],
    ['Jouer la comédie',36,60,2,null,'Je répète une réplique devant la glace.|Je joue les deux rôles et je change de voix.|J’arrive à finir sans rire. Enfin presque.'],
    ['Fabriquer un masque',42,60,1,null,'Je trace le contour de mon visage.|Je me dessine des moustaches immenses.|J’enfile mon masque et je passe incognito dans le salon.'],
    ['Écouter les histoires de maman',12,60,2,4,'Maman me raconte sa première journée de travail.|Je lui pose une question sur son enfance.|On invente une autre fin à sa journée.'],
    ['Bricoler avec papa',12,60,0,5,'Papa me laisse choisir les couleurs.|Je teste notre construction. Les roues tournent !|On signe sous le châssis tous les deux.'],
    ['Remplir le cahier de mamie',12,60,3,6,'Mamie prépare une page neuve.|On cherche ensemble la plus jolie feuille à coller.|Je choisis le ruban qui garde notre page.'],
    ['Partager mes jouets',0,60,1,7,'On fait passer une balle de main en main.|On cache un jouet sous un coussin.|On finit par rire au même moment.'],
    ['Inviter Sacha au square',15,60,0,8,'On se donne rendez-vous au bac à sable.|On fait des traces dans le sable avec nos pieds.|On relie nos deux châteaux par une route.'],
    ['Dessiner avec Inès',41,60,1,9,'Inès me laisse choisir le premier monstre.|Je rajoute une tête à son dragon.|On invente un nom impossible à prononcer.']
  ];
  const actions=base.actions.map(([title,min,k,body],i)=>({title,min,max:[18,18,12,24,12,24,12,12,12][i],k,body,skill:[3,3,0,2,0,1,2,0,1][i],link:i>=6?k:null}))
    .concat(plus.map(([title,min,max,skill,link,body])=>({title,min,max,skill,link,body:body.split('|')})));
  const cap=v=>Math.min(100,Math.max(0,v));
  const add=(s,title,body)=>s.logs.push({m:s.m,title,body});
  const relative=(s,i)=>[s.foyer.mere,s.foyer.pere,s.foyer.mamie,s.foyer.fratrie,'Sacha','Inès'][i-4];
  const known=(s,i)=>i===7?!!s.foyer.fratrie:i===8?s.m>=15:i===9?s.m>=41:true;
  const who=(s,i)=>i===7?s.foyer.fratrie:stats[i];
  const available=(s,a)=>a&&s.m>=a.min&&s.m<a.max&&known(s,a.link);
  function upgrade(s,o={}){
    if(s.foyer)return s;
    const mother=Number(o.mjob??1),father=Number(o.pjob??4),f=s.foyer={
      mere:o.mere||'Sarah',pere:o.pere||'Malik',mamie:o.mamie||'Rose',fratrie:o.fratrie||'',
      ages:[Number(o.mage||29),Number(o.page||31)],jobs:[mother,father],style:[Number(o.ms||0),Number(o.ps||2)],
      gifts:[Number(o.mt??2),Number(o.pt??0),Number(o.gt??3)],
      budget:Number(o.budget??1),jauge:55,grades:[0,0],news:[],contacts:[0,0,0,0,0,0],last:[0,0,0,0,0,0]
    };
    f.jauge=[31,55,72][f.budget];
    s.values.push(f.fratrie?56:0,32,28);
    s.history.forEach(v=>v.push(f.fratrie?56:0,32,28));
    s.skills=[0,0,0,0];s.heritage=[0,0,0,0];
    f.gifts.forEach((g,i)=>s.heritage[g]+=i===2?2:3);
    s.skills=s.heritage.slice();
    while(s.totals.length<actions.length)s.totals.push(0);
    s.totals.forEach((n,i)=>{const a=actions[i];s.skills[a.skill]+=n;if(a.link)f.contacts[a.link-4]+=n});
    for(const choice of s.choices.keys())s.skills[base.scenes[choice][2][s.choices[choice]][2]%4]+=2;
    s.coinsLog=[];
    if(s.m>=6)s.coinsLog.push(['Mamie',20]);
    if(s.m>=11)s.coinsLog.push(['Mon oncle',10]);
    return s;
  }
  function create(name,city,face,o={}){
    const s=upgrade(base.create(name,city,face),o),f=s.foyer;
    s.logs[0].body='Je viens de naître à '+s.city+'. Maman s’appelle '+f.mere+', papa s’appelle '+f.pere+'. Mamie '+f.mamie+' est déjà là.'+(f.fratrie?' '+f.fratrie+', qui a trois ans de plus que moi, veut voir ma tête.':'');
    return s;
  }
  function scene(s){
    if(s.m<12)return base.scenes[s.m];
    if(s.m>=60)return null;
    const event=recit(s),extra=bonus[s.m];
    if(extra){
      const [k,label,story,id]=extra;
      if(s.skills[k]>=Math.floor(s.m/2)+4)event[2].push([label,story,k,id===-1?(s.choices[49]===0?8:9):id,9]);
    }
    return event;
  }
  function learn(s,k,n){
    const before=s.skills[k];s.skills[k]+=n;
    if(before<20&&s.skills[k]>=20)add(s,'Talent révélé',talents[k]+' ! Mes efforts portent leurs fruits en '+skills[k].toLowerCase()+'.');
  }
  function connect(s,id,n){
    if(!id)return;
    const f=s.foyer,j=id-4;
    s.values[id]=cap(s.values[id]+n);f.contacts[j]++;f.last[j]=s.m;
  }
  function act(s,i){
    const a=actions[i],count=s.used[i]||0;
    if(!available(s,a)||count>=3)return false;
    if(i<9&&s.m<12){
      if(!base.act(s,i))return false;
      if(a.link)connect(s,a.link,0);
    }else{
      s.used[i]=count+1;s.totals[i]++;
      const id=a.link;
      if(id)connect(s,id,2);
      const k=[0,1,3,2][a.skill];
      s.values[k]=cap(s.values[k]+1);
      add(s,a.title,a.body[(s.totals[i]-1)%3]);
    }
    learn(s,a.skill,1);
    return true;
  }
  function decide(s,i){
    if(s.choices.length!==s.m)return false;
    const option=scene(s)?.[2][i];
    if(!option)return false;
    if(s.m<12){
      if(!base.decide(s,i))return false;
      if(option[2]>=4)connect(s,option[2],0);
      learn(s,option[2]%4,2);
      return true;
    }
    const [,body,k,id,n=4]=option;
    if(s.m===50&&i===1&&s.coins<4)return false;
    if(s.m===38&&i===0)cash(s,'Ma pièce retrouvée',2);
    if(s.m===50&&i===1)cash(s,'Fête de l’école',-4);
    add(s,scene(s)[0],body);s.choices.push(i);
    const v=[0,1,3,2][k];s.values[v]=cap(s.values[v]+2);
    learn(s,k,i===2?4:2);
    connect(s,id,n);
    if(n<0)s.values[1]=cap(s.values[1]-3);
    return true;
  }
  function cash(s,label,delta){s.coins+=delta;s.coinsLog.push([label,delta])}
  function family(s){
    const f=s.foyer,m=s.m;
    const parent=(Math.floor(m/6)+f.jobs[0])%2;
    const job=f.jobs[parent], label=parent?'Papa':'Maman',style=f.style[parent];
    // Le planning du foyer dépend des deux professions et des responsabilités.
    const charge=f.jobs.reduce((x,k,i)=>x+((m+k*3+i)%7<2?14:0)+4*f.grades[i],0);
    f.jauge=cap([47,68,85][f.budget]-charge+(m%5)*3);
    if(m%6===0&&m<60){
      const grade=f.grades[parent];
      const promotion=grade===0&&m>=12+(job%3)*6;
      if(promotion)f.grades[parent]++;
      const msg=promotion?label+' prend un poste de '+careers[job]+'. Il va falloir changer nos habitudes.':
        f.jauge<45?label+' doit s’occuper de la fermeture '+centers[job]+'. Mamie prend le relais à la maison.':
        label+' pose un jour de congé. '+['On ressort les photos de famille.','On termine ensemble le rangement de ma chambre.','On part explorer un coin inconnu de la ville.'][style];
      f.news.push({m,parent,msg});add(s,'À la maison',msg);
      if(f.jauge<45)connect(s,6,2);else connect(s,4+parent,2);
    }
    if(m%4===0&&m<60){
      const j=(m/4+f.jobs[1])%2, h=f.style[j], p=j?'Papa':'Maman';
      const k=[2,3,0][h];
      learn(s,k,1);
      const msg=[p+' prend le temps de mettre des mots sur mes émotions.',p+' me propose un défi de tri et me laisse corriger mes erreurs.',p+' transforme notre promenade en course d’obstacles.'][h];
      f.news.push({m,parent:j,msg});
      if(m%6!==0)add(s,'Notre rituel',msg);
    }
    for(let i=4;i<=9;i++){
      if(!known(s,i)||m<=(i===9?41:i===8?15:0))continue;
      if(m-f.last[i-4]>3&&m%3===0)s.values[i]=Math.max(15,s.values[i]-2);
    }
    if(m===19||m===29||m===39||m===55){
      const j=m===19||m===39?0:1, k=f.jobs[j], parent=j?'Papa':'Maman';
      const souvenirs=[
        'me donne des étiquettes. Je mets tous les coussins du salon en vente.',
        'm’aide à fabriquer un pansement pour mon ours. Le patient se remet très vite.',
        'me confie un vieux carnet de commandes. Ce soir, toute la maison mange des pâtes.',
        'me ramène une boîte de craies. On remplit le trottoir de soleils.',
        'me dessine le trajet du matin. Je décide où les bus doivent s’arrêter.',
        'me montre comment mesurer le pied de ma chaise. On fabrique une cale en carton.'
      ];
      const msg=parent+' '+souvenirs[k];
      add(s,'Comme au travail',msg);f.news.push({m,parent:j,msg});learn(s,[3,2,2,1,3,0][k],1);
    }
    if(m===54){
      const id=s.choices[49]===0?8:9, ami=relative(s,id);
      const duo=s.values[id]>=50;
      add(s,'Après la fête',duo?ami+' me demande si on peut déjà préparer la fête de l’année prochaine. Je dis oui avant même la fin de la question.':ami+' rend les crayons à maman sans entrer. La prochaine fois, il faudra que je lui demande ses idées.');
      s.values[1]=cap(s.values[1]+(duo?4:-2));
    }
    if(m%3===0&&m<60){
      for(let i=0;i<4;i++)s.values[i]=cap(s.values[i]-(f.jauge<45&&i===1?4:1));
    }
  }
  function next(s){
    if(s.m>=60||s.choices.length!==s.m+1)return false;
    if(s.m<12){
      base.next(s);
      if(s.m===6)s.coinsLog.push(['Mamie',20]);
      if(s.m===11)s.coinsLog.push(['Mon oncle',10]);
    }else{
      s.m++;s.used={};
      family(s);
      if(s.m%12===0){
        const years=s.m/12,money=[3,6,10][s.foyer.budget];
        cash(s,'Anniversaire · '+years+' ans',money);
        add(s,'J’ai '+years+' ans !','Ma famille me donne '+money+' € pour ma tirelire.'+(years===3?' Je découvre mon nouveau portrait dans l’album.':''));
      }
      if(s.m===60){
        const k=s.skills.indexOf(Math.max(...s.skills));
        add(s,'Notre cahier', (s.choices[59]===0?'Mamie montre notre dessin à tous les invités.':'Mamie m’offre le deuxième cahier promis.')+' Elle m’imagine déjà '+roads[k]+'. Moi, j’ai surtout envie de manger le gâteau.');
      }
      s.history.push(s.values.slice());
    }
    return true;
  }
  return {...base,stats,skills,talents,jobs,habits,careers,actions,known,relative,who,available,scene,create,upgrade,next,act,decide};
})(typeof module!=='undefined'?require('./vie.js'):Annee,typeof module!=='undefined'?require('./histoires.js'):Histoires);
if(typeof module!=='undefined')module.exports=Enfance;
