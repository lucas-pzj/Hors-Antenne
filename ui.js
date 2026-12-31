"use strict";
const $=q=>document.querySelector(q);
const app=$("#app"), modal=$("#modal"),toast=$("#toast");
const iconPaths={
 play:'<path d="M6 4.8a1.55 1.55 0 0 1 2.4-1.3l12 7.2a1.55 1.55 0 0 1 0 2.6l-12 7.2A1.55 1.55 0 0 1 6 19.2Z" fill="currentColor" stroke="none"/>',
 folder:'<path d="M3 19V5c0-1 .6-1.5 1.5-1.5H10L12.5 6H20c.8 0 1.5.6 1.5 1.5V19c0 1-.7 1.5-1.5 1.5H4.5C3.6 20.5 3 20 3 19Z"/><path d="M3 10h18"/>',
 save:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.4L5 21Z"/>',
 audio:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 8c2.4 2.2 2.4 5.8 0 8m3-11a9.2 9.2 0 0 1 0 14"/>',
 mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m-6 0 6-6"/>',
 help:'<path d="M8 8a4.1 3.8 0 0 1 8.1.6c0 3-4.1 3-4.1 6M12 19h.01" stroke-width="2.55"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m5 12 4.3 4.5L19 7" stroke-width="2.8"/>',
 book:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M11 8h5M11 12h3"/>',
 crown:'<path d="m3 6 5 5 4-7 4 7 5-5-2 11H5L3 6ZM6 20h12"/>',
 star:'<path d="m12 2.4 3 6.2 6.8 1-4.9 4.8 1.1 6.9-6-3.3-6 3.3 1.1-6.9-4.9-4.8 6.8-1z"/>',
 screen:'<rect x="2.4" y="5" width="19.2" height="14" rx="2.6"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
 team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 6 0 0 1 6-5h2a6 6 0 0 1 6 5v1M16 4.5a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 4 5"/>',
 bin:'<path d="M4 6h16M9 6V3h6v3m-9 0 1 14h10l1-14m-8 4v6m4-6v6"/>',
 flag:'<path d="M5 21V4c4.5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 clap:'<path d="m3 11 18-5-1-4L2 7zM3 11h18v9c0 1-.7 1-1 1H4c-.5 0-1-.5-1-1ZM6 6l4 3m2-5 4 3"/>'
};
const I=(k,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[k]+'</svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(action,label,cls="",attrs="")=>'<button type="button" class="'+cls+'" data-act="'+action+'" '+attrs+'>'+label+'</button>';
const action=(a,text,icon="play")=>button(a,I(icon,22)+text,"primary");
const round=(a,k,title)=>button(a,I(k,22),"round",'title="'+title+'" aria-label="'+title+'"');
const tick='<span class="tick">'+I('check',19)+'</span>';
const logo=(cls='')=>'<img alt="Hors Antenne" class="logo '+cls+'" src="img/logo.webp">';
const photo=(i,cls="")=>i>=4?'<span class="photo worldArt '+cls+'" aria-hidden="true" style="--x:'+(formats[i].art%3)*50+'%;--y:'+Math.floor(formats[i].art/3)*50+'%"></span>':'<span aria-hidden="true" class="photo '+cls+'" style="--x:'+i%2*100+'%;--y:'+Math.floor(i/2)*100+'%"></span>';
const heading=t=>'<h1 class="stepTitle">'+t+'</h1>';

const key="hors-antenne:1";
function readData(k,b){try{return JSON.parse(localStorage.getItem(key+k))??b}catch{return b}}
let persistent=true, list=readData("plays",[]),audio=readData("fx",true),big=readData("font",false);
function note(msg){toast.textContent=msg;toast.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2900)}
function storeData(k,v){try{localStorage.setItem(key+k,JSON.stringify(v));persistent=true}catch{persistent=false;note("Stockage indisponible. Garde cette page ouverte pour continuer.")}}
function fx(heavy=false){
 if(!audio)return;
 try{
 ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
 if(ctx.state==="suspended")ctx.resume();
 const t=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
 osc.type="sine";osc.frequency.setValueAtTime(heavy?300:620,t);osc.frequency.exponentialRampToValueAtTime(heavy?85:360,t+(heavy?.14:.05));
 gain.gain.setValueAtTime(0.001,t);gain.gain.linearRampToValueAtTime(.055,t+.006);gain.gain.exponentialRampToValueAtTime(.0001,t+(heavy?.19:.075));
 osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.21)
 }catch{}
}
