// Vektör portreler: her karakter aynı yüz iskeletinden, kendi saçı, kıyafeti ve eşyasıyla çizilir.
let portraitNo=0;
const LOOKS={
  riza:{skin:["#e2ae88","#b97c58"],hair:"#2a1d18",shirt:["#3f4a5c","#232a36"],iris:"#4a2f1d",male:true},
  bebek:{skin:["#f8d3bd","#e3a58c"],hair:"#a9764a",shirt:["#8fc6e8","#5a98c4"],iris:"#3d5a78",baby:true},
  nermin:{skin:["#ecc3a4","#c8957a"],hair:"#c9c7c4",shirt:["#8a4f6d","#5c3048"],iris:"#4f4035",old:true},
  ece:{skin:["#eec0a0","#c78d6c"],hair:"#4a2a1a",shirt:["#3f7d6e","#245247"],iris:"#3b2a1e"},
  mert:{skin:["#d9a37c","#ab7150"],hair:"#3b2a1f",shirt:["#c9772e","#8f4f17"],iris:"#35251a",male:true},
  kemal:{skin:["#dda279","#b06f49"],hair:"#3a2a22",shirt:["#f4f1ea","#cfc8ba"],iris:"#3a2718",male:true},
  hasan:{skin:["#e5b594","#bb8566"],hair:"#d8d5d0",shirt:["#5d6b4a","#3a4530"],iris:"#4a4038",male:true,old:true},
  can:{skin:["#efc09c","#c98a66"],hair:"#3a2618",shirt:["#d8453c","#97261f"],iris:"#3a2718",male:true,kid:true},
  ayten:{skin:["#eab997","#c28a6a"],hair:"#2e2422",shirt:["#d9a441","#a2721d"],iris:"#3b2a1e"},
  selin:{skin:["#f3c9ac","#cf9577"],hair:"#8a3f22",shirt:["#e4e0ea","#b4adc2"],iris:"#4d6b4a"}
};
function portrait(id,angry){
  const L=LOOKS[id],n=++portraitNo,s=`url(#s${n})`,c=`url(#c${n})`,h=L.hair;
  const head=L.baby?"M50 24C71 24 79 40 78 57C77 76 64 87 50 87C36 87 23 76 22 57C21 40 29 24 50 24Z"
    :L.male?"M50 20C68 20 74 33 74 50C74 70 64 86 50 86C36 86 26 70 26 50C26 33 32 20 50 20Z"
    :"M50 21C67 21 73 34 73 50C73 68 61 85 50 85C39 85 27 68 27 50C27 34 33 21 50 21Z";
  const back={
    ece:`<path d="M50 12C24 12 19 34 20 58C21 80 14 96 16 106L40 100L60 100L84 106C86 96 79 80 80 58C81 34 76 12 50 12Z" fill="${h}"/>`,
    selin:`<path d="M50 12C27 12 20 32 21 54C22 70 18 80 24 86C34 90 66 90 76 86C82 80 78 70 79 54C80 32 73 12 50 12Z" fill="${h}"/>`,
    nermin:`<circle cx="50" cy="17" r="13" fill="${h}"/><path d="M40 14q10 7 20 0" stroke="#9d9a96" fill="none"/>`
  }[id]||"";
  const front={
    riza:`<path d="M25 47C20 24 34 10 51 11C70 10 81 25 75 47C73 36 69 30 63 28C54 33 40 33 33 29C29 33 27 39 25 47Z" fill="${h}"/><g fill="${h}"><circle cx="30" cy="24" r="6"/><circle cx="39" cy="16" r="7"/><circle cx="51" cy="13" r="7"/><circle cx="63" cy="16" r="7"/><circle cx="71" cy="25" r="6"/></g>`,
    bebek:`<path d="M46 26C44 16 56 14 57 20C55 18 51 19 53 25" stroke="${h}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 31q16-10 32 0" stroke="${h}" stroke-width="2" fill="none" opacity=".6"/>`,
    nermin:`<path d="M26 48C23 27 35 17 50 18C66 17 77 27 74 48C69 35 61 29 50 27C39 29 31 35 26 48Z" fill="${h}"/><path d="M50 19C40 22 32 30 29 39M50 19C61 22 68 30 71 39" stroke="#e8e6e3" stroke-width="1.2" fill="none"/>`,
    ece:`<path d="M25 52C22 25 36 14 52 15C68 15 79 29 75 52C72 41 68 34 62 30C52 40 36 40 29 40C27 43 26 47 25 52Z" fill="${h}"/>`,
    mert:`<path d="M26 44C23 22 37 12 53 13C70 13 78 27 74 44C72 34 68 29 64 28C52 30 42 26 36 22C32 28 28 33 26 44Z" fill="${h}"/><path d="M36 22C44 14 60 15 68 24" stroke="#5a4232" stroke-width="2" fill="none"/>`,
    selin:`<path d="M26 54C22 28 34 15 50 16C68 15 79 28 74 54C72 40 67 31 56 25C50 35 36 39 29 41C27 45 26 49 26 54Z" fill="${h}"/>`
    ,kemal:`<path d="M27 40C27 36 29 33 32 31L68 31C71 33 73 36 73 40Q50 32 27 40Z" fill="${h}"/><path d="M30 32C18 28 20 8 36 10C40 -1 60 -1 64 10C80 8 82 28 70 32Z" fill="#fff" stroke="#cfc8ba"/><path d="M30 28h40v7H30z" fill="#fff" stroke="#cfc8ba"/>`,
    hasan:`<path d="M26 52C22 36 28 28 33 26C30 34 30 42 29 48ZM74 52C78 36 72 28 67 26C70 34 70 42 71 48Z" fill="${h}"/><path d="M40 27q10-3 20 0" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>`
    ,can:`<path d="M26 45C24 26 36 17 50 18C65 17 77 27 74 45C66 36 34 36 26 45Z" fill="${h}"/><path d="M27 33C28 10 72 10 73 33Q50 26 27 33Z" fill="#2f5fb3"/><path d="M50 30q24-4 34 6q-20 2-34-1z" fill="#24498c"/><circle cx="50" cy="14" r="3" fill="#24498c"/>`,
    ayten:`<circle cx="50" cy="15" r="10" fill="${h}"/><path d="M25 50C21 27 34 16 50 17C66 16 79 27 75 50C70 34 62 29 50 28C38 29 30 35 25 50Z" fill="${h}"/><path d="M27 36Q50 16 73 36L71 40Q50 25 29 40Z" fill="#2f8f8a"/>`
  }[id];
  const beard=id==="riza"?`<path d="M27 56C28 76 38 90 50 90C62 90 72 76 73 56C68 66 62 68 57 68C54 66 46 66 43 68C38 68 32 66 27 56Z" fill="${h}" opacity=".93"/>`:"";
  const stubble=id==="mert"?`<path d="M31 64C35 79 42 85 50 85C58 85 65 79 69 64C62 74 38 74 31 64Z" fill="${h}" opacity=".18"/>`:"";
  const eyeY=L.baby?55:50,rx=L.baby?5.6:4.8,ry=L.baby?4.4:2.9;
  const eye=x=>`<ellipse cx="${x}" cy="${eyeY}" rx="${rx}" ry="${ry}" fill="#fbf6f2"/><circle cx="${x}" cy="${eyeY}" r="${L.baby?3.6:2.6}" fill="${L.iris}"/><circle cx="${x}" cy="${eyeY}" r="1.2" fill="#120b08"/><circle cx="${x+1}" cy="${eyeY-1}" r=".7" fill="#fff"/><path d="M${x-rx-.6} ${eyeY}Q${x} ${eyeY-ry-2.4} ${x+rx+.6} ${eyeY-.3}" stroke="#4a2c20" stroke-width="${L.male?1.1:1.5}" fill="none" stroke-linecap="round"/>`;
  const by=eyeY-(L.baby?10:7.5),brow=L.old?"#9d9a96":h,bw=L.male?2.6:1.6,d=angry?4:0;
  const brows=`<path d="M33 ${by}Q39 ${by-3} 45 ${by-.5+d}M55 ${by-.5+d}Q61 ${by-3} 67 ${by}" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round" opacity="${L.baby?.55:1}"/>`;
  const nose=L.baby?`<path d="M47 66q3 2.5 6 0" stroke="#c9826a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
    :`<path d="M51.5 50C52 57 55 61 55 63.5C53 66 47 66 45 63.5" stroke="${L.skin[1]}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  const my=L.baby?75:73;
  const mouth=angry?`<path d="M42 ${my-2}Q50 ${my-6} 58 ${my-2}Q55 ${my+7} 50 ${my+7}Q45 ${my+7} 42 ${my-2}Z" fill="#6b2a2a"/><path d="M45 ${my-3}q5-2 10 0" stroke="#fff" stroke-width="1.6" fill="none"/>`
    :`<path d="M42 ${my}Q47 ${my-2.5} 50 ${my-1}Q53 ${my-2.5} 58 ${my}Q50 ${my+6} 42 ${my}Z" fill="${L.male?"#a5594c":"#bd5d5f"}"/><path d="M42 ${my}Q50 ${my+2} 58 ${my}" stroke="#7a3433" stroke-width=".9" fill="none"/>`;
  const mustache=id==="kemal"||id==="hasan"?`<path d="M34 73C39 65 47 66 50 69C53 66 61 65 66 73C59 70 54 72 50 71C46 72 41 70 34 73Z" fill="${h}"/>`:id==="riza"?`<path d="M38 72C42 66 47 67 50 69C53 67 58 66 62 72C56 70 53 71 50 71C47 71 44 70 38 72Z" fill="${h}"/>`:"";
  const extra={
    bebek:`<circle cx="30" cy="68" r="7" fill="#ef7f86" opacity=".35"/><circle cx="70" cy="68" r="7" fill="#ef7f86" opacity=".35"/>`,
    nermin:`<path d="M33 60q3 2 7 1M60 61q4 1 7-1M39 67q-2 4-1 8M61 67q2 4 1 8M40 34q10-2 20 0" stroke="#b47f66" stroke-width=".8" fill="none"/><g stroke="#7a5b33" stroke-width="1.4" fill="#fff" fill-opacity=".12"><circle cx="39" cy="51" r="8.5"/><circle cx="61" cy="51" r="8.5"/><path d="M47.5 50q2.5-2 5 0M30.5 50L26 47M69.5 50L74 47"/></g>`,
    hasan:`<path d="M39 34q11-3 22 0M40 39q10-2 20 0M31 58q3 3 8 2M61 60q5 1 8-2" stroke="#a06f55" stroke-width=".8" fill="none"/>`,
    selin:`<ellipse cx="50" cy="63" rx="5" ry="3.5" fill="#e0605f" opacity=".45"/>`,
    ece:`<circle cx="26" cy="62" r="1.8" fill="#f0c552"/><circle cx="74" cy="62" r="1.8" fill="#f0c552"/>`
  }[id]||"";
  const prop={
    riza:`<g transform="translate(66 92)"><path d="M0 4v14q14 8 28 0V4" fill="#b8432f"/><path d="M0 4l7 16 7-14 7 14 7-16" stroke="#f7d774" stroke-width="1.2" fill="none"/><ellipse cx="14" cy="4" rx="14" ry="5" fill="#f1e6d2" stroke="#7d4332"/></g>`,
    bebek:`<g transform="translate(50 80)"><ellipse rx="10" ry="6" fill="#f7d774"/><circle cy="3" r="5" fill="none" stroke="#e6a93a" stroke-width="2.5"/></g>`,
    nermin:`<path d="M84 120V92q0-8 8-6" stroke="#6b4326" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    ece:`<g transform="translate(66 106) rotate(-32)"><rect width="30" height="9" rx="2" fill="#3b4256"/><rect x="24" y="-1.5" width="8" height="12" rx="1.5" fill="#c9a24a"/></g>`,
    mert:`<g transform="translate(78 98)" fill="#eeeae4"><ellipse cy="14" rx="14" ry="11"/><circle r="10"/><path d="M-9-4l-1-10 8 5zM9-4l1-10-8 5z"/><g fill="#3a5f3a"><circle cx="-3.5" cy="-1" r="1.6"/><circle cx="3.5" cy="-1" r="1.6"/></g><path d="M-2 3h4l-2 2z" fill="#d9838a"/></g>`,
    kemal:`<g transform="translate(76 92) rotate(18)"><path d="M0 12v18" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/><rect x="-7" y="-6" width="14" height="18" rx="3" fill="#aeb6c2"/><path d="M-3-2v10M3-2v10" stroke="#6b7482" stroke-width="1.5"/></g>`,
    hasan:`<g transform="translate(70 98) rotate(-12)"><rect width="16" height="16" rx="3" fill="#fbf6ea" stroke="#8a7a5c"/><g fill="#222"><circle cx="4" cy="4" r="1.6"/><circle cx="8" cy="8" r="1.6"/><circle cx="12" cy="12" r="1.6"/></g></g>`,
    can:`<g transform="translate(78 104)"><circle r="13" fill="#fff" stroke="#333"/><path d="M0-5l5 4-2 6h-6l-2-6zM0-13v8M5-1l8-3M3 5l5 7M-3 5l-5 7M-5-1l-8-3" fill="#222" stroke="#222"/></g>`,
    ayten:`<g transform="translate(68 92)"><rect x="4" y="10" width="15" height="24" rx="3" fill="#6db7e8"/><rect x="7" y="4" width="8" height="7" fill="#e8e8ee"/><path d="M5 0h14v6H11l-6 3z" fill="#d8453c"/></g>`,
    selin:`<path d="M64 104l18-8 10 14-17 9z" fill="#fff" stroke="#c9c4d4"/>`
  }[id];
  return `<svg class="portrait" viewBox="0 0 100 120" aria-hidden="true">
  <defs><radialGradient id="s${n}" cx=".42" cy=".38" r=".72"><stop offset=".45" stop-color="${L.skin[0]}"/><stop offset="1" stop-color="${L.skin[1]}"/></radialGradient>
  <linearGradient id="c${n}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${L.shirt[0]}"/><stop offset="1" stop-color="${L.shirt[1]}"/></linearGradient></defs>
  ${back}
  <path d="M10 120C12 99 27 92 40 89L60 89C73 92 88 99 90 120Z" fill="${c}"/>
  <path d="M41 74h18v17q-9 8-18 0z" fill="${L.skin[1]}"/><path d="M40 89q10 11 20 0" stroke="${L.shirt[1]}" stroke-width="3" fill="none"/>
  <ellipse cx="${L.baby?22:26.5}" cy="${eyeY+5}" rx="4.5" ry="7" fill="${L.skin[1]}"/><ellipse cx="${L.baby?78:73.5}" cy="${eyeY+5}" rx="4.5" ry="7" fill="${L.skin[1]}"/>
  <path d="${head}" fill="${s}"/>
  ${stubble}${beard}${eye(39)}${eye(61)}${brows}${nose}${mouth}${mustache}${extra}${front}${prop}</svg>`;
}
