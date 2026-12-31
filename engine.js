"use strict";
const roles=[
 ["Candidat","Vis l’aventure de l’intérieur et fais ta place dans le groupe."],
 ["Guest","Débarque en pleine saison et bouscule les alliances."],
 ["Producteur","Dirige l’émission, du casting au montage final."]
];
const formats=[
 {name:"Secret Story",pitch:"Secrets, missions et nominations",url:"https://www.tf1.fr/tf1/secret-story/news/secret-story-2026-buzz-secrets-missions-tout-savoir-sur-les-regles-du-jeu-de-la-saison-14-96733288.html",
 brief:["Protège ton secret, enquête et passe le vote du public pour tenter de gagner 100 000 €.","Démasque une fausse piste en 24 h sans trahir la personne qui t’a invité.","Fais tenir le suspense jusqu’au prime sans fausser le vote des téléspectateurs."],
 names:["Public","Discrétion","Cagnotte"],start:[40,65,10000]},
 {name:"Les Marseillais",pitch:"Vie en villa, soirées et jobs",url:"https://www.m6.fr/les-marseillais-p_21445/s1-e9-c_13034712",
 brief:["Décroche la résidence du club de Miami et tiens le rythme de la villa.","Réconcilie deux anciens amis avant leur première soirée ensemble au club.","Ramène des images de la grosse soirée sans te faire virer du club."],
 names:["Public","Fiabilité","Cachets"],start:[38,42,0]},
 {name:"Les Cinquante",pitch:"Arène, stratégies et votes",url:"https://actu.m6.fr/divertissement/les-cinquante-resume-et-replay-de-lepisode-du-13-septembre-2022",
 brief:["Survis aux épreuves et aux votes pour faire gagner la cagnotte à un abonné.","Fais augmenter la cagnotte du château en défiant deux alliances.","Monte une arène équitable et tiens le suspense jusqu’au dernier duel."],
 names:["Public","Sang-froid","Cagnotte"],start:[40,52,20000]},
 {name:"Les Anges",pitch:"Carrière, coaching et rivalités",url:"https://www.tf1.fr/tfx/les-anges/news/les-anges-2026-concept-et-nouveautes-tout-savoir-sur-la-nouvelle-saison-des-anges-a-miami-64221511.html",
 brief:["Lance ta marque de vêtements à Miami et décroche une première commande.","Coache un talent de la villa pour lui ouvrir les portes d’un défilé.","Organise les rendez-vous et livre le défilé qui clôt la saison."],
 names:["Public","Projet","Budget pro"],start:[35,30,3000]}
];
const cast=[
 ["Inès","Candidate · 26 ans"],["Sofiane","Candidat · 27 ans"],["Jade","Candidate · 29 ans"],["Malo","Candidat · 25 ans"],["Clara","Production · 34 ans"],["Eli","Candidat · 27 ans"]
];
const tuning=[
 [["Le naturel","Tu pars avec la confiance d’Inès et d’Eli.",0,0,"AF"],["Le show","Tu gagnes 12 points de public, mais Sofiane se méfie.",12,0,"b"],["La méthode","Tu prends le temps de te préparer. Ta deuxième jauge gagne 12 points.",0,12,""]],
 [["L’effet de surprise","Ton arrivée fait parler. Impact +12.",12,0,""],["La complicité","Tu connais déjà Jade et Malo. Deux appuis dès ton arrivée.",0,0,"CD"],["La préparation","Tu étudies le dossier avant le tournage. Confiance +12.",0,12,""]],
 [["Le grand spectacle","La chaîne préfinance la promo. Tu démarres avec 120 000 téléspectateurs de plus.",12,0,""],["La proximité","Tu rencontres l’équipe avant de signer. Confiance +12.",0,12,""],["La réserve","Tu négocies 12 000 € de rallonge sur tes frais de tournage.",0,0,"",12000]]
];
const statNames=g=>g.role===2?["Audience","Confiance","Budget"]:g.role===1?["Impact","Confiance","Cachet"]:formats[g.show].names;
const clamp=(a,b=0,c=100)=>Math.min(c,Math.max(b,a));
const fr=n=>Math.round(n).toLocaleString('fr-FR');
const euro=n=>fr(n)+' €';
const scene=(place,title,story,person,line,...choices)=>({place,title,story,person,line,choices:choices.filter(Boolean)});
const opt=(label,reply,p=0,t=0,m=0,bonds="",tag="",stop="")=>({label,reply,p,t,m,bonds,tag,stop});
const shortNames=["A","B","C","D","E","F"];
function bonds(g,v){for(const x of v){const i=shortNames.indexOf(x.toUpperCase());if(i!==-1)g.links[i]=clamp(g.links[i]+(x===x.toUpperCase()?14:-14))}}
function start(role,show,name,bias,prev=null,seed=Math.floor(Math.random()*65535)){
 const [p,t,m]=role===0?formats[show].start:role===1?[30,44,800]:[35,54,65000];
 const base=prev?prev.follow:role===1?18000:role===2?1200:400;
 const g={id:Date.now().toString(36)+'-'+seed,role,show,name:name.trim()||'Alex',seed,bias,season:prev?prev.season+1:1,base,follow:base,bank:prev?prev.bank:0,links:[50,50,50,50,50,50],p,t,m,flags:{},log:[],stage:'scene',stop:'',ending:null};
 if(show>=4)g.edition=formats[show].edition;
 const perk=tuning[role][bias];
 g.p+=perk[2]+Math.min(8,Math.floor(base/12000));g.t+=perk[3];g.m+=perk[5]||0;bonds(g,perk[4]);
 return g;
}
function script(g){
 const base=g.show>=4?worldScript(g):[candidate,guest,producer][g.role](g).filter(Boolean);
 return g.arc?extendedSeason(g,base):base
}
function step(g){return script(g)[g.log.length]}
function choose(g,index){
 if(g.stage!=='scene')return false;
 const s=step(g),o=s?.choices[index];if(!o||o.m+g.m<0)return false;
 const before={p:g.p,t:g.t,m:g.m,links:g.links.slice()};
 if(o.tag)g.flags[o.tag]=true;
 if(g.arc)arcChoice(g,o);
 g.p=clamp(g.p+o.p-(g.role===2&&g.log.length?3:0));g.t=clamp(g.t+o.t);g.m+=o.m;bonds(g,o.bonds);
 const views=(g.seed+g.log.length*31)%89;
 const gain=Math.max(-g.follow,Math.round((70+views+g.p*3+o.p*58)*(g.role===2?0.25:g.role===1?3:2)));
 g.follow=Math.max(0,g.follow+gain);
 g.log.push({title:s.title,label:o.label,reply:o.reply,place:s.place,person:s.person,index,before,gain,tag:o.tag});
 g.stop=o.stop;g.stage="reply";
 return true;
}
function advance(g){
 if(g.stage!=='reply')return;
 if(g.stop||!step(g)){g.ending=verdict(g);g.bank+=g.ending.pay;g.stage="end"}else g.stage="scene";
}
const allyCount=g=>g.links.filter((v,i)=>v>=62&&i!==4).length;
const pct=(x,min=19,max=86)=>clamp(Math.round(x),min,max);
function deal(g,win,heading,detail,pay=0){return {win,heading,detail,pay}}
function verdict(g){
 if(g.show>=4)return worldVerdict(g);
 const {p,t,m,flags:f,show,role,stop,links:l,seed}=g;
 if(role===2){
  const done=[f.voted&&f.fair,f.filmed,f.arena,f.runway][show];
  const quality=t>=44&&p>=65&&done;
  const verdict=quality?["Le prime décroche une saison de plus","Le club réserve déjà l’an prochain","Le château rouvre ses portes","Le défilé part à l’international"][show]:!done?"La chaîne refuse le final":t<44?"L’équipe refuse de rempiler":"Le créneau change de mains";
  const review=!done?["Ton dispositif n’a pas garanti un vote indépendant jusqu’à sa clôture.","Tu n’as pas les images promises au club et à la chaîne.","Le résultat sportif est contesté. La chaîne exige de rejouer l’épreuve.","Les images du défilé sont incomplètes. Le final ne passe pas à l’antenne."][show]:t<44?"Les images sont là, mais trop de gens refusent une nouvelle saison.":p<65?"La chaîne attendait au moins 650 000 téléspectateurs. Elle ne reconduit pas ton contrat.":"La chaîne te laisse la direction de la prochaine saison. Clara t’envoie déjà trois profils de casting.";
  return deal(g,quality,verdict,fr(p*10000)+" personnes ont suivi le dernier épisode. "+review+" Il reste "+euro(m)+" sur l’enveloppe de production.",quality?8500:2800);
 }
 if(role===1){
  const done=[f.debunk&&!f.betray,f.duo,f.pot||f.potBig,f.walk][show],ok=done&&p>=50&&t>=45;
  const why=done?["L’indice bidon est démasqué.","Les deux amis rejouent ensemble.","Le défi ajoute "+euro(f.potBig?10000:5000)+" à la cagnotte du château.","Ton élève défile et repart avec les coordonnées du directeur de casting."][show]:[f.betray&&f.debunk?"Tu as démasqué l’indice mais révélé ton lien avec Inès.":"Le faux indice reste dans toutes les têtes.","Les deux anciens amis repartent chacun de leur côté.","La cagnotte n’a pas bougé.","Le talent que tu accompagnes attendra la prochaine sélection."][show];
  return deal(g,ok,ok?"On te veut au casting !":done?"Mission faite, contrat terminé":"Le rendez-vous manqué",why+" "+(ok?"La prod te propose un vrai rôle la saison prochaine. Ta prime de 1 200 € est validée.":t<45?"La prod ne te fait plus assez confiance pour te rappeler.":p<50?"Ton passage reste trop discret pour décrocher la prime.":"Clara coupe ton micro. Pas de prime cette fois."),m+(ok?1200:0));
 }
 if(show===0){
  if(stop)return deal(g,false,"Le sas se referme",stop+" Ta cagnotte personnelle reste dans le jeu.");
  let score=pct(p*.53+t*.14+(f.hit?8:0)+(seed%5)-4,24,76);if(score===50)score=49;
  return deal(g,score>50,score>50?"La maison est à toi !":"À un pas de la victoire",fr(score)+" % des voix face à Jade. "+(f.exposed?"Ton secret est tombé en cours de route. ":"Tu as protégé ton secret jusqu’au bout. ")+(score>50?"Tu remportes 100 000 € en plus de ta cagnotte validée.":"Jade décroche les 100 000 €. Tu repars avec ta cagnotte de finaliste."),m+(score>50?100000:0));
 }
 if(show===1){
  const yes=t>=66&&l[4]>=36&&f.set;
  return deal(g,yes,yes?"Les clés de la cabine":!f.set?"La place est prise":"Une dernière soirée",yes?"Quatre vendredis à Miami, ton nom sur l’affiche et 2 400 € de contrat. "+(f.crush&&l[0]>61?"Inès a réservé deux billets pour le retour.":"Eli te demande déjà un créneau pour le week-end suivant."):!f.set?"Sans set devant le patron, pas de résidence. Tu gardes tes cachets.":t<66?"Le club a aimé la soirée, mais il lui fallait quelqu’un de plus fiable.":"L’équipe n’a pas soutenu ton dossier. Le club rappelle son DJ habituel.",m+(yes?2400:0));
 }
 if(show===2){
  const ok=!stop&&f.won;
  return deal(g,ok,ok?"La victoire pour ton club !":stop?"Le château te dit adieu":"Deuxième sur le fil",stop||(ok?"Sam, membre de ton club, reçoit les "+euro(m)+" de la cagnotte. Ton téléphone vibre. Une vidéo montre Sam et sa famille qui hurlent dans leur salon.":"Jade remporte la dernière manche. Un membre de son club empoche les "+euro(m)+" de la cagnotte.") ,0);
 }
 const yes=t>=70&&f.sample&&(f.deal||f.rescue);
 return deal(g,yes,yes?"Première commande à Miami":!f.sample?"Un prototype trop tardif":"Pas de signature ce soir",yes?"La boutique signe une première série pour "+euro((f.small||f.rescue)?2500:5000)+". "+(l[2]>60?"Jade veut porter la première pièce au défilé.":"Le patron te laisse les clés du showroom pour la soirée."):!f.sample?"Sans prototype à essayer, l’acheteuse ne s’engage pas. Ton budget restant revient au projet.":!(f.deal||f.rescue)?"Tu gardes ta collection et tes contacts. Il manque encore une commande ferme.":"La boutique aime la coupe. Elle attend un dossier de production plus solide avant de signer.",yes?((f.small||f.rescue)?2500:5000):0);
}

