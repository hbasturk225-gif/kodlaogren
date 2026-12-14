# Kod Akademisi

Türkçe, etkileşimli bir C# ve Python öğrenme platformu. Öğrenci konu anlatımını okuyabilir, editörde kod yazıp çalıştırabilir ve görevleri tamamlayarak öğrenme yolunda ilerleyebilir.

## Vercel'de yayınlama

Web sitesini Vercel'in ücretsiz Hobby planında kişisel ve ticari olmayan proje olarak yayınlayabilirsin. Kod çalıştırma, Vercel Sandbox içinde ayrı ve ağ erişimi kapalı bir sanal makinede gerçekleşir. Hobby kotası dolduğunda yeni kod çalıştırmaları beklemeye alınır; kota yenilendiğinde tekrar açılır. Ücretsiz planda kota aşım ücreti alınmaz. Güncel sınırlar ve plan şartları için Vercel'in [Sandbox fiyatlandırmasına](https://vercel.com/docs/sandbox/pricing), [Hobby planına](https://vercel.com/docs/plans/hobby) ve [kullanım şartlarına](https://vercel.com/legal/terms) bak.

### İlk kurulum

1. Vercel'de **New Project** seçip `hbasturk225-gif/kodlaogren` GitHub deposunu içe aktar. Framework ayarını **Other** bırak; kök dizin depo kökü (`.`) olmalı.
2. İlk dağıtımın tamamlanmasını bekle. Statik sayfa ve API uçları bu depodaki `vercel.json` ile ayarlanır.
3. Vercel projesinin **Settings → Security → OIDC** bölümünde GitHub deposu `hbasturk225-gif/kodlaogren` ve `Publish Vercel sandbox runner image` iş akışı için Vercel Container Registry yazma izni veren OIDC policy oluştur.
4. GitHub deposunda **Settings → Secrets and variables → Actions → Variables** bölümüne şu değişkenleri ekle:
   - `VERCEL_TEAM_ID`: Vercel takım kimliği. Kişisel hesabında dashboard'daki hesap ayarlarından alınır.
   - `VERCEL_TEAM_SLUG`: Vercel hesap/takım slug'ı.
   - `VERCEL_PROJECT_SLUG`: Vercel projesinin slug'ı.
5. GitHub'da **Actions → Publish Vercel sandbox runner image → Run workflow** ile çalıştırıcı imajını yayınla. Bu imaj C# .NET SDK ve Python içerir.
6. Vercel projesinde **Settings → Environment Variables** altına `VERCEL_SANDBOX_IMAGE` değişkenini `kod-akademisi-runner:latest` değeriyle ekle ve yeniden deploy et.

GitHub OIDC ile imaj yayınlamak için uzun ömürlü bir erişim anahtarı saklamak gerekmez. Vercel'de projeyi GitHub'a bağladıktan sonra `main` dalındaki yeni commit'ler otomatik dağıtılır. Sandbox imajı ise yalnızca çalıştırıcı dosyaları değiştiğinde veya iş akışı elle başlatıldığında yayınlanır.

### Vercel uçları

- `wwwroot/`: tarayıcı arayüzü ve statik dosyalar.
- `api/calistir.ts`: C# ve Python kodunu izole Sandbox'ta çalıştırır; her çalıştırma en fazla 8 saniyedir ve ağ erişimi kapalıdır.
- `api/analiz.ts`: editörün canlı inceleme isteğine yanıt verir. Kesin derleme ve çalışma hataları **Kodu Çalıştır** ile gösterilir.
- `sandbox-runner/`: Vercel Container Registry'ye yayınlanan .NET ve Python çalıştırıcı imajı.

Kod, öğrenci ilerlemesi, ders taslakları ve XP şu an tarayıcının `localStorage` alanında saklanır; hesap açma ve cihazlar arası eşitleme yoktur.

## Yerel geliştirme

Yerelde ASP.NET Core sürümünü çalıştırmak için .NET 10 SDK gerekir. Python derslerini yerelde çalıştırmak için Python 3 de kurulu ve `PATH` içinde olmalı. Proje klasöründe `dotnet run` çalıştırıp terminalde gösterilen adresi aç. Yerel kullanımda `CODE_RUNNER_MODE=local` seçeneği kullanılabilir; bu mod yalnızca geliştirici bilgisayarı içindir.

## Proje yapısı

- `Program.cs`: Yerel ASP.NET Core sunucusu ve yerel kod çalıştırma.
- `api/`: Vercel Function uçları.
- `vercel.json`: Vercel statik dosya ve API yönlendirmeleri.
- `sandbox-runner/`: İzole Sandbox için .NET ve Python ortamı.
- `wwwroot/index.html`: Ekran yapısı.
- `wwwroot/css/site.css`: Görünüm ve mobil düzen.
- `wwwroot/js/curriculum.js`: Diller, üniteler ve ders içerikleri.
- `wwwroot/js/app.js`: Ekran akışı, editör, ders kontrolü, ilerleme ve yerel kayıt.

## Yeni ders ekleme

`wwwroot/js/curriculum.js` içindeki ilgili dilin `dersler` listesine ders nesnesi ekle. Her ders için en az `dosyaAdi`, `kisaAd`, `baslik`, `aciklama`, `gorev`, `baslangicKodu`, `beklenenCikti`, `kurallar` ve `ipuclar` alanlarını tanımla. Yeni üniteyi başlatan ilk derste `unite` ve `uniteAciklama` alanlarını da ekle.
