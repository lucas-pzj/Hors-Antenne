'use strict';
const Ecole=((base,events)=>{
  const end=186;
  const levels=['CP','CE1','CE2','CM1','CM2','6ᵉ','5ᵉ','4ᵉ','3ᵉ'];
  const subjects=['Français','Maths','Sciences','Arts','EPS','Histoire-géo','Anglais','Technologie'];
  const focus=[2,3,3,1,0,3,2,1];
  const teachers=['Mme Roy','M. Cissé','M. Caron','Mme Ali','Mme Denis'];
  const staff=['Mme Le Gall','M. Vidal','Mme Arnaud','M. Cohen','Mme Merle','M. Rey','Mme Simon','M. Da Silva'];
  const tastes=['lecture à voix haute','raisonnement détaillé','expériences','audace','travail d’équipe','sources précises','expression orale','prototypes'];
  const peers=[
    ['Sacha',8,13,'Le copain du square',4,'sport','Il veut monter sa propre équipe.','On tire chacun cinq penalties.','Il me parle des sélections qui le stressent.'],
    ['Inès',9,9,'Amie de maternelle',3,'arts','Elle dessine dès qu’elle trouve un coin de feuille.','On invente un personnage qui nous ressemble.','Elle me montre le carnet qu’elle cache dans son sac.'],
    ['Jade',10,7,'Du CP',2,'sciences','Elle aime résoudre un problème avant tout le monde.','On compare nos carnets d’observations.','Elle aimerait lever la main sans avoir peur de se tromper.'],
    ['Nino',11,10,'Du CE2',0,'arts','Il veut présenter une émission en direct.','On improvise une interview au portail.','Il en a marre qu’on attende de lui une blague à chaque phrase.'],
    ['Yasmine',12,14,'Du collège',4,'sport','Elle tient un carnet avec tous ses chronos.','On tente un nouveau parcours au gymnase.','Elle a peur de ne pas être retenue la saison prochaine.'],
    ['Malo',13,8,'Du studio radio',7,'sciences','Il démonte tout ce qui fait du bruit.','On compare deux enregistrements à l’oreille.','Il aimerait qu’on retienne aussi son nom au générique.']
  ];
  const stats=base.stats.concat(peers.slice(2).map(p=>p[0]));
  const met=[15,41,80,104,140,152];
  const clubs=[
    ['Football',4,'sport','Contrôles orientés','Passes en mouvement','Finition','Tournoi de quartier','une passe décisive dans les dernières secondes'],
    ['Boxe éducative',4,'sport','Jeu de jambes','Précision sur cible','Esquives','Démonstration du club','un enchaînement propre aux pattes d’ours'],
    ['Théâtre',0,'arts','Diction','Improvisation','Jeu face caméra','Représentation publique','une scène improvisée après un trou de mémoire'],
    ['Musique',3,'arts','Rythme','Oreille','Création','Concert des familles','un morceau de ma composition'],
    ['Sciences',2,'sciences','Hypothèses','Expériences','Analyse','Défi scientifique','une expérience que les visiteurs ont pu refaire'],
    ['Vidéo',7,'arts','Cadrage','Montage','Interview','Projection au collège','un reportage sur les coulisses de la cour']
  ];
  const challenge=['proposer une autre fin à un récit','résoudre le problème du jour au tableau','présenter une expérience à la classe','monter une petite exposition','animer l’échauffement','présenter la carte du quartier','tenir une conversation sans notes','faire la démonstration de la maquette'];
  const paths=['Seconde générale et technologique','Seconde professionnelle','CAP'];
  const dreams=['Sport','Scène et musique','Recherche','Médias','Technologie','Encore en réflexion'];
  const goals=['enregistrer une performance','présenter une création','mener une expérience','publier un reportage','construire un prototype','essayer différents ateliers'];
  const level=m=>Math.floor((m-80)/12);
  const slot=m=>(m+4)%12;
  const count=m=>m>=140?8:m>=104?7:5;
  const active=s=>s.m>=80&&s.m<end&&slot(s.m)<10;
  const label=m=>m>=end?'Fin de 3ᵉ':m<68?'Maternelle':m<80?'Grande section':slot(m)>9?'Vacances':levels[level(m)];
  const clamp=(n,max=100)=>Math.min(max,Math.max(0,n));
  const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10:0;
  const log=(s,title,body)=>s.logs.push({m:s.m,title,body});
  const known=(s,i)=>i>=10?s.m>=met[i-8]:base.known(s,i);
  const relative=(s,i)=>i>=10?stats[i]:base.relative(s,i);
  const who=(s,i)=>i>=10?stats[i]:base.who(s,i);
  function upgrade(s){
    base.upgrade(s);
    if(s.school)return s;
    s.school={reports:[],marks:[],trust:subjects.map(()=>50),mastery:subjects.map(()=>0),
      notes:[],club:-1,training:clubs.map(()=>[0,0,0]),practice:0,awards:[],dream:5,
      confidence:46,stress:12,standing:48,fitness:35,conduct:75,council:[],last:met.slice(),
      friends:peers.map(()=>[]),circles:{sport:10,arts:10,sciences:10},actions:0,orientation:null,
      choiceOfClass:null,stage:null,projects:[],growth:[],interests:dreams.map(()=>0)};
    const extra=[38,36,37,35];
    s.values.push(...extra);s.history.forEach(v=>v.push(...extra));
    if(s.m===60)start(s);
    return s;
  }
  function create(...args){return upgrade(base.create(...args))}
  function start(s){
    const q=s.school;
    q.mastery=focus.map(k=>Math.min(16,Math.floor(s.skills[k]/4)));
    q.confidence=clamp(25+Math.round(s.values[3]*.35));
    q.fitness=clamp(20+Math.min(40,s.skills[0]/2|0));
    q.last[0]=s.foyer.last[4];q.last[1]=s.foyer.last[5];
    growth(s);
  }
  function growth(s){
    const q=s.school,y=s.m/12;
    const h=q.growth.at(-1)?.cm??(103+s.face*2+s.foyer.gifts[0]);
    const cm=y===5?h:h+(y>=11&&y<=13?7:5)+((y+s.face)%3)-1;
    q.growth.push({age:y,cm,confidence:q.confidence,stress:q.stress,fitness:q.fitness});
  }
  function adjust(q,k,n){q[k]=clamp(q[k]+n)}
  function link(s,id,by,msg){
    const q=s.school;
    const before=s.values[id];
    if(by>0&&id>=8)by=Math.max(1,Math.round(by*(1-before/130)));
    s.values[id]=clamp(before+by);
    by=s.values[id]-before;
    if(id<8){s.foyer.last[id-4]=s.m;return}
    const j=id-8;
    q.last[j]=s.m;
    q.friends[j].push({m:s.m,by,msg});
    q.friends[j]=q.friends[j].slice(-8);return by;
  }
  const rel=v=>v<25?'Rivalité':v<40?'Distance':v<60?'Bonne entente':v<80?'Amitié':'Amitié forte';
  function spend(s,key){
    if(s.m<60||s.m>=end||(s.used[key]||0)>=3)return false;
    s.used[key]=(s.used[key]||0)+1;s.school.actions++;
    return true;
  }
  function practice(s,j,n=1){
    const q=s.school;
    s.skills[focus[j]]+=n;q.mastery[j]=clamp(q.mastery[j]+n,55);
    const interest=[3,2,2,1,0,3,3,4][j];q.interests[interest]+=n;
  }
  const drills=[
    ['Annoter un passage','Lire à voix haute','Réécrire la fin'],['Reprendre un exercice','Changer les nombres','Expliquer ma méthode'],
    ['Faire une hypothèse','Tester une idée','Comparer les résultats'],['Travailler la perspective','Tester une couleur','Terminer une étude'],
    ['Répéter le geste','Travailler les appuis','Chronométrer un parcours'],['Légender la carte','Replacer les dates','Comparer deux sources'],
    ['Écouter un dialogue','Répéter les sons','Improviser une réponse'],['Dessiner le plan','Tester le montage','Corriger une erreur']
  ];
  function study(s,j){
    const key='rev'+j;
    if(!active(s)||!Number.isInteger(j)||j<0||j>=count(s.m)||!spend(s,key))return false;
    const q=s.school,n=s.used[key];
    practice(s,j);q.trust[j]=clamp(q.trust[j]+1);
    adjust(q,'stress',n===3?3:1);
    log(s,subjects[j],drills[j][n-1]+'. '+['J’ai repéré mon point faible.','La méthode commence à rentrer.','Je peux refaire ça sans modèle.'][n-1]);
    if(q.challenge&&!q.challenge.done&&q.challenge.level===level(s.m)&&slot(s.m)<=3&&q.challenge.j===j&&n===2){
      q.challenge.done=true;
      adjust(q,'standing',4);adjust(q,'confidence',3);q.trust[j]=clamp(q.trust[j]+7);
      log(s,'Défi réussi','Défi du jour · '+challenge[j]+'. '+q.challenge.t+' me félicite pour ma préparation.');
    }
    return true;
  }
  const everyday=[
    ['Lire avec maman',4,0,'On échange nos passages préférés.'],['Cuisiner avec papa',5,1,'Je recalcule les quantités pour toute la famille.'],
    ['Tenir le cahier de mamie',6,5,'Mamie retrouve une vieille photo et je note ses souvenirs.'],['Passer du temps ensemble',7,3,'On ressort un jeu oublié au fond du placard.'],
    ['Prendre l’air',null,4,'Je laisse mon sac à la maison. Je rentre avec les idées claires.'],['Dessiner pour moi',null,3,'Je remplis une page sans la montrer à personne.'],
    ['Observer le ciel',null,2,'Je compare la position des étoiles avec mon dernier dessin.'],['Tenir mon journal',null,0,'Je pose des mots sur ce que je gardais pour moi.']
  ];
  function relax(s,i){
    const a=everyday[i];if(!a||!known(s,a[1])||!spend(s,'lib'+i))return false;
    if(a[1])link(s,a[1],3,a[0]);practice(s,a[2]);
    adjust(s.school,'stress',-6);if(i===4)adjust(s.school,'fitness',2);
    s.values[1]=clamp(s.values[1]+2);log(s,a[0],a[3]);return true;
  }
  function social(s,x){
    const i=Math.floor(x/3),a=x%3,p=peers[i];
    if(!p||!known(s,p[1])||!spend(s,'ami'+x))return false;
    const [name,id,,,j,group]=p, q=s.school,close=s.values[id]>=55;
    const tag=['Passer du temps ensemble','Se confier','Lancer un défi'][a];
    const win=q.mastery[j]+q.confidence/3>=25+(s.m+i*3)%23;
    const response=[p[6],close?p[7]:'On parle de ce qui nous préoccupe. Il faudra du temps avant de tout se raconter.',win?'Je remporte notre défi. On fixe déjà la revanche.':'Je perds de peu. La prochaine fois, je veux faire mieux.'][a];
    const delta=[4,close?5:2,close?2:-3][a];
    const applied=link(s,id,delta,response);practice(s,j);
    q.circles[group]=clamp(q.circles[group]+(a===2?3:1));
    adjust(q,'confidence',a===2?(win?2:-1):1);adjust(q,'stress',a===2?1:-2);
    log(s,name+' · '+tag,response+' Lien '+(applied>0?'+':'')+applied+'.');return true;
  }
  function join(s,i){
    const q=s.school;
    if(!clubs[i]||i===q.club||s.m<80||s.m>=end||s.used.inscription)return false;
    q.club=i;q.practice=0;s.used.inscription=1;
    log(s,'Mon atelier',clubs[i][0]+' entre dans mon emploi du temps. Prochain rendez-vous collectif en juin.');return true;
  }
  function train(s,i){
    const q=s.school,c=clubs[q.club];
    if(!c||![0,1,2].includes(i)||!spend(s,'atelier'+q.club+'_'+i))return false;
    q.training[q.club][i]++;q.practice++;practice(s,c[1]);
    q.circles[c[2]]=clamp(q.circles[c[2]]+2);
    if(c[2]==='sport')adjust(q,'fitness',2);
    if(q.club===5)q.interests[3]+=2;
    adjust(q,'confidence',1);adjust(q,'stress',-1);
    log(s,c[0]+' · '+c[3+i],['Premier essai du mois. Je note ce qui coince.','Je reprends le passage difficile avec le groupe.','On termine par un essai en conditions réelles.'][s.used['atelier'+q.club+'_'+i]-1]);return true;
  }
  function goal(s,i){
    if(!dreams[i]||s.m<60||s.m>=end||s.school.dream===i||s.used.goal)return false;
    s.used.goal=1;s.school.dream=i;log(s,'Mon projet','Cette année, j’aimerais '+goals[i]+'.');return true;
  }
  function scene(s){
    if(s.m<60)return base.scene(s);
    if(s.m>=end)return null;
    const [title,prompt,choices]=events[s.m-60],q=s.school,m=s.m,c=s.choices;
    let text=prompt;
    const prev={
      60:c[59]===0?'On tourne la page du dessin de notre bande.':'Mamie a bien tenu sa promesse. Son deuxième cahier est sur la table.',
      130:q.council[0]?.win?'Comme délégué, je dois faire particulièrement attention à ce que je dis.':'Nino me tire par la manche à la sortie du cours.',
      178:q.council.at(-1)?.win?'Le résultat du vote a fait de moi un exemple pour la classe.':'Dans la cour, tout le monde parle du contrôle.',
      181:q.stage==='dans un atelier de réparation'?'J’ai photographié trois étapes du remontage d’un moteur.':'Je voudrais raconter comment la journaliste vérifie une info.',
      65:c[59]===0?'Il reste un double du dessin de ma bande.':'Je cherche une idée dans mon deuxième cahier.',
      77:c[65]===0?'Nos deux signatures sont encore visibles.':'Je retrouve ma question sur les fourmis.',
      84:c[82]===0?'Jade déchiffre les prix en attaché.':'Jade hésite encore à s’asseoir près de moi.',
      107:c[105]===0?'Depuis la vérification en cuisine, on nous fait confiance.':'Le rectificatif sur les frites est toujours punaisé à la porte.',
      140:q.choiceOfClass?q.choiceOfClass+' et moi, on est dans la même classe.':'On nous a séparés. Il va falloir prendre de nouvelles habitudes.',
      160:c[158]===0?'Nino a accepté de revenir au micro.':'Nino reste derrière la vitre du studio.',
      179:'Mon stage se passe '+(q.stage||'dans le quartier')+'.',
      183:c[178]===1?'Depuis la confiscation, je dois faire mes preuves.':'Les exercices avec Sacha ont porté leurs fruits.',
      184:'À la journée portes ouvertes, j’ai préféré '+(c[180]===0?'le laboratoire.':'l’atelier.'),
      185:'J’ai choisi la voie « '+paths[c[184]]+' ».'
    };
    if(prev[m])text=prev[m]+' '+text;
    const extra={
      89:[10,'f','Lire le livre avec Jade','Elle déchiffre la dernière ligne sans mon aide. La classe se lève.'],
      88:[8,'p','Courir le relais ensemble','On franchit la ligne côte à côte comme au square.'],
      141:[12,'e','Repenser aux révisions avec Yasmine','Sa phrase mnémotechnique me revient juste à temps.'],
      158:[11,'t','Remonter l’interview avec Nino','Il choisit lui-même la phrase de fin.'],
      173:[13,'t','Présenter la vidéo à deux','Chacun explique sa moitié du projet.'],
      185:[11,'f','Ouvrir avec un extrait radio','Nino m’a prêté le jingle. Je retrouve ma voix du studio.']
    }[m];
    const opts=choices.slice();
    if(extra&&(s.values[extra[0]]>=60||q.mastery['fmsaphet'.indexOf(extra[1])]>=22)){
      opts.push([extra[2],extra[3],'fmsaphet'.indexOf(extra[1]),extra[0],false,true]);
    }
    return [title,text,opts];
  }
  function decide(s,i){
    if(s.m<60)return base.decide(s,i);
    if(s.m!==s.choices.length)return false;
    const ev=scene(s),opt=ev?.[2][i];if(!opt)return false;
    const [label,body,j,id,cheat]=opt,q=s.school,m=s.m;
    if(m===169&&i===0){
      if(s.coins<6)return false;
      s.coins-=6;s.coinsLog.push(['Carnet',-6]);
    }
    s.choices.push(i);let message=body;
    if(id)link(s,Math.abs(id),id<0?-12:6,body);
    practice(s,j,cheat?0:2);
    if(cheat){
      adjust(q,'conduct',-24);adjust(q,'stress',12);q.trust[j]=clamp(q.trust[j]-15);
      q.notes.push({m,title:'Travail à refaire',body:'Le contrôle est annulé. Je dois rendre un travail individuel.'});
      message+=' Un mot est inscrit dans mon carnet.'+(m===178?' La pénalité du jeu est de 1 point sur ma note d’épreuves.':'');
    }else{
      adjust(q,'confidence',i===2?3:id<0?-2:1);
      adjust(q,'conduct',id<0?-5:1);
    }
    adjust(q,'standing',id<0?-7:cheat?-9:id>=8?1:0);
    if(id>7)q.circles[peers[id-8][5]]=clamp(q.circles[peers[id-8][5]]+2);
    adjust(q,'stress',id<0?4:id?-2:1);
    if(j===4)adjust(q,'fitness',2);
    if(m===129||m===177){
      const friends=peers.filter(p=>known(s,p[1])&&s.values[p[1]]>=55).length;
      const win=i===0&&q.standing+q.confidence+q.conduct+friends*5>=(m===129?222:228);
      const outcome=i!==0?'J’ai choisi de soutenir une candidature.':win?'Je remporte le scrutin !':'Il me manque quelques voix.';
      q.council.push({m,win,outcome});message+=' '+outcome;
    }
    if(m===136)q.choiceOfClass=s.values[i===0?8:9]>=42?(i===0?'Sacha':'Inès'):null;
    if(m===176)q.stage=i===0?'dans un atelier de réparation':'à la rédaction locale';
    if(m===184)q.orientation=paths[i];
    log(s,ev[0],message);
    return true;
  }
  function grade(s){
    const q=s.school,m=s.m,L=level(m),month=slot(m);
    const prof=teachers[L];
    const marks=subjects.slice(0,count(m)).map((_,j)=>{
      const prep=s.used['rev'+j]||0;
      const check=((m*31+j*19+s.face*7+Math.floor(m/5))%17-8)/4;
      const aptitude=Math.min(2,s.skills[focus[j]]/30);
      const note=9.5+aptitude+q.mastery[j]*.085+prep*1.35+(q.trust[j]-50)*.025+check-q.stress*.04-L*.30;
      return clamp(Math.round(note*2)/2,20);
    });
    q.marks.push({m,marks});
    if(![3,6,9].includes(month))return;
    const term=month/3;
    const rows=q.marks.slice(term===1?-4:-3);
    const grades=marks.map((_,j)=>avg(rows.map(r=>r.marks[j])));
    const average=avg(grades),top=grades.indexOf(Math.max(...grades)),low=grades.indexOf(Math.min(...grades));
    const conseil=average>=15?'Mention du conseil pour la régularité.':average>=12?'Des bases solides.':average>=10?'Des résultats fragiles.':'Un accompagnement est proposé.';
    const body=conseil+' Point fort en '+subjects[top].toLowerCase()+'. '+(grades[low]<12?'À reprendre en priorité en '+subjects[low].toLowerCase()+'.':'Prochain défi en '+subjects[low].toLowerCase()+'.');
    const title=levels[L]+' · Trimestre '+term;
    q.reports.push({m,title,body,grades,average,prof:prof||staff[(L+2)%8],conduct:q.conduct});
    log(s,title,average.toFixed(1).replace('.',',')+'/20. '+body);
    adjust(q,'confidence',average>=12?3:-3);
    adjust(q,'stress',average<10?5:-3);
    if(term===3){
      const club=clubs[q.club];
      if(club){
        const mastered=q.practice>=9&&q.training[q.club].every(n=>n>0);
        const body=mastered?'Je présente '+club[7]+'. Le groupe me remet une médaille.':'Je participe avec les autres. Pour prendre la tête du groupe, il me faut neuf séances et les trois techniques.';
        q.awards.push({m,title:club[6],body,mastered});log(s,club[6],body);
        if(mastered){adjust(q,'standing',5);adjust(q,'confidence',4)}
        q.practice=0;
      }
      const d=q.dream;
      if(d<5){
        const success=q.interests[d]>=10;
        const body=success?'J’ai réussi à '+goals[d]+'.':'Je garde mon idée pour la suite. Il me manque encore un peu de pratique.';
        q.projects.push({m,title:dreams[d],body,success});log(s,'Mon projet · '+dreams[d],body);
      }
      q.interests.fill(0);
    }
  }
  function next(s){
    if(s.m<60){
      if(!base.next(s))return false;
      if(s.m===60)start(s);
      return true;
    }
    const q=s.school;
    if(s.m>=end||s.choices.length!==s.m+1)return false;
    if(active(s))grade(s);
    s.m++;s.used={};
    const m=s.m,f=s.foyer;
    if(m===end){
      const annual=avg(q.reports.slice(-3).map(r=>r.average));
      const preparation=q.marks.slice(-2).flatMap(r=>r.marks);
      const exam=clamp(avg(preparation)-Number(q.notes.some(e=>e.m===178)),20);
      const oral=clamp(7+q.confidence/16+q.mastery[s.choices[185]===1?7:0]/10+(s.choices[185]===2?2:0)-q.stress/30,20);
      const score=avg([annual,annual,exam,exam,oral]);
      q.exam={annual,exam,oral:avg([oral]),score,passed:score>=10};
      log(s,'Résultats du brevet',score.toFixed(1).replace('.',',')+'/20 · '+(score>=10?'Brevet obtenu !':'Brevet non obtenu cette fois.')+' Mon vœu pour la suite reste « '+q.orientation+' ».');
    }else{
      if(m%12===0){
        const n=[5,10,20][f.budget];s.coins+=n;s.coinsLog.push(['Anniversaire · '+m/12+' ans',n]);growth(s);
        log(s,'J’ai '+m/12+' ans !','Je mesure '+q.growth.at(-1).cm+' cm. Je reçois '+n+' € pour mon anniversaire.');
      }
      if(m%12===8&&m>=80){
        const earned=q.council.at(-1)?.win&&m-q.council.at(-1).m<12;
        log(s,'Rentrée en '+label(m),m<140?'Cette année, ma classe est avec '+teachers[level(m)]+'.':'Mon professeur principal est '+staff[(level(m)+2)%8]+'.'+(earned?' Je veux retenter les élections.':''));
        q.mastery=q.mastery.map(n=>Math.floor(n*.82));q.trust=q.trust.map(n=>Math.round((n+50)/2));
        q.standing=Math.round(42+(q.standing-42)*(m===140 ? .48 : .76));
        q.confidence=Math.round(52+(q.confidence-52)*.85);
        if(m===140){
          for(let id=8;id<12;id++){
            const keep=q.choiceOfClass===stats[id];
            if(!keep)link(s,id,-6,'On a moins de temps ensemble depuis la rentrée.');
          }
        }
        if(m===80)q.interests.fill(0);
      }
      f.jauge=clamp([42,61,73][f.budget]+(m%5)*4-((m+f.jobs[0])%3===0?18:0));
      if(m%6===1){
        const id=(Math.floor(m/6)%2)+4,k=f.style[id-4],parent=id===4?'Maman':'Papa';
        const msg=f.jauge<45?parent+' travaille tard. Mamie passe voir comment ça va.':parent+[' me laisse parler de mes soucis.',' veut voir mes derniers exercices.',' m’emmène en balade.'][k];
        f.news.push({m,parent:id-4,msg});link(s,f.jauge<45?6:id,2,msg);
        if(f.jauge<45)adjust(q,'stress',3);else adjust(q,'stress',-4);
      }
      if(m%3===0){
        for(let i=4;i<=13;i++){
          if(!known(s,i))continue;
          const dt=m-(i>=8?q.last[i-8]:f.last[i-4]);
          if(dt>(i>=8?4:6)&&s.values[i]>20)s.values[i]-=2;
        }
        adjust(q,'fitness',-1);adjust(q,'confidence',-2);
      }
      if(m%12===9&&m>=81){
        const j=(level(m)+s.face)%count(m);
        const t=teachers[level(m)]||staff[j];
        q.challenge={j,t,level:level(m),done:false};
        log(s,'Le défi de '+t,'Ce trimestre, je peux '+challenge[j]+'. Il faut deux révisions de '+subjects[j].toLowerCase()+' dans le même mois, avant janvier.');
      }
      if(m%12===0&&q.challenge&&!q.challenge.done){
        log(s,'Défi terminé','Je n’ai pas eu le temps de préparer le défi de '+q.challenge.t+'.');
      }
      if(m%4===2&&m>=82){
        const indices=peers.map((_,i)=>i).filter(i=>known(s,i+8));
        const i=indices[(Math.floor(m/4)+s.face)%indices.length],p=peers[i],v=s.values[i+8];
        const together=clubs[q.club]?.[2]===p[5]||q.circles[p[5]]>=35;
        const body=v<25?'On s’évite depuis notre dernière embrouille.':v>=60?'On passe la journée ensemble. '+p[7]:together?'On se croise grâce à notre passion commune. '+p[6]:p[1]===13?'Malo enregistre un nouveau son sans moi.':p[0]+' a passé la journée avec une autre bande.';
        if(v>=60||together&&v>=25)link(s,i+8,1,body);
        log(s,'Des nouvelles · '+p[0],body);
      }
      adjust(q,'stress',active(s)?-1:-8);
      s.values[0]=clamp(s.values[0]+(q.fitness>=55?1:0)-(q.stress>=72?2:0));
      s.values[1]=clamp(s.values[1]+(q.stress>=60?-3:q.stress<15?1:0));
      s.values[2]=clamp(Math.round(.94*s.values[2]+.06*(45+avg(q.mastery))));
      s.values[3]=clamp(Math.round(.93*s.values[3]+.07*avg([q.confidence,q.standing])));
    }
    s.history.push(s.values.slice());return true;
  }
  function jump(s,to){
    if(s.m!==0||s.choices.length||![60,80,140].includes(to))return false;
    while(s.m<to){
      const i=(s.m+Math.floor(s.m/5)+s.face+s.foyer.style[0])%2;
      if(!decide(s,i)||!next(s))throw Error('Mois invalide '+s.m);
    }
    log(s,'Début de ma partie','Mes premières années ont été simulées. Je peux retrouver mes choix dans le journal.');
    return true;
  }
  return {...base,end,challenge,slot,create,upgrade,scene,decide,next,jump,levels,level,active,label,count,subjects,teachers,staff,tastes,peers,met,stats,known,relative,who,rel,clubs,dreams,goals,avg,study,social,join,train,goal,everyday,relax};
})(typeof module!=='undefined'?require('./enfance.js'):Enfance,typeof module!=='undefined'?require('./rentrees.js'):Etapes);
if(typeof module!=='undefined')module.exports=Ecole;
