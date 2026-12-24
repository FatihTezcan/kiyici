# KIYICI

Sıfır Bir dizisi üzerine Türkçe, retro piksel bilgi oyunu. Cengo ve Burak'la mahalleye iniyorsun; cevabın ne kadar nadirse silahları o kadar ağır.

**Oyna: https://fatihtezcan.github.io/kiyici/**

| Cevap | Silah |
|---|---|
| Bilindik | Bıçak |
| Az bilinen | Tabanca |
| Zor | Keleş |
| En nadir | Roket |

- 7 soru, 7 rakip, soru başına 25 saniye. Yanlış cevap yakmaz, tekrar dene.
- Normal ve Zor mod, bir de sınırsız oyun.
- Cevap veremezsen rakip Cengo'yu vurur.

## Çalıştırma

Kurulum yok, `index.html` dosyasını tarayıcıda aç.

Klasöre `muzik.mp3` koyarsan fon müziği yerine o çalar. Bu dosya `.gitignore` içinde, repoya girmez.

Dizi müziği indirilmez; [YouTube'daki videodan](https://www.youtube.com/watch?v=udDc2CjhmYE) (Alfa Beat Production), YouTube'un kendi oynatıcısıyla çalar. Bunun için oyunun bir web adresinden açılması gerekir.

## Soru eklemek

`sorular.js` içindeki `SORU` listesinin sonuna ekle, sonra kontrol et:

```
node kontrol.js
```

## Kaynaklar

- Bilgiler Türkçe Vikipedi'den: [Sıfır Bir](https://tr.wikipedia.org/wiki/S%C4%B1f%C4%B1r_Bir), [Sıfır Bir (film)](https://tr.wikipedia.org/wiki/S%C4%B1f%C4%B1r_Bir_(film)), [Cihangir Ceyhan](https://tr.wikipedia.org/wiki/Cihangir_Ceyhan). Nadirlik puanları tahminidir.
- Oyun fikri [Doksan](https://github.com/NumanMak/doksan)'dan esinlenildi; kod, çizimler ve fon müziği bu oyun için ayrıca hazırlandı.

Hayran yapımıdır, diziyle resmî bağı yoktur. Sahneler kurgudur.
