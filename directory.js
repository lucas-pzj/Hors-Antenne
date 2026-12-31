"use strict";
const regionsTotal=new Set(formats.flatMap(x=>x.countries)).size;
const globe='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 9h18M3 15h18"/></svg>';
const glass='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>';
const fran=new Intl.Collator('fr',{sensitivity:'base',numeric:true}),alpha=(a,b)=>fran.compare(a,b);
const orderedCountries=Object.keys(countries).sort((a,b)=>alpha(countries[a],countries[b]));
const orderedGenres=Object.keys(worlds).sort((a,b)=>alpha(worlds[a][0],worlds[b][0]));
const featured=['FR|Secret Story','FR|Les Marseillais','FR|Les Cinquante','FR|Les Anges','PT|Secret Story – Casa dos Segredos','BR|Big Brother Brasil','KR|Single\'s Inferno','FR|Koh-Lanta','GB|Love Island','US|The Ultimate Fighter','CI|Secret Story Afrique','JP|Terrace House','FR|Les Traîtres','US|Survivor','IN|Bigg Boss','MX|Acapulco Shore','FR|Pékin Express','NG|Big Brother Naija','KR|Physical: 100','US|Jersey Shore','FR|Frenchie Shore','DE|Big Brother','ES|Gran Hermano','FR|Top Chef'];
const spot=new Map(featured.map((v,i)=>[v,i]));
const mix={query:'',country:'',genre:'',sort:'featured',count:12,scroll:0};
const customList=[];
const regionalParticipation=x=>['CH|The Voice of Switzerland','FR|The Voice Kids'].includes(x.edition);
const regionText=(x,cc='')=>regionalParticipation(x)?countries[x.countries[0]]+(cc&&cc!==x.countries[0]?' · Participation':''):x.countries.length===1?countries[x.countries[0]]:cc&&x.countries.includes(cc)?countries[cc]+' · Édition régionale':'Édition régionale';
const flags=c=>Array.from(c,s=>String.fromCodePoint(s.charCodeAt(0)+127397)).join('');
const countryBadge=(x,cc='')=>x.countries.length>1&&!regionalParticipation(x)&&!cc?globe:'<span class="flag" aria-hidden="true">'+flags(cc||x.countries[0])+'</span>';
function resolvePlays(arr){
 for(const s of arr)if(s.edition&&byEdition.has(s.edition))s.show=byEdition.get(s.edition);
 return arr
}
function initLibrary(){
 const own=readData("personal",[]);
 if(Array.isArray(own))for(const r of own)if(Array.isArray(r)&&r.length===3&&nationalities.includes(r[0])&&typeof r[1]==='string'&&r[1].length<=80&&Object.hasOwn(worlds,r[2])&&!byEdition.has(r[0]+'|'+r[1])){
  customList.push(r);addEdition(...r,-1,'',true)
 }
 resolvePlays(list);
}
function options(markets,current,withCounts=false){
 const counts={};
 if(withCounts)formats.forEach(x=>x.countries.forEach(c=>counts[c]=(counts[c]||0)+1));
 return (markets?orderedCountries:orderedGenres).filter(k=>!withCounts||counts[k]).map(k=>'<option value="'+k+'"'+(current===k?' selected':'')+'>'+(markets?flags(k)+'  '+esc(countries[k]):esc(worlds[k][0]))+(withCounts?' ('+fr(counts[k])+')':'')+'</option>').join('')
}
function msTitle(){
 return globe+'<span><b>'+fr(baseSize)+'</b> émissions · <b>'+regionsTotal+'</b> pays et territoires</span>'
}
function showPage(){
 return '<main class="directory">'+
 '<section class="library" aria-label="Catalogue"><div class="filters"><div class="searchField">'+glass+'<input autocomplete="off" type="search" maxlength="95" aria-label="Titre ou pays" id="search" value="'+esc(mix.query)+'" placeholder="Émission ou pays…"></div>'+
 '<div class="selectWrap"><select id="where" aria-label="Pays ou territoire"><option value="">Tous les pays</option>'+options(true,mix.country,true)+'</select></div>'+
 '<div class="selectWrap"><select id="type" aria-label="Genre"><option value="">Tous les genres</option>'+options(false,mix.genre)+'</select></div></div>'+
 '<div id="results">'+resultsHtml()+'</div><div class="contribute">'+button('custom',I('plus',18)+'Ajouter une émission','personal')+'</div></section></main>'
}
function filteredEditions(){
 const q=fold(mix.query),parts=q.split(' ').filter(Boolean),compact=parts.join('');
 const pool=formats.filter(x=>(!mix.country||x.countries.includes(mix.country))&&(!mix.genre||mix.genre===x.genre)&&(!q||parts.every(t=>x.words.includes(t))||x.compact.includes(compact)));
 const rank=x=>!q?0:x.searchKey===q?0:x.searchKey.startsWith(q)?1:x.searchKey.includes(q)||x.searchKey.replaceAll(' ','').includes(compact)?2:3;
 return pool.sort((x,y)=>(q?rank(x)-rank(y):0)||(mix.sort==='featured'?((spot.get(x.edition)??(x.custom?-1:1000))-(spot.get(y.edition)??(y.custom?-1:1000))):0)||alpha(x.name,y.name)||alpha(regionText(x),regionText(y)))
}
function editionButton(x){
 let label=regionText(x,mix.country);
 return button('format-'+x.id,'<span class="artBox">'+photo(x.id)+'</span><span class="detail"><strong dir="auto">'+esc(x.name)+'</strong><span class="subtitle">'+countryBadge(x,mix.country)+'<span>'+esc(label)+' · '+esc(x.label)+(x.custom?' · Perso':'')+'</span></span></span><span class="disc">'+I("play",15)+'</span>',"edition")
}
function resultsHtml(){
 const entries=filteredEditions(),all=entries.length,reset=mix.query||mix.country||mix.genre;
 return '<div class="summaryRow"><span role="status" aria-live="polite">'+fr(all)+(all===1?' émission':' émissions')+(reset?'':' · '+regionsTotal+' pays et territoires')+'</span>'+
 (reset?button('all','Tout effacer','resetSearch'):button('sort',mix.sort==='featured'?'Trier de A à Z':'Voir la sélection','resetSearch'))+'</div>'+
 (all?'<div class="editions">'+entries.slice(0,mix.count).map(editionButton).join('')+'</div>':'<div class="empty nobroadcast">'+I("screen",32)+'<h3>Aucun résultat</h3><p>Essaie le nom local ou ajoute ce titre à tes émissions.</p></div>')+
 (all>mix.count?button("more","Voir plus <small>"+fr(mix.count)+" / "+fr(all)+"</small>","secondary more"):'')
}
function refreshDirectory(reset=true){
 if(reset)mix.count=12;
 mix.scroll=0;
 $('#results').innerHTML=resultsHtml();
}
function resetLibrary(){Object.assign(mix,{query:'',country:'',genre:'',count:12,scroll:0,sort:'featured'})}
function askTitle(){
 popup("Ajouter une émission",'<p class="muted">Ton ajout reste sur cet appareil. Le genre détermine les scènes jouables dans les trois rôles.</p>'+
 '<form id="personalForm"><label for="customTitle">Nom de l’émission</label><input id="customTitle" required maxlength="80" placeholder="Titre original" value="'+esc(mix.query.trim().slice(0,80))+'"><label for="customCountry">Pays ou territoire</label><div class="selectWrap"><select id="customCountry" required>'+options(true,mix.country||"FR")+'</select></div><label for="customType">Genre</label><div class="selectWrap"><select id="customType" required>'+options(false,mix.genre||'doc')+'</select></div><button class="primary" type="submit">'+I("play")+'Ajouter et jouer</button></form>',"plus");
 $('#personalForm').onsubmit=e=>{
  e.preventDefault();
  const field=$('#customTitle'),title=field.value.trim().slice(0,80),cc=$('#customCountry').value,type=$('#customType').value;
  if(!fold(title)){field.setCustomValidity("Indique un titre.");field.reportValidity();field.oninput=()=>field.setCustomValidity("");return}
  const existing=formats.find(x=>x.searchKey===fold(title)&&x.countries.includes(cc));
  if(existing){show=existing.id;note("Cette émission est déjà dans ton catalogue.")}
  else{customList.push([cc,title,type]);show=addEdition(cc,title,type,-1,'',true);storeData('personal',customList)}
  resetLibrary();mix.country=cc;mix.query=title;setupPage()
 }
}
function editionInfo(x){
 const credit=x.url?'<div class="sources"><a target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">Source du catalogue</a></div>':'';
 let line=x.countries.length>1?(regionalParticipation(x)?"Édition de "+countries[x.countries[0]]+" avec une participation de "+countries[x.countries[1]]+".":"Édition commune. Pays et territoires représentés dans le jeu — "+x.countries.map(c=>countries[c]).join(', ')+'.'):countries[x.countries[0]];
 return '<p class="muted">'+esc(line)+'</p>'+credit
}
function catalogueCredits(){
 return '<h3>Catalogue mondial</h3><p>Secret Story, Les Marseillais, Les Cinquante et Les Anges ont leurs propres scénarios français. Les autres émissions partagent des scènes par genre. Les castings et les gains sont fictifs. Les règles et les montants du jeu peuvent différer de l’émission réelle.</p><p>Les éditions partagées sont accessibles depuis plusieurs pays de casting et comptées une seule fois. La mention « Participation » indique un candidat issu du pays sélectionné. Sont aussi inclus des télé-crochets et des concours diffusés en ligne. Le recensement est partiel. Certains titres et classements peuvent se recouper.</p><p>Le catalogue utilise notamment des listes et tableaux de Wikipédia adaptés, traduits et regroupés par pays. Données du catalogue sous licence CC BY-SA 4.0, contributeurs de Wikipédia. Consulte la source liée dans le carnet quand elle est disponible.</p><div class="sources"><a href="https://en.wikipedia.org/wiki/Category:Reality_television_series_by_country" target="_blank" rel="noopener noreferrer">Index par pays</a><a href="'+esc(archiveSources[0])+'" target="_blank" rel="noopener noreferrer">Index français</a><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></div>'
}
document.addEventListener("input",e=>{if(e.target.id==='search'){mix.query=e.target.value;refreshDirectory()}});
document.addEventListener("change",e=>{if(e.target.id==='where'||e.target.id==='type'){mix[e.target.id==='where'?'country':'genre']=e.target.value;refreshDirectory()}});
document.addEventListener('keydown',e=>{if(e.target.id==='search'&&e.key==='Enter'){e.target.blur();document.querySelector('.edition')?.focus({preventScroll:true})}});
