'use strict';
const $=q=>document.querySelector(q),app=$('#app'),sheet=$('#sheet');
const icons={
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
const key='ha.apercu.annee1.v1';
let data,available=true,pick=0,timer;
try{data=JSON.parse(localStorage.getItem(key))}catch{available=false}
if(!data?.worlds?.[data.current])data={current:0,worlds:[Annee.create()]};
let s=data.worlds[data.current];
const complete=()=>s.m===12, pending=()=>s.choices.length===s.m&&!complete();
const date=m=>Annee.months[m%12]+' '+(2026+Math.floor(m/12)),age=m=>m===12?'1 an':m===0?'Naissance':m+' mois';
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
  return '<span class="metric">'+Annee.stats[i]+'<strong>'+s.values[i]+' %</strong><span class="track"><span class="fill" style="--color:'+(['#099878','#e48622','#2678c9','#a25fb5'][i]||'#00766d')+';width:'+s.values[i]+'%"></span></span></span>';
}
function entry(e,dated=false){
  return '<article class="entry">'+(dated?'<div class="tag">'+date(e.m)+'</div>':'')+'<h3>'+esc(e.title)+'</h3><p>'+esc(e.body)+'</p></article>';
}
function moment(){
  const [title,desc,options]=Annee.scenes[s.m];
  return '<div class="scene"><div class="tag">À toi de choisir</div><h2>'+title+'</h2><p>'+desc+'</p>'+options.map(([txt],i)=>btn('pick-'+i,txt+svg('arrow',17),'choice')).join('')+'</div>';
}
function render(scroll=false){
  save();
  const recent=s.logs.filter(e=>e.m===s.m);
  app.innerHTML='<header><div class="bar">'+btn('univers',svg('menu'),'','aria-label="Mes univers"')+'<div class="brand">HORS ANTENNE</div>'+btn('help',svg('help'),'','aria-label="Aide"')+'</div>'+
  btn('profil',face(s.face)+'<span class="info"><b>'+esc(s.name)+' · '+age(s.m)+'</b><small>'+esc(s.city)+' · France</small></span><span class="cash">'+s.coins+' €<small>Tirelire</small></span>','identity')+'</header>'+
  '<div class="strip"><b>'+svg('calendar',18)+date(s.m)+'</b>'+btn('univers',available?'Univers '+(data.current+1)+'  ›':'Sans sauvegarde')+'</div>'+
  '<div id="journal">'+recent.map(e=>entry(e)).join('')+
  (pending()?moment():complete()?btn('bilan','Voir le bilan de mon année','cta'):btn('loisirs','Explorer mes activités  →','more'))+
  (s.m?btn('album','Relire les mois précédents','more'):'')+'</div>'+
  '<footer>'+btn('profil',[0,1,2,3].map(meter).join(''),'metrics')+
  '<nav>'+[['loisirs','toy','Éveil'],['proches','family','Proches'],['next'],['profil','profile','Fiche'],['album','album','Journal']].map(([a,k,t])=>k?btn(a,svg(k,23)+t):btn(a,complete()?'Bilan':'+ 1 mois','next')).join('')+'</nav></footer>';
  const journal=$('#journal');
  if(scroll)journal.scrollTop=journal.scrollHeight;
}
function activities(people){
  let out=tip(complete()?'Cette première année est terminée. Tu peux relire ton journal ou créer un autre univers.':'Chaque activité a ses 3 utilisations par mois. Le compteur indique celles que tu as déjà jouées.');
  Annee.actions.forEach(([label,min,k],i)=>{
    if(people!==(i>=6))return;
    const lock=min>s.m,n=s.used[i]||0;
    const sub=lock?'Dès '+min+' mois':complete()?s.totals[i]+' fois cette année':n===3?'Disponible à nouveau en '+date(s.m+1).toLowerCase():Annee.stats[k]+' · '+s.values[k]+' %';
    if(people)out+='<div class="line" style="margin-top:14px">'+face([1,0,9][i-6],true)+'<b>'+['Sarah · Maman','Malik · Papa','Rose · Mamie'][i-6]+'</b></div>';
    out+=row('act-'+i,label,sub,lock||complete()?'':n+'/3',lock||n>=3||complete());
  });
  panel(people?'Mes proches':'Mes activités',out);
}
function profile(){
  const talents=[['Oreille musicale',s.totals[6]+s.totals[0]>=3],['Sens du détail',s.totals[1]+s.totals[5]>=3],['Goût du contact',s.totals[3]+s.totals[7]>=3]];
  panel('Ma fiche','<div class="line">'+face(s.face)+'<div><h2>'+esc(s.name)+'</h2><small>'+age(s.m)+' · '+esc(s.city)+'</small></div></div>'+
    '<h3 style="margin-top:18px">Mes aptitudes</h3>'+Annee.stats.map((k,i)=>row('stat-'+i,k+' · '+s.values[i]+' %','Voir la courbe depuis la naissance')).join('')+
    '<h3 style="margin-top:18px">Traits à découvrir</h3>'+talents.map(([t,show],i)=>tip(show?t:['Écoute les sons ou le chant de maman trois fois.','Observe la lumière ou empile des cubes trois fois.','Joue à coucou ou blottis-toi contre papa trois fois.'][i])).join('')+
    '<h3>Tirelire · '+s.coins+' €</h3><p>'+(s.coins?'20 € de mamie'+(s.coins>20?' et 10 € de mon oncle.':'.'):'Aucun dépôt ce mois-ci.')+'</p>');
}
function chart(i){
  const vals=s.history.slice(0,s.m+1).map(v=>v[i]);
  if(!complete())vals.push(s.values[i]);
  const points=vals.map((v,n)=>[8+284*n/(vals.length-1),120-1.1*v]);
  const diff=vals.at(-1)-vals[0];
  panel(Annee.stats[i],'<h1>'+s.values[i]+' %</h1><p>'+(diff>0?'+':'')+diff+' point'+(Math.abs(diff)>1?'s':'')+' depuis ma naissance</p>'+
    '<svg class="chart" viewBox="0 0 300 130" aria-hidden="true"><path d="M8 10H292M8 65H292M8 120H292" stroke="#cedddd"/><polyline fill="none" stroke="#00766d" stroke-width="3" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#00766d"/>').join('')+'</svg><div class="row"><small>Naissance · '+vals[0]+' %</small><small>'+date(s.m)+' · '+s.values[i]+' %</small></div>'+btn('profil','Retour à ma fiche','cta'));
}
function worlds(){
  panel('Mes univers',tip(available?'Chaque univers garde son histoire sur ce navigateur. Créer une vie conserve les autres.':'Sauvegarde indisponible. Garde cette page ouverte pour continuer.')+btn('new','Créer un univers','cta')+data.worlds.map((w,i)=>row('world-'+i,esc(w.name)+' · '+age(w.m),esc(w.city)+' · '+date(w.m),data.current===i?'En cours':'Ouvrir')).join(''));
}
function newWorld(){
  pick=0;
  panel('Une nouvelle naissance','<form id="new"><label>Prénom<input required maxlength="18" name="prenom" placeholder="Camille" autocomplete="off"></label><label>Commune en France<input required maxlength="36" name="ville" value="Romans-sur-Isère"></label><b>Portrait</b><div class="pics">'+[0,1,2,3].map(i=>btn('pic-'+i,face(i),!i?'active':'','aria-label="Portrait '+(i+1)+'" aria-pressed="'+(!i)+'"')).join('')+'</div><button class="cta" type="submit">Commencer en janvier 2026</button></form>');
}
sheet.onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target),name=f.get('prenom').trim(),city=f.get('ville').trim();
  if(!name||!city){e.target.querySelector(!name?'[name=prenom]':'[name=ville]').focus();return}
  s=Annee.create(name,city,pick);data.current=data.worlds.push(s)-1;sheet.close();render();
};
function result(){
  const best=s.totals.indexOf(Math.max(...s.totals));
  panel('Ma première année',tip('Tu as atteint la fin de cet aperçu. Ton journal reste accessible dans cet univers.')+
  '<h2>'+esc(s.name)+' · 1 an</h2><p>12 choix et '+s.totals.reduce((a,b)=>a+b,0)+' activités. Ma tirelire contient '+s.coins+' €.</p>'+
  (s.totals[best]?'<p>Mon activité préférée · '+Annee.actions[best][0]+'</p>':'')+
  entry(s.logs.at(-1))+row('album','Relire mon journal','De la première nuit à la première bougie')+row('profil','Comparer mes aptitudes','Courbes et traits découverts')+btn('new','Créer un autre univers','cta'));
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
    case 'album':return panel('Mon journal',s.logs.slice().reverse().map(e=>entry(e,true)).join(''));
    case 'loisirs':case 'proches':return activities(a==='proches');
    case 'bilan':return result();
    case 'act':
      if(Annee.act(s,i)){
        render(true);
        panel(Annee.actions[i][0],'<p>'+s.logs.at(-1).body+'</p>'+tip(s.used[i]+' / 3 ce mois-ci')+
          (s.used[i]<3?btn('act-'+i,'Recommencer','cta'):'')+row(i>=6?'proches':'loisirs','Autres activités','Chaque compteur est indépendant')+btn('close','Retour au journal','more'));
      }return;
    case 'pick':if(Annee.decide(s,i)){sheet.close();render(true);notice('Souvenir ajouté au journal')}return;
    case 'next':
      if(complete())return result();
      if(pending())return panel('Avant de passer au mois suivant',moment());
      if(Annee.next(s))render();return;
    case 'help':return panel('Première année',tip('Aperçu indépendant · De la naissance au premier anniversaire en France, en 2026.')+'<p>Fais un choix dans le journal puis touche <b>+ 1 mois</b>. Les activités sont facultatives. Tu peux en faire trois de chaque par mois.</p><p>Touche les jauges pour voir tes progrès. Certains traits se révèlent avec la pratique.</p><p>Le menu en haut à gauche permet de créer un autre univers. Les parties de la V9 restent séparées. Les données de cet aperçu sont locales à ce navigateur.</p>'+btn('close','Compris','cta'));
  }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const [a,i]=el.dataset.a.split('-');handle(a,Number(i))});
render();
