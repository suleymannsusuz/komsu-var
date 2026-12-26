// Oyun mantığı: yerleştirme, kurallar, can, ipucu, öğretici, sahneler, mahalle haritası.
const $=id=>document.getElementById(id);
const store={
  get(k,d){try{const v=localStorage.getItem("komsu3-"+k);return v===null?d:JSON.parse(v)}catch{return d}},
  set(k,v){try{localStorage.setItem("komsu3-"+k,JSON.stringify(v))}catch{}}
};
let unlocked=Math.min(store.get("acik",0),levels.length-1),stars=store.get("yildiz",{}),muted=store.get("sessiz",false),spare=store.get("ampul",0);
let level=0,stage=0,flats=[],selected=null,hearts=3,fights=0,hints=2,hintUsed=false,hintAt=null,found=false,busy=false,moves=0,snapshot=[],tut=0,audio,timers=[];

const L=()=>levels[level];
const limited=()=>stage&&L().limited;
const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
const sayOf=id=>found&&L().secret?.id===id?L().secret.say:L().say[id];
const doorNo=i=>(flats.length/2-1-(i>>1))*2+i%2+1;

// stage 0: taşınma günü, sonrası sürpriz olaylar. drop, ana listedeki sıra numarasıdır.
function rulesAt(n,st){
  const done=levels[n].events.slice(0,st),dropped=done.flatMap(e=>e.drop);
  return [...levels[n].rules.filter((_,i)=>!dropped.includes(i)),...done.flatMap(e=>e.add)];
}
function problems(f,n=level,st=stage){
  const at={};f.forEach((id,i)=>at[id]=i);
  return rulesAt(n,st).filter(r=>!r.ok(at)).map(r=>({...r,at:r.who.map(id=>at[id])}));
}
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
const cache={};
const solutions=()=>cache[level+":"+stage]??=perms(L().tenants).filter(f=>!problems(f).length);
// mevcut yerleşimi bir çözüme çevirmek için gereken taşıma sayısı
function distance(from,to){
  if(from.includes(null))return to.filter((id,i)=>from[i]!==id).length;
  const now=[...from];let n=0;
  to.forEach((id,i)=>{if(now[i]!==id){const j=now.indexOf(id);[now[i],now[j]]=[now[j],now[i]];n++}});
  return n;
}
const closest=()=>solutions().reduce((best,s)=>{const d=distance(flats,s);return d<best.d?{s,d}:best},{d:99});

/* ---------- ses ---------- */
function tone(freq,start,len,type="sine",vol=.2,to){
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+start;
  o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len);
}
const SOUNDS={
  drum:()=>[0,.14,.28,.5,.62].forEach(t=>tone(130,t,.13,"square",.25,60)),
  cry:()=>[0,.35].forEach(t=>tone(600,t,.3,"sawtooth",.1,850)),
  meow:()=>{tone(500,0,.18,"triangle",.2,900);tone(900,.18,.3,"triangle",.2,420)},
  sneeze:()=>{tone(300,0,.25,"sawtooth",.08,700);tone(1500,.28,.14,"square",.15,90)},
  bark:()=>[0,.22].forEach(t=>tone(330,t,.11,"square",.25,140)),
  drip:()=>[0,.18,.36].forEach(t=>tone(1100,t,.09,"sine",.2,500)),
  grr:()=>[0,.2].forEach(t=>tone(160,t,.18,"sawtooth",.14,110)),
  ding:()=>{tone(880,0,.4);tone(660,.25,.6)},
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.3))
};
function sound(k){if(muted)return;try{audio??=new AudioContext();audio.resume();SOUNDS[k]()}catch{}}

/* ---------- ekran ---------- */
function say(text,alert,who){
  $("words").textContent=text;$("bubble").classList.toggle("alert",!!alert);
  if(who)$("who").innerHTML=portrait(who);else $("who").textContent=alert?"❗":"💬";
}
const eventText=()=>L().events[stage-1].title+(L().limited?` Kalan taşıma: ${moves}`:"");

function draw(bad=[]){
  const house=$("house"),door=$("door");
  house.innerHTML="";door.innerHTML="";
  flats.forEach((id,i)=>{
    const b=document.createElement("button");
    b.className="flat"+(id?" full":"")+(bad.includes(i)?" bad":"")+(id&&id===selected?" sel":"")+(hintAt===i?" hint":"");
    b.dataset.flat=i;
    b.innerHTML=room(i,!!id)+`<span class="no">No ${doorNo(i)}</span>`+(id?`<span class="tenant">${portrait(id,bad.includes(i))}<b>${NAMES[id]}${found&&L().secret?.id===id?" "+L().secret.mark:""}</b></span>`:"");
    b.setAttribute("aria-label",`${doorNo(i)} numaralı daire: ${id?NAMES[id]:"boş"}`);
    b.onclick=e=>{if(e.detail===0)tapFlat(i)}; // klavye
    b.onpointerdown=e=>drag(e,id,()=>tapFlat(i));
    house.append(b);
    if(i%2===0){const s=document.createElement("div");s.className="stairs";s.innerHTML=stairs();house.append(s)}
  });
  L().tenants.filter(id=>!flats.includes(id)).forEach(id=>{
    const b=document.createElement("button");
    b.className="who"+(selected===id?" sel":"");
    b.innerHTML=portrait(id)+NAMES[id];
    b.dataset.id=id;
    b.onclick=e=>{if(e.detail===0)choose(id)};
    b.onpointerdown=e=>drag(e,id,()=>choose(id));
    door.append(b);
  });
  door.style.display=stage?"none":"";
  $("bell").textContent=stage?"✅ Çözdüm":"🔔 Zili çal";
  $("bell").disabled=flats.includes(null);
  $("hearts").textContent=L().free?"":"❤️".repeat(hearts)+"🤍".repeat(3-hearts);
  $("hearts").setAttribute("aria-label",hearts+" can kaldı");
  $("hint").innerHTML=`💡<small>${hints+spare}</small>`;$("hint").disabled=!(hints+spare);
  $("mute").textContent=muted?"🔇":"🔊";
  renderRules();
  requestAnimationFrame(tutorial);
}

/* ---------- istek kartları ---------- */
function renderRules(){
  const now=rulesAt(level,stage),before=stage?rulesAt(level,stage-1):now;
  const item=(r,tag)=>{
    const hidden=r.secret&&!found;
    return `<li class="${tag}">${portrait(r.who[0])}<span><b>${NAMES[r.who[0]]}</b> ${hidden?"❓ Gizli dert olabilir":r.text}</span>${tag==="new"?"<i>YENİ</i>":tag==="old"?"<i>İPTAL</i>":""}</li>`;
  };
  const list=now.filter((r,i)=>!r.secret||found||now.findIndex(x=>x.secret&&x.who[0]===r.who[0])===i);
  $("rulelist").innerHTML=list.map(r=>item(r,before.includes(r)?"":"new")).join("")+before.filter(r=>!now.includes(r)).map(r=>item(r,"old")).join("");
  $("ruletitle").textContent=stage?L().events[stage-1].title:"İstekler";
}
const openRules=open=>{$("rules").classList.toggle("open",open);if(open)$("ruleclose").focus()};

/* ---------- yerleştirme ---------- */
function choose(id){selected=id;say(sayOf(id),false,id);draw()}
function tapFlat(i){
  if(busy)return;
  const there=flats[i];
  if(selected&&selected!==there)place(selected,i);
  else if(there){
    selected=selected?null:there;
    if(selected)say(NAMES[there]+": "+sayOf(there),false,there);
    draw();
  }else say("Önce bir kiracı seç.");
}
// dolu daireye taşınan kiracı, oradakiyle yer değiştirir
function place(id,i){
  const from=flats.indexOf(id),there=flats[i];
  selected=null;
  if(from===i)return draw();
  if(limited()){
    if(!moves){say("Taşıma hakkın bitti. Çözdüm'e bas.",true);return draw()}
    moves--;
  }
  if(from>=0)flats[from]=there;
  flats[i]=id;hintAt=null;
  if(stage)say(eventText(),true);
  else say(flats.includes(null)?"Güzel. Sıradaki kim?":"Herkes yerleşti. Zili çal!");
  draw();
}
function drag(e,id,tap){
  if(busy||e.button>0)return;
  e.preventDefault();
  const ghost=$("ghost"),sx=e.clientX,sy=e.clientY;
  let moved=false,target=null;
  const move=ev=>{
    if(!id||(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<8))return;
    if(!moved){moved=true;ghost.innerHTML=portrait(id);ghost.style.display="block"}
    ghost.style.left=ev.clientX+"px";ghost.style.top=ev.clientY+"px";
    document.querySelectorAll(".flat").forEach(f=>f.classList.remove("over"));
    target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".flat")||null;
    target?.classList.add("over");
  };
  const end=ev=>{
    removeEventListener("pointermove",move);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);
    ghost.style.display="none";
    if(ev.type==="pointercancel")return draw();
    if(!moved)tap();
    else if(target)place(id,+target.dataset.flat);
    else draw();
  };
  addEventListener("pointermove",move);addEventListener("pointerup",end);addEventListener("pointercancel",end);
}

/* ---------- ipucu ---------- */
function hint(){
  if(busy||!(hints+spare))return;
  const {s,d}=closest();
  if(!d)return say("Her şey yerli yerinde. Zili çalabilirsin!");
  // önce boş daireye gidecek olanı, yoksa yanlış yerdekini göster
  let i=s.findIndex((id,n)=>flats[n]!==id&&!flats[n]);
  if(i<0)i=s.findIndex((id,n)=>flats[n]!==id);
  if(hints)hints--;else{spare--;store.set("ampul",spare)}
  hintUsed=true;hintAt=i;selected=null;
  say(`İpucu: ${NAMES[s[i]]} → ${doorNo(i)} numaralı daire.`,false,s[i]);draw();
}

/* ---------- öğretici (yalnız ilk bölüm, ilk oyun) ---------- */
function tutorial(){
  const hand=$("hand");
  if(!tut||level||stage||busy){hand.style.display="none";return}
  const at=flats.indexOf("nermin");
  tut=!flats.includes(null)?4:at>=2?3:(selected==="nermin"||at>=0)?2:1;
  const target=[null,document.querySelector('.who[data-id="nermin"]'),document.querySelector('.flat[data-flat="2"]'),$("openrules"),$("bell")][tut];
  const text=["","Nermin Teyze'ye dokun, derdini dinle.","Alt kat istiyor: onu alttaki daireye sürükle.","Diğerlerini de yerleştir. İstekler 📋'de.","Hazır! Zili çal."][tut];
  if($("words").textContent!==text)say(text,false,tut<3?"nermin":undefined);
  if(!target){hand.style.display="none";return}
  const r=target.getBoundingClientRect();
  hand.style.display="block";hand.style.left=r.left+r.width/2+"px";hand.style.top=r.top+r.height*.65+scrollY+"px";
}

/* ---------- sahneler ---------- */
function particle(x,y,icon,delay){
  const p=document.createElement("span");
  p.className="bit";p.textContent=icon;
  p.style.cssText=`left:${x}px;top:${y}px;animation-delay:${delay}s;--dx:${Math.random()*90-45}px`;
  $("fx").append(p);
}
const rectOf=i=>document.querySelector(`.flat[data-flat="${i}"]`).getBoundingClientRect();
function scene(ms,done){
  let ended=false;
  const end=()=>{if(ended)return;ended=true;timers.forEach(clearTimeout);timers=[];$("fx").innerHTML="";$("fx").onclick=null;$("fx").style.display="none";$("house").classList.remove("party");done()};
  $("fx").style.display="block";$("fx").onclick=end;later(end,ms);
}
const ICONS={drum:["🥁","🎵"],cry:["😭","💧"],meow:["🐱","🐾"],sneeze:["🤧","💨"],bark:["🐶","🐾"],drip:["💧","🌧️"],grr:["💢","😠"]};
function fight(list,done){
  scene(3000,done);
  const h=$("house");h.classList.remove("shake");void h.offsetWidth;h.classList.add("shake");
  let floorY=0;
  list.slice(0,3).forEach((p,n)=>later(()=>{
    const r=rectOf(p.at[0]),b=document.createElement("div");
    b.className="shout";b.textContent=p.quote;
    $("fx").append(b);
    b.style.left=Math.max(8,Math.min(innerWidth-b.offsetWidth-8,r.left+r.width/2-b.offsetWidth/2))+"px";
    const y=Math.max(8,floorY,r.top-14);b.style.top=y+"px";floorY=y+b.offsetHeight+6;
    p.at.forEach(i=>{const f=rectOf(i);ICONS[p.snd].forEach((ic,k)=>particle(f.left+f.width/2+k*24-12,f.top+f.height/2,ic,k*.2))});
    sound(p.snd);
  },n*800));
}
function celebrate(done){
  scene(2200,done);sound("win");$("house").classList.add("party");
  flats.forEach((_,i)=>{const r=rectOf(i);["❤️","🎶","✨"].forEach((ic,k)=>particle(r.left+r.width*(.2+.3*k),r.top+r.height*.6,ic,i*.08+k*.15))});
}

function panel(html){$("panel").innerHTML=html;$("panel").style.display="flex";$("panel").querySelector("button").focus()}

function ring(){
  if(busy||flats.includes(null))return;
  busy=true;selected=null;hintAt=null;
  if(tut){tut=0;store.set("ogretici",true)}
  const list=problems(flats).sort((a,b)=>!!b.secret-!!a.secret);
  const revealed=!found&&list.some(p=>p.secret);
  if(revealed)found=true;
  if(list.length){
    const unknown=stage>0||(revealed&&list.every(p=>p.secret));
    if(!unknown){fights++;if(!L().free)hearts--}
    draw(list.flatMap(p=>p.at));$("bell").disabled=true;say("KAVGA ÇIKTI! 💥",true);
    fight(list,()=>{
      if(!hearts)return panel(`<h2>🚪 Yöneticilikten alındın!</h2><p>Komşular üç kavgadan sonra seni istemiyor.</p><button class="big" id="again">Bölümü baştan oyna</button>`);
      panel(`<h2>💥 Apartman karıştı!</h2>${revealed?`<p><b>${L().secret.reveal}</b></p>`:""}<ul>${list.slice(0,3).map(p=>`<li><b>${NAMES[p.who[0]]}:</b> ${p.text}</li>`).join("")}</ul>${list.length>3?`<p>…ve ${list.length-3} şikayet daha!</p>`:""}${L().free?"<p>Öğrenme bölümü: can gitmez.</p>":unknown?"<p>Yeni istek: can gitmez. 👍</p>":`<p>Kalan can: ${"❤️".repeat(hearts)}</p>`}<button class="big" id="fix">${limited()?"Olayın başına dön":"Düzelt"}</button>`);
    });
  }else if(stage<L().events.length){
    stage++;busy=false;
    if(L().limited){snapshot=[...flats];moves=closest().d}
    sound("ding");say(eventText(),true);draw();openRules(true);
    const h=$("house");h.classList.remove("shake");void h.offsetWidth;h.classList.add("shake");
  }else win();
}
function win(){
  const got=Math.max(1,3-fights-(hintUsed?1:0)),next=level+1<levels.length;
  stars[level]=Math.max(got,stars[level]||0);store.set("yildiz",stars);
  if(next&&unlocked<level+1){unlocked=level+1;store.set("acik",unlocked)}
  draw();say("Herkes mutlu! 🎉");header();
  celebrate(()=>panel(`<h2>🎉 Huzurlu apartman</h2>${L().secret&&!found?`<p>${L().secret.lucky}</p>`:""}<p class="stars" aria-label="${got} yıldız">${"⭐".repeat(got)}</p><p>${fights?fights+" kavgayla atlattın.":"Hiç kavga çıkmadı!"}${hintUsed?" İpucu kullandın.":""}</p>${next?`<p class="teaser"><small>SIRADA · BÖLÜM ${level+2}</small>${levels[level+1].teaser}</p><button class="big" id="next">Sıradaki bölüm</button>`:""}<button class="big" id="tomap">Mahalleye dön</button><button class="big plain" id="again">Baştan oyna</button>`));
}

/* ---------- bölüm ve mahalle ---------- */
// üstte yalnız bulunulan bölümün çevresindeki beş basamak görünür
function header(){
  const first=Math.max(0,Math.min(level-2,levels.length-5));
  $("levels").innerHTML=levels.slice(first,first+5).map((_,k)=>{const i=first+k;
    return `<button data-level="${i}" class="${stars[i]?"done":""}" aria-label="Bölüm ${i+1}${i>unlocked?" kilitli":""}" aria-current="${i===level}" ${i>unlocked?"disabled":""}>${i>unlocked?"🔒":i+1}</button>`}).join("");
}
function load(n){
  level=n;stage=0;flats=Array(L().tenants.length).fill(null);selected=null;hearts=3;fights=0;hints=2;hintUsed=false;hintAt=null;found=false;busy=false;
  timers.forEach(clearTimeout);timers=[];$("fx").innerHTML="";$("fx").style.display="none";$("panel").style.display="none";$("map").style.display="none";openRules(false);
  const main=document.querySelector("main");
  main.classList.toggle("six",flats.length>4);main.classList.toggle("eight",flats.length>6);
  tut=n===0&&!store.get("ogretici",false)?1:0;
  header();say(L().intro||"Bir kiracıya dokun, derdini dinle. Sonra daireye sürükle.",!!L().intro);draw();
}
const NAMESOF=["İlk Kapı","Komşuluk Evi","Sürpriz Evi","Güneş Evi","Gül Apartmanı","Lale Apartmanı","Mangal Sokak","Sır Evi","Sırlar Sokağı","Çay Saati","Acele Han","Huzur Apartmanı","Yeni Site","Yeni Komşular","Çınar Sitesi"];
function openMap(){
  const total=Object.values(stars).reduce((a,b)=>a+b,0);
  $("street").innerHTML=levels.map((l,i)=>{
    const lock=i>unlocked,win=l.tenants.length;
    return `<button class="house${lock?" locked":""}${stars[i]?" solved":""}${i===unlocked&&!stars[i]?" current":""}" data-level="${i}" ${lock?"disabled":""}>
    <span class="toproof"></span><span class="windows">${"<u></u>".repeat(win)}</span>
    <b>${i+1}. ${NAMESOF[i]||"Apartman"}</b><small>${lock?"🔒 Kilitli":stars[i]?"⭐".repeat(stars[i]):"Kiracılar bekliyor"}</small></button>`}).join("");
  $("total").textContent=`⭐ ${total} / ${levels.length*3}`;
  $("map").style.display="flex";$("hand").style.display="none";
  $("street").querySelector("button.current,button")?.focus();
}

$("bell").onclick=ring;
$("hint").onclick=hint;
$("openrules").onclick=()=>openRules(true);
$("ruleclose").onclick=()=>{openRules(false);tutorial()};
$("mute").onclick=()=>{muted=!muted;store.set("sessiz",muted);draw()};
$("openmap").onclick=openMap;
$("mapclose").onclick=()=>{$("map").style.display="none";tutorial()};
$("levels").onclick=e=>{const b=e.target.closest("button");if(b)load(+b.dataset.level)};
$("street").onclick=e=>{const b=e.target.closest("button");if(b)load(+b.dataset.level)};
$("panel").onclick=e=>{
  const id=e.target.id;
  if(id==="next")load(level+1);
  else if(id==="again")load(level);
  else if(id==="tomap"){$("panel").style.display="none";openMap()}
  else if(id==="fix"){
    $("panel").style.display="none";busy=false;
    if(limited()){flats=[...snapshot];moves=closest().d}
    if(stage)say(eventText(),true);else say("İşaretli kiracıların yerini değiştir.");
    draw();
  }
};
addEventListener("resize",tutorial);
$("roof").innerHTML=roofArt();$("ground").innerHTML=groundArt();
load(unlocked);
if(Object.keys(stars).length)openMap();
