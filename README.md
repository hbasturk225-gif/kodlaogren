# Kod Akademisi

Türkçe, etkileşimli bir C# ve Python öğrenme platformu. Öğrenci konu anlatımını okuyabilir, editörde kod yazıp çalıştırabilir, görev kontrolünden sonra öğrenme yolunda ilerleyebilir.

## Yerel geliştirme

Geliştirici bilgisayarında .NET 10 SDK kurulu olmalı. Python derslerini yerelde çalıştırmak için Python 3 de kurulu ve `PATH` içinde olmalı. Proje klasöründe `dotnet run` komutunu çalıştırıp terminalde gösterilen yerel adresi aç.

## Web sitesinde yayınlama

Son kullanıcıların .NET veya Python kurması gerekmez. Sunucu tarafındaki Docker imajı ASP.NET uygulamasını ve Python çalışma zamanını içerir; kullanıcılar yalnızca web sitesini açar.

Bu proje için `Dockerfile` ve `.dockerignore` hazırlandı. Docker destekleyen bir sunucuya ya da uygulama platformuna proje klasörünü gönderip Dockerfile ile dağıtım seçilebilir. Uygulama `PORT` ortam değişkenini dinler; `GET /saglik` sağlık kontrolü için kullanılabilir.

### Yerelde container olarak çalıştırma

```sh
docker build -t kod-akademisi .
docker run --rm -p 8080:10000 kod-akademisi
```

Sonra `http://localhost:8080` adresini aç.

Render için kök dizinde `render.yaml` bulunuyor. GitHub'a yüklenmiş depoyu Render'da **Blueprint** olarak bağla; Render dosyadaki Docker web servisini ve `/saglik` kontrolünü kullanır.

### Yayına açmadan önce

Kod çalıştırma servisi şu an C# ve Python kodlarını uygulama sunucusunun yetkileriyle çalıştırıyor. Bu nedenle container imajı tek başına internetteki herkesten gelen kodu güvenle yalıtmaz. Gerçek kullanıcıların erişeceği herkese açık dağıtımdan önce her çalıştırmayı ağ erişimi kapalı, CPU/bellek/zaman sınırları olan ayrı bir sandbox içinde çalıştıran bir runner kurulmalı. Şimdiki Docker yapılandırması özel demo ve dağıtım hazırlığı içindir.

## Proje yapısı

- `Program.cs`: Web sunucusu, C# kod analizi ve çalıştırma, Python süreç yönetimi ve görev kuralları.
- `wwwroot/index.html`: Ekranların yapısı.
- `wwwroot/css/site.css`: Uygulamanın görünümü ve mobil düzeni.
- `wwwroot/js/curriculum.js`: Diller, üniteler ve ders içerikleri.
- `wwwroot/js/app.js`: Ekran akışı, editör, ders kontrolü, ilerleme ve yerel kayıt.

## Yeni ders ekleme

`wwwroot/js/curriculum.js` içindeki ilgili dilin `dersler` listesine yeni bir ders nesnesi ekle. Her ders için en azından şu alanları tanımla:

- `dosyaAdi`, `kisaAd`, `baslik`
- `aciklama`, `gorev`, `baslangicKodu`
- `beklenenCikti`, `kurallar`, `ipuclar`

Yeni üniteyi başlatan ilk derste `unite` ve `uniteAciklama` alanlarını da ekle. C# ve Python görev kuralları `Program.cs` içindeki `KodKurallari` ve `KurallariDenetle` yapılarıyla birlikte çalışır.

## Öğrenci verileri

XP, tamamlanan dersler, günlük çalışma serisi, ipuçları ve ders kod taslakları tarayıcının `localStorage` alanında tutulur. Oturum açma veya sunucuya eşitleme şu an uygulamada bulunmuyor.
