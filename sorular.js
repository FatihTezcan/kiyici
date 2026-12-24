/* KIYICI soru bankası. Kaynak: Türkçe Vikipedi "Sıfır Bir" (dizi), "Sıfır Bir (film)" ve "Cihangir Ceyhan" maddeleri.
   KADRO satırı: karakter/takma ad | oyuncu | ilk bölüm | son bölüm | bölüm sayısı | nadirlik (1-100, elle verilen tahmin)
   Kaynakta boş olan bilgi burada da boş; o karakter ilgili soruya girmez. */
const KADRO=`Savaş|Savaş Satış|1|43|43|3
Cio/Cihangir|Cihangir Ceyhan|1|29|29|5
Özgür|Özgür Meriç|1|28|28|10
Cihat Sarsılmaz/Cihat/Cihat Abi|Onur Akbay|1|43|43|7
Gökhan|Gökhan Diğicibaşı|18|43|26|40
Anafor|Burak Şahin|1|41|41|24
Berto|Bertan Uçar|2|43|42|33
Nesih|Nesih Turunç|4|39|36|44
Tümer Adakaner/Tümer|Tümer Adakaner|7|23|17|46
Arif Adakaner/Arif|Mehmet Eren Özaltun|7|10|4|78
Cengo|Cengizhan Yurdutek|8|43|37|28
Burak|Burak Akyüz|8|43|37|35
Cabbar|Burak Şafak|1|37|37|22
Azad/Azat|Mehmet Elmas|30|43|14|20
Vedo|Vedat Karahan|1|43|43|37
Sero|Serhat Aral|8|38|31|48
Adez|Kerem Ali Yenigüner|6|16|11|72
İrfo|İrfan Ballı|18|43|26|55
Serdar|Serdar Avcılar|18|43|26|60
Abbas|İbrahim Uçar|32|37|6|76
Salim|Mehmet Avcı|26|31|6|84
Sami Ağa/Sami|Erkan Kabakçıoğlu|11|29|11|50
Sessiz Adam|Cüneyt Tarçın||29||66
Gardiyan Necip/Necip|Diren İncesu|19|33|15|38
Gardiyan Oktay/Oktay|Faruk Çopuroğlu|19|31|13|68
Gardiyan Erdal/Erdal|İlker Maho|19|||80
Gardiyan Emre/Emre|Cüneyt Özen|19|33|15|73
İsmail Emmi/İsmail|İsmail Doğan|9|30|22|52
Mecit Dayı/Mecit|Mecit Ekinci|7|22|14|56
Mahmut|Mustafa Yılmaz|19|43|25|62
Soner|Samet Oflaz|19|21|3|90
Emrullah|Emrullah Sürmeli|19|43|25|58
Salih|Salih İnci|19|43|25|57
Bilocan/Bilo|Melih Konuş/Furkan Melih Konuş|12|43|32|42
Seyfi|Murat Tatlı|7|18|12|74
Uğur|Uğur Şimşek|10|18|9|70
Arap Osman/Osman|Gökhan Aslan|7|16|10|64
Yahya|Murat Özben|19|29|11|45
Rıdvan|Pertev Darendeli|19|29|11|79
Adnan|Adnan İrtük|9|26|18|77
Yıldırım|İbrahim Uzunca|9|34|26|75
Ozi|Ferit Yanık|30|43|14|71
Zahit Ağa/Zahit|Ömer Varol|33|41|9|67
Nejat Ağa/Nejat|Atilla Ozan|33|41|9|69
Yakupcan|Yakup Şen|21|28|3|91
Cemo|Özgür Cem Tuğluk|9|29|21|65
Garip|Kenan Doğan Ciniviz|1|29|29|54
Avukat Kenan/Kenan|Kadri Beran Taşkın|2|40|39|51
Kemo|Mert Çöl|6|||86
Ufuk|Arif Kocamanoğlu||18||88
Özcan|Medeni Babat||||93
Doğan|İlter Şen|19|36|18|81
Cengiz Çetinkor/Cengiz|Ali Sancaklı|11|24|14|82
Doktor Deniz/Deniz|Mukaddes Osmanağaoğlu|11|||83
Savaş’ın babası/baba/babası|Seyfi Azrak|11|18|8|61
Savaş’ın annesi/anne/annesi|Dilan Celf|11|18|8|59
Zilan|Sezen Kayra|11|18|8|63
Zafer Ağa/Zafer|Kadir Parlak|14|18|5|85
Zeynep|Sultan Saruhan|11|17|7|80
Yüksel|Hakan Erkuran|6|28|23|78
Kürmi|Gazapizm/Anıl Acar|28|29|2|47
Kerem|Emrah Demir|31|41|11|83
Sultan|Goncagül Kandemir|30|38|9|82
Gardiyan Refik/Refik|Hasan Dağdeviren|33|40|8|89
Gardiyan Ziya/Ziya|Nevzat Hatipoğlu|33|41|9|87`.split('\n').map(s=>{const[k,o,f,l,n,p]=s.split('|');
  return{k,o,f:+f||0,l:+l||0,n:+n||0,p:+p,ad:k.split('/')[0]}});

/* m: n normal, z zor. f: kadrodan süzgeç (t:'o' ise cevap oyuncu adıdır). a: elle yazılan 'Cevap/takma ad=puan' listesi.
   Yeni soruyu sona ekle, sonra: node kontrol.js */
const adlar=(...l)=>x=>l.includes(x.ad),arasi=(k,a,b)=>x=>x[k]>=a&&x[k]<=b,bas=h=>x=>x.ad.startsWith(h);
const SORU=[
{m:'n',q:'Sıfır Bir’den bir karakter söyle',s:'Yan karakterler de sayılır',f:()=>1},
{m:'n',q:'İlk bölümde görünen bir karakter söyle',s:'1 Haziran 2016, YouTube',f:x=>x.f===1},
{m:'n',q:'Final bölümünde görünen bir karakter söyle',s:'43. bölüm, 12 Haziran 2019',f:x=>x.l===43},
{m:'n',q:'Dizideki bir gardiyanın adını söyle',s:'Cezaevi sezonlarından',f:bas('Gardiyan')},
{m:'n',q:'30 bölümden fazla oynayan bir karakter söyle',s:'Dizi toplam 43 bölüm',f:x=>x.n>30},
{m:'n',q:'Ağa, dayı ya da emmi diye anılan bir karakter söyle',s:'Büyüklere hürmet',f:x=>/ (Ağa|Dayı|Emmi)$/.test(x.ad)},
{m:'n',q:'Sıfır Bir filminden bir karakter söyle',s:'10 Ocak 2020’de vizyona giren film',a:'Savaş=4,Cihat/Cihat Sarsılmaz/Cihat Abi=8,Azad/Azat=16,Cengo=36,Burak=45,Vedo=52,Bilo/Bilocan=62,Samet=70,Emrullah=80,Salih=86'},
{m:'n',q:'Dizinin oyuncularından birini söyle',s:'Gerçek adıyla',t:'o',f:()=>1},
{m:'n',q:'Adını oyuncusundan alan bir karakter söyle',s:'Oyuncunun kısaltılmış adı da sayılır',f:adlar('Savaş','Cio','Özgür','Gökhan','Berto','Nesih','Tümer Adakaner','Cengo','Burak','Vedo','Sero','İrfo','Serdar','İsmail Emmi','Mecit Dayı','Emrullah','Salih','Uğur','Adnan','Yakupcan','Cemo')},
{m:'n',q:'Dizinin yayınlandığı bir yıl söyle',s:'İlk bölümden finale',a:'2016=20,2019=38,2017=58,2018=78'},
{m:'n',q:'Dizinin izlendiği bir platform söyle',s:'İlk iki sezon ve sonrası',a:'YouTube=18,BluTV/Blu TV=35,HBO Max/HBO/Max=78'},
{m:'n',q:'Cihangir Ceyhan’ın oynadığı bir yapım söyle',s:'Cio’yu oynayan oyuncu, dizi ya da film',a:'Sıfır Bir/01/Sıfır Bir Bir Zamanlar Adanada=4,Çukur=12,Camdaki Kız=30,Alev Alev=52,Asaf=60,Bir Zamanlar İstanbul=74,Dengeler/Dengeler Biri Olmak=82,Yusuf=93'},
{m:'n',q:'Adı C ile başlayan bir karakter söyle',s:'Lakaplar da sayılır',f:bas('C')},
{m:'n',q:'Adı S ile başlayan bir karakter söyle',s:'Sadece dizi',f:x=>/^S(?!avaş’)/.test(x.ad)},
{m:'n',q:'Adı “o” harfiyle biten bir karakter söyle',s:'Adana usulü lakap',f:x=>/o$/.test(x.ad)},
{m:'n',q:'Dizideki bir kadın karakteri söyle',s:'Akrabalığıyla da yazabilirsin',f:adlar('Zilan','Savaş’ın annesi','Zeynep','Sultan','Doktor Deniz')},
{m:'n',q:'YouTube döneminde diziye giren bir karakter söyle',s:'1. ve 2. sezon, 1-10. bölümler',f:arasi('f',1,10)},
{m:'z',q:'İlk kez 2. sezonda görünen bir karakter söyle',s:'6-10. bölümler',f:arasi('f',6,10)},
{m:'z',q:'İlk kez 3. sezonda görünen bir karakter söyle',s:'11-18. bölümler, BluTV’ye geçiş',f:arasi('f',11,18)},
{m:'z',q:'İlk kez 4. sezonda görünen bir karakter söyle',s:'19-29. bölümler, cezaevi',f:arasi('f',19,29)},
{m:'z',q:'İlk kez 5. sezonda görünen bir karakter söyle',s:'30-37. bölümler',f:arasi('f',30,37)},
{m:'z',q:'Son kez 3. sezonda görünen bir karakter söyle',s:'11-18. bölümler',f:arasi('l',11,18)},
{m:'z',q:'Son kez 29. bölümde görünen bir karakter söyle',s:'4. sezon finali, 30 Ağustos 2018',f:x=>x.l===29},
{m:'z',q:'Son kez 5. sezonda görünen bir karakter söyle',s:'30-37. bölümler',f:arasi('l',30,37)},
{m:'z',q:'10 bölümden az oynayan bir karakter söyle',s:'Az göründü, iz bıraktı',f:arasi('n',1,9)},
{m:'z',q:'Gardiyan oynayan bir oyuncu söyle',s:'Gerçek adıyla',t:'o',f:bas('Gardiyan')},
{m:'z',q:'40 bölümden fazla oynayan bir oyuncu söyle',s:'Gerçek adıyla, dizi 43 bölüm',t:'o',f:x=>x.n>40},
{m:'z',q:'Kamera arkasından bir isim söyle',s:'Yönetmen, yapımcı, müzik, görüntü',a:'Kadri Beran Taşkın=15,Doğal Deniz=48,Esat Bargun=66,Ali Yılmaz=80,Uğur Ateş=92'},
{m:'z',q:'Adı Burak olan bir oyuncu söyle',s:'Soyadıyla birlikte',t:'o',f:x=>x.o.startsWith('Burak ')},
{m:'z',q:'Filmde de oynayan bir oyuncu söyle',s:'Sıfır Bir, 2020 · gerçek adıyla',a:'Savaş Satış=5,Onur Akbay=14,Mehmet Elmas=34,Cengizhan Yurdutek=46,Burak Akyüz=54,Vedat Karahan=63,Hakan Aydın=72,Melih Konuş/Furkan Melih Konuş=78,Emrullah Sürmeli=86,Salih İnci=91'},
{m:'z',q:'Adı A ile başlayan bir karakter söyle',s:'Unvan ve lakap dahil',f:bas('A')},
{m:'z',q:'Diziye ilk bölümden giren bir oyuncu söyle',s:'Gerçek adıyla',t:'o',f:x=>x.f===1},
{m:'z',q:'4. sezonda girip finale kadar kalan bir karakter söyle',s:'19-29. bölümde geldi, 43’te hâlâ oradaydı',f:x=>x.f>=19&&x.f<=29&&x.l===43}
];

/* ---------- HAZIRLIK VE EŞLEŞTİRME ---------- */
const norm=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’‘.]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const HEPSI={k:new Set(KADRO.flatMap(x=>x.k.split('/').map(norm))),o:new Set(KADRO.flatMap(x=>x.o.split('/').map(norm)))};
SORU.forEach((q,i)=>{q.id=i;
  if(q.a)q.A=q.a.split(',').map(s=>{const[k,p]=s.split('='),a=k.split('/');return{n:a[0],k:a.map(norm),p:+p}});
  else{ // süzülen kadroyu nadirliğe göre diz, puanı soru içinde yay ki her silaha şans çıksın
    const l=KADRO.filter(q.f).sort((a,b)=>a.p-b.p),son=Math.max(1,l.length-1);
    q.A=l.map((x,j)=>{const a=(q.t==='o'?x.o:x.k).split('/');return{n:a[0],k:a.map(norm),p:Math.round(.4*x.p+.6*(5+90*j/son))}})}
  if(q.t==='o'||/oyuncu|isim/.test(q.q)){ // soruda tekse ad ya da soyad tek başına yeter
    const say={};for(const o of q.A)for(const w of new Set(o.k.join(' ').split(' ')))(say[w]??=[]).push(o);
    for(const w in say)if(say[w].length===1&&w.length>2&&!say[w][0].k.includes(w))say[w][0].k.push(w)}
  q.A.sort((a,b)=>a.p-b.p)});
function uzaklik(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function bul(q,yazi){const s=norm(yazi);if(!s)return null;const d=s.replace(/ /g,'');
  for(const o of q.A)if(o.k.some(k=>k.replace(/ /g,'')===d))return o;
  if(HEPSI.k.has(s)||HEPSI.o.has(s)||/^\d+$/.test(s))return null; // başka birinin doğru yazılmış adı, yazım hatası sayılmaz
  let iyi=null,en=9,esit=false;
  for(const o of q.A)for(const k of o.k){const L=Math.min(k.length,s.length),izin=L>10?2:L>4?1:0;if(!izin)continue;
    const u=uzaklik(s,k);if(u>izin)continue;if(u<en){en=u;iyi=o;esit=false}else if(u===en&&o!==iyi)esit=true}
  return esit?null:iyi}
if(typeof module!=='undefined')module.exports={SORU,KADRO,bul,norm};
