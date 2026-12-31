"use strict";
const interviewQuestions=[
 ["Qu’est-ce qu’on va retenir de toi après le premier épisode ?",[
 ["« Je dis tout haut ce que les autres murmurent. »",71,42],
 ["« Je vais les laisser me sous-estimer. »",73,13],
 ["« Si je tombe amoureux, tout le monde va le savoir. »",61,37],
 ["« Vous avez déjà filmé quelqu’un qui a peur du grille-pain ? »",42,77]]],
 ["Tu arrives au milieu d’une embrouille. Tu fais quoi ?",[
 ["« J’écoute les deux séparément. »",51,59],
 ["« Je suis là pour faire du bruit. »",72,43],
 ["« Je ramène tout le monde autour de la table. »",53,54],
 ["« Je trouve qui en profite. »",76,58]]],
 ["La chaîne veut couper ton budget. Tu défends quoi ?",[
 ["« Mon casting. Le décor peut attendre. »",90,58],
 ["« Une équipe de montage qui sait raconter une histoire. »",81,91],
 ["« La sécurité et le repos de l’équipe, c’est non négociable. »",94,49],
 ["« Le direct. Un bon imprévu, ça vaut trois décors. »",77,95]]]
];
const reels=[
 ['Un face caméra sans filtre',70,37],['Une impro comique',42,77],['Un entraînement sportif',110,2],
 ['Une interview menée à deux',108,51],['Un montage rythmé',81,83],['Un extrait de mon talent sur scène',103,104]
];
let application=null;
function scoutShow(){
 if(young()||L.closed||L.turn||L.inbox!==null||L.m%4!==0||L.fans<100)return -1;
 return rollIdentity(L.id+'offer'+L.m)(4)
}
function scoutButton(){
 const i=scoutShow();
 if(i<0||dataD().tried['0:'+i]===L.m)return '';
 return menu('scout','Repérage · '+esc(formats[i].name),'star','La production t’invite à un entretien ce mois-ci.')
}
function castingReady(){
 return !young()&&!L.closed&&!L.turn&&L.inbox===null
}
function castingClick(a,i){
 if(!castingReady())return;
 const d=dataD(),key=role+':'+show,x=formats[show];
 if(a==='scout'){
  const n=scoutShow();if(n<0)return;
  show=n;role=0;bias=0;resetLibrary();return setupPage()
 }
 if(a==='apply'){
  if(d.tried[key]===L.m)return popup('Dossier déjà examiné',sub('Tu pourras retenter ce casting le mois prochain ou essayer une autre émission.')+action('shows','Autres castings','career'),'clap');
  const [q,options]=interviewQuestions[role];
  application={key,life:L.id,month:L.m,phase:'interview',invited:role===0&&show===scoutShow()};
  return popup('Entretien · 2/4',sub(esc(x.name)+' · '+roles[role][0])+(application.invited?'<p class="rubric">Sur invitation</p>':'')+'<div class="talk">'+avatar(4)+'<div><b>Clara · Production</b><p>'+q+'</p></div></div>'+
   options.map(([s,j],n)=>menu('interview-'+n,s,null,traitName(j))).join(''),'clap','format-'+show)
 }
 const c=application;
 if(!c||c.life!==L.id||c.month!==L.m||c.key!==key||c.phase!==a)return;
 if(a==='interview'){
  const option=interviewQuestions[role][1][i];if(!option)return;
  c.interview=(skill(option[1])+skill(option[2]))/2;
  c.phase='audition';
  return popup('Vidéo · 3/4',sub('La prod te demande une vidéo de 30 secondes. Quel extrait tu lui envoies ?')+reels.map(([s,j,k],n)=>menu('audition-'+n,s,null,traitName(j)+' · '+traitName(k))).join(''),'clap')
 }
 if(a==='audition'){
  const reel=reels[i];if(!reel)return;
  const reelScore=(skill(reel[1])+skill(reel[2]))/2;
  const chance=clamp(Math.round(12+castingBoost()+showAptitude()*.48+c.interview*.38+reelScore*.35+coreValue('fame')*.12+(c.invited?30:0)),15,98);
  const drawNumber=rollIdentity(L.id+'casting'+key+':'+L.m)(100);
  if(drawNumber>=chance&&!c.invited){
   application=null;d.tried[key]=L.m;
   record('Ma candidature à '+x.name+' n’a pas été retenue. Je pourrai réessayer le mois prochain.',change({joy:-2}),'clap');
   keep();draw();
   return popup('Pas cette fois',sub(c.interview<reelScore?'Clara a aimé la vidéo. Elle attendait une réponse plus personnelle en entretien.':'Clara hésite sur la vidéo. Elle me propose de revenir avec un extrait qui montre mon point fort.')+action('shows','Essayer une autre émission','career'),'clap')
  }
  c.phase='negotiate';
  c.fee=Math.round(([180,350,500][role]+Math.round(coreValue('fame')*6))*(universe().agency?.index===0?1.35:1));
  return popup('Négociation · 4/4',sub('La production retient ton profil. Le forfait de présence est versé au bilan, en plus de tes gains éventuels. Tu le perds si tu abandonnes.')+
   menu('negotiate-0','Accepter '+euro(c.fee),'check','Montant garanti en terminant le tournage')+
   menu('negotiate-1','Demander le double','money','Négociation · Risque de perdre la prime')+
   (universe().agency?sub('Ta propre agence prélèvera '+agencies[universe().agency.index][1]+' % du total à la fin de la saison.'):menu('negotiate-2','Confier la discussion à un agent','team','Forfait majoré de 25 %, puis 15 % de commission')),'clap')
 }
 if(a==='negotiate'&&[0,1,2].includes(i)){
  const success=skill(90)+meanGroup(9)/2>=rollIdentity(L.id+'fee'+key+':'+L.m)(100)+20;
  c.fee=i===0?c.fee:i===1?(success?c.fee*2:0):Math.round(c.fee*1.25*.85);
  c.phase='start';
  return popup('Ton contrat','<h3>'+esc(x.name)+'</h3>'+sub(roles[role][0]+' · '+tuning[role][bias][0])+
   '<div class="payout">'+I('money',26)+' Forfait de présence · '+euro(c.fee)+'</div>'+(!c.fee?sub("La prod refuse la surenchère. Tu peux participer sans forfait ou décliner."):'')+
   action('start','Signer et commencer','play')+button('close','Décliner','secondary'),'clap')
 }
 if(a==='start'){
  application=null;startTV(c.fee);draw();return scenePopup()
 }
}
