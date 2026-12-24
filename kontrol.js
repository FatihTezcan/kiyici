// Soru bankası kontrolü: node kontrol.js
const {SORU,bul}=require('./sorular.js');let hata=0,n=0;const de=(...m)=>{hata++;console.log('HATA',...m)};
const silah=p=>p<25?'bıçak':p<50?'tabanca':p<75?'keleş':'roket';
for(const q of SORU){const say={};if(q.A.length<3)de('az cevap',q.q);
  for(const o of q.A){n++;say[silah(o.p)]=(say[silah(o.p)]||0)+1;if(!(o.p>=1&&o.p<=100))de('puan',q.q,o.n);
    for(const k of [o.n,...o.k])if(bul(q,k)!==o)de('yanlış eşleşme',q.q,'|',k,'->',bul(q,k)?.n)}
  console.log(q.m,q.A.length,JSON.stringify(say),q.q)}
const bekle=(i,y,c)=>{const o=bul(SORU[i],y);if((o?.n??null)!==c)de('beklenen',c,'gelen',o?.n,'yazılan',y)};
bekle(0,'cihat','Cihat Sarsılmaz');bekle(0,'ANAFOOR','Anafor');bekle(2,'Salim',null);bekle(2,'cio',null);bekle(7,'gazapizm','Gazapizm');bekle(9,'2015',null);
console.log(`${SORU.length} soru, ${n} cevap, ${hata} hata`);process.exit(hata?1:0);
