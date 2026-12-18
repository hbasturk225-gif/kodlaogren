(() => {
    const detail = (anaFikir, neden, dikkat) => ({ anaFikir, neden, dikkat });
    const csharpOrder = [
        "01_MerhabaDunya.md", "02_Degiskenler.md", "03_OndalikliSayilar.md", "04_Metinler.md", "05_Mantiksal.md", "06_TurDonusumleri.md",
        "07_Kosullar.md", "08_CokluKosullar.md", "09_SwitchCase.md", "10_ForDongusu.md", "11_WhileDongusu.md",
        "12_Diziler.md", "13_ForeachDongusu.md", "14_Listeler.md", "15_Metotlar.md", "16_SiniflarOOP.md",
        "22_ListedeArama.md", "23_Sozluk.md", "24_Siralama.md", "26_Dogrulama.md", "32_Istisnalar.md", "33_SinirTestleri.md",
        "30_ProjeButce.md", "31_ButceTakipProjesi.md"
    ];
    const pythonOrder = [
        "01_MerhabaPython.py", "02_Degiskenler.py", "03_FString.py", "04_TurDonusumu.py",
        "05_Kosullar.py", "06_Elif.py", "07_ForRange.py", "08_WhileDongusu.py",
        "09_Listeler.py", "10_ListeMetotlari.py", "11_ListeDongu.py", "12_Sozlukler.py", "13_Fonksiyonlar.py", "14_Siniflar.py",
        "20_ListedeArama.py", "22_EnYuksek.py", "24_Dogrulama.py", "32_Istisnalar.py", "33_SinirTestleri.py",
        "28_ProjeButce.py", "29_ButceTakipProjesi.py"
    ];

    const csharpDetail = {
        "01_MerhabaDunya.md": detail("WriteLine, metni tırnak içine alıp konsola yazar; her çağrı yeni satır açar.", "Konsol uygulamalarında kullanıcıya sonuç ve durum göstermek için kullanılır.", "Metin tırnaklarını ve komutun sonundaki noktalı virgülü unutma."),
        "02_Degiskenler.md": detail("int tam sayıları saklar. Değişken, değeri daha sonra kullanmak için verdiğimiz isimdir.", "Sabit sayılar yerine isimli verilerle işlem yapmak kodu değiştirilebilir kılar.", "Bir değişkeni kullanmadan önce tanımlayıp değer vermelisin."),
        "03_OndalikliSayilar.md": detail("double kesirli sayıları saklar; çarpma ve bölme sonuçlarında kesir kısmını korur.", "Fiyat, mesafe ve ortalama gibi tam sayı olmayan verilerde kullanılır.", "Ondalık ayıracı olarak virgül değil nokta kullanılır."),
        "04_Metinler.md": detail("string metinleri saklar. $ işareti, metnin içine değişken değerlerini eklemeyi sağlar.", "Kişiye özel selamlama ve rapor satırları hazırlayabilirsin.", "Değişken adını süslü parantez içine yaz: {ad}."),
        "05_Mantiksal.md": detail("bool yalnızca true veya false tutar; karşılaştırmalar da bool üretir.", "Karar yapılarının koşulları bu doğru/yanlış sonucuna göre çalışır.", "Değer atamak için =, eşitliği karşılaştırmak için == kullanılır."),
        "06_TurDonusumleri.md": detail("Convert veya Parse, metin biçimindeki sayıyı sayısal değere dönüştürür.", "Formdan veya dosyadan gelen sayısal veri önce metin olarak gelebilir.", "Her metin sayıya çevrilemez; gerçek uygulamada geçersiz girdiyi ele al."),
        "07_Kosullar.md": detail("if koşul doğruysa ilk bloğu, else yanlışsa ikinci bloğu çalıştırır.", "Bütçe yeterli mi veya not geçti mi gibi kararları kodla ifade eder.", "Koşulun parantezlerini ve her iki olasılığı da kontrol et."),
        "08_CokluKosullar.md": detail("else if, birden fazla ihtimali sırayla denetler; ilk doğru koşul seçilir.", "Not aralığı, sıcaklık seviyesi ve benzeri sınıflandırmalarda kullanılır.", "Önce daha dar veya yüksek sınırları kontrol et; sıra sonucu değiştirebilir."),
        "09_SwitchCase.md": detail("switch, bir değerin belirli seçeneklerden hangisine eşit olduğunu seçer.", "Menü seçimi gibi sabit seçenekleri okunaklı biçimde ayırır.", "Her case sonunda break kullan; eşleşmeyen değer için default ekleyebilirsin."),
        "10_ForDongusu.md": detail("for döngüsünde başlangıç, devam koşulu ve sayaç artışı tek satırda bulunur.", "Kaç kez tekrar edeceği belli olan işlemlerde kullanılır.", "Sınır koşulunu kontrol et; <= 5 ile < 5 farklı sayıda döner."),
        "11_WhileDongusu.md": detail("while, koşul doğru kaldığı sürece gövdeyi tekrar çalıştırır.", "Tekrar sayısı bir koşula bağlıysa kullanışlıdır.", "Koşulu değiştiren sayaç güncellemesini unutma; yoksa döngü bitmeyebilir."),
        "12_Diziler.md": detail("Dizi aynı türden sabit sayıda öğe tutar; ilk öğenin indeksi 0'dır.", "Birbiriyle ilişkili ve sayısı önceden bilinen değerleri saklar.", "İkinci öğe [1] indeksindedir; [2] üçüncü öğedir."),
        "13_ForeachDongusu.md": detail("foreach koleksiyondaki her öğeyi sırayla geçici değişkene verir.", "Öğelerin tamamını toplamak veya yazdırmak için sayaç yönetimini kolaylaştırır.", "foreach ile öğeyi okuyup hesaplayabilirsin; koleksiyonun uzunluğunu değiştirme."),
        "14_Listeler.md": detail("List<T> çalışma sırasında büyüyebilir; Add ile eklenir, Count eleman sayısını verir.", "Kullanıcının eklediği kayıt sayısı önceden bilinmediğinde uygundur.", "Diziden farklı olarak listeye öğe ekleyebilirsin; indeks yine 0'dan başlar."),
        "15_Metotlar.md": detail("Metot parametre alabilir ve return ile bir sonuç verebilir.", "Toplamı hesaplama gibi tekrar kullanılacak işi tek yerde tutar.", "return değeri metot çağrısında kullan; metot içindeki yerel değişken dışarıdan görünmez."),
        "16_SiniflarOOP.md": detail("class veri ve davranış için bir taslak, new ise o taslaktan üretilen nesnedir.", "Bir uygulamadaki harcama, öğrenci veya ürün gibi kavramları modelleyebilirsin.", "Sınıfı tanımlamak tek başına nesne oluşturmaz; new ile örnek üret."),
        "22_ListedeArama.md": detail("Döngü her kaydı gezer, if yalnızca koşulu karşılayanları seçer.", "Listeyi kategoriye, puana veya fiyata göre filtrelemenin temelidir.", "Koşul sınırını dikkatle seç; 70 ve üzeri için >= 70 gerekir."),
        "23_Sozluk.md": detail("Dictionary anahtarları değerlerle eşleştirir; anahtarla hızlıca değer bulunur.", "Kategori adını toplam tutarla veya ürün kodunu stokla eşleştirebilirsin.", "Sözlükte olmayan anahtara erişmek hata verebilir; önce varlığını kontrol et."),
        "24_Siralama.md": detail("Bir başlangıç değeri seçip her öğeyle karşılaştırarak en büyüğü saklarsın.", "En yüksek harcama veya en iyi puan gibi özetleri üretir.", "Başlangıç değeri olarak 0 kullanmak tüm negatif listelerde yanlış sonuç verir; ilk öğeyi kullan."),
        "26_Dogrulama.md": detail("Doğrulama, veriyi kullanmadan önce kabul edilen koşulları denetler.", "Negatif tutar veya olanaksız puan gibi hatalı verileri engeller.", "Geçerli ve geçersiz durumların ikisini de düşün."),
        "32_Istisnalar.md": detail("try içindeki işlem hata verirse uygun catch bloğu çalışır.", "Programın beklenmeyen veride aniden kapanması yerine açıklayıcı mesaj vermesini sağlar.", "Sadece beklediğin hata türünü yakala; hatayı sessizce yutma."),
        "33_SinirTestleri.md": detail("Sınır testi, koşulun hemen altındaki ve üstündeki değerleri dener.", "50 geçme notuysa 49, 50 ve 51 değerleri karşılaştırma hatasını yakalar.", "Sadece ortalama bir örneği değil, sınırdaki değerleri de çalıştır."),
        "30_ProjeButce.md": detail("Harcamaları toplamak ve bütçeyle karşılaştırmak ham veriyi bir rapora dönüştürür.", "Bir uygulamanın sonucu kullanıcıya kısa ve anlaşılır biçimde gösterilir.", "Kalan bütçeyi bütçe - toplam olarak hesapla; işaretini de kontrol et."),
        "31_ButceTakipProjesi.md": detail("Bitirme görevinde liste, döngü ve karar yapısını tek raporda birleştiriyorsun.", "Bu iskelet daha sonra kategori, kayıt ekleme ve arama özellikleriyle büyütülebilir.", "Önce hesaplamayı doğrula, sonra rapor satırlarını sırayla üret.")
    };

    const pythonDetail = {
        "01_MerhabaPython.py": detail("print() değerleri ekrana yazar; virgülle birden çok değer verebilirsin.", "Program çıktısını kullanıcıya göstermek için temel araçtır.", "Metinleri tırnak içine al; Python satır sonuna noktalı virgül istemez."),
        "02_Degiskenler.py": detail("Değişken bir değere isim verir; Python türü çoğunlukla değerden çıkarır.", "Aynı değeri birçok yerde kullanmayı ve kodu kolay değiştirmeyi sağlar.", "Değişken adında boşluk kullanma; büyük-küçük harfe dikkat et."),
        "03_FString.py": detail("f-string başına f alır ve değişkeni {ad} biçiminde metne yerleştirir.", "Kişiye özel mesaj ve düzenli rapor üretmenin okunaklı yoludur.", "Süslü parantezleri ve baştaki f harfini unutma."),
        "04_TurDonusumu.py": detail("int() metni tam sayıya, str() değeri metne dönüştürür.", "Metin ve sayıları birlikte işlerken türleri uyumlu hale getirir.", "Sayı içermeyen metin int() ile çevrilemez; ValueError oluşur."),
        "05_Kosullar.py": detail("if koşul doğruysa, else diğer durumda çalışan kod bloğunu belirler.", "Programın farklı durumlarda farklı karar vermesini sağlar.", "Python blokları girintiyle belirlenir; iki nokta ve girinti önemlidir."),
        "06_Elif.py": detail("elif, birden çok olasılığı sırayla kontrol eder; ilk doğru blok çalışır.", "Puan veya fiyat aralıklarını sınıflandırmakta kullanılır.", "Daha yüksek eşikleri önce kontrol et; koşul sırası sonucu değiştirir."),
        "07_ForRange.py": detail("for listedeki öğeleri dolaşır; range(start, stop) stop değerini dahil etmez.", "Tekrarlı işlemler ve numaralı adımlar için kullanılır.", "range(1, 6) 1, 2, 3, 4, 5 üretir; 6 üretmez."),
        "08_WhileDongusu.py": detail("while, koşul doğru kaldıkça tekrar eder.", "Tekrar sayısı başka bir değere bağlı olduğunda uygundur.", "Döngü içinde koşulu değiştirmelisin; yoksa sonsuz döngü oluşabilir."),
        "09_Listeler.py": detail("Liste sıralı ve değiştirilebilir veriler tutar; ilk indeks 0'dır.", "Bir arada tutulması gereken çok sayıda kaydı saklar.", "İndeks sınırını aşma; 3 öğeli listede son indeks 2'dir."),
        "10_ListeMetotlari.py": detail("append sona öğe ekler, len listedeki öğe sayısını verir.", "Yeni kayıt ekleme ve listenin boyunu gösterme işlerinde kullanılır.", "append yeni liste döndürmez; listeyi yerinde değiştirir."),
        "11_ListeDongu.py": detail("Döngüde her değeri toplam değişkenine ekleyerek birikimli hesap yaparsın.", "Not ortalaması ve harcama toplamı bu kalıpla bulunur.", "Toplamı döngüden önce 0 olarak başlat."),
        "12_Sozlukler.py": detail("Sözlük anahtar-değer çiftlerini tutar; anahtarla doğrudan değere ulaşırsın.", "Ürün adı ve fiyatı gibi ilişkili bilgileri eşleştirir.", "Anahtar yoksa KeyError oluşur; gerekiyorsa get() kullan."),
        "13_Fonksiyonlar.py": detail("def ile fonksiyon tanımlanır; parametre girdi, return sonuçtur.", "Aynı hesabı farklı verilerle tekrar kullanmanı sağlar.", "print sonucu gösterir, return sonucu çağıran koda verir; ikisi farklıdır."),
        "14_Siniflar.py": detail("class bir şablon, nesne o şablondan oluşturulan örnektir.", "Uygulamadaki kavramların verilerini tek yerde tutar.", "Nesne oluşturmadan sınıfın örnek alanlarını kullanamazsın."),
        "20_ListedeArama.py": detail("Döngü ve if ile listedeki koşulu sağlayan değerleri seçersin.", "Arama ve filtreleme özelliklerinin temelidir.", "Eşit sınır değerinin dahil olup olmadığını >= ve > seçimi belirler."),
        "22_EnYuksek.py": detail("İlk liste öğesini en yüksek kabul edip karşılaştırdıkça güncellersin.", "En pahalı ürün veya en yüksek not gibi özetleri verir.", "Liste boşsa ilk elemana erişmek hata verir; gerçek uygulamada boş listeyi kontrol et."),
        "24_Dogrulama.py": detail("Koşulla bir değerin izin verilen aralıkta olup olmadığını denetlersin.", "Hatalı kayıtların hesaplamayı bozmasını önler.", "Geçersiz durumu ele aldıktan sonra geçerli durumu da açıkça göster."),
        "32_Istisnalar.py": detail("try içindeki hata beklenen türdeyse except bloğu çalışır.", "Geçersiz sayı veya sıfıra bölme gibi sorunları kontrollü karşılar.", "Hata mesajı ver; geçersiz veriyi sessizce yok sayma."),
        "33_SinirTestleri.py": detail("Sınır testleri koşulun hemen altındaki, eşit ve üstündeki değerleri dener.", "49, 50 ve 51 gibi örnekler geçme sınırındaki hataları ortaya çıkarır.", "Sadece normal değerleri test etme; eşitlik sınırını mutlaka kontrol et."),
        "28_ProjeButce.py": detail("sum() listeyi toplar; bütçeyle kıyaslayıp kısa bir rapor üretirsin.", "Özet ekranı ham kayıtları anlamlı bilgiye çevirir.", "Kalan miktarı bütçeden toplamı çıkararak bul."),
        "29_ButceTakipProjesi.py": detail("Bu bitirme görevi liste, toplam ve koşulları tek uygulamada birleştirir.", "İskeleti kategori, kayıt ekleme ve arama özellikleriyle geliştirebilirsin.", "Hesaplamayı raporlamadan önce kontrol et ve her satırı ayrı yazdır.")
    };

    const csharpExtras = {
        "32_Istisnalar.md": {
            dosyaAdi: "32_Istisnalar.md", kisaAd: "Hata Durumunu Yönetme", baslik: "Hata Durumunu Yönetme: try / catch",
            aciklama: `<p>Beklenmeyen durumlar programı durdurabilir. <code>try</code> riskli işlemi, <code>catch</code> ise belirli bir hata oluştuğunda çalışacak yanıtı tutar.</p><pre>try\n{\n    int sonuc = 10 / payda;\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("Sıfıra bölünemez");\n}</pre>`,
            gorev: 'Sıfıra bölme hatasını <code>catch</code> ile yakala ve <strong>Sıfıra bölünemez</strong> mesajını göster.',
            baslangicKodu: 'int payda = 0;\ntry\n{\n    int sonuc = 10 / payda;\n    Console.WriteLine(sonuc);\n}\ncatch (DivideByZeroException)\n{\n    \n}\n', beklenenCikti: "Sıfıra bölünemez", kurallar: { varUsed: ["payda"], anyCall: ["WriteLine"] },
            ipuclar: ['catch bloğunun içine mesajı yazdıran bir komut ekle.', 'Console.WriteLine("Sıfıra bölünemez"); yaz.']
        },
        "33_SinirTestleri.md": {
            dosyaAdi: "33_SinirTestleri.md", kisaAd: "Sınır Değerlerini Test Et", baslik: "Sınır Değerlerini Test Et",
            aciklama: `<p>Bir kararın doğru çalıştığını görmek için eşik değerin altını, eşitini ve üstünü dene. Böylece <code>&gt;</code> ile <code>&gt;=</code> arasındaki farkı yakalarsın.</p><pre>int[] notlar = { 49, 50, 80 };\n// Her not için geçti/kaldı sonucunu üret</pre>`,
            gorev: '49, 50 ve 80 notlarını döngüyle kontrol et. 50 ve üzeri için <strong>Geçti</strong>, diğerleri için <strong>Kaldı</strong> yazdır.',
            baslangicKodu: 'var notlar = new int[] { 49, 50, 80 };\n', beklenenCikti: "49: Kaldı\n50: Geçti\n80: Geçti", kurallar: { varUsed: ["notlar"], anyConstruct: ["foreach", "for"], constructs: ["if"] },
            ipuclar: ['Döngüde her notu >= 50 koşuluyla karşılaştır.', 'İki durumda da notu ve sonucu aynı satırda yazdır.']
        }
    };
    const pythonExtras = {
        "32_Istisnalar.py": {
            dosyaAdi: "32_Istisnalar.py", kisaAd: "Hata Durumunu Yönetme", baslik: "Hata Durumunu Yönetme: try / except",
            aciklama: `<p><code>try</code> içinde hata verebilecek kod, <code>except</code> içinde hata olduğunda çalışacak yanıt bulunur.</p><pre>try:\n    sonuc = 10 / payda\nexcept ZeroDivisionError:\n    print("Sıfıra bölünemez")</pre>`,
            gorev: 'Sıfıra bölme hatasını <code>except</code> ile yakala ve <strong>Sıfıra bölünemez</strong> mesajını göster.',
            baslangicKodu: 'payda = 0\ntry:\n    sonuc = 10 / payda\n    print(sonuc)\nexcept ZeroDivisionError:\n    pass\n', beklenenCikti: "Sıfıra bölünemez", kurallar: { varUsed: ["payda"], anyCall: ["print"] },
            ipuclar: ['except bloğundaki pass satırını bir print çağrısıyla değiştir.', 'print("Sıfıra bölünemez") yaz.']
        },
        "33_SinirTestleri.py": {
            dosyaAdi: "33_SinirTestleri.py", kisaAd: "Sınır Değerlerini Test Et", baslik: "Sınır Değerlerini Test Et",
            aciklama: `<p>Bir kararın doğruluğunu ölçmek için sınırın hemen altındaki, eşit ve üstündeki değeri dene.</p><pre>notlar = [49, 50, 80]\n# Her not için geçti/kaldı sonucunu üret</pre>`,
            gorev: '49, 50 ve 80 notlarını döngüyle kontrol et. 50 ve üzeri için <strong>Geçti</strong>, diğerleri için <strong>Kaldı</strong> yazdır.',
            baslangicKodu: 'notlar = [49, 50, 80]\n', beklenenCikti: "49: Kaldı\n50: Geçti\n80: Geçti", kurallar: { varUsed: ["notlar"], anyConstruct: ["for", "while"], constructs: ["if"] },
            ipuclar: ['for notu in notlar: döngüsüyle her notu incele.', 'notu >= 50 koşuluyla sonucu seçip f-string ile yazdır.']
        }
    };

    const csharp = window.mufredat.csharp;
    const python = window.mufredat.python;
    const csharpLessons = new Map(csharp.dersler.map(ders => [ders.dosyaAdi, ders]));
    const pythonLessons = new Map(python.dersler.map(ders => [ders.dosyaAdi, ders]));
    Object.values(csharpExtras).forEach(ders => csharpLessons.set(ders.dosyaAdi, ders));
    Object.values(pythonExtras).forEach(ders => pythonLessons.set(ders.dosyaAdi, ders));

    csharp.dersler = csharpOrder.map(file => csharpLessons.get(file));
    python.dersler = pythonOrder.map(file => pythonLessons.get(file));

    const detailMaps = { csharp: csharpDetail, python: pythonDetail };
    const configure = (course, id, unitRanges, extraDetails) => {
        course.dersler.forEach((ders, index) => {
            ders.id = ders.dosyaAdi;
            ders.legacyIndex = index;
            ders.projeMi = index === course.dersler.length - 1;
            ders.baslik = ders.baslik.replace(/^Ders \d+:/, `Ders ${index + 1}:`);
            if (ders.projeMi && index === course.dersler.length - 1) ders.baslik = `Ders ${index + 1}: Bitirme Projesi — Bütçe Takip Uygulaması`;
            delete ders.unite;
            delete ders.uniteAciklama;
            const range = unitRanges.find(item => index >= item.start && index <= item.end);
            if (range && index === range.start) {
                ders.unite = `Ünite ${unitRanges.indexOf(range) + 1}: ${range.title}`;
                ders.uniteAciklama = range.description;
            }
            const note = extraDetails[ders.dosyaAdi];
            if (note) ders.ogrenmeDetayi = note;
        });
    };

    configure(csharp, "csharp", [
        { start: 0, end: 5, title: "Temel Kavramlar", description: "Değişken, sayı, metin ve tür dönüşümü" },
        { start: 6, end: 10, title: "Karar ve Döngüler", description: "Koşullarla seçim yap, tekrarları yönet" },
        { start: 11, end: 15, title: "Koleksiyonlar ve Nesneler", description: "Veriyi düzenle, metot ve sınıflara ayır" },
        { start: 16, end: 21, title: "Arama, Doğrulama ve Hata Yönetimi", description: "Kayıtları incele, sınır durumlarını ele al" },
        { start: 22, end: 23, title: "Bitirme Projesi", description: "Bütçe takip uygulamasını adım adım tamamla" }
    ], csharpDetail);
    configure(python, "python", [
        { start: 0, end: 3, title: "Temel Kavramlar", description: "Değişken, sayı, metin ve tür dönüşümü" },
        { start: 4, end: 7, title: "Karar ve Döngüler", description: "Koşullarla seçim yap, tekrarları yönet" },
        { start: 8, end: 13, title: "Koleksiyonlar ve Fonksiyonlar", description: "Veriyi düzenle, tekrar kullanılabilir kod yaz" },
        { start: 14, end: 18, title: "Arama, Doğrulama ve Hata Yönetimi", description: "Kayıtları incele, sınır durumlarını ele al" },
        { start: 19, end: 20, title: "Bitirme Projesi", description: "Bütçe takip uygulamasını adım adım tamamla" }
    ], pythonDetail);

    const capstoneCsharp = csharp.dersler.at(-1);
    capstoneCsharp.gorev = '<code>harcamalar</code> listesini topla ve dört satırlı rapor üret: <strong>Toplam: 450\nBütçe: 500\nKalan: 50\nDurum: Bütçe içinde</strong>.';
    capstoneCsharp.beklenenCikti = "Toplam: 450\nBütçe: 500\nKalan: 50\nDurum: Bütçe içinde";
    capstoneCsharp.ipuclar = ['Önce harcamaları döngüyle topla ve butce - toplam değerini hesapla.', 'Toplam, bütçe, kalan tutar ve durumu dört ayrı satırda yazdır.'];
    const capstonePython = python.dersler.at(-1);
    capstonePython.gorev = '<code>harcamalar</code> listesini topla ve dört satırlı rapor üret: <strong>Toplam: 450\nBütçe: 500\nKalan: 50\nDurum: Bütçe içinde</strong>.';
    capstonePython.beklenenCikti = "Toplam: 450\nBütçe: 500\nKalan: 50\nDurum: Bütçe içinde";
    capstonePython.ipuclar = ['toplam = sum(harcamalar) ve kalan = butce - toplam hesaplarını yap.', 'Toplam, bütçe, kalan tutar ve durumu dört ayrı satırda yazdır.'];
})();
