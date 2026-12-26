// Apartman çizimleri: derinlikli odalar, sıcak ışık, merdiven, çatı ve giriş.
let roomNo=0;
const PAL=[
  {wall:["#f3d2bd","#d9a58c"],mark:"#c98f76",curtain:["#b8433a","#7d251f"],rug:"#8e3b46"},
  {wall:["#d5e6da","#9fbfae"],mark:"#86a996",curtain:["#2f7d6d","#174a41"],rug:"#2f5d62"},
  {wall:["#dcd5f1","#aa9fd0"],mark:"#968abf",curtain:["#6a54a8","#41316f"],rug:"#4b3f72"},
  {wall:["#f6e3ae","#d9b96a"],mark:"#c6a454",curtain:["#c4722c","#85461a"],rug:"#9a5a24"}
];
const rect=(x,y,w,h,f,r=0,extra="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
const shade=(x,y,rx,ry=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity=".25"/>`;

function furniture(k,g){
  if(k===0) return ( // salon
    shade(36,108,30)+rect(10,76,50,20,"#2f6187",7)+rect(8,88,56,16,`url(#sofa${g})`,6)+rect(6,82,10,22,"#3f7aa3",5)+rect(56,82,10,22,"#356a91",5)
    +rect(18,80,17,13,"#e9b44c",4,'transform="rotate(-8 26 86)"')+rect(11,104,3,5,"#3a2416")+rect(58,104,3,5,"#3a2416")
    +rect(22,30,26,20,"#6b4326",1)+rect(25,33,20,14,"#9cc7e0")+`<path d="M25 47l7-9 5 6 3-3 5 6z" fill="#3f7a52"/>`
    +shade(146,108,11)+rect(145,60,2,46,"#3c3c44")+`<path d="M136 62l5-15h10l5 15z" fill="#ffd978"/>`+rect(139,105,14,3,"#3c3c44",1));
  if(k===1) return ( // yatak odası
    shade(42,110,38)+rect(8,70,9,40,"#6f4127",3)+rect(14,90,60,14,"#f4efe6",4)+rect(20,84,18,10,"#fff",4)
    +`<path d="M36 90h38v14H30q-2-10 6-14z" fill="url(#cover${g})"/>`+rect(14,102,62,6,"#7d4a2d",2)
    +shade(143,108,14)+rect(131,86,24,20,"#8a5634",2)+rect(134,91,18,6,"#70442a",1)+`<circle cx="143" cy="94" r="1.3" fill="#e8c36a"/>`
    +rect(141,74,3,12,"#c9a24a")+`<path d="M134 75l4-10h9l4 10z" fill="#ffd978"/>`);
  if(k===2){ // çalışma odası
    let books="";const c=["#b8433a","#2f7d6d","#e0b04a","#4a5d9a","#8a5a7a","#d9d2c3"];
    for(let row=0;row<3;row++)for(let i=0,x=14;i<6;i++){const w=4+(i*7+row*3)%4,h=12+(i*5+row)%5;books+=rect(x,58+row*18-h+2,w,h,c[(i+row*2)%6],.5);x+=w+.6}
    return shade(32,110,26)+rect(9,38,46,70,"#70432a",2)+rect(12,41,40,64,"#4a2b1a")+books+rect(12,60,40,3,"#8a5634")+rect(12,78,40,3,"#8a5634")+rect(12,96,40,3,"#8a5634")
      +shade(142,109,20)+rect(122,84,40,5,"#9a643d",2)+rect(125,89,4,20,"#6f4127")+rect(155,89,4,20,"#6f4127")
      +`<path d="M130 84l4-10h16l4 10z" fill="#cfd4dc"/><path d="M133 82l3-6h12l3 6z" fill="#6db7e8"/><path d="M118 62q4-9 14-6l-5 9z" fill="#ffd978"/><path d="M128 60l10 8v16" stroke="#3c3c44" stroke-width="2" fill="none"/>`;
  }
  return ( // mutfak
    shade(34,110,32)+rect(6,80,54,28,`url(#cab${g})`,2)+rect(4,77,58,5,"#5b4a40",1)+rect(10,86,22,18,"#0000",1,'stroke="#a8815a" stroke-width="1"')+rect(35,86,22,18,"#0000",1,'stroke="#a8815a" stroke-width="1"')
    +`<path d="M16 77q-2-12 9-12t9 12z" fill="#c9453a"/><path d="M34 70l6-4" stroke="#c9453a" stroke-width="2.5"/>`+rect(8,30,48,22,`url(#cab${g})`,2)+rect(31,34,1,14,"#8a6444")
    +shade(143,110,16)+rect(128,46,30,62,`url(#fridge${g})`,4)+rect(128,70,30,1.5,"#9aa4b0")+rect(132,55,2,11,"#7d8794",1)+rect(132,76,2,16,"#7d8794",1)+rect(143,54,8,9,"#f2c14e",1));
}

function room(i,lit){
  const k=i%4,P=PAL[k],g=++roomNo;
  const grad=(id,a,b,v="0 0 0 1")=>{const [x1,y1,x2,y2]=v.split(" ");return `<linearGradient id="${id}${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`};
  const curtain=flip=>`<g ${flip?'transform="matrix(-1 0 0 1 170 0)"':""}><path d="M54 22h18q-1 24-9 34q-3 9 1 22H54z" fill="url(#curt${g})"/><path d="M59 24q2 24-2 52M65 24q0 20-5 34" stroke="#0003" stroke-width="2" fill="none"/><path d="M55 57h9" stroke="#e8c36a" stroke-width="2"/></g>`;
  return `<svg viewBox="0 0 170 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>${grad("wall",...P.wall)}${grad("curt",...P.curtain,"0 0 1 0")}${grad("floor","#8a5a36","#c08c5a")}${grad("sky","#0d1640","#3a4a86")}
  ${grad("sofa","#4d8ab2","#2d5c80")}${grad("cover",P.curtain[0],P.curtain[1])}${grad("cab","#c99a6c","#9a6c46")}${grad("fridge","#f4f7fa","#b9c3ce","0 0 1 0")}
  <radialGradient id="glow${g}"><stop stop-color="#fff1b8" stop-opacity=".85"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient>
  <pattern id="paper${g}" width="12" height="14" patternUnits="userSpaceOnUse"><path d="M6 2l2.5 4-2.5 4-2.5-4z" fill="${P.mark}" opacity=".3"/></pattern></defs>
  ${rect(0,0,170,120,`url(#wall${g})`)}${rect(14,10,142,84,`url(#paper${g})`)}
  <path d="M0 0h170l-14 10H14z" fill="#f3eee4"/><path d="M0 0l14 10v84L0 120z" fill="#000" opacity=".22"/><path d="M170 0l-14 10v84l14 26z" fill="#000" opacity=".12"/>
  <path d="M14 94h142l14 26H0z" fill="url(#floor${g})"/><path d="M14 94h142M9 103h152M4 111h162M46 94L36 120M85 94v26M124 94l10 26" stroke="#5e3a20" stroke-width=".8" opacity=".6" fill="none"/>
  ${rect(14,91,142,3,"#f3eee4")}<ellipse cx="85" cy="110" rx="42" ry="7" fill="${P.rug}" opacity=".85"/><ellipse cx="85" cy="110" rx="34" ry="5" fill="none" stroke="#f3e3c3" stroke-width=".8"/>
  ${rect(63,24,44,44,"#f3eee4",2)}${rect(66,27,38,38,`url(#sky${g})`)}<circle cx="95" cy="36" r="4.5" fill="#fdf1c0"/><circle cx="97" cy="34.5" r="4" fill="#16224e"/>
  <path d="M66 65V54h7v-6h8v10h7v-13h9v9h7v11z" fill="#141a38"/><path d="M69 57h2v2h-2zM77 52h2v2h-2zM91 49h2v2h-2zM99 59h2v2h-2z" fill="#ffd978"/>
  <path d="M85 27v38M66 45h38" stroke="#f3eee4" stroke-width="2"/>${rect(60,66,50,4,"#d9d0bf",1)}${rect(52,20,66,3,"#5a3418",1.5)}${curtain(false)}${curtain(true)}
  ${furniture(k,g)}
  ${rect(84.5,0,1,14,"#333")}<path d="M76 21q1-9 9-9t9 9z" fill="#e8c36a"/>
  ${lit?`<ellipse cx="85" cy="26" rx="62" ry="48" fill="url(#glow${g})" opacity=".55"/><ellipse cx="85" cy="22" rx="7" ry="2.5" fill="#fffbe0"/>`
      :`${rect(0,0,170,120,"#0b1033",0,'opacity=".68"')}<path d="M66 65h38l34 55H52z" fill="#9db4ff" opacity=".09"/>`}
  </svg>`;
}

// her kat için merdiven boşluğu
function stairs(){
  let steps="";for(let i=0;i<8;i++)steps+=`<path d="M${2+i*3.3} ${124-i*12}h${8}v12h-8z" fill="#cdb594"/><path d="M${2+i*3.3} ${124-i*12}h8v3h-8z" fill="#f1e2c6"/>`;
  return `<svg viewBox="0 0 30 138" preserveAspectRatio="none" aria-hidden="true">${rect(0,0,30,138,"#6b5546")}${rect(3,0,24,138,"#8b725d")}${steps}
  <path d="M3 108L27 22" stroke="#3b2a1e" stroke-width="2.5"/><circle cx="15" cy="10" r="3.5" fill="#ffe29a"/><circle cx="15" cy="10" r="8" fill="#ffe29a" opacity=".25"/></svg>`;
}

function roofArt(){
  let tiles="";for(let r=0;r<5;r++)for(let c=-1;c<28;c++){const x=c*15+(r%2)*7.5,y=20+r*9;tiles+=`<path d="M${x} ${y}h15v5q-7.5 9-15 0z" fill="${["#b7452f","#a93c29","#c25237"][(r+c+3)%3]}" stroke="#7d2a1d" stroke-width=".8"/>`}
  return `<defs><clipPath id="roofclip"><path d="M2 66L42 20h316l40 46z"/></clipPath></defs>
  <g><path d="M292 4h30v34h-30z" fill="#9a4a35"/><path d="M292 13h30M292 22h30M302 4v9M312 13v9M299 22v12" stroke="#6e3123" stroke-width="1"/><path d="M288 0h38v7h-38z" fill="#6b5a55"/></g>
  <g fill="#e8e6f5" opacity=".18"><circle cx="318" cy="-4" r="7"/><circle cx="330" cy="-10" r="9"/></g>
  <path d="M86 24V3M72 8h28M76 15h20" stroke="#aeb4d6" stroke-width="2" fill="none"/>
  <g clip-path="url(#roofclip)"><path d="M0 18h400v50H0z" fill="#a93c29"/>${tiles}</g>
  <path d="M40 18h320v5H40z" fill="#8c3021"/><path d="M0 62h400v7H0z" fill="#e8dcc8"/><path d="M0 68h400v3H0z" fill="#9c8b74"/>`;
}

// sokak lambası, bank ve uyuyan tekir
function streetLamp(x){
  return `<path d="M${x-14} 55L${x-3} -5h6L${x+14} 55z" fill="#ffd978" opacity=".16"/><ellipse cx="${x}" cy="55" rx="24" ry="3.5" fill="#ffd978" opacity=".35"/>
  <circle cx="${x}" cy="-5" r="13" fill="#ffd978" opacity=".28"/>${rect(x-2,0,4,54,"#1d2036",1)}${rect(x-5,50,10,5,"#1d2036",1)}${rect(x-3.5,24,7,3,"#2c3052",1)}
  <path d="M${x-7} -9h14l-3 11h-8z" fill="#ffeeb0" stroke="#1d2036" stroke-width="1.6"/><path d="M${x-9} -9L${x} -15l9 6z" fill="#1d2036"/>`;
}
function bench(x){
  const slat=y=>rect(x,y,54,5,"#b9783f",1.5)+rect(x+2,y+.8,50,1.2,"#dca268");
  return `<ellipse cx="${x+27}" cy="56" rx="32" ry="2.5" fill="#000" opacity=".3"/>${rect(x+5,27,3,28,"#23263f")}${rect(x+46,27,3,28,"#23263f")}
  ${slat(27)}${slat(34)}${rect(x-3,42,60,6,"#c98a4b",2)}${rect(x-3,46,60,2,"#8a5530")}${rect(x+2,48,3,8,"#23263f")}${rect(x+49,48,3,8,"#23263f")}
  <path d="M${x-2} 42q-4-8 4-8M${x+56} 42q4-8-4-8" stroke="#23263f" stroke-width="2.5" fill="none"/>`;
}
function sleepingCat(x){
  return `<g transform="translate(${x} 0)"><ellipse cx="24" cy="54.5" rx="31" ry="3" fill="#000" opacity=".3"/>
  <ellipse cx="24" cy="54" rx="34" ry="4" fill="#8e3b46"/>
  <path d="M8 53C6 36 22 31 34 34C47 37 50 47 46 53Z" fill="#e39a4a"/>
  <path d="M22 33.5q3 6 1 11M30 33.5q3 6 2 11M38 37q2 5 0 10" stroke="#b5682a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M45 46C56 50 50 58 36 55C30 53.5 24 54 20 54" stroke="#e39a4a" stroke-width="6.5" fill="none" stroke-linecap="round"/>
  <path d="M46 49l4 3M38 55v-4M29 54v-3" stroke="#b5682a" stroke-width="2" stroke-linecap="round"/>
  <path d="M2 40L1 29l9 6zM18 35l8-6v12z" fill="#e39a4a"/><path d="M3.5 37.5V33l4 3zM19.5 36l4.500-3.500v6z" fill="#f2b8a8"/>
  <ellipse cx="13" cy="44" rx="12.5" ry="10.5" fill="#eca857"/><path d="M10 34.5v4M13.500 34v5M17 34.5v4" stroke="#b5682a" stroke-width="1.6" stroke-linecap="round"/>
  <ellipse cx="13" cy="48.500" rx="7" ry="4.500" fill="#fbe8cf"/>
  <path d="M5 43.500q2.800 2.600 5.600 0M15.500 43.500q2.800 2.600 5.600 0" stroke="#4a2a14" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <path d="M11.500 46.500h3l-1.500 1.800z" fill="#c25a5a"/><path d="M6 48l-8-1M6 50l-7 2M20 48l8-1M20 50l7 2" stroke="#fff" stroke-width=".6" opacity=".8"/>
  <g fill="#dfe3ff" font-family="system-ui" font-weight="800"><text x="28" y="27" font-size="9">z</text><text x="36" y="18" font-size="12">z</text></g></g>`;
}

function groundArt(){
  const lamp=x=>`<circle cx="${x}" cy="17" r="12" fill="#ffd978" opacity=".22"/>${rect(x-3,12,6,10,"#ffe29a",2,'stroke="#3b2a1e"')}`;
  return `${rect(0,-16,400,62,"#8f4636")}<path d="M0 -12h400M0 -2h400M0 8h400M0 18h400M0 28h400M0 38h400" stroke="#6f3327" stroke-width="1"/>
  <path d="M172 46V16q28-20 56 0v30z" fill="#e8dcc8"/><path d="M177 46V18q23-16 46 0v28z" fill="#5a3418"/><path d="M200 8v38" stroke="#2f1a0b" stroke-width="1.5"/>
  <path d="M182 22h13v9h-13zM205 22h13v9h-13z" fill="#ffd978" opacity=".8"/><circle cx="195" cy="36" r="2" fill="#f2d27a"/><circle cx="205" cy="36" r="2" fill="#f2d27a"/>
  ${lamp(160)}${lamp(240)}${rect(164,46,72,4,"#cfc6b6")}${rect(156,50,88,4,"#b5ac9d")}${rect(0,54,400,10,"#565b78")}${rect(0,54,400,2,"#8b90ad")}${streetLamp(34)}${bench(66)}${sleepingCat(292)}`;
}
