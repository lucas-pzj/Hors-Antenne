"use strict";
Object.assign(iconPaths,{
 menu:'<path d="M3 5h18M3 12h18M3 19h18" stroke-width="2.6"/>',
 edit:'<path d="m3 21 5-1 13-13-4-4L4 16ZM14 6l4 4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5M17 3v5M3 11h18M7 15h2m4 0h3"/>',
 money:'<g transform="rotate(-9 12 12)"><path d="M2 5h20v15H2z" fill="#6cce90"/><rect x="1" y="3" width="21" height="14" rx="2" fill="#90ec9f"/><circle cx="11.5" cy="10" r="3.5" fill="#fff5a8"/><path d="M4 10h.3M19 10h.3"/></g>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 career:iconPaths.clap,
 relation:'<path d="M8 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8M1 21a7 7 0 0 1 14 0M16 5q6 3 0 7m2 3q4 1 4 6"/>',
 network:'<path d="M8 9h8m-8 4h5M5 3h14q3 0 3 3v9q0 3-3 3h-8l-6 4v-4q-3 0-3-3V6q0-3 3-3Z"/>',
 hobby:iconPaths.star,
 journal:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6v6l4 2"/>',
 cake:'<path d="M2 11h20v10H2zM6 6v5m6-5v5m6-5v5M3 16h18"/>',
 event:'<path d="M20 5H4v13h5v4l5-4h6Z"/><path d="M8 11h8"/>'
});
const face=(i,cls="")=>'<span aria-hidden="true" class="face '+cls+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>';
const avatar=i=>face(faceIndex[i]);
const bar=(n,k)=>'<div class="bar '+k+'"><i style="width:'+clamp(n)+'%"></i></div>';
const menu=(a,label,icon,info='',attrs='')=>button(a,(icon?I(icon,23):'')+'<span><b>'+label+'</b>'+(info?'<small>'+info+'</small>':'')+'</span>',"option",attrs);
const sub=t=>'<p class="sub">'+t+'</p>';
const sign=n=>n>0?'+':'';
function diff(ch){
 return '<div class="deltas">'+ch.map(([k,d])=>'<span class="'+(d>0?'pos':'neg')+'">'+esc(k)+' '+sign(d)+fr(d)+(k==='Solde'?' €':'')+'</span>').join('')+'</div>'
}
function popup(t,b,icon='clap',back='',wide=false){
 modal.className=wide?'wide':'';
 modal.innerHTML='<div class="popTop"><h2 id="modalHeading">'+I(icon,24)+esc(t)+'</h2>'+round("close","close","Fermer")+'</div><div id="bodyModal">'+(back?button(back,'Retour','return'):'')+b+'</div>';
 modal.setAttribute("aria-labelledby","modalHeading");if(!modal.open)modal.showModal();document.body.classList.add('locked');$('#bodyModal').scrollTop=0
}
function exitPop(){if(modal.open)modal.close();document.body.classList.remove('locked')}
modal.addEventListener('close',()=>{if(!modal.open)document.body.classList.remove('locked')});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)exitPop()}});
function profile(){
 const child=young(),ageLine=age()?', '+yearsText(age()):L.m?', '+L.m+' mois':'';
 const details=child?(age()||L.m?phase(age()):'Naissance'):fr(L.fans)+' abonné'+(L.fans===1?'':'s');
 return '<div class="profile">'+button('edit',childPortrait(L,'hero')+'<span class="pencil">'+I("edit",11)+'</span>','profilePic','aria-label="Modifier mon profil"')+
 '<div class="who"><h2>'+esc(L.name)+ageLine+'</h2>'+button(child?'growth':'network',esc(L.city)+' · '+details,'profileInfo')+'</div>'+
 button(child?'pocket':'money',euro(L.money),'wallet','aria-label="'+(child?'Tirelire':'Solde')+' '+euro(L.money)+'"')+'</div>'
}
function gauges(){
 return '<section class="meters" aria-label="Mes statistiques">'+button('stats','Ma fiche · '+traitsCount+' caractéristiques'+I('arrow',16),'sheetLink')+
 Object.entries(coreGauges).map(([k,t])=>{
   const value=coreValue(k);
   return button('stats','<b>'+t+'</b><strong>'+value+' %</strong>'+bar(value,k),'meter')
 }).join('')+'</section>'
}
function journalLink(key,title){
 return button(key,'<span>'+title+'</span>'+I("arrow",19),"journalLink")
}
function promptBox(){
 const t=L.turn;
 if(L.closed&&universe().estate)return '<section class="notice"><h2>Mon héritage</h2>'+sub(age()+' ans · '+euro(universe().estate.total)+' de patrimoine')+action('succession','Voir ma succession','book')+'</section>';
 if(L.closed)return '<section class="notice"><h2>Fin de carrière</h2>'+sub('Tu as participé à '+L.seasons.length+' saisons. Ton journal reste dans Mes vies.')+action('new','Nouvelle vie','plus')+'</section>';
 if(young())return kidPanel();
 if(t)return '<section class="notice current"><b class="rubric">TOURNAGE · '+roles[t.role][0]+'</b><h2>'+esc(formats[t.show].name)+'</h2>'+sub((t.stage==='reply'?'Après ta décision':'Épisode '+(t.log.length+1)+' sur '+script(t).length)+' · '+esc(regionText(formats[t.show])))+action('scene','Reprendre le tournage','career')+'</section>';
 if(L.inbox!=null)return '<section class="notice"><b class="rubric">ÉVÉNEMENT</b><h2>'+esc(currentEvent()[0])+'</h2>'+sub(esc(currentEvent()[1]))+action("event","Faire mon choix","event")+'</section>';
 if(L.m&&!(L.birthYear&&age()===18&&L.m===216&&!L.seasons.length)||L.seasons.length)return '<section class="notice smallNotice"><div><h2>'+(L.seasons.length?'À toi de jouer':'Castings ouverts')+'</h2><p>'+monthlyLimit+' fois par activité ce mois-ci</p></div>'+action("roles","Choisir un casting","career")+'</section>';
 return journalLink('roles','Découvrir les castings')
}
function journal(){
 let html='',last=-1;
 if(L.lineage&&L.history.length<=36)html='<div class="entry"><h3>Génération '+(L.lineage.length+1)+'</h3><p>'+esc(L.name)+' · '+esc(L.city)+'</p></div>';
 else if(L.birthYear&&L.history.length<=36)html='<div class="entry"><h3>Ma naissance</h3><p>Je m’appelle <b>'+esc(L.name)+'</b>. Je viens de naître à <b>'+esc(L.city)+'</b>.</p><p>Papa a filmé mes premières minutes. Enfin… surtout ses chaussures. Maman a dû retourner la caméra.</p></div>';
 else if(L.history.length<=36)html='<div class="entry"><h3>Mon premier casting</h3><p>Je m’appelle <b>'+esc(L.name)+'</b> et je vis à <b>'+esc(L.city)+'</b>. Entre deux services au resto, je poste des vidéos avec mes potes.</p><p>Hier, une de mes vidéos a dépassé les <b>10 000 vues</b>. Ce matin, j’ai reçu un message d’une boîte de prod.</p></div>';
 if(L.history.length){
  const log=L.history.slice(-36);
  if(log.length<L.history.length)html+=button('archive','Relire le début','return');
  for(const a of log){if(last!==a.m){if(last!==-1)html+='</div>';html+='<div class="entry"><h3>'+dateAt(a.m)+' · '+yearsText(L.startAge+Math.floor(a.m/12))+'</h3>';last=a.m}
   html+='<p>'+(a.mark?I(a.mark,17):'')+esc(shownLog(a))+'</p>'+diff(shownChanges(a))
  }html+='</div>'
 }
 return '<main class="journal"><div class="journalHead">'+button('calendar',dateAt(L.m),'date')+button('archive','Ma vie '+I('book',16),'journalTitle')+'</div>'+projectNav()+'<div class="scroll" tabindex="0" aria-label="Journal de vie"><div class="timeline">'+html+'</div>'+promptBox()+'</div></main>'
}
function draw(){
 document.documentElement.classList.toggle('big',big);
 app.innerHTML='<header><div class="top">'+round('lives','menu','Mes vies')+'<h1>Hors Antenne</h1><div class="tools">'+round("audio",audio?"audio":"mute",audio?"Couper le son":"Activer le son")+round("guide","help","Comment jouer ?")+'</div></div>'+
 profile()+'</header>'+journal()+gauges()+
 '<footer><nav>'+(young()?[['learn',age()<3?'Éveil':'École'],['family','Proches'],['month','1 mois'],['archive','Journal'],['fun','Loisirs']]:[['career','Carrière'],['relation','Relations'],['month',L.closed?(universe().estate?'Bilan':'Nouvelle vie'):L.turn?'Tournage':L.inbox!==null?'Décider':'1 mois'],['network','Réseaux'],['hobby','Activités']]).map(([k,t],i)=>button(k,I(young()?['book','relation','plus','journal','hobby'][i]:i===2?L.turn?'play':L.inbox!==null?'event':'plus':k,i===2?20:22)+'<span>'+t+'</span>',i===2?(L.closed||L.turn||L.inbox!==null?'month alt':'month'):'navItem')).join('')+'</nav></footer>';
 const feed=$('.scroll');if(L.history.length){feed.scrollTop=feed.scrollHeight;requestAnimationFrame(()=>feed.scrollTop=feed.scrollHeight)}
}
function closeDraw(){exitPop();draw()}
function career(){
 let on=L.turn;
 popup("Carrière",scoutButton()+(!L.closed?(on?action("scene","Reprendre le tournage","career")+menu('mission','Objectif et règles','flag')+menu('quit','Quitter le tournage','close'):action("roles","Voir les castings","career")):'')+
 menu('agency','Mon agence','team',universe().agency?agencies[universe().agency.index][0]:'Négocier un mandat')+menu('work','Travail et entreprises','money',workLine())+menu('projects','Études et projets','flag','Débloquer des métiers et préparer mes castings')+'<h3>Mon parcours</h3>'+sub(fr(L.seasons.length)+' saisons · '+L.seasons.filter(s=>s.win).length+' réussies · '+euro(L.bank)+' de gains TV')+
 (L.seasons.map((s,i)=>menu("season-"+i,esc(s.name),s.win?'crown':'clap',esc(s.region)+' · '+roles[s.role][0]+' · '+euro(s.pay))).reverse().join('')||sub("Ta première saison t’attend."))+menu('money','Job et logement','money',(universe().retired?'Retraite':jobs[L.job][0])+' · '+myPlace()),"career")
}
function chooseRole(){
 if(L.turn||L.closed)return;
 if(L.inbox!==null)return eventPopup();
 popup("Ton rôle",sub(msTitle())+roles.map(([t,d],i)=>'<button class="role option" data-act="role-'+i+'">'+face(L.face)+'<span><b>'+t+'</b><small>'+d+'</small></span></button>').join('')+sub("Les quatre aventures françaises d’origine ont leurs propres scénarios. Les autres éditions se jouent par genre."),'career')
}
function catalogue(){
 popup(roles[role][0]+" · Choisis l’émission",showPage(),"career","roles",true);$('#bodyModal').scrollTop=mix.scroll
}
function setupPage(){
 let x=formats[show];
 popup("Dossier · 1/4",'<div class="cover">'+photo(show)+'</div><h3 class="showName" dir="auto">'+esc(x.name)+'</h3>'+sub(countryBadge(x)+' '+esc(regionText(x))+' · '+roles[role][0])+'<p>'+esc(x.brief[role])+'</p>'+(castingBoost()?sub('Bonus de parcours · +'+castingBoost()+' points de chances au casting'):'')+formatSettings(x)+'<h3>Ton approche</h3>'+tuning[role].map(([t,d],i)=>menu('bias-'+i,t,i===bias?'check':'star',d.replace("Ta deuxième jauge gagne 12 points.",x.names[1]+" +12."),'aria-pressed="'+(i===bias)+'"')).join('')+action('apply','Envoyer mon dossier','clap'),"clap","shows")
}
function mission(){
 let g=L.turn,x=formats[g.show],b=g.show>=4?worldMission(g):x.brief[g.role];
 popup("Objectif",'<h3>'+esc(x.name)+'</h3>'+sub(esc(b))+editionInfo(x)+sub("Tes relations et tes abonnés comptent aussi hors du plateau. Les montants de la prod et les cagnottes restent séparés de ton solde jusqu’au bilan.")+action('scene','Revenir au tournage'),"flag")
}
function scenePopup(){
 const g=L.turn,sceneN=g.log.length+(g.stage==='scene'?1:0),reply=g.stage==='reply',s=reply?g.log.at(-1):step(g),x=formats[g.show];
 const stats=statNames(g).map((label,i)=>{
 let k=['p','t','m'][i],d=reply?g[k]-s.before[k]:0,mult=i===0&&g.role===2?10000:1;
 return '<div><small>'+label+'</small><b>'+(i===2?euro(g.m):fr(g[k]*mult))+'</b>'+(d?'<small class="'+(d>0?'pos':'neg')+'">'+sign(d)+fr(d*mult)+'</small>':'')+'</div>'
 }).join('');
 let b='<div class="meta"><span>'+roles[g.role][0]+' · Épisode '+sceneN+' / '+script(g).length+'</span>'+button('mission','Objectif','return')+'</div><div class="score">'+stats+'</div>'+arcStatus(g)+'<p class="rubric">'+esc(s.place)+'</p><h3 class="showName">'+esc(s.title)+'</h3>';
 if(reply)b+='<p><b>'+esc(s.label)+'</b></p><p>'+esc(s.reply)+'</p>'+diff([['Abonnés',s.gain],...g.links.map((n,i)=>[cast[i][0],n-s.before.links[i]]).filter(a=>a[1])])+social(g,s,g.log.length-1)+action('next',g.stop||!step(g)?'Voir le bilan':'Continuer');
 else b+=backstageLink(g)+'<p>'+esc(s.story)+'</p><div class="talk">'+avatar(s.person)+'<div><b>'+cast[s.person][0]+'</b><p>'+esc(s.line)+'</p></div></div>'+s.choices.map((o,i)=>button('choice-'+i,'<b class="letter">'+String.fromCharCode(i+65)+'</b><span>'+esc(o.label)+(o.m<0?'<small>'+(o.m+g.m<0?'Fonds insuffisants · ':'')+euro(o.m)+'</small>':'')+'</span>',"option",o.m+g.m<0?'disabled':'')).join('');
 popup(x.name,b,'career')
}
function report(s){
 popup(s.heading,'<h3>'+esc(s.name)+'</h3>'+sub(esc(s.detail))+'<div class="payout">'+I("money",30)+' Gains TV · '+euro(s.pay)+'</div>'+episodeHistory(s)+action("close","Retour à ma vie","journal"),s.win?'crown':'clap')
}

let choices=[],draft,editing=false;
const activityHint='Chaque activité a son compteur. Tu peux la faire jusqu’à '+monthlyLimit+' fois par mois.';
function activityButton(key,title,detail,blocked='',icon=''){
 const badge='<span class="activityCount" aria-label="'+countActivity(title)+' sur '+monthlyLimit+' ce mois-ci">'+activityCount(title)+'</span>';
 return button(key,(icon?I(icon,23):'')+'<span><b>'+esc(title)+'</b>'+(blocked||detail?'<small>'+esc(blocked||detail)+'</small>':'')+'</span>'+badge,'option activity',blocked?'disabled':'')
}
function taskRows(tasks,key){
 return tasks.map((o,i)=>{
  const detail=Object.entries(o.e).filter(([k,v])=>v<0&&k==='power'||v&&k==='money')
    .map(([k,v])=>k==='power'?v+' énergie':sign(v)+euro(v)).join(' · ');
  return activityButton(key+'-'+i,o.title,detail,reason(o))
 }).join('')
}
function activitySummary(){
 const titles=[...new Set(L.used)].filter(t=>adultOn()||!privateActivities.includes(t));
 return sub(activityHint)+titles.map(t=>sub(esc(t)+' · '+activityCount(t))).join('')
}
function menuActions(title,icon,intro,tasks,back=''){
 choices=tasks;
 popup(title,intro+sub(activityHint)+taskRows(tasks,'task'),icon,back)
}
function ties(){
 const rows=people.map(([n,d],i)=>!L.known&&i<6?'':button("contact-"+i,avatar(i)+'<span><b>'+n+(L.partner===i?' ♥':'')+'</b><small>'+esc(d.split(' · ')[0])+' · '+npcAge(i)+' ans</small>'+bar(L.contacts[i],L.contacts[i]<40?'joy':'rep')+'</span><b>'+L.contacts[i]+'</b>',"option")).reverse().join('');
 popup("Relations",menu('circle','Mon cercle','team',universe().dispute?'Une dispute à régler':'Couples, rivaux et actualités')+menu('household','Mon foyer','team',familyInfo())+adultMenu()+sub(L.partner===-1?"Célibataire":"En couple avec "+people[L.partner][0])+rows+(!L.known?sub("Ton premier tournage élargira ton cercle."):''),"relation")
}
function contact(i){let n=people[i];menuActions(n[0],"relation",'<div class="talk">'+avatar(i)+'<div>'+esc(n[1].split(' · ')[0])+' · '+npcAge(i)+' ans'+(L.partner===i?' · En couple':'')+'<p>Affinité · '+L.contacts[i]+' / 100</p></div></div>'+relationshipDecisions(i)+contactDetails(i)+sub('Projet de '+n[0]+' · '+(ambitions[i][1+(pathData().npc[i]||0)]||'Tous ses objectifs sont réalisés.')),relationship(i),'relation')}
function finance(){

 popup("Job et logement",sub("Solde actuel · "+euro(L.money))+'<p>Chaque mois, tu touches '+euro(salary())+' et tu dépenses '+euro(rentDue()+familyCost())+' dont '+euro(familyCost())+' pour les enfants. Si tu passes à découvert, ton bonheur baisse.</p>'+menu('assets','Mon patrimoine','money',euro(netWorth())+' · '+myPlace())+menu('succession','Temps et succession','book',willLabel())+menu('work','Ma progression et mes entreprises','career',workLine())+'<h3>Mon job</h3>'+jobs.map(([name,pay,energy,min],i)=>{
  const locked=jobLock(i);
  return menu('job-'+i,name,L.job===i?'check':'money',locked||euro(salary(i))+' / mois · '+energy+' énergie',locked||i===L.job?'disabled':'')
 }).join('')+'<h3>Mon logement</h3>'+sub("Un meilleur logement augmente ton bonheur mensuel.")+houses.map(([n,r],i)=>menu('rent-'+i,n,L.home===i&&equipped(1)===undefined?'check':'star',euro(r)+' de dépenses par mois',L.home===i&&equipped(1)===undefined?'disabled':'')).join(''),"money")
}
function eventPopup(){
 let [t,desc,...options]=currentEvent();
 popup(t,sub(dateAt(L.m))+'<p>'+esc(desc)+'</p>'+options.map(([txt,,e],i)=>menu('resolve-'+i,txt,null,e.money<0?euro(e.money):'',e.money<0&&L.money<-e.money?'disabled':'')).join(''),'event')
}
function lifePicker(){
 popup("Mes vies",action("new","Nouvelle vie","plus")+menu('stats','Ma fiche','star','120 caractéristiques et ateliers')+menu('album','Album de famille','team','Ma lignée et mes souvenirs')+(!L.closed||adultOn()?adultMenu():'')+(L.lineage?sub('Ma lignée · '+L.lineage.map(v=>esc(v.name)+' et '+esc(v.other)).join(' → ')+' → '+esc(L.name)):'')+sub("Sauvegarde automatique dans ce navigateur. Tu peux reprendre chacune de tes vies.")+
 lives.map((v,i)=>button("load-"+i,childPortrait(v)+'<span><b>'+esc(v.name)+(v.id===L.id?' · En cours':'')+'</b><small>'+dateAt(v.m,v)+' · '+yearsText(v.startAge+Math.floor(v.m/12))+(v.startAge+Math.floor(v.m/12)<18?'':' · '+fr(v.fans)+' abonnés')+(v.v9?.estate?' · Décès':v.closed||v.v9?.retired?' · Retraite':'')+'</small></span>','option')).join('')+
 (list.length?'<h3>Parties de la première version</h3>'+sub("Reprendre une ancienne partie crée une vie et conserve la sauvegarde d’origine.")+list.map((v,i)=>menu('old-'+i,esc(v.name)+' · '+esc(formats[v.show].name),'clap',roles[v.role][0]+' · Saison '+v.season+(v.ending?' · Terminée':''))).join(''):'')+(!young()&&(!L.closed||universe().estate)?menu('succession',L.closed?'Voir ma succession':'Temps et succession','book',L.closed?'Famille et héritage':'Testament, retraite et avance rapide'):'')+'<a class="galleryLink" href="portraits.html">'+I('team',22)+'Comparer les styles de personnages'+I('arrow',18)+'</a>'+menu('guide','Règles et réglages','help'),"save")
}
function editLife(edit){
 editing=edit;draft=edit?L.face:Math.floor(Math.random()*8);
 popup(edit?"Mon profil":"Nouvelle vie",'<form id="create"><label for="pseudo">Prénom ou pseudo</label><input id="pseudo" maxlength="24" required value="'+(edit?esc(L.name):'')+'" placeholder="Ton prénom"><div class="split"><div><label for="city">Ville</label><input id="city" maxlength="45" required value="'+(edit?esc(L.city):'')+'" placeholder="Ta ville"></div><div><label for="years">Départ</label><input id="years" readonly value="'+(edit?yearsText(L.startAge):'Naissance')+'"></div></div><label for="country">Pays</label><div class="selectWrap"><select id="country">'+options(true,edit?L.cc:'FR')+'</select></div>'+(edit?'':'<label class="focusLabel" for="focus">Trait dominant à la naissance</label><div class="selectWrap"><select id="focus">'+dispositions.map((t,i)=>'<option value="'+i+'">'+esc(t)+'</option>').join('')+'</select></div>'+button('randomize','Générer un profil au hasard','secondary'))+'<h3>Ton portrait adulte</h3><div class="faces">'+Array.from({length:16},(_,i)=>button('face-'+i,face(i),'','aria-label="Portrait '+(i+1)+'" aria-pressed="'+(draft===i)+'"')).join("")+'</div><button class="primary" type="submit">'+(edit?'Enregistrer':'Commencer ma vie')+'</button></form>',"edit");
 $('#create').onsubmit=e=>{
  e.preventDefault();let name=$('#pseudo').value.trim(),city=$('#city').value.trim(),years=editing?L.startAge:0,cc=$('#country').value;
  if(!name||!city){(!name?$('#pseudo'):$('#city')).focus();return}
  if(editing)Object.assign(L,{name,city,startAge:years,face:draft,cc});else L=fresh(name,city,years,draft,cc,Number($('#focus').value));
  if(L.turn)L.turn.name=name;
  keep();closeDraw()
 }
}
function importOld(i){
 let g=JSON.parse(JSON.stringify(list[i])); L=fresh(g.name,"Lyon",21);L.known=true;L.contacts.splice(0,6,...g.links);L.fans=g.follow;L.bank=g.bank;L.money+=g.bank;L.tvCount=g.season;
 record("J’ai repris ma saison de "+formats[g.show].name+".",[],"clap");
 if(g.ending){L.seasons.push({name:formats[g.show].name,region:regionText(formats[g.show]),role:g.role,m:0,...g.ending});record(g.ending.detail)}else L.turn=g;
 keep();closeDraw();if(L.turn)scenePopup()
}
function guide(){
 popup("Comment jouer ?",'<h3>À la une</h3><p>Dès 18 ans, suis ton cercle et la presse, règle les conflits, signe avec une agence ou achète des biens. Le menu Mes vies ouvre la succession et permet de sauter douze mois. Un contrat de télé en intégrale ajoute huit épisodes avec une prime. Le format express garde le rythme initial.</p><h3>Projets et messages</h3><p>Un projet se joue en trois étapes espacées d’un mois. Tu peux en préparer plusieurs en parallèle. Les séances et tes souvenirs améliorent tes résultats. La méthode favorise les revenus, l’audace attire des abonnés. Ouvre tes messages pour choisir ta réponse et découvrir les conséquences plus tard.</p><h3>Ma vie adulte</h3><p>Dans Réseaux, Ma chaîne te permet de choisir ton style et de signer des campagnes. Dans Carrière, tes missions et ton ancienneté débloquent des promotions. Tu peux aussi ouvrir une entreprise après le projet associé. Dans Relations, Mon foyer permet de construire une famille et de jouer la génération suivante dans une autre sauvegarde. En tournage, les Coulisses te donnent un choix facultatif par épisode.</p><h3>De la naissance à 18 ans</h3><p>Chaque activité a son propre compteur. Dès 6 ans, ouvre École puis Mon bulletin pour réviser. Tu peux par exemple faire trois siestes et explorer les sons trois fois dans le même mois. Le bouton + 1 mois fait passer le temps. Tu peux aussi aller au prochain anniversaire en faisant le choix de fin d’année. Touche Ma fiche pour accéder aux 120 caractéristiques. Les ateliers commencent à 6 ans. Tes amitiés, ton argent et tes souvenirs te suivent.</p><h3>À partir de 18 ans</h3><p>Tu peux toujours faire chaque activité trois fois par mois, si tu as assez d’énergie et d’argent. Les compteurs repartent à zéro au changement de mois. Touche la date pour voir le détail. Les événements demandent une réponse. Tu peux les rouvrir dans ton journal.</p><h3>Télé-réalité</h3><p>Choisis ton rôle et ton émission dans Carrière. Après le dossier, passe l’entretien, présente une vidéo et négocie le contrat. Deux épisodes de tournage font passer un mois. Une fin de saison entame le mois suivant. Les gains sont versés au bilan.</p><p>Ton charisme favorise le public. Ton bonheur, ton énergie et ta réputation modifient la deuxième jauge de départ. La confiance de tes proches évolue avec tes choix. Un couple s’éloigne si tu ne lui consacres pas de temps.</p><h3>Ma vie</h3><p>Touche le crayon pour changer de profil. Tu peux vivre de ton job ou signer des placements de produit dès 1 000 abonnés et 30 de réputation. Les montants, contrats et personnages sont fictifs.</p>'+button("font",big?"Texte standard":"Agrandir le texte","secondary")+catalogueCredits(),'help')
}
function move(){
 if(L.closed)return universe().estate?legacyPage():editLife(false);
 if(L.turn)return scenePopup();
 if(L.inbox===null)monthly();
 draw();if(L.closed)return legacyPage();eventPopup()
}
function clickAction(a,i,b){
 if(a==='album')return familyAlbum();
 if(!young()){
  if(['succession','heir','will','retire','retired','fastyear','skipyear'].includes(a))return legacyClick(a,i);
  if(!L.closed){
   if(['assets','collection','item','buyitem','equip','sellitem','solditem'].includes(a))return assetClick(a,i);
   if(['circle','press','agency','respond','agencydeal','endagent','tempt','honest','cheat','confess','resolvefight'].includes(a))return circleClick(a,i);
   if(a==='duration'&&castingReady()){universe().brief=i===1;keep();return setupPage()}
  }
 }
 if(!L.closed&&a==='school')return schoolPage();
 if(!L.closed&&a==='task'&&young()&&choices[i]?.school){
  if(!reason(choices[i])){doAction(choices[i]);closeDraw()}return
 }
 if(!L.closed&&!young()){
  if(a==='media')return mediaPage();
  if(a==='style'||a==='brand')return mediaClick(a,i);
  if(a==='recover')return menuActions('Santé et repos','star',sub('Santé '+dataD().health+' % · Stress '+dataD().stress+' % · Énergie '+L.power+' %'),recoveryTasks(),'hobby')
 }
 if(projectActions.includes(a))return L.closed?undefined:projectClicks(a,i);
 switch(a){
 case 'stats':return dCard();
 case 'domain':return groupCard(i);
 case 'genes':return geneCard();
 case 'skill':return skillCard(i);
 case 'train':if(!L.closed&&canTrain(i)){const task=exercise(i);if(!reason(task)){doAction(task);return closeDraw()}}return;
 case 'randomize':{
  if(editing)return;
  const [cc,city]=pick([['FR','Lyon'],['FR','Paris'],['FR','Marseille'],['PT','Porto'],['BR','Rio de Janeiro'],['ES','Madrid'],['JP','Tokyo'],['US','Miami'],['CA','Montréal'],['GB','Londres']]);
  $('#pseudo').value=pick(['Andrea','Lou','Charlie','Camille','Alex','Alix','Romy','Max','Morgan','Jules']);
  $('#city').value=city;$('#country').value=cc;$('#focus').value='0';
  return clickAction('face',Math.floor(Math.random()*14))
 }
 }
 if(['adult','enableadult','disableadult','answer','private','studio','platform','privatepost','pausepage','rate','priced'].includes(a))return adultClick(a,i);
 if(young()&&!['close','audio','font','guide','lives','load','old','edit','new','face','archive'].includes(a))return kidClick(a,i);
 switch(a){
 case 'close':return exitPop();
 case 'audio':audio=!audio;storeData("fx",audio);draw();return;
 case 'font':big=!big;storeData("font",big);draw();return guide();
 case 'guide':return guide();
 case 'lives':return lifePicker();
 case 'load':resume(lives[i]);keep();return closeDraw();
 case 'old':return importOld(i);
 case 'edit':return editLife(true);
 case 'new':return editLife(false);
 case 'face':draft=i;document.querySelectorAll('.faces button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i));return;
 case 'archive':{const entries=L.birthYear?[{m:0,txt:'Je viens de naître à '+L.city+'. Mes parents m’appellent '+L.name+'.',changes:[]},...L.history]:L.history;return popup("Mon journal",entries.length?entries.slice().reverse().map(v=>'<section class="log"><b>'+dateAt(v.m)+'</b><p>'+esc(shownLog(v))+'</p>'+diff(shownChanges(v))+'</section>').join(''):sub("Tes décisions seront consignées ici."),"journal")}
 case 'calendar':return popup(dateAt(L.m),sub(age()+" ans · "+(L.m%12)+" mois")+activitySummary()+sub('Ton anniversaire tombe en janvier.')+action('month',L.turn?'Reprendre le tournage':L.inbox!==null?'Faire mon choix':'Mois suivant','calendar'),'calendar');
 case 'season':return report(L.seasons[i]);
 case 'career':return L.closed&&universe().estate?legacyPage():career();
 case 'month':return move();
 }
 if(L.closed){note("Cette vie est terminée.");return lifePicker()}
 switch(a){
 case 'roles':resetLibrary();return chooseRole();
 case 'role':role=i;bias=0;return catalogue();
 case 'shows':return catalogue();
 case 'sort':mix.sort=mix.sort==='featured'?'abc':'featured';refreshDirectory();return;
 case 'format':show=i;mix.scroll=$('#bodyModal').scrollTop;return setupPage();
 case 'all':resetLibrary();return catalogue();
 case 'more':{const y=$('#bodyModal').scrollTop;mix.count+=24;refreshDirectory(false);$('#bodyModal').scrollTop=y;return}
 case 'custom':return askTitle();
 case 'bias':bias=i;document.querySelectorAll('[data-act^="bias-"]').forEach((n,j)=>{n.setAttribute('aria-pressed',i===j);n.querySelector('svg').outerHTML=I(i===j?'check':'star',23)});return;
 case 'apply':case 'interview':case 'audition':case 'negotiate':case 'start':case 'scout':return castingClick(a,i);
 case 'scene':return scenePopup();
 case 'mission':return mission();
 case 'choice':tvChoice(i);draw();return scenePopup();
 case 'next':{let end=advanceTV();draw();if(L.closed)return legacyPage();return end?report(L.seasons.at(-1)):scenePopup()}
 case 'quit':return popup("Arrêter la saison ?",sub("Tu gardes tes abonnés. Le cachet de cette saison est perdu et ta réputation baisse de cinq points.")+action('drop','Quitter la saison','flag')+button('scene','Continuer le tournage','secondary'),'flag');
 case 'drop':record("J’ai quitté "+formats[L.turn.show].name+" avant la fin.",change({rep:-5}));L.turn=null;monthly(true);return closeDraw();
 case 'network':return menuActions('Réseaux','network',menu('press','À la une','screen','Presse, scandales et agences')+menu('media','Ma chaîne et mes contrats','screen',networkStyles[mediaState().style][0]+(mediaState().contract?' · Campagne en cours':' · Marques et statistiques'))+sub(fr(L.fans)+' abonnés · '+(L.fans>=1000?'Tarif proposé '+euro(partnerFee()):'Premier partenariat à 1 000 abonnés'))+(adultOn()?menu('studio','Création privée · 18+','network','OnlyFans et MYM · Simulation'):adultMenu()),socialActions());
 case 'hobby':return menuActions("Activités","hobby",menu('recover','Santé et repos','star','Santé '+dataD().health+' % · Stress '+dataD().stress+' %')+menu("stats","Ateliers et compétences","star","Ma fiche personnelle")+menu("money","Job et logement","money",(universe().retired?'Retraite':jobs[L.job][0])+' · '+myPlace()),activities());
 case 'relation':return ties();
 case 'contact':return contact(i);
 case 'memory':return memoryCard(i);
 case 'task':if(choices[i]&&!reason(choices[i])){doAction(choices[i]);closeDraw()}return;
 case 'money':return finance();
 case 'job':if(jobLock(i)||i===L.job)return;universe().retired=false;L.job=i;record("Mon emploi du temps change. "+jobs[i][0]+" · "+euro(salary(i))+" par mois.");keep();return closeDraw();
 case 'rent':delete universe().worn[1];L.home=i;record("Je déménage ! "+houses[i][0]+" · "+euro(houses[i][1])+" par mois.");keep();return closeDraw();
 case 'event':return eventPopup();
 case 'resolve':resolveEvent(i);return closeDraw()
 }
}
let lastTap=0,lastAction='';
document.addEventListener("click",ev=>{
 let b=ev.target.closest('button[data-act]');if(!b||b.disabled||!b.isConnected)return;
 const [a,v]=b.dataset.act.split('-');
 if(ev.detail&&['start','choice','next','month','resolve','task','birthday','kidtask','train','privatepost','answer','route','rehearse','textback','behind','expand','skipyear','solditem','retired'].includes(a)){if(lastAction===a&&Date.now()-lastTap<245)return;lastTap=Date.now();lastAction=a}
 if(a!=='audio')fx(a==='month'||a==='start');
 clickAction(a,Number(v),b)
});
initLibrary();
const firstBirth=!lives.some(v=>v.birthYear);
resume(firstBirth?fresh():lives[0]);keep();draw();
if(firstBirth&&lives.length>1&&persistent)note("Tes anciennes parties sont dans Mes vies.");
