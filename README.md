# Kod Akademisi

Türkçe, etkileşimli bir C# ve Python öğrenme platformu. Öğrenci konu anlatımını okuyabilir, editörde kod yazıp çalıştırabilir, görev kontrolünden sonra öğrenme yolunda ilerleyebilir.

## Yerel geliştirme

Geliştirici bilgisayarında .NET 10 SDK kurulu olmalı. Python derslerini yerelde çalıştırmak için Python 3 de kurulu ve `PATH` içinde olmalı. Proje klasöründe `dotnet run` komutunu çalıştırıp terminalde gösterilen yerel adresi aç.

## Web sitesinde yayınlama

Son kullanıcıların .NET veya Python kurması gerekmez. Web uygulaması Render'da çalışır; ders kodları her istek için açılan, ağ erişimi kapalı ve kısa süreli Render Sandbox içinde yürütülür.

Bu proje için `Dockerfile` ve `.dockerignore` hazırlandı. Docker destekleyen bir sunucuya ya da uygulama platformuna proje klasörünü gönderip Dockerfile ile dağıtım seçilebilir. Uygulama `PORT` ortam değişkenini dinler; `GET /saglik` sağlık kontrolü için kullanılabilir.

### Yerelde container olarak çalıştırma

```sh
docker build -t kod-akademisi .
docker run --rm -p 8080:10000 kod-akademisi
```

Sonra `http://localhost:8080` adresini aç.

Render için kök dizinde `render.yaml` bulunuyor. GitHub deposunu Render'da **Blueprint** olarak bağla; servisin ilk dağıtımında `CODE_RUNNER_MODE=disabled` kalır.

### Render Sandbox kurulumu

1. Render'da bir **Sandbox Group** oluştur.
2. Bu depodaki `Publish isolated code runner` GitHub Action'ını çalıştır. İş akışı `ghcr.io/hbasturk225-gif/kodlaogren-runner:latest` imajını yayınlar. GitHub Packages ayarlarından imajı **Public** yap ki Render imajı çekebilsin.
3. Runner imajını Render Sandbox Group'a `ghcr.io/hbasturk225-gif/kodlaogren-runner:latest` adresiyle aktar ve imaj adını `kod-akademisi-runner` ver.
4. Render web servisinin ortam değişkenlerinde `RENDER_API_KEY`, `RENDER_WORKSPACE_ID` ve `RENDER_SANDBOX_GROUP_ID` değerlerini ayarla. Anahtarı yalnızca Sandbox lifecycle ve execution/file transfer izinleriyle oluştur; anahtarı GitHub'a veya koda koyma.
5. `RENDER_SANDBOX_IMAGE=kod-akademisi-runner` olduğundan emin ol ve son olarak `CODE_RUNNER_MODE=render` yap.

Kod çalıştırma her defasında 1 CPU / 2 GB RAM kullanan yeni bir sandbox açar; ağ erişimi kapalıdır, komut 8 saniye ile sınırlandırılır, çıktı 20.000 karakterde kesilir ve sandbox işlem sonunda kapatılır. Render Sandbox herkese açık betadadır ve kullanıma göre ücretlidir. Güncel fiyatlar Render'ın [Sandbox fiyatlandırma sayfasında](https://render.com/docs/sandboxes-limits) yer alır. Kurulum tamamlanana kadar kod çalıştırma kapalı kalır.

`CODE_RUNNER_MODE=local` sadece kendi geliştirme bilgisayarında kullanılmalıdır; uygulama sürecinde verilen kodu yürütür. Production varsayılanı `disabled` durumundadır.

## Proje yapısı

- `Program.cs`: Web sunucusu, ders kodu analizi ve çalıştırıcı yönlendirmesi.
- `render_sandbox.py`: Render Sandbox oluşturma, dosya aktarımı, kod çalıştırma ve kaynakları kapatma.
- `sandbox-runner/`: Render'ın özel sandbox imajında C# ve Python çalıştırma ortamı.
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
