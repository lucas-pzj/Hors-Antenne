'use strict';
const $=q=>document.querySelector(q),app=$('#app'),sheet=$('#sheet');
const icons={
 book:'M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2M12 6v15',
 menu:'M3 6h18M3 12h12M3 18h18',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 5 2l-2 2v1 M12 17v.2',
 close:'M6 6l12 12M6 18 18 6',
 arrow:'M9 6l6 6-6 6',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M3 10h18M8 3v4M16 3v4 M8 15h.5M13 15h.5',
 family:'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21a8 7 0 0 1 16 0M18 5q5 3 0 6M19 15q3 1 3 5',
 toy:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 profile:'M4 3h16v18H4zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0M7 18q5-8 10 0',
 album:'M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h5'
};
const svg=(k,w=22)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const btn=(a,t,c='',extra='')=>'<button type="button" class="'+c+'" data-a="'+a+'" '+extra+'>'+t+'</button>';
const row=(a,t,sub,end=svg('arrow',18),disabled=false)=>btn(a,'<span>'+t+'<small>'+sub+'</small></span><em>'+end+'</em>','row',disabled?'disabled':'');
const tip=t=>'<div class="tip">'+t+'</div>';
const face=(i,adult=false)=>'<span class="face '+(adult?'adult':'')+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>';
const key='unwritten.ecole.v3';
const G=Ecole;
const portrait=w=>face(w.m<36?w.face:[4,5,6,11][w.face]);
const oldKey='ha.apercu.annee1.v1';
let data,available=true,pick=0,timer;
try{data=JSON.parse(localStorage.getItem(key)??localStorage.getItem('unwritten.enfance.v2')??localStorage.getItem(oldKey))}catch{available=false}
if(!data?.worlds?.[data.current])data={current:0,worlds:[G.create()]};
data.worlds.forEach(w=>G.upgrade(w));
let s=data.worlds[data.current];
const complete=()=>s.m>=G.end, pending=()=>s.choices.length===s.m&&!complete();
const date=m=>Annee.months[m%12]+' '+(2026+Math.floor(m/12)),age=m=>m===0?'Naissance':m<12?m+' mois':Math.floor(m/12)+' an'+(m>=24?'s':'')+(m%12?' '+m%12+' mois':'');
function save(){
  try{localStorage.setItem(key,JSON.stringify(data));available=true}catch{available=false}
}
function notice(t){const n=$('#notice');clearTimeout(timer);n.textContent=t;timer=setTimeout(()=>n.textContent='',2100)}
function panel(title,html){
  sheet.innerHTML='<div class="section"><h2 id="titre">'+title+'</h2>'+btn('close',svg('close'),'close','aria-label="Fermer"')+'</div>'+html;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
}
function meter(i){
  return '<span class="metric">'+esc(G.who(s,i))+'<strong>'+s.values[i]+' %</strong><span class="track"><span class="fill" style="--color:'+(['#099878','#e48622','#2678c9','#a25fb5'][i]||'#00766d')+';width:'+s.values[i]+'%"></span></span></span>';
}
function entry(e,dated=false){
  return '<article class="entry">'+(dated?'<div class="tag">'+date(e.m)+'</div>':'')+'<h3>'+esc(e.title)+'</h3><p>'+esc(e.body)+'</p></article>';
}
function moment(){
  const [title,desc,options]=G.scene(s);
  return '<div class="scene"><div class="tag">À toi de choisir</div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p>'+options.map(([txt,,,,,bonus],i)=>btn('pick-'+i,(bonus||i===2&&s.m>=12&&s.m<60?'★ ':'')+esc(txt)+svg('arrow',17),'choice')).join('')+'</div>';
}
function render(scroll=false){
  save();
  const recent=s.logs.filter(e=>e.m===s.m);
  app.innerHTML='<header><div class="bar">'+btn('univers',svg('menu'),'','aria-label="Mes univers"')+'<div class="brand">UNWRITTEN</div>'+btn('help',svg('help'),'','aria-label="Aide"')+'</div>'+
  btn('profil',portrait(s)+'<span class="info"><b>'+esc(s.name)+' · '+age(s.m)+'</b><small>'+esc(s.city)+' · France</small></span><span class="cash">'+s.coins+' €<small>Tirelire</small></span>','identity')+'</header>'+
  '<div class="strip"><b>'+svg('calendar',18)+date(s.m)+'</b>'+btn('univers',available?'Univers '+(data.current+1)+'  ›':'Sans sauvegarde')+'</div>'+
  (s.m>=60?schoolBar():'')+
  '<div id="journal">'+(s.m&&s.m<60?'<div class="tag chapter">'+(s.m<12?'Premiers jours':s.m<36?'Petits pas':s.m<44?'Avant la rentrée':'Maternelle')+' · '+s.m+' / 186</div>':'')+recent.map(e=>entry(e)).join('')+
  (s.m===0&&pending()?btn('new','Créer mon personnage et ma famille  →','more'):'')+
  (pending()?moment():complete()?btn('bilan','Résultats du brevet','cta'):btn('loisirs','Explorer mes activités  →','more'))+
  (s.m?btn('album','Relire les mois précédents','more'):'')+'</div>'+
  '<footer>'+btn('profil',[0,1,2,3].map(meter).join(''),'metrics')+
  '<nav>'+[['loisirs','toy',s.m<12?'Éveil':'Activités'],['proches','family','Proches'],['next'],['profil','profile','Fiche'],['album','album','Journal']].map(([a,k,t])=>k?btn(a,svg(k,23)+t):btn(a,complete()?'Bilan':'+ 1 mois','next')).join('')+'</nav></footer>';
  const journal=$('#journal');
  if(scroll){
    const target=journal.querySelector('.scene');
    journal.scrollTop=target?target.getBoundingClientRect().top-journal.getBoundingClientRect().top-10:journal.scrollHeight;
  }
}
function activities(people){
  if(s.m>=60)return people?group():schoolActivities();
  let out=people?row('home','Vie du foyer','Parents, entourage et nouvelles de la famille'):'';
  out+=tip(complete()?'Tu as atteint le cinquième anniversaire. Les souvenirs restent accessibles.':'Trois fois par activité et par mois. Le compteur affiche les utilisations déjà jouées.');
  G.actions.forEach((a,i)=>{
    if(people!==!!a.link||!G.known(s,a.link)||s.m>=a.max&&!complete()||complete()&&(people?a.max<60:!s.totals[i]))return;
    if(!complete()&&a.min>s.m+9)return;
    const lock=a.min>s.m,n=s.used[i]||0;
    const sub=lock?'Dès '+age(a.min):complete()?s.totals[i]+' fois en cinq ans':n===3?(s.m+1>=a.max?'Dernière séance terminée':'Disponible en '+date(s.m+1).toLowerCase()):G.skills[a.skill]+' · '+s.skills[a.skill]+' pts';
    if(people){
      const id=a.link;
      out+='<div class="line relative">'+face([1,0,14,8,13,9][id-4],id<=6)+'<div><b>'+esc(G.relative(s,id))+'</b><small>'+['Maman','Papa','Mamie','Mon aîné·e','Copain du square','Copine d’école'][id-4]+' · Lien '+s.values[id]+' %</small></div></div>';
    }
    out+=row('act-'+i,a.title,sub,lock||complete()?'':n+'/3',lock||n>=3||complete());
  });
  panel(people?'Mes proches':'Mes activités',out);
}
function home(){
  const f=s.foyer;
  let out=tip('Temps disponible en famille · '+(f.jauge>=60?'Beaucoup de temps ensemble':f.jauge>=45?'Des horaires variables':'Des journées chargées')+'<br>Budget · '+['Serré','Stable','Confortable'][f.budget]);
  for(let i=0;i<2;i++){
    const job=f.jobs[i];
    out+='<div class="line relative">'+face(i?0:1,true)+'<div><b>'+esc(G.relative(s,i+4))+' · '+(f.ages[i]+Math.floor(s.m/12))+' ans</b><small>'+G.jobs[job]+(f.grades[i]?' · '+G.careers[job]:'')+'</small><small>'+G.habits[f.style[i]]+' · '+G.skills[f.gifts[i]]+'</small></div></div>';
  }
  out+='<div class="line relative">'+face(14,true)+'<div><b>'+esc(f.mamie)+'</b><small>Grand-mère · '+G.skills[f.gifts[2]]+'</small></div></div>';
  if(f.fratrie)out+='<div class="line relative">'+face(8)+'<b>'+esc(f.fratrie)+' · '+age(s.m+36)+'</b></div>';
  out+='<h3 class="relative">Nouvelles de la famille</h3>'+(f.news.length?f.news.slice().reverse().map(e=>entry({m:e.m,title:G.relative(s,e.parent+4),body:e.msg},true)).join(''):'<p>Les premières nouvelles du foyer arriveront après le premier anniversaire.</p>');
  panel('Vie du foyer',out+btn('proches','Retour aux proches','cta'));
}
function learning(){
  const f=s.foyer;
  return '<h3 class="relative">Ce que j’apprends</h3>'+tip('Les points de départ viennent de ta famille. Tes activités et tes décisions te font progresser et peuvent ouvrir une troisième réponse ★.')+
    G.skills.map((k,i)=>'<div class="progress"><div class="line"><b>'+k+'</b><b>'+s.skills[i]+' pts</b></div><small>'+s.heritage[i]+' hérités · '+(s.skills[i]-s.heritage[i])+' acquis</small><span class="track"><span class="fill" style="--color:#00766d;width:'+Math.min(100,s.skills[i]*5)+'%"></span></span><small>'+(s.skills[i]>=20?'★ '+G.talents[i]:'Talent à découvrir · '+(20-s.skills[i])+' pts restants')+'</small></div>').join('')+
    row('home','Mon héritage','Maman, papa et mamie');
}
function profile(){
  const talents=[['Oreille musicale',s.totals[6]+s.totals[0]>=3],['Sens du détail',s.totals[1]+s.totals[5]>=3],['Goût du contact',s.totals[3]+s.totals[7]>=3]];
  panel('Ma fiche','<div class="line">'+portrait(s)+'<div><h2>'+esc(s.name)+'</h2><small>'+age(s.m)+' · '+esc(s.city)+'</small></div></div>'+
    (s.m>=60?row('growth','Grandir','Forme, confiance, stress et projets')+row('school','Mon école','Résultats et vie de classe'):'')+learning()+'<h3 class="relative">Mes courbes</h3>'+G.stats.map((k,i)=>G.known(s,i)?row('stat-'+i,esc(G.who(s,i))+' · '+s.values[i]+' %','Voir l’évolution'):'').join('')+
    '<h3 class="relative">Premiers traits</h3>'+talents.map(([t,show],i)=>tip(show?t:s.m>=([18,24,24][i])?'Souvenir non débloqué pendant la petite enfance':['Écoute les sons ou le chant de maman trois fois.','Observe la lumière ou empile des cubes trois fois.','Joue à coucou ou blottis-toi contre papa trois fois.'][i])).join('')+
    '<h3>Tirelire · '+s.coins+' €</h3><p>'+(s.coinsLog.length?s.coinsLog.map(([t,v])=>t+' · '+(v>0?'+':'')+v+' €').join('<br>'):'Aucun dépôt pour le moment.')+'</p>');
}
function chart(i){
  const debut=i>=8?G.met[i-8]:0;
  const vals=s.history.slice(debut,s.m+1).map(v=>v[i]);
  if(!complete())vals.push(s.values[i]);
  const points=vals.map((v,n)=>[8+284*n/(vals.length-1),120-1.1*v]);
  const diff=vals.at(-1)-vals[0];
  panel(esc(G.who(s,i)),'<h1>'+s.values[i]+' %</h1><p>'+(diff>0?'+':'')+diff+' point'+(Math.abs(diff)>1?'s':'')+(debut?' depuis notre rencontre':' depuis ma naissance')+'</p>'+
    '<svg class="chart" viewBox="0 0 300 130" aria-hidden="true"><path d="M8 10H292M8 65H292M8 120H292" stroke="#cedddd"/><polyline fill="none" stroke="#00766d" stroke-width="3" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#00766d"/>').join('')+'</svg><div class="row"><small>'+(debut?date(debut):'Naissance')+' · '+vals[0]+' %</small><small>'+date(s.m)+' · '+s.values[i]+' %</small></div>'+btn('profil','Retour à ma fiche','cta'));
}
function worlds(){
  panel('Mes univers',tip(available?'Chaque univers garde son histoire sur ce navigateur. Créer une vie conserve les autres.':'Sauvegarde indisponible. Garde cette page ouverte pour continuer.')+btn('new','Créer un univers','cta')+data.worlds.map((w,i)=>row('world-'+i,esc(w.name)+' · '+age(w.m),esc(w.city)+' · '+date(w.m),data.current===i?'En cours':'Ouvrir')).join(''));
}
function newWorld(){
  pick=0;
  const field=(title,key,value='',req=true,limit=18)=>'<label>'+title+'<input '+(req?'required':'')+' maxlength="'+limit+'" name="'+key+'" value="'+value+'" autocomplete="off"></label>';
  const list=(title,key,options,selected)=>'<label>'+title+'<select name="'+key+'">'+options.map((v,j)=>'<option value="'+j+'" '+(j===selected?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  const parent=(id,mother)=>'<details><summary>'+(mother?'Maman':'Papa')+'</summary>'+field('Prénom',mother?'mere':'pere',mother?'Sarah':'Malik')+
    '<label>Âge à ma naissance<input name="'+id+'age" type="number" min="18" max="65" required value="'+(mother?29:31)+'"></label>'+
    list('Secteur',id+'job',G.jobs,mother?1:4)+list('Éducation',id+'s',G.habits,mother?0:2)+list('Talent transmis',id+'t',G.skills,mother?2:0)+'</details>';
  panel('Une nouvelle naissance','<form id="new"><label>Point de départ<select name="depart"><option value="0">Naissance · Janvier 2026</option><option value="60">5 ans · Maternelle</option><option value="80">6 ans · Entrée au CP</option><option value="140">11 ans · Entrée en sixième</option></select></label><small class="startHint">Un départ plus tardif simule tes premières années et les conserve dans le journal.</small>'+field('Prénom','prenom')+field('Commune en France','ville','Romans-sur-Isère',true,36)+'<b>Portrait</b><div class="pics">'+[0,1,2,3].map(i=>btn('pic-'+i,face(i),!i?'active':'','aria-label="Portrait '+(i+1)+'" aria-pressed="'+(!i)+'"')).join('')+'</div><h3 class="relative">Ma famille</h3>'+list('Budget familial','budget',['Serré','Stable','Confortable'],1)+
    parent('m',true)+parent('p',false)+'<details><summary>Mamie et fratrie</summary>'+field('Prénom de mamie','mamie','Rose')+list('Talent transmis','gt',G.skills,3)+field('Frère ou sœur de 3 ans (facultatif)','fratrie','',false)+'</details><button class="cta" type="submit">Commencer cette vie</button></form>');
  sheet.querySelectorAll('input[required]').forEach(input=>input.oninvalid=()=>{const group=input.closest('details');if(group)group.open=true});
}
sheet.onsubmit=e=>{
  e.preventDefault();
  const o=Object.fromEntries(new FormData(e.target));
  for(const key in o){
    o[key]=o[key].trim();
    if(!o[key]&&key!=='fratrie'){
      const input=e.target.elements[key],group=input.closest('details');
      if(group)group.open=true;
      input.focus();return;
    }
  }
  s=G.create(o.prenom,o.ville,pick,o);if(o.depart)G.jump(s,Number(o.depart));data.current=data.worlds.push(s)-1;sheet.close();render();
};
function result(){conclusion()}
function album(i){
  const max=Math.floor(s.m/12),year=Number.isInteger(i)?i:max;
  const filters=Array.from({length:max+1},(_,j)=>btn('album-'+j,j?age(j*12):'Bébé',year===j?'selected':'')).join('');
  panel('Mon journal','<div class="years">'+filters+'</div>'+s.logs.filter(e=>Math.floor(e.m/12)===year).reverse().map(e=>entry(e,true)).join(''));
}
function handle(a,i){
  switch(a){
    case 'close':return sheet.close();
    case 'univers':return worlds();
    case 'new':return newWorld();
    case 'pic':pick=i;document.querySelectorAll('.pics button').forEach((el,j)=>{el.classList.toggle('active',i===j);el.setAttribute('aria-pressed',String(i===j))});return;
    case 'world':data.current=i;s=data.worlds[i];sheet.close();render();return;
    case 'profil':return profile();
    case 'stat':return chart(i);
    case 'album':return album(i);
    case 'home':return home();
    case 'loisirs':case 'proches':return activities(a==='proches');
    case 'bilan':return result();
    case 'act':
      const pos=s.logs.length;
      if(G.act(s,i)){
        render(true);
        panel(G.actions[i].title,s.logs.slice(pos).map(e=>'<p>'+esc(e.body)+'</p>').join('')+tip(s.used[i]+' / 3 ce mois-ci')+
          (s.used[i]<3?btn('act-'+i,'Recommencer','cta'):'')+row(G.actions[i].link?'proches':'loisirs','Autres activités','Chaque compteur est indépendant')+btn('close','Retour au journal','more'));
      }return;
    case 'pick':if(G.decide(s,i)){sheet.close();render(true);notice('Souvenir ajouté au journal')}return;
    case 'next':
      if(complete())return result();
      if(pending())return panel('Avant de passer au mois suivant',moment());
      if(G.next(s))render();return;
    case 'help':return panel('Unwritten',tip('France · De la naissance à la fin de troisième, de 2026 à 2041.')+'<p>Dès 5 ans, ouvre <b>École</b> pour découvrir tes ambitions et tes camarades. Les cours et les clubs commencent au CP. Tu peux simuler les premières années en créant un autre univers.</p>'+'<p>Fais un choix dans le journal puis touche <b>+ 1 mois</b>. Les activités sont facultatives. Tu peux en faire trois de chaque par mois.</p><p>Touche les jauges pour voir tes progrès. Certains traits se révèlent avec la pratique.</p><p>Le menu en haut à gauche permet de créer un autre univers. Les parties de la V9 restent séparées. Les données de cet aperçu sont locales à ce navigateur.</p>'+btn('close','Compris','cta'));
    default:return runSchool(a,i);
  }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const [a,i]=el.dataset.a.split('-');handle(a,Number(i))});
render();
