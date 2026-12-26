// Bölüm verisi. Daireler soldan sağa, üst kattan alta: 0 1 / 2 3 / 4 5 / 6 7.
// Merdivenin iki yanı ve alt alta daireler komşudur, çapraz değildir.
const NAMES={riza:"Rıza",bebek:"Bebek",nermin:"Nermin",ece:"Ece",mert:"Mert",selin:"Selin",kemal:"Kemal",hasan:"Hasan",can:"Can",ayten:"Ayten"};
const near=(x,y)=>(x>>1===y>>1&&x!==y)||Math.abs(x-y)===2;

// R(kimler, koşul, kartta yazan istek, kavgada söylenen söz, ses)
const R=(who,ok,text,quote,snd="grr",extra={})=>({who,ok,text,quote,snd,...extra});
const apart=(a,b,text,quote,snd,extra)=>R([a,b],at=>!near(at[a],at[b]),text,quote,snd,extra);
const next=(a,b,text,quote,snd)=>R([a,b],at=>near(at[a],at[b]),text,quote,snd);
const floor=(a,list,text,quote,snd)=>R([a],at=>list.includes(at[a]),text,quote,snd);
const below=(a,b,text,quote,snd)=>R([a,b],at=>at[a]===at[b]+2,text,quote,snd);

const baby=apart("riza","bebek","Davulcuyla komşu olamaz","Gece üçte davul mu olur?!","drum");
const DRUM="Geceleri davul çalışırım. Haberiniz olsun.",CRY="Bebek uyusun yeter. Davulcuyla komşu olmayız!";

const levels=[
 {teaser:"İlk kiracılar",tenants:["riza","bebek","nermin","ece"],free:true,
  say:{riza:"Bana her daire olur.",bebek:"Bize her daire olur.",nermin:"Dizlerim ağrıyor evladım, alt kat olsun.",ece:"Yıldızları izliyorum, üst kat şart."},
  rules:[
   floor("nermin",[2,3],"Alt kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"Üst kat istiyor","Buradan yıldız değil, çöp kutusu görünüyor!")],
  events:[]},

 {teaser:"Gürültülü davulcu ve uykucu bebek",tenants:["riza","bebek","nermin","ece"],free:true,
  intro:"Yeni: komşuluk! Yan yana ve alt alta komşudur, çapraz değil.",
  say:{riza:DRUM,bebek:CRY,nermin:"Dizlerim ağrıyor evladım, alt kat olsun.",ece:"Yıldızları izliyorum, üst kat şart."},
  rules:[baby,
   floor("nermin",[2,3],"Alt kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"Üst kat istiyor","Buradan yıldız değil, çöp kutusu görünüyor!")],
  events:[]},

 {teaser:"İlk sürpriz olay",tenants:["riza","bebek","nermin","ece"],free:true,
  intro:"Yeni: sürpriz olaylar! Zilden sonra istekler değişebilir.",
  say:{riza:DRUM,bebek:CRY,nermin:"Dizlerim ağrıyor evladım, alt kat olsun.",ece:"Yıldızları izliyorum, üst kat şart."},
  rules:[baby,
   floor("nermin",[2,3],"Alt kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"Üst kat istiyor","Buradan yıldız değil, çöp kutusu görünüyor!")],
  events:[{title:"💧 Üst kattan su akıyor! Ece alta insin. Asansör de tamir oldu.",drop:[1,2],
   add:[floor("ece",[2,3],"Alt kata insin","Tavanım hâlâ damlıyor!","drip"),
        floor("nermin",[0,1],"Üst kata çıkmak istiyor","Asansör çalışıyor, ben hâlâ aşağıdayım!")]}]},

 {teaser:"Güneş sever bir kedi ve 3 can",intro:"Artık 3 canın var. Her kavga bir can götürür.",tenants:["riza","bebek","nermin","mert"],
  say:{riza:DRUM,bebek:CRY,nermin:"Alt kat olsun evladım.",mert:"Pamuk güneşi sever, sol daire."},
  rules:[baby,
   floor("nermin",[2,3],"Alt kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("mert",[0,2],"Sol daire istiyor","Pamuk güneşsiz kaldı!","meow")],
  events:[]},

 {teaser:"Altı daireli büyük bina",intro:"Yeni: büyük bina! 6 daire, ama az istek.",tenants:["riza","bebek","nermin","ece","mert","selin"],
  say:{riza:"Bana her daire olur.",bebek:"Bize her daire olur.",nermin:"Zemin kat olsun evladım.",ece:"En üst kat istiyorum!",mert:"Bana her kat olur.",selin:"Kedi tüyüne alerjim var."},
  rules:[
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze")],
  events:[]},

 {teaser:"Daha çok istek",intro:"Büyük binada bu kez dört istek var.",tenants:["riza","bebek","nermin","ece","mert","selin"],
  say:{riza:DRUM,bebek:CRY,nermin:"Zemin kat olsun evladım.",ece:"En üst kat istiyorum!",mert:"Bana her kat olur. Pamuk da uslu.",selin:"Kedi tüyüne alerjim var."},
  rules:[baby,
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze")],
  events:[]},

 {teaser:"Mangalcı Kemal ve tavlacı Hasan",intro:"Yeni komşular: Kemal ve Hasan Amca.",tenants:["riza","bebek","nermin","ece","kemal","hasan"],
  say:{riza:DRUM,bebek:CRY,nermin:"Zemin kat olsun evladım.",ece:"Bana her daire olur.",kemal:"Balkonda mangal yakacağım. En üst kat.",hasan:"Nermin Hanım'ın komşusu olayım."},
  rules:[baby,
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   next("hasan","nermin","Nermin'in komşusu olmak istiyor","Tavlayı kiminle oynayacağım?"),
   floor("kemal",[0,1],"Mangal için en üst kat","Mangalı nerede yakacağım?")],
  events:[{title:"🔥 Çatıda mangal yasaklandı! Kemal orta kata insin.",drop:[3],
   add:[floor("kemal",[2,3],"Orta kata insin","Çatı yasak demediler mi?")]}]},

 {teaser:"Birinin sakladığı bir sır",intro:"Yeni: gizli dert! Herkes derdini söylemiyor.",tenants:["kemal","nermin","ece","mert"],
  secret:{id:"kemal",say:"Şey... benim bir köpeğim var. Kediyi görünce havlar.",reveal:"🐶 Gizli dert ortaya çıktı: Kemal'in köpeği var!",lucky:"Meğer Kemal'in köpeği varmış. Şansın yaver gitti! 🐶",mark:"🐶"},
  say:{kemal:"Merhaba komşular! Benim bir isteğim yok.",nermin:"Alt kat olsun evladım.",ece:"Üst kat istiyorum!",mert:"Bana her daire olur."},
  rules:[
   floor("nermin",[2,3],"Alt kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"Üst kat istiyor","Buradan yıldız görünmüyor!"),
   apart("kemal","mert","Köpeği kediden uzak olsun","Hav! Miyaaav!","bark",{secret:true})],
  events:[]},

 {teaser:"Sır büyük binada",tenants:["kemal","bebek","nermin","ece","mert","selin"],
  secret:{id:"kemal",say:"Şey... benim bir köpeğim var. Bebeğe ve kediye havlar.",reveal:"🐶 Gizli dert ortaya çıktı: Kemal'in köpeği var!",lucky:"Meğer Kemal'in köpeği varmış. Şansın yaver gitti! 🐶",mark:"🐶"},
  say:{kemal:"Merhaba komşular! Benim bir isteğim yok.",bebek:"Nermin Teyze bize yardım ediyor, komşumuz olsun.",nermin:"Zemin kat olsun evladım.",ece:"En üst kat istiyorum!",mert:"Pamuk giriş katından kaçıyor.",selin:"Kedi alerjim var."},
  rules:[
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   floor("mert",[0,1,2,3],"Zemin kat istemiyor","Pamuk yine sokağa kaçtı!","meow"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze"),
   next("bebek","nermin","Nermin'in komşusu olmalı","Teyzem nerede?","cry"),
   apart("kemal","bebek","Köpeği bebekten uzak olsun","Hav hav! Bebek uyandı!","bark",{secret:true}),
   apart("kemal","mert","Köpeği kediden uzak olsun","Hav! Miyaaav!","bark",{secret:true})],
  events:[{title:"🛗 Asansör tamir oldu! Nermin Teyze orta kata çıkmak istiyor.",drop:[0],
   add:[floor("nermin",[2,3],"Orta kata çıkmak istiyor","Orta kat demiştim evladım.")]}]},

 {teaser:"Toplu çocuk Can ve titiz Ayten",intro:"Yeni komşular: Can ve Ayten.",tenants:["riza","bebek","nermin","ece","can","ayten"],
  say:{riza:DRUM,bebek:CRY,nermin:"Orta kat olsun evladım.",ece:"Ayten Abla'nın komşusu olayım.",can:"Top sektireceğim, zemin kat!",ayten:"Titizim, davulcuyla komşu olmam."},
  rules:[baby,
   floor("can",[4,5],"Zemin kat istiyor","Topum nerede sekecek?!"),
   floor("nermin",[2,3],"Orta kat istiyor","Ben orta kat demiştim!"),
   next("ece","ayten","Ayten'in komşusu olmak istiyor","Çayım kaldı!"),
   apart("riza","ayten","Ayten'le komşu olamaz","Davuluma toz bezi değmesin!","drum")],
  events:[{title:"🛗 Asansör çalışıyor! Nermin Teyze en üst kata çıkmak istiyor.",drop:[2],
   add:[floor("nermin",[0,1],"En üst kata çıkmak istiyor","Asansör bozulmadan çıkayım dedim!")]}]},

 {teaser:"Taşıma hakkı: düşünmeden taşıma!",intro:"Yeni: olay gelince taşıma hakkın sayılı.",tenants:["riza","bebek","nermin","ece","kemal","hasan"],limited:true,
  say:{riza:DRUM,bebek:CRY,nermin:"Zemin kat olsun evladım.",ece:"Sol taraftan yıldızlar görünüyor.",kemal:"Balkonda mangal yakacağım.",hasan:"Nermin Hanım'ın komşusu olayım."},
  rules:[baby,
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   next("hasan","nermin","Nermin'in komşusu olmak istiyor","Tavlayı kiminle oynayacağım?"),
   floor("kemal",[0,1],"Mangal için en üst kat","Mangalı nerede yakacağım?"),
   floor("ece",[0,2,4],"Sol daire istiyor","Yıldızlar nerede?")],
  events:[
   {title:"🛗 Asansör tamir oldu! Nermin yukarı, mangalcı zemine.",drop:[1,3],
    add:[floor("nermin",[0,1],"En üst kata çıkmak istiyor","Manzaram nerede evladım?"),
         floor("kemal",[4,5],"Mangal artık zemin katta","Mangal yukarıda yasaklandı!")]},
   {title:"💧 Sol taraftaki borular patladı! Ece sağa geçsin.",drop:[4],
    add:[floor("ece",[1,3,5],"Sağ daireye geçsin","Ayaklarım suyun içinde!","drip")]}]},

 {teaser:"İki sürpriz art arda",intro:"Hazır mısın? İki sürpriz olay art arda.",tenants:["riza","bebek","nermin","ece","mert","selin"],
  say:{riza:DRUM,bebek:CRY,nermin:"Üç kat merdiven mi? Zemin kat olsun evladım.",ece:"En üst kat! Ritim ders çalıştırıyor, davulcu tam altıma gelsin.",mert:"Pamuk giriş katından sokağa kaçıyor.",selin:"Kedi tüyüne alerjim var."},
  rules:[baby,
   floor("nermin",[4,5],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   below("riza","ece","Davulcu, Ece'nin tam altında olsun","Ritmim nerede? Ders çalışamıyorum!","drum"),
   floor("mert",[0,1,2,3],"Zemin kat istemiyor","Pamuk yine sokağa kaçtı!","meow"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze")],
  events:[
   {title:"💧 En üst katın tavanı akıyor! Ece orta kata insin.",drop:[2],
    add:[floor("ece",[2,3],"Orta kata insin","Kitaplarım sırılsıklam!","drip")]},
   {title:"🛗 Asansör tamir edildi! Nermin Teyze manzara istiyor.",drop:[1],
    add:[floor("nermin",[0,1],"En üst kata çıkmak istiyor","Manzaram nerede evladım?")]}]},

 {teaser:"Sekiz daireli dev site",intro:"Yeni: 8 daireli site. İstek az, yer çok.",tenants:["riza","bebek","nermin","ece","mert","selin","can","ayten"],
  say:{riza:"Bana her daire olur.",bebek:"Bize her daire olur.",nermin:"Zemin kat olsun evladım.",ece:"En üst kat istiyorum!",mert:"Bana her kat olur.",selin:"Kedi tüyüne alerjim var.",can:"Top sektireceğim, zemin kat!",ayten:"Bana her daire olur."},
  rules:[
   floor("nermin",[6,7],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   floor("can",[6,7],"Zemin kat istiyor","Topum nerede sekecek?!"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze")],
  events:[]},

 {teaser:"Sitede herkesin bir derdi var",tenants:["can","ayten","nermin","ece","bebek","riza","kemal","hasan"],
  say:{can:"Top sektireceğim! Altımda kimse olmasın diye zemin kat.",ayten:"Camlarım yeni silindi. Mangalın tam altında oturmam.",nermin:"Zeminin bir üstü olsun evladım.",ece:"Ayten Abla'nın komşusu olayım, sınavda çay yapar.",bebek:CRY+" Top sesi de istemeyiz.",riza:"Ayten Hanım çok titiz, komşusu olmayayım.",kemal:"Balkonda mangal yakacağım. En üst kat.",hasan:"Nermin Hanım'ın komşusu olayım."},
  rules:[floor("can",[6,7],"Zemin kat istiyor","Topum nerede sekecek?!"),
   floor("nermin",[4,5],"Zeminin bir üstünü istiyor","Manzaram da yok, dizim de ağrıyor!"),
   next("hasan","nermin","Nermin'in komşusu olmak istiyor","Tavlayı kiminle oynayacağım?"),
   baby,
   floor("kemal",[0,1],"Mangal için en üst kat","Mangalı nerede yakacağım?"),
   R(["ayten","kemal"],at=>at.ayten!==at.kemal+2,"Mangalcının tam altında oturmaz","Camlarım is oldu!","sneeze"),
   next("ece","ayten","Ayten'in komşusu olmak istiyor","Çayım kaldı!"),
   apart("can","bebek","Can'la komşu olamaz","Güm! Güm! Bebek uyandı!","cry"),
   apart("riza","ayten","Ayten'le komşu olamaz","Davuluma toz bezi değmesin!","drum")],
  events:[
   {title:"🛗 Asansör çalışıyor! Nermin Teyze en üst kata çıkmak istiyor.",drop:[1],
    add:[floor("nermin",[0,1],"En üst kata çıkmak istiyor","Asansör bozulmadan çıkayım dedim!")]},
   {title:"⚽ Can cam kırdı! Annesi onu bahçeden uzağa, bir kat yukarı alıyor.",drop:[0],
    add:[floor("can",[4,5],"Zeminin bir üstüne çıksın","Bir cam daha gitti!")]}]},

 {teaser:"Final: en zor apartman",intro:"Final! En zor apartman.",tenants:["riza","bebek","nermin","ece","mert","selin","kemal","hasan"],
  say:{riza:DRUM,bebek:CRY,nermin:"Zemin kat olsun evladım.",ece:"En üst kat! Davulcu tam altıma gelsin.",mert:"Pamuk ne zemini sever ne en üstü.",selin:"Kedi tüyü de mangal dumanı da dokunur.",kemal:"Balkonda mangal yakacağım. En üst kat şart.",hasan:"Nermin Hanım'la tavla oynarız."},
  rules:[baby,
   floor("nermin",[6,7],"Zemin kat istiyor","Ben bu merdiveni nasıl çıkayım?"),
   next("hasan","nermin","Nermin'in komşusu olmak istiyor","Tavlayı kiminle oynayacağım?"),
   floor("ece",[0,1],"En üst kat istiyor","Ben en üst kat demiştim!"),
   below("riza","ece","Davulcu, Ece'nin tam altında olsun","Ritmim nerede?","drum"),
   floor("kemal",[0,1],"Mangal için en üst kat","Mangalı nerede yakacağım?"),
   floor("mert",[2,3,4,5],"Orta katlarda olsun","Pamuk huysuzlandı!","meow"),
   apart("selin","kemal","Mangalcıyla komşu olamaz","Öhö öhö, her yer duman!","sneeze"),
   apart("selin","mert","Kediliyle komşu olamaz","HAPŞUUU!","sneeze")],
  events:[
   {title:"💧 En üst kat akıyor! Ece 3. kata insin.",drop:[3],
    add:[floor("ece",[2,3],"3. kata insin","Kitaplarım sırılsıklam!","drip")]},
   {title:"🛗 Asansör tamir edildi! Nermin Teyze en üst kata.",drop:[1],
    add:[floor("nermin",[0,1],"En üst kata çıkmak istiyor","Manzaram nerede evladım?")]}]}
];
