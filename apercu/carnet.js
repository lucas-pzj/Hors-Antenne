'use strict';
// Vues du chapitre scolaire. Les actions passent toutes par le moteur Ecole.
const note20=v=>v.toFixed(1).replace('.',',')+'/20';
const compteur=k=>s.used[k]||0;
const session=(a,k,title,sub)=>row(a,title,sub,compteur(k)+'/3',complete()||compteur(k)>=3);
function schoolBar(){
  const q=s.school;
  const text=complete()?'Résultats':G.active(s)?G.label(s.m)+' · '+(q.marks.at(-1)?.m>=s.m-(s.m+4)%12?'Dernier mois · '+note20(G.avg(q.marks.at(-1).marks)):'Rentrée'):G.label(s.m);
  return btn('school',svg('book',20)+'<span>École · '+text+'</span>'+svg('arrow',18),'schoolbar');
}
function reportCard(i){
  const r=s.school.reports[i];
  panel(r.title,tip(esc(r.prof)+' · '+date(r.m)+' · Conduite '+r.conduct+'/100')+
    '<h1>'+note20(r.average)+'</h1><p>'+r.body+'</p>'+
    r.grades.map((v,j)=>'<div class="row"><span>'+G.subjects[j]+'<small>'+(r.m>=140?G.staff[j]:r.prof)+'</small></span><b>'+note20(v)+'</b></div>').join('')+
    btn('reports','Tous mes bulletins','cta'));
}
function reports(){
  const q=s.school;
  panel('Mes bulletins',tip('Un bulletin en décembre, en mars et en juin. Les moyennes sur 20 sont simulées dès le CP.')+
    q.reports.map((r,i)=>row('report-'+i,r.title,date(r.m)+' · '+esc(r.prof),note20(r.average))).reverse().join('')+
    (q.reports.length?'':'<p>Le premier bulletin arrivera à la fin du mois de décembre du CP.</p>')+
    btn('school','Retour à l’école','cta'));
}
function exam(){
  const e=s.school.exam;
  return '<h3>'+(e.passed?'Brevet obtenu':'Brevet non obtenu')+' · '+note20(e.score)+'</h3>'+
    tip('Barème du jeu · 40 % de contrôle continu, 40 % d’épreuves et 20 % d’oral. Le seuil est de 10/20.')+
    [['Contrôle continu',e.annual],['Épreuves',e.exam],['Oral',e.oral]].map(([t,v])=>'<div class="row"><span>'+t+'</span><b>'+note20(v)+'</b></div>').join('')+
    '<p>Vœu d’orientation · '+esc(s.school.orientation)+'</p><small>Ce choix ne garantit pas une affectation.</small>';
}
function school(){
  const q=s.school,m=s.m,L=G.level(m),active=G.active(s);
  let out=complete()?exam():m<80?tip('Le CP commence en septembre 2032. Les loisirs et les rencontres font déjà évoluer tes aptitudes.'):active?
    tip(G.label(m)+' · '+(G.teachers[L]||G.staff[(L+2)%8])+'<br>Conduite '+q.conduct+'/100 · Stress '+q.stress+'/100'):tip('Vacances d’été · Les cours reprendront en septembre. Tu peux continuer tes ateliers.');
  out+=row('reports','Bulletins','Résultats des trimestres précédents',q.reports.length+' / 27')+
    row('group','Ma bande','Liens, affinités et vie de classe')+
    row('clubs','Clubs et ateliers',q.club<0?'Choisir une discipline':G.clubs[q.club][0])+
    row('growth','Mes ambitions',G.dreams[q.dream]+' · Voir ma progression');
  if(active){
    if(q.challenge?.level===L&&G.slot(m)<=3){
      const c=q.challenge;
      out+=tip('<b>'+c.t+' · '+G.subjects[c.j]+'</b><br>'+(c.done?'Défi réussi !':'Pour '+G.challenge[c.j]+', fais deux révisions de cette matière le même mois avant janvier.'));
    }
    const marks=q.marks.at(-1);
    const previous=marks&&marks.m>=m-(m+4)%12;
    out+='<h3 class="relative">Réviser une matière</h3><small>Une note par mois et par matière. Les révisions du mois comptent au prochain passage du temps. Le stress peut faire baisser les notes.</small>';
    for(let i=0;i<G.count(m);i++){
      const teacher=G.teachers[L]||G.staff[i];
      out+=session('study-'+i,'rev'+i,G.subjects[i]+(previous?' · '+note20(marks.marks[i]):''),teacher+' · '+G.tastes[i]+' · Confiance '+q.trust[i]+' %');
    }
  }
  if(q.stage)out+='<h3 class="relative">Stage de troisième</h3><p>En observation '+q.stage+'.</p>';
  if(q.notes.length||q.council.length){
    out+='<h3 class="relative">Carnet de liaison</h3>'+q.notes.map(e=>entry(e,true)).join('')+q.council.map(e=>entry({m:e.m,title:'Élections',body:e.outcome},true)).join('');
  }
  panel('Mon école',out);
}
function schoolActivities(){
  const q=s.school;
  panel('Mes activités',row('school','Mon école',G.label(s.m)+' · Notes et révisions')+
    row('clubs','Clubs et ateliers',q.club<0?'Découvrir les disciplines':G.clubs[q.club][0])+
    row('growth','Mes ambitions',G.dreams[q.dream])+tip('Stress · '+q.stress+' %<br>Prendre du temps pour soi ou avec ses proches aide à souffler.')+
    G.everyday.map(([t,id,,desc],i)=>id?'':session('relax-'+i,'lib'+i,t,desc)).join(''));
}
function growth(){
  const q=s.school,g=q.growth.at(-1);
  panel('Grandir',tip('Taille simulée · '+g.cm+' cm à '+g.age+' ans<br>Confiance en moi · '+q.confidence+' %<br>Forme physique · '+q.fitness+' %<br>Stress · '+q.stress+' %')+
    '<details><summary>Mon évolution chaque année</summary>'+q.growth.map(a=>'<div class="row"><span>'+a.age+' ans · '+a.cm+' cm<small>Forme '+a.fitness+' % · Confiance '+a.confidence+' %</small></span></div>').reverse().join('')+'</details>'+
    '<h3 class="relative">Ce qui me fait envie</h3>'+tip('Choisis un objectif par mois. Cumule 10 points dans cette voie avant la fin juin, dès le CP. Les compteurs de projet repartent à zéro après le bilan annuel.')+
    G.dreams.map((title,i)=>row('goal-'+i,title+(q.dream===i?' ✓':''),G.goals[i]+' · '+['EPS et sport','Arts et théâtre','Maths et sciences','Français, anglais, histoire-géo et vidéo','Technologie et vidéo','Projet libre'][i],i===5?'':Math.min(10,q.interests[i])+'/10',complete()||s.used.goal||q.dream===i)).join('')+
    q.projects.slice().reverse().map(e=>entry(e,true)).join('')+btn('school','Retour à l’école','cta'));
}
function clubs(){
  const q=s.school,c=G.clubs[q.club];
  let out=tip(s.m<80?'Les ateliers commencent à la rentrée du CP. Tu peux déjà choisir ton premier objectif dans Mes ambitions.':'Une inscription par mois. Changer de club conserve tes techniques mais relance la préparation du rendez-vous de juin.');
  if(c){
    out+='<h3>'+c[0]+'</h3><p>'+c[6]+' · '+q.practice+' / 9 séances</p><small>Il faut au moins neuf séances depuis le dernier bilan ou changement de club, et avoir essayé les trois techniques.</small>'+
      [0,1,2].map(i=>session('train-'+i,'atelier'+q.club+'_'+i,c[3+i],q.training[q.club][i]+' séances au total')).join('');
  }
  out+='<h3 class="relative">Les ateliers</h3>'+G.clubs.map((club,i)=>row('club-'+i,club[0],club.slice(3,6).join(' · '),i===q.club?'En cours':'Détails')).join('')+
    q.awards.slice().reverse().map(e=>entry(e,true)).join('');
  panel('Mes clubs',out);
}
function clubDetail(i){
  const c=G.clubs[i];
  panel(c[0],tip(c[6]+' · Juin<br>Affinité avec le groupe '+c[2]+'.')+
    s.school.training[i].map((n,x)=>'<div class="row">'+c[3+x]+'<b>'+n+' séances</b></div>').join('')+
    (complete()||s.m<80||s.school.club===i||s.used.inscription?'':btn('join-'+i,s.school.club<0?'Rejoindre le club':'Changer de club et relancer la préparation','cta'))+btn('clubs','Retour aux ateliers','more'));
}
function group(){
  const q=s.school;
  let out=tip('Réputation dans la cour · '+q.standing+' %<br>Sport '+q.circles.sport+' % · Arts '+q.circles.arts+' % · Sciences '+q.circles.sciences+' %');
  G.peers.forEach(([name,id,pic,role,,circle],i)=>{
    if(!G.known(s,id))return;
    out+=btn('peer-'+i,face(pic)+'<span>'+name+' · '+G.rel(s.values[id])+'<small>'+role+' · '+circle+'</small></span><em>'+s.values[id]+' %</em>','row friend');
  });
  out+='<h3 class="relative">Chez moi</h3>'+row('home','Vie du foyer','Disponibilités et nouvelles')+
    G.everyday.map(([t,id,,desc],i)=>!id||!G.known(s,id)?'':session('relax-'+i,'lib'+i,t,esc(G.relative(s,id))+' · Lien '+s.values[id]+' %')).join('');
  panel('Mes proches',out);
}
function peer(i){
  const [name,id,pic,role,j,circle,dream]=G.peers[i],q=s.school;
  panel(name,'<div class="line">'+face(pic)+'<b>'+G.rel(s.values[id])+' · '+s.values[id]+' %</b></div>'+tip(dream+'<br>'+role+' · '+circle+' · '+G.subjects[j])+
    ['Passer du temps ensemble','Se confier','Lancer un défi'].map((txt,k)=>session('social-'+(i*3+k),'ami'+(i*3+k),txt,['Renforcer le lien','Les amis proches partagent leurs soucis.','En cas de tensions, la rivalité peut empirer.'][k])).join('')+
    '<h3 class="relative">Nos derniers souvenirs</h3>'+q.friends[i].slice().reverse().map(e=>entry({m:e.m,title:'Lien '+(e.by>0?'+':'')+e.by,body:e.msg},true)).join('')+
    row('stat-'+id,'Notre relation','Courbe depuis la rencontre')+btn('group','Retour aux proches','cta'));
}
function conclusion(){
  panel('Fin du collège',exam()+tip('La partie reste enregistrée ici. La suite au lycée est encore en développement.')+
    row('reports','Revoir mes 27 bulletins','Du CP à la troisième')+row('clubs','Mes ateliers','Séances et événements')+
    row('growth','Mon évolution','Croissance et ambitions')+row('group','Mes proches','Ma famille et ma bande')+
    row('album','Relire mes souvenirs','De la naissance à 15 ans')+btn('new','Créer un autre univers','cta'));
}
function runSchool(a,i){
  const views={school,group,growth,clubs,reports,report:reportCard,club:clubDetail,peer};
  if(Object.hasOwn(views,a)){views[a](i);return}
  const actions={study:'school',train:'clubs',join:'clubs',goal:'growth',relax:i<4?'group':'loisirs',social:'peer-'+Math.floor(i/3)};
  if(!Object.hasOwn(actions,a))return;
  const pos=s.logs.length;
  if(!G[a](s,i))return;
  render(true);
  const keys={study:'rev'+i,relax:'lib'+i,social:'ami'+i,train:'atelier'+s.school.club+'_'+i};
  const key=keys[a],n=compteur(key);
  panel('Dans mon journal',s.logs.slice(pos).map(e=>entry(e,true)).join('')+(key?tip(n+' / 3 ce mois-ci · Stress '+s.school.stress+' %'):'')+
    (key&&n<3?btn(a+'-'+i,'Recommencer','cta'):'')+row(actions[a],'Revenir au menu','Retrouver les autres actions')+btn('close','Retour au journal','more'));
}
