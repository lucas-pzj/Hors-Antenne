"use strict";
// Chaque groupe contient dix caractéristiques stables dans l’ordre des sauvegardes.
const domains=[
 ["Physique","Constitution|Récupération|Endurance|Force|Agilité|Souplesse|Équilibre|Coordination|Réflexes|Résistance","La forme aide à récupérer entre deux journées."],
 ["Intelligence","Logique|Mémoire|Concentration|Sens du détail|Imagination|Analyse|Calcul mental|Apprentissage|Raisonnement spatial|Culture générale","Les facultés intellectuelles facilitent les apprentissages et les épreuves de stratégie."],
 ["Équilibre mental","Sérénité|Résilience|Estime de soi|Stabilité émotionnelle|Gestion de la colère|Sang-froid|Optimisme|Sommeil|Recul sur les critiques|Résistance aux addictions","Une bonne récupération mentale limite la pression des tournages et du découvert."],
 ["Apparence","Harmonie des traits|Maintien|Style|Coiffure|Photogénie|Démarche|Sourire|Expressivité|Présentation|Sens des couleurs","L’apparence et la photogénie comptent pour les images de casting."],
 ["Personnalité","Ambition|Courage|Humour|Confiance en soi|Curiosité|Discipline|Patience|Persévérance|Générosité|Loyauté","Ces traits influencent les premières impressions et les relations. Choisis une prédisposition à la création."],
 ["Vie sociale","Empathie|Écoute|Sociabilité|Diplomatie|Éloquence|Persuasion|Tact|Esprit d’équipe|Lecture des émotions|Médiation","Les qualités sociales jouent sur les rendez-vous et les échanges difficiles."],
 ["Vie affective","Fidélité|Romantisme|Jalousie|Attachement|Besoin d’affection|Capacité à pardonner|Indépendance|Pudeur|Sensibilité|Besoin de stabilité","Les attentes réciproques influencent la vie à deux. Une valeur élevée ne constitue pas toujours un avantage."],
 ["Télé-réalité","Aisance caméra|Répartie|Sens du spectacle|Stratégie|Discrétion|Confessionnal|Lecture du jeu|Improvisation|Résistance à la pression|Gestion des alliances","L’expérience change les chances au casting et les jauges de départ."],
 ["Réseaux","Création de contenu|Montage vidéo|Cadrage|Storytelling|Animation de direct|Connaissance du public|Sens des tendances|Régularité|Gestion des critiques|Fidélisation","L’audience gagnée dépend de tes compétences et du type de publication."],
 ["Affaires","Négociation|Gestion de budget|Vente|Marketing|Management|Vision stratégique|Organisation|Prise de parole|Mise en réseau|Analyse des risques","Ces compétences servent à négocier les cachets et les partenariats."],
 ["Arts et médias","Chant|Rap|Danse|Théâtre|Jeu face caméra|Mannequinat|Photographie|Écriture|Journalisme|Animation TV","Ces talents servent dans les émissions et sur scène. Un atelier permet de se spécialiser."],
 ["Sports et loisirs","MMA|Boxe|Football|Natation|Course|Musculation|Escalade|Cyclisme|Cuisine|Langues étrangères","Ces compétences influencent les épreuves physiques ou spécialisées et tes progrès dans les ateliers."]
].map(([title,labels,info])=>({title,labels:labels.split('|'),info}));
const traitsCount=domains.reduce((n,g)=>n+g.labels.length,0);
const dispositions=['Aléatoire','Ambition','Courage','Humour','Confiance en soi','Curiosité','Discipline','Patience','Persévérance','Générosité','Loyauté','Fidélité','Romantisme','Jalousie'];
const traitName=i=>domains[Math.floor(i/10)].labels[i%10];
const constrain=n=>Math.min(100,Math.max(0,Math.round(n)));
function rollIdentity(id){
 let s=7919;
 for(const ch of id)s=Math.imul(s^ch.charCodeAt(0),16777619)>>>0;
 return max=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(max*s/4294967296)}
}
function identity(v,focus=0){
 if(v.profileD)return v.profileD;
 const draw=rollIdentity(v.id), adult=v.startAge+Math.floor(v.m/12)>=18;
 const dna=()=>Array.from({length:traitsCount},()=>15+draw(78));
 const mother=dna(),father=dna(),gift=focus||1+draw(dispositions.length-1);
 const inherited=mother.map((val,i)=>constrain((val+father[i])/2+draw(39)-19));
 let skills=inherited.map((val,i)=>i<70?val:constrain(val*(adult ? .66 : .24)));
 const index=gift<=10?39+gift:49+gift;
 skills[index]=Math.max(skills[index],86);
 const friends=people.map((p,i)=>{
  const temperament=i===8?mother:i===9?father:dna();
  const bond=v.contacts[i];
  return {scores:temperament,known:[],trust:constrain(bond-8+draw(12)),respect:constrain(bond-10+draw(20)),attraction:i<8&&i!==4?25+draw(45):0,jealousy:0,rivalry:0,visits:0,memories:[],privateVisits:0,adultAge:i<6?[26,27,29,25,34,27][i]:i<8?18:47};
 });
 const family=draw(3);
 v.profileD={skills,friends,gift,family,health:78+draw(18),stress:draw(13),enabled:false,training:{},tried:{},stories:{},studio:null};
 return v.profileD
}
const dataD=()=>identity(L);
const skill=i=>dataD().skills[i];
const meanGroup=g=>Math.round(dataD().skills.slice(g*10,g*10+10).reduce((a,b)=>a+b,0)/10);
const coreGauges={health:'Santé',joy:'Bonheur',mind:'Intelligence',beauty:'Beauté',power:'Énergie',charm:'Charisme',fame:'Célébrité',rep:'Réputation'};
function coreValue(key){
 if(key==='health')return dataD().health;
 if(key==='beauty')return meanGroup(3);
 if(key==='mind')return meanGroup(1);
 if(key==='fame')return constrain(Math.log10(1+L.fans/100)*16+Math.min(16,L.seasons.length*2));
 return L[key]
}
function grow(index,n){
 const d=dataD(),v=d.skills[index];
 d.skills[index]=constrain(v+n);
 return d.skills[index]===v?[]:[[traitName(index),d.skills[index]-v]]
}
function lifestyle(filming=false){
 const d=dataD(),old=d.health;
 const pressure=(filming?9:0)+(L.money<0?10:0)+(L.power<35?6:0);
 d.stress=constrain(d.stress+pressure-2-Math.floor(meanGroup(2)/16));
 d.health=constrain(old+(d.stress>65?-4:L.power<28?-2:L.power>75&&old<90?1:0));
 if(d.health!==old&&d.health<75)record(d.health>old?"Je reprends des forces.":"Je commence à sentir la fatigue.",[['Santé',d.health-old]]);
 if(d.stress>=65)record("La pression me suit jusque chez moi. Je coupe le téléphone pour la soirée.",change({joy:-4,power:-6}));
 if(L.m%12===0&&age()>=40){grow(1,-1);grow(19,1)}
}
const trainingCost=g=>[0,0,0,18,0,0,0,25,10,20,30,15][g];
const canTrain=i=>age()>=6&&i>=0&&i<traitsCount&&![0,30,62,63,64,67,68,69].includes(i)&&(age()>=18||[0,1,2,4,5,10,11].includes(Math.floor(i/10)));
function exercise(i){
 const g=Math.floor(i/10),label=traitName(i),cost=young()?0:trainingCost(g);
 let delta={power:g===2?6:-7,money:-cost};
 if([0,11].includes(g))delta.joy=3;
 if([3,5,7,10].includes(g))delta.charm=2;
 if(g===2)delta.joy=4;
 const task=act("Atelier · "+label,"J’ai travaillé une compétence ce mois-ci. "+label+".",delta);
 if(!canTrain(i))task.lock='Indisponible à cet âge';
 if(skill(i)>=100)task.lock='Maîtrise maximale';
 task.train=i;
 return task
}
function practice(a){
 const d=dataD(),gains=[];
 let indices=[];
 if(Number.isInteger(a.train))indices=[a.train];
 else if(Number.isInteger(a.tag))indices=[a.e['@'+a.tag]<0?28:51];
 else {
  const pattern=[[/MMA/,[110,3]],[/théâtre/i,[103,77]],[/sport/i,[2,114]],[/extra/,[45,96]],[/midi|sieste|temps pour moi/,[27,20]],[/direct/,[84,70]],[/vidéo/,[81,80]],[/marque|produit/,[90,93]],[/association|aider/i,[48,50]],[/soirée/,[52,96]],[/classe|histoire|sons|dessin|voix/,[11,14]],[/maman|papa|Nina|Sam/,[51,58]]];
  indices=pattern.find(([re])=>re.test(a.title))?.[1]||[];
 }
 for(const i of indices){
  const effort=Number.isInteger(a.train)?(skill(i)>=85?1:3+Math.floor(skill(17)/30)):1;
  gains.push(...grow(i,effort));
  if(i>=20&&i<30)d.stress=constrain(d.stress-12);
  if(i<10||i>=110&&i<118)d.health=constrain(d.health+2);
 }
 if(Number.isInteger(a.train))d.training[a.train]=(d.training[a.train]||0)+1;
 return gains
}
function showAptitude(){
 const f=formats[show],text=f.name+' '+(f.brief[role]||'');
 let field=role===2?meanGroup(9):role===1?meanGroup(5):meanGroup(7);
 if(role!==2){
 if(/MMA|Ultimate Fighter|combat/i.test(text))field=skill(110);
 else if(/Koh-Lanta|sport|survie|défi|course/i.test(text))field=(meanGroup(0)+meanGroup(11))/2;
 else if(/cuisin|chef|bake|food/i.test(text))field=skill(118);
 else if(/chant|music|voice|idol|talent|danse|academy/i.test(text))field=meanGroup(10);
 else if(/secret|traître|stratégi/i.test(text))field=(meanGroup(1)+skill(73))/2;
 }
 return constrain(.35*field+.15*meanGroup(4)+.15*meanGroup(7)+.15*skill(70)+.1*coreValue('beauty')+.1*meanGroup(2))
}
function acquaintance(i){return dataD().friends[i]}
function npcAge(i){return i<6?acquaintance(i).adultAge+Math.max(0,age()-18):i<8?age():age()+29}
function eligible(i){return !young()&&Number.isInteger(i)&&i>=0&&i<8&&i!==4&&!L.lineage?.some(v=>v.other===people[i][0]||v.name===people[i][0])&&(i>=6||L.known)&&npcAge(i)>=18}
function remember(i,txt){
 const f=acquaintance(i);
 f.memories.push([L.m,txt]);
}
function bondShift(i,delta){
 if(!delta)return;
 const f=acquaintance(i),bad=delta<0;
 f.trust=constrain(f.trust+delta*.65);
 f.respect=constrain(f.respect+delta*.38);
 f.rivalry=constrain(f.rivalry-(bad ? .65 : .2)*delta);
 if(eligible(i)){
  f.attraction=constrain(f.attraction+delta*.35);
  f.jealousy=constrain(f.jealousy+(L.partner>=0&&L.partner!==i?Math.ceil(f.scores[62]/22):bad?4:-2))
 }
}
function learnFriend(i,a){
 const f=acquaintance(i);
 f.visits++;
 remember(i,a.txt);
 const index=[49,42,40,43,60,62,61,51,58,22][(f.visits-1)%10];
 if(!f.known.includes(index)){f.known.push(index);return "J’en sais un peu plus sur "+people[i][0]+". Trait découvert · "+traitName(index)+"."}
 return ''
}
function socialMonth(){
 if(L.partner>=0){
  const i=L.partner,f=acquaintance(i),attention=L.dates?.includes(L.m-1);
  const mismatch=Math.abs(skill(61)-f.scores[61]);
  f.jealousy=constrain(f.jealousy+(attention?-6:Math.round((f.scores[62]+skill(62))/24)));
  if(!attention)change({['@'+i]:-2-Math.floor((f.scores[64]+mismatch)/40)});
  if(f.jealousy>65&&!attention&&L.m%3===0)record(people[i][0]+" voudrait qu’on se voie plus souvent.",change({joy:-3}),'relation');
 }
 if(L.m%3!==0)return;
 const i=pick(L.known?[0,1,2,3,5,6,7]:[6,7]),f=acquaintance(i);
 const good=f.trust+f.scores[49]+skill(50)*.25>106;
 const msg=good?pick([' me propose une sortie sans téléphone.',' a pris ma défense devant tout le groupe.',' me rappelle un vieux délire et je pars en fou rire.']):pick([' a quitté notre conversation de groupe.',' a annulé nos plans à la dernière minute.',' m’a laissé en vu toute la semaine.']);
 const line=people[i][0]+msg;
 remember(i,line);record(line,change({['@'+i]:good?3:-3,joy:good?2:-2}),'relation')
}
const familyMeans=['Budget serré','Revenus stables','Famille aisée'];
function dCard(){
 const d=dataD();
 popup('Ma fiche', '<div class="talk">'+childPortrait(L)+'<div><b>'+esc(L.name)+' · '+yearsText(age())+'</b>'+sub('Trait dominant à la naissance · '+dispositions[d.gift])+'</div></div>'+
 sub('Stress '+d.stress+' % · '+familyMeans[d.family])+menu('genes','Origines et héritage','team','Comparer mes aptitudes avec celles de mes parents')+
 '<h3>'+traitsCount+' caractéristiques</h3>'+sub('Chaque ligne affiche la moyenne sur 100. Ouvre une catégorie pour explorer tes points forts et les ateliers accessibles.')+
 '<div class="traitgrid">'+domains.map((g,i)=>button('domain-'+i,'<span>'+g.title+'</span><b>'+meanGroup(i)+'</b>'+bar(meanGroup(i),['health','mind','joy','beauty','power','charm','joy','fame','rep','health','beauty','power'][i]),'domain')).join('')+'</div>'+
 '<h3>Ma notoriété</h3>'+sub(fr(L.fans)+' abonnés · '+L.seasons.length+' saisons. Les abonnés et les tournages terminés font monter la célébrité. Les actes publics modifient la réputation.'),'star')
}
function geneCard(){
 const d=dataD(),m=acquaintance(8),p=acquaintance(9);
 popup('Mon héritage',sub(familyMeans[d.family]+' · Les moyens du foyer influencent l’argent de poche. Chaque parent transmet une partie de ses aptitudes au départ. Tes expériences font évoluer les tiennes.')+
 '<div class="gene"><b>Aptitude</b><b>Mère</b><b>Père</b><b>Moi</b>'+[0,2,10,11,14,21,32,41,42,50].map(i=>'<span>'+traitName(i)+'</span><span>'+m.scores[i]+'</span><span>'+p.scores[i]+'</span><b>'+skill(i)+'</b>').join('')+'</div>'+sub("Simulation fictive. Les chiffres de tes parents sont leurs aptitudes initiales."),'team','stats')
}
function groupCard(i){
 const g=domains[i];
 popup(g.title,sub(g.info)+sub(young()&&age()<6?'Les premiers ateliers ouvrent à 6 ans.':"Les lignes avec un + ouvrent un atelier. Chaque atelier a son propre compteur de trois séances par mois.")+
 g.labels.map((n,j)=>{
 const id=i*10+j;
 const label='<span>'+n+bar(skill(id),'mind')+'</span><b>'+skill(id)+'</b>';
 return canTrain(id)&&!L.closed?button('skill-'+id,label+I('plus',17),'skill'):'<div class="skill fixed">'+label+'</div>'
 }).join(''),'star','stats')
}
function skillCard(i){
 if(!canTrain(i)||L.closed)return;
 const a=exercise(i),blocked=reason(a);
 popup(traitName(i),sub('Niveau '+skill(i)+' / 100 · '+(dataD().training[i]||0)+' séances')+bar(skill(i),'mind')+
 sub(activityCount(a.title)+' ce mois-ci · '+(a.e.money?euro(-a.e.money):'Gratuit')+' · '+sign(a.e.power)+a.e.power+' énergie')+
 (blocked?sub(blocked):action('train-'+i,'Faire la séance','plus')),'star','domain-'+Math.floor(i/10))
}
function contactDetails(i){
 const f=acquaintance(i);
 const scores=[['Amitié',L.contacts[i]],['Confiance',f.trust],['Respect',f.respect],['Rivalité',f.rivalry]];
 if(eligible(i))scores.push(['Attirance',f.attraction],['Jalousie',f.jealousy]);
 return '<div class="bondgrid">'+scores.map(([k,v])=>'<div>'+k+' <b>'+v+'</b>'+bar(v,k==='Rivalité'||k==='Jalousie'?'joy':'rep')+'</div>').join('')+'</div>'+
 menu('memory-'+i,'Ce que je sais','book',f.known.length+' traits découverts · '+f.memories.length+' souvenirs')+
 (eligible(i)&&L.partner===i&&adultOn()?activityButton('private-'+i,dateTitle,'Vie intime · 18+',atLimit(dateTitle)?'À nouveau le mois prochain':'','relation'): '')
}
function memoryCard(i){
 const f=acquaintance(i);
 popup(people[i][0],sub('Tu apprends à connaître ses traits en passant du temps ensemble.')+(f.known.map(j=>'<div class="skill"><span>'+traitName(j)+'</span><b>'+(f.scores[j]<40?'Faible':f.scores[j]>=68?'Fort':'Moyen')+'</b></div>').join('')||sub('Aucun trait découvert pour le moment.'))+'<h3>Nos souvenirs</h3>'+f.memories.slice().reverse().map(([m,t])=>'<div class="log"><b>'+dateAt(m)+'</b><p>'+esc(t)+'</p></div>').join(''),'relation','contact-'+i)
}
