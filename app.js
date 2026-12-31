"use strict";
Object.assign(iconPaths,{
 menu:'<path d="M3 5h18M3 12h18M3 19h18" stroke-width="2.6"/>',
 edit:'<path d="m3 21 5-1 13-13-4-4L4 16ZM14 6l4 4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5M17 3v5M3 11h18M7 15h2m4 0h3"/>',
 money:'<g transform="rotate(-9 12 12)"><path d="M2 5h20v15H2z" fill="#6cce90"/><rect x="1" y="3" width="21" height="14" rx="2" fill="#90ec9f"/><circle cx="11.5" cy="10" r="3.5" fill="#fff5a8"/><path d="M4 10h.3M19 10h.3"/></g>',
 joy:'<path fill="#ff547b" d="M12 21S1.6 14.5 1.6 8.6C1.6 2.8 9 1 12 6.4 15 1 22.4 2.8 22.4 8.6 22.4 14.5 12 21 12 21Z"/><path d="m6 7 1-1" stroke="white"/>',
 power:'<path d="M13.5 1 3 14h7l-1 9L21 9h-8Z" fill="#ffcf31"/>',
 charm:'<path fill="#af85ff" d="M10 3Q10 11 2 13Q10 14 10 22Q12 14 19 13Q12 11 10 3Z"/><path d="M19 2v6m-3-3h6"/>',
 rep:'<path d="m12 1 3.3 7 7.7.9-5.7 5.3 1.6 7.6-6.9-3.7-6.9 3.7 1.6-7.6L1 8.9 8.7 8Z" fill="#49d6e7"/>',
 fans:'<circle cx="16" cy="8" r="3.5" fill="#ffc88e"/><path d="M11 19q0-7 5-7 6 0 6 7Z" fill="#ffbf3b"/><circle cx="8" cy="7" r="4.3" fill="#ffc88e"/><path d="M1 21q0-9 7-9 7 0 7 9Z" fill="#6ccaff"/>',
 career:'<path d="M3 9h18v12H3Z" fill="#7296ea"/><path d="M3 9h18v4H3ZM3 9 2 5 20 1l1 4Z" fill="#243551"/><path d="M6 6.2 8 7m3-2 2 1m3-2 2 1M6 10l2 2m4-2 2 2m4-2 2 2" stroke="white" stroke-width="1.5"/><path d="M7 17h10" stroke="white"/>',
 relation:'<path d="M1 20q0-7 6-7 5 0 6 7Z" fill="#47dbc6"/><circle cx="7" cy="9" r="4" fill="#ffca92"/><path d="M11 21q0-8 6-8 6 0 6 8Z" fill="#ff6d9a"/><circle cx="17" cy="9" r="4" fill="#ffb57d"/><path d="M12 8C1 1 11 0 12 3 14-1 22 2 12 8Z" fill="#ff487b" stroke-width="1.3"/>',
 network:'<g transform="rotate(-9 12 12)"><rect x="4" y="2" width="14" height="20" rx="2.5" fill="#b798ff"/><path d="M7 5h8v12H7Z" fill="#defaff" stroke-width="1.3"/><path d="M10 19.5h2"/></g><path d="M11 5q0-2 2-2h8q2 0 2 2v6q0 2-2 2h-4l-3 3v-3h-1q-2 0-2-2Z" fill="#ff5689" stroke-width="1.5"/><path d="M17 11C10 6 16 5 17 7 19 4 24 6 17 11Z" fill="white" stroke="none"/>',
 hobby:'<path fill="#ffbd36" d="m3 21 5-15 10 9Z"/><path d="M6 12 12 17M4 17l3 3" stroke="#f65a74"/><path d="M12 7q4-6-1-5M16 9l5-5m-3 8q5-2 4 2M4 5 3 4m15 15 1 1"/><circle cx="17" cy="3" r="1" fill="#fc507a"/>',
 journal:'<g transform="rotate(-8,12,12)"><rect x="4" y="2" width="16.5" height="20" rx="2" fill="#ff6387"/><path d="M8 2v20M2 6h4m-4 5h4m-4 5h4"/><path d="M11 7h6v5h-6Z" fill="white" stroke-width="1.3"/></g>',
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
 return '<aside class="profile card"><div class="person"><div class="burst">'+childPortrait(L,'hero')+'</div>'+round("edit","edit","Modifier mon profil")+'<div class="who"><h2>'+esc(L.name)+'<span> · '+yearsText(age())+'</span></h2><p>'+flags(L.cc)+' '+esc(L.city)+'</p></div></div>'+
 '<div class="counts">'+button(young()?'pocket':'money',I("money",27)+'<span><small>'+(young()?'Tirelire':'Solde')+'</small><b>'+euro(L.money)+'</b></span>')+(young()?button('growth',I('cake',26)+'<span><small>Étape</small><b>'+phase(age())+'</b></span>'):button('network',I("fans",27)+'<span><small>Abonnés</small><b>'+fr(L.fans)+'</b></span>'))+'</div>'+
 '<div class="meters">'+Object.entries(lifeStats).map(([k,t])=>'<div class="meter">'+I(k,21)+'<b>'+t+'</b><strong>'+L[k]+' %</strong>'+bar(L[k],k)+'</div>').join('')+'</div></aside>'
}
function promptBox(){
 const t=L.turn;
 if(L.closed)return '<section class="notice"><h2>Fin de carrière</h2>'+sub('Tu as participé à '+L.seasons.length+' saisons. Ton journal reste dans Mes vies.')+action('new','Nouvelle vie','plus')+'</section>';
 if(young())return kidPanel();
 if(t)return '<section class="notice current"><b class="rubric">TOURNAGE · '+roles[t.role][0]+'</b><h2>'+esc(formats[t.show].name)+'</h2>'+sub((t.stage==='reply'?'Après ta décision':'Scène '+(t.log.length+1)+' sur '+script(t).length)+' · '+esc(regionText(formats[t.show])))+action('scene','Reprendre le tournage','career')+'</section>';
 if(L.inbox!=null)return '<section class="notice"><b class="rubric">ÉVÉNEMENT</b><h2>'+esc(currentEvent()[0])+'</h2>'+sub(esc(currentEvent()[1]))+action("event","Faire mon choix","event")+'</section>';
 if(L.m&&!(L.birthYear&&age()===18&&L.m===216&&!L.seasons.length)||L.seasons.length)return '<section class="notice smallNotice"><div><h2>'+(L.seasons.length?'À toi de jouer':'Castings ouverts')+'</h2><p>'+L.used.length+' / 3 activités ce mois-ci</p></div>'+action("roles","Choisir un casting","career")+'</section>';
 return '<section class="poster"><div class="art"><span>'+I("star",16)+' Opportunité</span></div><div class="posterText"><div><h2>Mon premier casting</h2><p>Les inscriptions sont ouvertes !</p></div>'+action("roles","Voir les castings","career")+'</div></section>'
}
function journal(){
 let html='',last=-1;
 if(L.birthYear&&L.history.length<=36)html='<div class="entry"><h3>Ma naissance</h3><p>Je m’appelle <b>'+esc(L.name)+'</b>. Je viens de naître à <b>'+esc(L.city)+'</b>.</p><p>Papa a filmé mes premières minutes. Enfin… surtout ses chaussures. Maman a dû retourner la caméra.</p></div>';
 else if(L.history.length<=36)html='<div class="entry"><h3>'+L.startAge+' ans</h3><p>Je m’appelle <b>'+esc(L.name)+'</b> et je vis à <b>'+esc(L.city)+'</b>. Entre deux services au resto, je poste des vidéos avec mes potes.</p><p>Hier, une de mes vidéos a dépassé les <b>10 000 vues</b>. Ce matin, j’ai reçu un message d’une boîte de prod.</p></div>';
 if(L.history.length){
  const log=L.history.slice(-36);
  if(log.length<L.history.length)html+=button('archive','Relire le début','return');
  for(const a of log){if(last!==a.m){if(last!==-1)html+='</div>';html+='<div class="entry"><h3>'+dateAt(a.m)+' · '+yearsText(L.startAge+Math.floor(a.m/12))+'</h3>';last=a.m}
   html+='<p>'+(a.mark?I(a.mark,17):'')+esc(a.txt)+'</p>'+diff(a.changes)
  }html+='</div>'
 }
 return '<section class="journal card '+(L.history.length?'active':'')+'"><div class="journalHead">'+button("archive",I("journal",30)+'<h1>Ma vie</h1>','journalTitle')+button("calendar",I('calendar',19)+dateAt(L.m),"date")+'</div><div class="scroll" tabindex="0"><div class="timeline">'+html+'</div>'+promptBox()+'</div></section>'
}
function draw(){
 document.documentElement.classList.toggle('big',big);
 app.innerHTML='<header><div class="top">'+button('lives',I('menu',23)+'<span>Mes vies</span>','manage','aria-label="Mes vies"')+logo()+'<div class="tools">'+round("audio",audio?"audio":"mute",audio?"Couper le son":"Activer le son")+round("guide","help","Comment jouer ?")+'</div></div></header>'+
 '<main class="board">'+profile()+journal()+'</main>'+
 '<footer><nav>'+(young()?[['learn',age()<3?'Éveil':'École'],['family','Proches'],['month','1 an'],['archive','Journal'],['fun','Loisirs']]:[['career','Carrière'],['relation','Relations'],['month',L.closed?'Nouvelle vie':L.turn?'Tournage':L.inbox!==null?'Décider':'1 mois'],['network','Réseaux'],['hobby','Activités']]).map(([k,t],i)=>button(k,I(young()?['book','relation','plus','journal','hobby'][i]:i===2?L.turn?'play':L.inbox!==null?'event':'plus':k,i===2?31:35)+'<span>'+t+'</span>',i===2?(L.closed||L.turn||L.inbox!==null?'month alt':'month'):'navItem')).join('')+'</nav></footer>';
 const feed=$('.scroll');if(L.history.length){feed.scrollTop=feed.scrollHeight;requestAnimationFrame(()=>feed.scrollTop=feed.scrollHeight)}
}
function closeDraw(){exitPop();draw()}
function career(){
 let on=L.turn;
 popup("Carrière",(!L.closed?(on?action("scene","Reprendre le tournage","career")+menu('mission','Objectif et règles','flag')+menu('quit','Quitter le tournage','close'):action("roles","Voir les castings","career")):'')+
 '<h3>Mon parcours</h3>'+sub(fr(L.seasons.length)+' saisons · '+L.seasons.filter(s=>s.win).length+' réussies · '+euro(L.bank)+' de gains TV')+
 (L.seasons.map((s,i)=>menu("season-"+i,esc(s.name),s.win?'crown':'clap',esc(s.region)+' · '+roles[s.role][0]+' · '+euro(s.pay))).reverse().join('')||sub("Ta première saison t’attend."))+menu('money','Job et logement','money',jobs[L.job][0]+' · '+houses[L.home][0]),"career")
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
 popup("Ton contrat",'<div class="cover">'+photo(show)+'</div><h3 class="showName" dir="auto">'+esc(x.name)+'</h3>'+sub(countryBadge(x)+' '+esc(regionText(x))+' · '+roles[role][0])+'<p>'+esc(x.brief[role])+'</p><h3>Ton approche</h3>'+tuning[role].map(([t,d],i)=>menu('bias-'+i,t,i===bias?'check':'star',d.replace("Ta deuxième jauge gagne 12 points.",x.names[1]+" +12."),'aria-pressed="'+(i===bias)+'"')).join('')+action('start','Signer et commencer','play'),"clap","shows")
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
 let b='<div class="meta"><span>'+roles[g.role][0]+' · '+sceneN+' / '+script(g).length+'</span>'+button('mission','Objectif','return')+'</div><div class="score">'+stats+'</div><p class="rubric">'+esc(s.place)+'</p><h3 class="showName">'+esc(s.title)+'</h3>';
 if(reply)b+='<p><b>'+esc(s.label)+'</b></p><p>'+esc(s.reply)+'</p>'+diff([['Abonnés',s.gain],...g.links.map((n,i)=>[cast[i][0],n-s.before.links[i]]).filter(a=>a[1])])+social(g,s,g.log.length-1)+action('next',g.stop||!step(g)?'Voir le bilan':'Continuer');
 else b+='<p>'+esc(s.story)+'</p><div class="talk">'+avatar(s.person)+'<div><b>'+cast[s.person][0]+'</b><p>'+esc(s.line)+'</p></div></div>'+s.choices.map((o,i)=>button('choice-'+i,'<b class="letter">'+String.fromCharCode(i+65)+'</b><span>'+esc(o.label)+(o.m<0?'<small>'+(o.m+g.m<0?'Fonds insuffisants · ':'')+euro(o.m)+'</small>':'')+'</span>',"option",o.m+g.m<0?'disabled':'')).join('');
 popup(x.name,b,'career')
}
function report(s){
 popup(s.heading,'<h3>'+esc(s.name)+'</h3>'+sub(esc(s.detail))+'<div class="payout">'+I("money",30)+' Gains TV · '+euro(s.pay)+'</div>'+action("close","Retour à ma vie","journal"),s.win?'crown':'clap')
}

let choices=[],draft,editing=false;
function menuActions(title,icon,intro,tasks,back=''){
 choices=tasks;
 popup(title,intro+sub((3-L.used.length)+" activité"+(L.used.length===2?"":"s")+" restante"+(L.used.length===2?"":"s")+" ce mois-ci")+
 tasks.map((o,i)=>menu('task-'+i,esc(o.title),null,reason(o)||Object.entries(o.e).filter(([k,v])=>v<0&&['money','power'].includes(k)||v>0&&k==='money').map(([k,v])=>k==='power'?v+' énergie':sign(v)+euro(v)).join(" · "),reason(o)?'disabled':'')).join('')+(L.used.length===3?action("month",L.turn?'Reprendre le tournage':L.inbox!==null?'Faire mon choix':'Mois suivant','calendar'):''),icon,back)
}
function ties(){
 const rows=people.map(([n,d],i)=>!L.known&&i<6?'':button("contact-"+i,avatar(i)+'<span><b>'+n+(L.partner===i?' ♥':'')+'</b><small>'+d+'</small>'+bar(L.contacts[i],L.contacts[i]<40?'joy':'rep')+'</span><b>'+L.contacts[i]+'</b>',"option")).reverse().join('');
 popup("Relations",sub(L.partner===-1?"Célibataire":"En couple avec "+people[L.partner][0])+rows+(!L.known?sub("Ton premier tournage élargira ton cercle."):''),"relation")
}
function contact(i){let n=people[i];menuActions(n[0],"relation",'<div class="talk">'+avatar(i)+'<div>'+n[1]+(L.partner===i?' · En couple':'')+'<p>Affinité · '+L.contacts[i]+' / 100</p></div></div>',relationship(i),'relation')}
function finance(){
 let j=jobs[L.job],h=houses[L.home];
 popup("Job et logement",sub("Solde actuel · "+euro(L.money))+'<p>Chaque mois, tu touches '+euro(j[1])+' et tu dépenses '+euro(h[1])+'. Si tu passes à découvert, ton bonheur baisse.</p><h3>Mon job</h3>'+jobs.map(([name,pay,energy,min],i)=>{
  let low=min&&L.charm<min,locked=low||i===4&&!L.seasons.length;
  return menu('job-'+i,name,L.job===i?'check':'money',low?min+" de charisme requis":locked?"Termine une saison":euro(pay)+' / mois · '+energy+' énergie',locked||i===L.job?'disabled':'')
 }).join('')+'<h3>Mon logement</h3>'+sub("Un meilleur logement augmente ton bonheur mensuel.")+houses.map(([n,r],i)=>menu('rent-'+i,n,L.home===i?'check':'star',euro(r)+' de dépenses par mois',L.home===i?'disabled':'')).join(''),"money")
}
function eventPopup(){
 let [t,desc,...options]=currentEvent();
 popup(t,sub(dateAt(L.m))+'<p>'+esc(desc)+'</p>'+options.map(([txt,,e],i)=>menu('resolve-'+i,txt,null,e.money<0?euro(e.money):'',e.money<0&&L.money<-e.money?'disabled':'')).join(''),'event')
}
function lifePicker(){
 popup("Mes vies",action("new","Nouvelle vie","plus")+sub("Sauvegarde automatique dans ce navigateur. Tu peux reprendre chacune de tes vies.")+
 lives.map((v,i)=>button("load-"+i,childPortrait(v)+'<span><b>'+esc(v.name)+(v.id===L.id?' · En cours':'')+'</b><small>'+dateAt(v.m,v)+' · '+yearsText(v.startAge+Math.floor(v.m/12))+(v.startAge+Math.floor(v.m/12)<18?'':' · '+fr(v.fans)+' abonnés')+(v.closed?' · Retraite':'')+'</small></span>','option')).join('')+
 (list.length?'<h3>Parties de la première version</h3>'+sub("Reprendre une ancienne partie crée une vie et conserve la sauvegarde d’origine.")+list.map((v,i)=>menu('old-'+i,esc(v.name)+' · '+esc(formats[v.show].name),'clap',roles[v.role][0]+' · Saison '+v.season+(v.ending?' · Terminée':''))).join(''):'')+(!L.closed&&!young()?menu('retire','Prendre ma retraite','flag','Terminer cette vie et garder mon journal'):'')+menu('guide','Règles et réglages','help'),"save")
}
function editLife(edit){
 editing=edit;draft=edit?L.face:Math.floor(Math.random()*8);
 popup(edit?"Mon profil":"Nouvelle vie",'<form id="create"><label for="pseudo">Prénom ou pseudo</label><input id="pseudo" maxlength="24" required value="'+(edit?esc(L.name):'')+'" placeholder="Ton prénom"><div class="split"><div><label for="city">Ville</label><input id="city" maxlength="45" required value="'+(edit?esc(L.city):'')+'" placeholder="Ta ville"></div><div><label for="years">Départ</label><input id="years" readonly value="'+(edit?yearsText(L.startAge):'Naissance')+'"></div></div><label for="country">Pays</label><div class="selectWrap"><select id="country">'+options(true,edit?L.cc:'FR')+'</select></div><h3>Ton portrait adulte</h3><div class="faces">'+Array.from({length:16},(_,i)=>button('face-'+i,face(i),'','aria-label="Portrait '+(i+1)+'" aria-pressed="'+(draft===i)+'"')).join("")+'</div><button class="primary" type="submit">'+(edit?'Enregistrer':'Commencer ma vie')+'</button></form>',"edit");
 $('#create').onsubmit=e=>{
  e.preventDefault();let name=$('#pseudo').value.trim(),city=$('#city').value.trim(),years=editing?L.startAge:0,cc=$('#country').value;
  if(!name||!city){(!name?$('#pseudo'):$('#city')).focus();return}
  if(editing)Object.assign(L,{name,city,startAge:years,face:draft,cc});else L=fresh(name,city,years,draft,cc);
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
 popup("Comment jouer ?",'<h3>De la naissance à 18 ans</h3><p>Tu peux faire deux activités par an. Appuie sur + 1 an et choisis comment se termine ton année. Tes amitiés, ton argent et tes souvenirs te suivent.</p><h3>À partir de 18 ans</h3><p>Chaque mois, tu peux faire trois activités, puis avancer avec le bouton central. Les événements demandent une réponse. Tu peux les rouvrir dans ton journal.</p><h3>Télé-réalité</h3><p>Choisis ton rôle et ton émission dans Carrière. Deux décisions de tournage font passer un mois. Une fin de saison entame le mois suivant. Les gains sont versés au bilan.</p><p>Ton charisme favorise le public. Ton bonheur, ton énergie et ta réputation modifient la deuxième jauge de départ. La confiance de tes proches évolue avec tes choix. Un couple s’éloigne si tu ne lui consacres pas de temps.</p><h3>Ma vie</h3><p>Touche le crayon pour changer de profil. Tu peux vivre de ton job ou signer des placements de produit dès 1 000 abonnés et 30 de réputation. Les montants, contrats et personnages sont fictifs.</p>'+button("font",big?"Texte standard":"Agrandir le texte","secondary")+catalogueCredits(),'help')
}
function move(){
 if(L.closed)return editLife(false);
 if(L.turn)return scenePopup();
 if(L.inbox===null)monthly();
 draw();eventPopup()
}
function clickAction(a,i,b){
 if(young()&&!['close','audio','font','guide','lives','load','old','edit','new','face','archive'].includes(a))return kidClick(a,i);
 switch(a){
 case 'close':return exitPop();
 case 'audio':audio=!audio;storeData("fx",audio);draw();return;
 case 'font':big=!big;storeData("font",big);draw();return guide();
 case 'guide':return guide();
 case 'lives':return lifePicker();
 case 'load':resume(lives[i]);return closeDraw();
 case 'old':return importOld(i);
 case 'edit':return editLife(true);
 case 'new':return editLife(false);
 case 'face':draft=i;document.querySelectorAll('.faces button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i));return;
 case 'archive':{const entries=L.birthYear?[{m:0,txt:'Je viens de naître à '+L.city+'. Mes parents m’appellent '+L.name+'.',changes:[]},...L.history]:L.history;return popup("Mon journal",entries.length?entries.slice().reverse().map(v=>'<section class="log"><b>'+dateAt(v.m)+'</b><p>'+esc(v.txt)+'</p>'+diff(v.changes)+'</section>').join(''):sub("Tes décisions seront consignées ici."),"journal")}
 case 'calendar':return popup(dateAt(L.m),sub(age()+" ans · "+(L.m%12)+" mois")+'<p>Ce mois-ci, il te reste '+(3-L.used.length)+' activités. Ton anniversaire tombe en janvier.</p>'+L.used.map(x=>sub(esc(x))).join('')+action('month',L.turn?'Reprendre le tournage':L.inbox!==null?'Faire mon choix':'Mois suivant','calendar'),'calendar');
 case 'season':return report(L.seasons[i]);
 case 'career':return career();
 case 'retire':return popup('Prendre ma retraite ?',sub('Tu garderas ton journal, tes résultats et tes autres vies. Cette carrière sera terminée, y compris tout tournage en cours.')+action('retired','Terminer cette vie','flag')+button('close','Annuler','secondary'),'flag');
 case 'retired':L.closed=true;L.turn=null;L.inbox=null;record('J’ai pris ma retraite avec '+fr(L.fans)+' abonnés et '+euro(L.money)+' en banque.',[],'crown');keep();return closeDraw();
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
 case 'start':if(L.turn)return;startTV();draw();return scenePopup();
 case 'scene':return scenePopup();
 case 'mission':return mission();
 case 'choice':tvChoice(i);draw();return scenePopup();
 case 'next':{let end=advanceTV();draw();return end?report(L.seasons.at(-1)):scenePopup()}
 case 'quit':return popup("Arrêter la saison ?",sub("Tu gardes tes abonnés. Le cachet de cette saison est perdu et ta réputation baisse de cinq points.")+action('drop','Quitter la saison','flag')+button('scene','Continuer le tournage','secondary'),'flag');
 case 'drop':record("J’ai quitté "+formats[L.turn.show].name+" avant la fin.",change({rep:-5}));L.turn=null;monthly(true);return closeDraw();
 case 'network':return menuActions('Réseaux','network',sub(fr(L.fans)+' abonnés · '+(L.fans>=1000?'Tarif proposé '+euro(100+Math.floor(L.fans*.022)):'Premier partenariat à 1 000 abonnés')),socialActions());
 case 'hobby':return menuActions("Activités","hobby",menu("money","Job et logement","money",jobs[L.job][0]+' · '+houses[L.home][0]),activities());
 case 'relation':return ties();
 case 'contact':return contact(i);
 case 'task':if(!reason(choices[i])){doAction(choices[i]);closeDraw()}return;
 case 'money':return finance();
 case 'job':L.job=i;record("Mon emploi du temps change. "+jobs[i][0]+" · "+euro(jobs[i][1])+" par mois.");keep();return closeDraw();
 case 'rent':L.home=i;record("Je déménage ! "+houses[i][0]+" · "+euro(houses[i][1])+" par mois.");keep();return closeDraw();
 case 'event':return eventPopup();
 case 'resolve':resolveEvent(i);return closeDraw()
 }
}
let lastTap=0,lastAction='';
document.addEventListener("click",ev=>{
 let b=ev.target.closest('button[data-act]');if(!b||b.disabled||!b.isConnected)return;
 const [a,v]=b.dataset.act.split('-');
 if(ev.detail&&['start','choice','next','month','resolve','task','birthday','kidtask'].includes(a)){if(lastAction===a&&Date.now()-lastTap<245)return;lastTap=Date.now();lastAction=a}
 if(a!=='audio')fx(a==='month'||a==='start');
 clickAction(a,Number(v),b)
});
initLibrary();
const firstBirth=!lives.some(v=>v.birthYear);
resume(firstBirth?fresh():lives[0]);keep();draw();
if(firstBirth&&lives.length>1&&persistent)note("Tes anciennes parties sont dans Mes vies.");
