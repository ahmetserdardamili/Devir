# Devir

Devir.html dosyasını Chrome veya Edge ile aç. Ağ bağlantısı ve kurulum gerekmez. Uygulama sesleri yerel olarak çalar. Ayarlar tarayıcı izin verirse aynı dosya konumu için saklanır.

## Ney ile ilk çalışma

Düyek 8/8, 100 BPM, ölçü birimi, kudüm ve 1 devir ön sayım seç. Başlatınca sekiz klikten sonra saz girer. Düm bir, tek iki, tek bir, düm iki ve tek iki zaman sürer. Bir devir 4,8 saniyedir. Dörtlük 100 BPM için tempo birimini dörtlüğe getir. TAP veya T ile tempo gir. Oklar tempoyu değiştirir. Boşluk duraklatır veya sürdürür. Başa dön düğmesi ön sayımı da yeniler.

## Kayıtlar

Freesound dinleme önizlemelerinden alınan 17 kesit mono 24 kHz WAV olarak gömüldü. Baş ve son boşluklar alındı, dip frekanslar süzüldü, seviye ve sönüm düzenlendi. Özgün WAV ana kayıtları değildir. Aynı sazın ek vuruşları ve uyarlamalarda ses seviyesi ve perde değişebilir. Bu sürümü ticari kullanma.

- CompMusic, Eren Ergen icrası, Barış Bozkurt (barisbozkurt), 23 Aralık 2011, Nîm Sofyan. [Kudüm](https://freesound.org/people/barisbozkurt/sounds/140734/), [Bendir](https://freesound.org/people/barisbozkurt/sounds/140287/), [Def](https://freesound.org/people/barisbozkurt/sounds/140555/), [Darbuka](https://freesound.org/people/barisbozkurt/sounds/140540/). [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). [Proje](https://compmusic.upf.edu/node/115)
- [Davul Left Percussion Bass Drum · McDrok_the_RhythmDoc](https://freesound.org/people/McDrok_the_RhythmDoc/sounds/538252/) ve [woodenSpoons.wav · blewis20](https://freesound.org/people/blewis20/sounds/362951/) [CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- [finger cymbals · peter_fedak](https://freesound.org/people/peter_fedak/sounds/626655/) ve [tambourine_hit_20.wav · pjcohen](https://freesound.org/people/pjcohen/sounds/382875/) [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Diğer sazlar menüsündeki 11 uyarlama yaklaşık seslerdir. Ses kaynağı düğmesi her birinin hangi örnekten türetildiğini gösterir. Klik elektroniktir.

## Araştırma ve geliştirme

- [TDV Usul](https://islamansiklopedisi.org.tr/usul--musiki), [MEB Ritim](https://ogmmateryal.eba.gov.tr/kitap/guzel-sanatlar-lisesi/muzik/9/ritim/ritim.pdf) ve [Miras-ı Saz](https://mirasisaz.com/araclar/usuller/) ölçü, zaman ve vuruş dizileri için incelendi. Kalıplar sade meşk örnekleridir. Aynı iskelet farklı mertebelerde ve hızlarda kullanılır. Velvele ve farklı meşk tavırlarını elle düzenlemek için bir özel kalıp yuvası vardır.
- [SymbTr](https://github.com/MTG/SymbTr) makam müziği notaları ve usûl çeşitliliği için incelendi. Nota dosyaları dağıtıma eklenmedi.
- [Chris Wilson](https://github.com/cwilso/metronome) ve [sen-ltd](https://github.com/sen-ltd/metronome) projelerinin ses saatine göre ileri zamanlama yaklaşımı incelendi. Devir her 25 ms'de 145 ms ileriyi planlar. Ekran ses saatini izler. Bilgisayar uykuya geçtiğinde çalışmaz.
- Kaynaklar index.html, style.css, app.js ve sesler.js. Node ile node build.cjs komutu tek dosyayı üretir. node test.cjs komutu ses başlıklarını ve simüle edilmiş zamanlamayı kontrol eder.
## Windows ve Android

Windows x64 için Devir.exe dosyasını çalıştır. Edge WebView2 çalışma zamanı gerekir. Android 8 veya daha yeni bir cihazda güncel Android System WebView ile Devir.apk dosyasını aç. Android sürümü internet erişimi istemez. Meşk sırasında uygulamayı ön planda tut. Arka plana geçtiğinde duraklar.

### Kaynaktan derleme

1. Kurulumsuz web sürümü için index.html dosyasını aç. Node.js ile `node build.cjs` ve `node test.cjs` komutlarını çalıştırarak bağımsız HTML oluştur ve testleri çalıştır.
2. Windows için PowerShell üzerinden `.\platform\windows.ps1 -Sdk "SDK_KLASORU"` çalıştır. Bu dizinde Microsoft.Web.WebView2.Core.dll ve Microsoft.Web.WebView2.WinForms.dll, runtimes\win-x64\native altında WebView2Loader.dll bulunmalı. .NET Framework derleyicisi ve WebView2 SDK 1.0.1938.49 kullanıldı.
3. Android için kullanıcı dizinindeki android-dev altında jdk17 ve sdk klasörleri, API 34 ve Build Tools 34.0.0 gerekir. PowerShell üzerinden `.\platform\android.ps1` çalıştır. İlk derleme kişisel imza oluşturur. Güncelleme için aynı imzayı koru. .private klasörünü paylaşma.

Seslerin lisansları yukarıda belirtilmiştir. Ticari olmayan kişisel meşk için hazırlanmıştır.
