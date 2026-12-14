        window.mufredat = {
            csharp: {
                id: "csharp",
                ad: "C#",
                rozet: "C#",
                rozetSinifi: "badge-cs",
                dosyaAdi: "Program.cs",
                monacoDil: "csharp",
                aktif: true,
                aciklama: "Microsoft tarafından geliştirilen modern, nesne yönelimli ve güçlü yazılım dili. Oyun geliştirme (Unity), web ve masaüstü uygulamaları için idealdir.",
                dersler: [
                    {
                        unite: "Ünite 1: C# Temelleri",
                        uniteAciklama: "Ekrana yazdırma, değişkenler ve temel veri tipleri",
                        dosyaAdi: "01_MerhabaDunya.md",
                        kisaAd: "Ekrana Yazdırma",
                        baslik: "Ders 1: Ekrana Yazı Yazdırma",
                        aciklama: `<p>C# dilinde konsol ekranına yazı yazdırmak için <code>Console.WriteLine()</code> komutu kullanılır.</p><p>Yazdırmak istediğin metni çift tırnak <code>" "</code> içine almalı ve komutun sonuna noktalı virgül <code>;</code> koymalısın.</p><pre>Console.WriteLine("Selam C#");</pre>`,
                        gorev: 'Editörü kullanarak ekrana <strong>Merhaba Dünya</strong> yazdıran kodu yaz ve çalıştır.',
                        baslangicKodu: 'Console.WriteLine("");',
                        beklenenCikti: "Merhaba Dünya",
                        kurallar: { anyCall: ["WriteLine", "Write"] },
                        ipuclar: [
                            'Yazdırmak istediğin metni çift tırnakların arasına yazmalısın: Console.WriteLine("...");',
                            'Tırnakların içine Merhaba Dünya yaz ve satır sonunda noktalı virgül (;) olduğundan emin ol.'
                        ]
                    },
                    {
                        dosyaAdi: "02_Degiskenler.md",
                        kisaAd: "Değişkenler (int)",
                        baslik: "Ders 2: Değişkenler ve Tam Sayılar",
                        aciklama: `<p>Değişkenler verileri bellekte saklayan kutulardır. Tam sayıları tutmak için <code>int</code> veri tipi kullanılır.</p><pre>int a = 10;\nint b = 20;\nConsole.WriteLine(a + b);</pre>`,
                        gorev: '<code>sayi1</code> değeri <strong>15</strong> ve <code>sayi2</code> değeri <strong>25</strong> olan iki <code>int</code> değişkeni tanımlayıp toplamlarını ekrana yazdır.',
                        baslangicKodu: 'int sayi1 = 15;\n',
                        beklenenCikti: "40",
                        kurallar: { varUsed: ["sayi1", "sayi2"], operators: ["+"] },
                        ipuclar: [
                            'İkinci değişkeni "int sayi2 = 25;" şeklinde tanımlamalısın.',
                            'İki sayıyı toplayıp ekrana basmak için "Console.WriteLine(sayi1 + sayi2);" komutunu kullan.'
                        ]
                    },
                    {
                        dosyaAdi: "03_OndalikliSayilar.md",
                        kisaAd: "Ondalıklı (double)",
                        baslik: "Ders 3: Ondalıklı Sayılar (double)",
                        aciklama: `<p>Küsüratlı sayılarla işlem yapmak için <code>double</code> veri tipi kullanılır. Ondalık ayracı olarak <strong>nokta (.)</strong> kullanılır.</p><pre>double fiyat = 12.5;\nConsole.WriteLine(fiyat * 2);</pre>`,
                        gorev: '<code>fiyat</code> değişkenini <strong>2</strong> ile çarpıp sonucu ekrana yazdır.',
                        baslangicKodu: 'double fiyat = 19.5;\n',
                        beklenenCikti: "39",
                        kurallar: { varUsed: ["fiyat"], operators: ["*"] },
                        ipuclar: [
                            'Çarpma işlemi için yıldız (*) sembolü kullanılır.',
                            '"Console.WriteLine(fiyat * 2);" yazarak sonucu ekrana yazdırabilirsin.'
                        ]
                    },
                    {
                        dosyaAdi: "04_Metinler.md",
                        kisaAd: "Metin Birleştirme",
                        baslik: "Ders 4: Metin Birleştirme (String)",
                        aciklama: `<p>Metin (<code>string</code>) değişkenlerini çift tırnağın başına <code>$</code> koyarak süslü parantez <code>{ }</code> içinde kolayca birleştirebiliriz.</p><pre>string ad = "Can";\nConsole.WriteLine($"Merhaba {ad}");</pre>`,
                        gorev: '<code>dil</code> değişkenini kullanarak ekrana <strong>Ben C# öğreniyorum</strong> yazdır.',
                        baslangicKodu: 'string dil = "C#";\n',
                        beklenenCikti: "Ben C# öğreniyorum",
                        kurallar: { varUsed: ["dil"] },
                        ipuclar: [
                            'Metnin başına $ işareti koyarak değişkeni süslü parantez içine yerleştirebilirsin: $"... {dil} ..."',
                            'Tam komut: Console.WriteLine($"Ben {dil} öğreniyorum");'
                        ]
                    },
                    {
                        dosyaAdi: "05_Mantiksal.md",
                        kisaAd: "Mantıksal (bool)",
                        baslik: "Ders 5: Mantıksal Değerler ve Karşılaştırma",
                        aciklama: `<p><code>bool</code> veri tipi yalnızca <code>true</code> veya <code>false</code> değerlerini alır. Karşılaştırma operatörleri (<code>&gt;</code>, <code>&lt;</code>, <code>==</code>) mantıksal sonuç üretir.</p><pre>int puan = 90;\nConsole.WriteLine(puan &gt; 50);</pre>`,
                        gorev: '<code>yas</code> değişkeninin <strong>18</strong>\'den büyük olup olmadığını kontrol eden karşılaştırmayı ekrana yazdır.',
                        baslangicKodu: 'int yas = 20;\n',
                        beklenenCikti: "True",
                        kurallar: { varUsed: ["yas"], operators: [">"] },
                        ipuclar: [
                            'Büyüktür kontrolü için ">" operatörünü kullanmalısın (yas > 18).',
                            'Sonucu ekrana yazdırmak için "Console.WriteLine(yas > 18);" yaz.'
                        ]
                    },
                    {
                        dosyaAdi: "06_TurDonusumleri.md",
                        kisaAd: "Tür Dönüşümleri",
                        baslik: "Ders 6: Tür Dönüşümleri (Convert)",
                        aciklama: `<p>Metin (<code>string</code>) olarak tutulan bir sayıyla matematiksel işlem yapmak için önce onu <code>Convert.ToInt32()</code> ile tam sayıya çevirmeliyiz.</p><pre>string yazi = "20";\nint sayi = Convert.ToInt32(yazi);\nConsole.WriteLine(sayi + 5);</pre>`,
                        gorev: '<code>metinSayi</code> değişkenini tam sayıya çevirip üzerine <strong>10</strong> ekleyerek sonucu ekrana yazdır.',
                        baslangicKodu: 'string metinSayi = "45";\n',
                        beklenenCikti: "55",
                        kurallar: { varUsed: ["metinSayi"], anyCall: ["ToInt32", "Parse"] },
                        ipuclar: [
                            'Convert.ToInt32(metinSayi) komutu "45" metnini 45 sayısına dönüştürür.',
                            'Console.WriteLine(Convert.ToInt32(metinSayi) + 10); yazarak sonucu ekrana bas.'
                        ]
                    },
                    {
                        unite: "Ünite 2: Karar Yapıları ve Döngüler",
                        uniteAciklama: "Programın akışını yönlendirme ve tekrar eden işlemler",
                        dosyaAdi: "07_Kosullar.md",
                        kisaAd: "Karar (if - else)",
                        baslik: "Ders 7: Karar Yapıları (if - else)",
                        aciklama: `<p>Bir koşulun doğru olup olmadığına göre farklı kod blokları çalıştırmak için <code>if</code> ve <code>else</code> kullanılır.</p><pre>int puan = 80;\nif (puan &gt;= 50) {\n    Console.WriteLine("Başarılı");\n} else {\n    Console.WriteLine("Tekrar Dene");\n}</pre>`,
                        gorev: '<code>notu</code> değişkeni <strong>50 ve üzerindeyse</strong> ekrana <strong>Geçti</strong>, değilse <strong>Kaldı</strong> yazdıran koşulu yaz.',
                        baslangicKodu: 'int notu = 75;\n',
                        beklenenCikti: "Geçti",
                        kurallar: { varUsed: ["notu"], constructs: ["if", "else"] },
                        ipuclar: [
                            'Koşul parantezi içine "notu >= 50" yazarak büyük veya eşitlik kontrolü yap.',
                            'if bloğunda Console.WriteLine("Geçti"); ve else bloğunda Console.WriteLine("Kaldı"); komutlarını kullan.'
                        ]
                    },
                    {
                        dosyaAdi: "08_CokluKosullar.md",
                        kisaAd: "Çoklu Koşul (else if)",
                        baslik: "Ders 8: Çoklu Koşullar (else if)",
                        aciklama: `<p>İkiden fazla ihtimal olduğunda <code>else if</code> blokları kullanılır.</p><pre>int hiz = 70;\nif (hiz &gt; 90) {\n    Console.WriteLine("Hızlı");\n} else if (hiz &gt;= 50) {\n    Console.WriteLine("Normal");\n} else {\n    Console.WriteLine("Yavaş");\n}</pre>`,
                        gorev: '<code>sicaklik</code> <strong>30\'dan büyükse</strong> <strong>Sıcak</strong>, <strong>15 ve üzerindeyse</strong> <strong>Ilık</strong>, değilse <strong>Soğuk</strong> yazdır.',
                        baslangicKodu: 'int sicaklik = 22;\n',
                        beklenenCikti: "Ilık",
                        kurallar: { varUsed: ["sicaklik"], constructs: ["if", "else"] },
                        ipuclar: [
                            'İlk olarak "if (sicaklik > 30)" koşulunu, hemen ardından "else if (sicaklik >= 15)" koşulunu yaz.',
                            'İkinci blokta Console.WriteLine("Ilık"); ve son else bloğunda Console.WriteLine("Soğuk"); yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "09_SwitchCase.md",
                        kisaAd: "Switch-Case",
                        baslik: "Ders 9: Switch-Case Yapısı",
                        aciklama: `<p>Bir değişkenin alabileceği sabit değerleri kontrol etmek için <code>switch-case</code> yapısı kullanılır.</p><pre>int secim = 2;\nswitch (secim) {\n    case 1:\n        Console.WriteLine("Başlat");\n        break;\n    case 2:\n        Console.WriteLine("Ayarlar");\n        break;\n}</pre>`,
                        gorev: '<code>gun</code> değişkeni <strong>1</strong> ise <strong>Pazartesi</strong>, <strong>2</strong> ise <strong>Salı</strong>, <strong>3</strong> ise <strong>Çarşamba</strong> yazdıran <code>switch</code> yapısını kur.',
                        baslangicKodu: 'int gun = 3;\n',
                        beklenenCikti: "Çarşamba",
                        kurallar: { varUsed: ["gun"], constructs: ["switch"] },
                        ipuclar: [
                            'switch (gun) bloğu içinde case 1:, case 2: ve case 3: durumlarını tanımla.',
                            'case 3: içine Console.WriteLine("Çarşamba"); ve altına break; yazmayı unutma.'
                        ]
                    },
                    {
                        dosyaAdi: "10_ForDongusu.md",
                        kisaAd: "For Döngüsü",
                        baslik: "Ders 10: Döngüler (for)",
                        aciklama: `<p>Belirli sayıda tekrar eden işlemler için <code>for</code> döngüsü kullanılır.</p><pre>for (int i = 1; i &lt;= 3; i++) {\n    Console.WriteLine(i);\n}</pre>`,
                        gorev: '<code>for</code> döngüsü kullanarak ekrana alt alta <strong>1</strong>\'den <strong>5</strong>\'e kadar (5 dahil) olan sayıları yazdır.',
                        baslangicKodu: '',
                        beklenenCikti: "1\n2\n3\n4\n5",
                        kurallar: { constructs: ["for"] },
                        ipuclar: [
                            'Döngü başlığı şu şekilde olmalı: for (int i = 1; i <= 5; i++)',
                            'Süslü parantezlerin içine "Console.WriteLine(i);" yazarak her adımda sayıyı ekrana yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "11_WhileDongusu.md",
                        kisaAd: "While Döngüsü",
                        baslik: "Ders 11: Koşullu Döngü (while)",
                        aciklama: `<p><code>while</code> döngüsü, parantez içindeki koşul doğru olduğu sürece çalışmaya devam eder.</p><pre>int x = 1;\nwhile (x &lt;= 3) {\n    Console.WriteLine(x);\n    x++;\n}</pre>`,
                        gorev: '<code>while</code> döngüsü kullanarak <code>sayac</code> değişkenini <strong>3</strong>\'ten geriye doğru <strong>1</strong>\'e kadar ekrana yazdır.',
                        baslangicKodu: 'int sayac = 3;\n',
                        beklenenCikti: "3\n2\n1",
                        kurallar: { varUsed: ["sayac"], constructs: ["while"] },
                        ipuclar: [
                            'Döngü koşulu olarak "while (sayac > 0)" ifadesini kullan.',
                            'Döngü içinde önce Console.WriteLine(sayac); yazdır, sonra "sayac--;" ile sayacı 1 azalt.'
                        ]
                    },
                    {
                        unite: "Ünite 3: Veri Yapıları, Metotlar ve OOP",
                        uniteAciklama: "Diziler, listeler, fonksiyonlar ve nesne yönelimli programlama",
                        dosyaAdi: "12_Diziler.md",
                        kisaAd: "Diziler (Arrays)",
                        baslik: "Ders 12: Diziler (Arrays)",
                        aciklama: `<p>Aynı türden birden fazla veriyi tek bir değişkende saklamak için diziler (<code>[]</code>) kullanılır. İndeks numarası <strong>0</strong>'dan başlar.</p><pre>string[] renkler = { "Kırmızı", "Mavi" };\nConsole.WriteLine(renkler[0]);</pre>`,
                        gorev: '<code>sehirler</code> dizisinin <strong>2. elemanı</strong> olan <strong>İstanbul</strong> değerini ekrana yazdır.',
                        baslangicKodu: 'string[] sehirler = { "Ankara", "İstanbul", "İzmir" };\n',
                        beklenenCikti: "İstanbul",
                        kurallar: { varUsed: ["sehirler"], constructs: ["indexAccess"] },
                        ipuclar: [
                            'Dizilerde ilk eleman 0. indekste, ikinci eleman 1. indekstedir.',
                            '"Console.WriteLine(sehirler[1]);" yazarak İstanbul değerini ekrana bas.'
                        ]
                    },
                    {
                        dosyaAdi: "13_ForeachDongusu.md",
                        kisaAd: "Foreach Döngüsü",
                        baslik: "Ders 13: Koleksiyon Gezme (foreach)",
                        aciklama: `<p>Bir dizinin tüm elemanlarını gezmek için <code>foreach</code> döngüsü kullanılır.</p><pre>int[] notlar = { 50, 70 };\nforeach (int n in notlar) {\n    Console.WriteLine(n);\n}</pre>`,
                        gorev: '<code>foreach</code> döngüsü ile <code>sayilar</code> dizisindeki tüm sayıları <code>toplam</code> değişkenine ekle ve sonucu ekrana yazdır.',
                        baslangicKodu: 'int[] sayilar = { 10, 20, 30 };\nint toplam = 0;\n',
                        beklenenCikti: "60",
                        kurallar: { varUsed: ["sayilar", "toplam"], constructs: ["foreach"] },
                        ipuclar: [
                            'foreach (int s in sayilar) döngüsü açıp içinde "toplam += s;" yaz.',
                            'Döngü kapandıktan sonra "Console.WriteLine(toplam);" ile toplamı ekrana yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "14_Listeler.md",
                        kisaAd: "Listeler (List<T>)",
                        baslik: "Ders 14: Dinamik Listeler (List<T>)",
                        aciklama: `<p><code>List&lt;T&gt;</code> koleksiyonuna <code>.Add()</code> ile yeni elemanlar eklenir ve <code>.Count</code> ile eleman sayısı öğrenilir.</p><pre>List&lt;string&gt; isimler = new List&lt;string&gt;();\nisimler.Add("Ali");\nConsole.WriteLine(isimler.Count);</pre>`,
                        gorev: '<code>derslerListesi</code> içerisine <code>.Add()</code> ile <strong>2 adet ders</strong> ekle ve toplam eleman sayısını ekrana yazdır.',
                        baslangicKodu: 'List<string> derslerListesi = new List<string>();\n',
                        beklenenCikti: "2",
                        kurallar: { varUsed: ["derslerListesi"], anyCall: ["Add"] },
                        ipuclar: [
                            'İki kez derslerListesi.Add("..."); çağırarak listeye iki ders adı ekle.',
                            'Ardından "Console.WriteLine(derslerListesi.Count);" komutuyla eleman sayısını yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "15_Metotlar.md",
                        kisaAd: "Metotlar",
                        baslik: "Ders 15: Metotlar (Fonksiyonlar)",
                        aciklama: `<p>Belirli bir işi yapan kod bloklarını metot olarak tanımlarız. <code>return</code> sonucu geri döndürür.</p><pre>int Topla(int a, int b) {\n    return a + b;\n}\nConsole.WriteLine(Topla(4, 6));</pre>`,
                        gorev: '<code>KareAl</code> metodunun gönderilen sayının karesini döndürmesini sağla ve <strong>6</strong> sayısının karesini ekrana yazdır.',
                        baslangicKodu: 'int KareAl(int sayi)\n{\n    return 0;\n}\n',
                        beklenenCikti: "36",
                        kurallar: { methods: ["KareAl"], anyCall: ["KareAl"] },
                        ipuclar: [
                            'KareAl metodunun içindeki "return 0;" satırını "return sayi * sayi;" olarak güncelle.',
                            'Metodun dışına "Console.WriteLine(KareAl(6));" yazarak sonucu ekrana bas.'
                        ]
                    },
                    {
                        dosyaAdi: "16_SiniflarOOP.md",
                        kisaAd: "Sınıflar (OOP)",
                        baslik: "Ders 16: Sınıflar ve Nesneler (OOP)",
                        aciklama: `<p><code>class</code> ile kendi veri şablonumuzu oluşturur, <code>new</code> ile bu şablondan nesneler üretiriz.</p><pre>class Ogrenci {\n    public string Ad;\n}\nOgrenci ogr = new Ogrenci();\nogr.Ad = "Zeynep";\nConsole.WriteLine(ogr.Ad);</pre>`,
                        gorev: '<code>Araba</code> sınıfından bir nesne oluştur, <code>Marka</code> alanına <strong>Togg</strong> değerini ata ve ekrana yazdır.',
                        baslangicKodu: 'class Araba\n{\n    public string Marka;\n}\n',
                        beklenenCikti: "Togg",
                        kurallar: { classes: ["Araba"], constructs: ["new"] },
                        ipuclar: [
                            '"Araba a = new Araba();" satırı ile sınıftan yeni bir nesne üret.',
                            '"a.Marka = "Togg";" atamasını yaptıktan sonra "Console.WriteLine(a.Marka);" ile yazdır.'
                        ]
                    },
                    {
                        unite: "Ünite 4: Kupa Meydan Okumaları (Deneme Projeleri)",
                        uniteAciklama: "Her proje tamamlandığında 1 Kupa (🏆) ve +150 XP kazanırsın!",
                        projeMi: true,
                        dosyaAdi: "Proje1_VKI.md",
                        kisaAd: "Proje 1: VKİ Hesaplayıcı",
                        baslik: "Deneme Projesi 1: Vücut Kitle İndeksi (VKİ)",
                        aciklama: `<p>Sağlık hesaplaması yapan bir program yaz. <strong>Formül:</strong> <code>vki = kilo / (boy * boy)</code></p><pre>double vki = kilo / (boy * boy);</pre>`,
                        gorev: 'Verilen <code>kilo</code> ve <code>boy</code> değerleriyle VKİ hesapla. Eğer VKİ <strong>18.5\'ten küçükse</strong> <strong>Zayıf</strong>, <strong>25\'ten küçükse</strong> <strong>Normal</strong>, değilse <strong>Fazla Kilolu</strong> yazdır.',
                        baslangicKodu: 'double kilo = 72;\ndouble boy = 1.75;\n',
                        beklenenCikti: "Normal",
                        kurallar: { varUsed: ["kilo", "boy"], constructs: ["if"] },
                        ipuclar: [
                            'Önce "double vki = kilo / (boy * boy);" satırı ile vücut kitle indeksini hesapla.',
                            'if (vki < 18.5) ... else if (vki < 25) Console.WriteLine("Normal"); else ... yapısını kur.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje2_MiniATM.md",
                        kisaAd: "Proje 2: Mini ATM",
                        baslik: "Deneme Projesi 2: Mini ATM Bakiye Kontrolü",
                        aciklama: `<p>Bir banka ATM'sinin para çekme adımını simüle et.</p>`,
                        gorev: '<code>cekilecekTutar</code> bakiyeden küçük veya eşitse bakiyeden düş ve ekrana <strong>Kalan Bakiye: 650</strong> yazdır; değilse <strong>Yetersiz Bakiye</strong> yazdır.',
                        baslangicKodu: 'int bakiye = 1000;\nint cekilecekTutar = 350;\n',
                        beklenenCikti: "Kalan Bakiye: 650",
                        kurallar: { varUsed: ["bakiye", "cekilecekTutar"], constructs: ["if"] },
                        ipuclar: [
                            '"if (cekilecekTutar <= bakiye)" koşulu içinde "bakiye = bakiye - cekilecekTutar;" işlemini yap.',
                            'Ardından Console.WriteLine($"Kalan Bakiye: {bakiye}"); yazdır.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje3_NotOrtalamasi.md",
                        kisaAd: "Proje 3: Not Ortalaması",
                        baslik: "Deneme Projesi 3: Sınıf Not Ortalaması",
                        aciklama: `<p>Dizideki sınav notlarının ortalamasını döngü kullanarak hesapla.</p>`,
                        gorev: '<code>notlar</code> dizisindeki tüm notların ortalamasını hesapla ve ekrana <strong>Ortalama: 75</strong> formatında yazdır.',
                        baslangicKodu: 'int[] notlar = { 60, 80, 70, 90 };\n',
                        beklenenCikti: "Ortalama: 75",
                        kurallar: { varUsed: ["notlar"], anyConstruct: ["for", "foreach", "while"] },
                        ipuclar: [
                            'int toplam = 0; tanımlayıp foreach döngüsüyle tüm notları toplam değişkeninde biriktir.',
                            'int ortalama = toplam / notlar.Length; ile ortalamayı bul ve Console.WriteLine($"Ortalama: {ortalama}"); yazdır.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje4_SepetIndirimi.md",
                        kisaAd: "Proje 4: Sepet İndirimi",
                        baslik: "Deneme Projesi 4: E-Ticaret Sepet İndirimi",
                        aciklama: `<p><strong>500 TL ve üzeri</strong> alışverişlerde <strong>%10 indirim</strong> uygulayan sistemi kodla (tutar * 0.90).</p>`,
                        gorev: '<code>sepet</code> dizisindeki ürünlerin toplamını bul, 500 ve üzerindeyse %10 indirim uygula ve ekrana <strong>Ödenecek Tutar: 540</strong> yazdır.',
                        baslangicKodu: 'double[] sepet = { 250, 180, 170 };\n',
                        beklenenCikti: "Ödenecek Tutar: 540",
                        kurallar: { varUsed: ["sepet"], constructs: ["if"] },
                        ipuclar: [
                            'double toplam = 0; tanımlayıp foreach (double fiyat in sepet) ile ürün fiyatlarını topla.',
                            'if (toplam >= 500) { toplam = toplam * 0.90; } yaptıktan sonra Console.WriteLine($"Ödenecek Tutar: {toplam}"); yazdır.'
                        ]
                    },
                    ...[
                        { unite: "Ünite 5: Koleksiyonlar ve Arama", uniteAciklama: "Listeler, sözlükler ve veriler üzerinde arama", dosyaAdi: "21_Listeler.md", kisaAd: "Listeye Eleman Ekleme", baslik: "Ders 21: Listelerle Veri Toplama", aciklama: `<p>Dizilerin boyu sabittir. <code>List&lt;int&gt;</code> ise çalışma sırasında eleman ekleyip çıkarabileceğin bir listedir.</p><pre>List&lt;int&gt; puanlar = new List&lt;int&gt;();\npuanlar.Add(80);\nConsole.WriteLine(puanlar.Count);</pre>`, gorev: '<code>urunFiyatlari</code> listesine 120 ve 80 değerlerini ekle, toplamı hesapla ve <strong>Toplam: 200</strong> yazdır.', baslangicKodu: 'var urunFiyatlari = new List<int>();\n', beklenenCikti: "Toplam: 200", kurallar: { varUsed: ["urunFiyatlari"], anyCall: ["Add"], anyConstruct: ["foreach", "for", "while"] }, ipuclar: ['urunFiyatlari.Add(120); ve .Add(80); çağrılarını kullan; toplam için bir döngü ve bir toplam değişkeni ekle.', 'Console.WriteLine($"Toplam: {toplam}"); yazdır.'] },
                        { dosyaAdi: "22_ListedeArama.md", kisaAd: "Listede Arama", baslik: "Ders 22: Veriyi Bulma ve Filtreleme", aciklama: `<p>Bir listede koşula uyan değerleri bulmak için döngü ve <code>if</code> kullanabilirsin.</p><pre>foreach (int puan in puanlar)\n{\n    if (puan >= 80) Console.WriteLine(puan);\n}</pre>`, gorev: '<code>puanlar</code> listesindeki 70 ve üzeri puanları yazdır. Sonuç iki satırda <strong>80</strong> ve <strong>95</strong> olmalı.', baslangicKodu: 'var puanlar = new List<int> { 55, 80, 95 };\n', beklenenCikti: "80\n95", kurallar: { varUsed: ["puanlar"], constructs: ["if"], anyConstruct: ["foreach", "for", "while"] }, ipuclar: ['foreach ile puanlar listesini dolaş.', 'if (puan >= 70) içinde Console.WriteLine(puan) çağır.'] },
                        { dosyaAdi: "23_Sozluk.md", kisaAd: "Anahtar ve Değer", baslik: "Ders 23: Dictionary ile İsimli Veriler", aciklama: `<p><code>Dictionary</code>, her veriye anlamlı bir anahtarla ulaşmanı sağlar.</p><pre>var stok = new Dictionary&lt;string, int&gt;();\nstok["kalem"] = 12;</pre>`, gorev: '<code>stok</code> sözlüğüne kalem için 12 ve defter için 5 adet ekle; kalem sayısını <strong>Kalem: 12</strong> formatında yazdır.', baslangicKodu: 'var stok = new Dictionary<string, int>();\n', beklenenCikti: "Kalem: 12", kurallar: { varUsed: ["stok"], anyCall: ["Add"], anyCall2: ["WriteLine"] }, ipuclar: ['stok.Add("kalem", 12); ve stok.Add("defter", 5); kullan.', 'Console.WriteLine("Kalem: " + stok["kalem"]); biçiminde sonucu yazdır.'] },
                        { dosyaAdi: "24_Siralama.md", kisaAd: "En Büyük Değeri Bulma", baslik: "Ders 24: Karşılaştırma ve En Yüksek Değer", aciklama: `<p>Bir başlangıç değeri seçip listedeki her elemanla karşılaştırarak en yüksek değeri bulabilirsin.</p><pre>int enBuyuk = sayilar[0];\nforeach (int sayi in sayilar)\n{\n    if (sayi > enBuyuk) enBuyuk = sayi;\n}</pre>`, gorev: '<code>puanlar</code> listesindeki en yüksek değeri bul ve <strong>En yüksek: 92</strong> yazdır.', baslangicKodu: 'var puanlar = new List<int> { 64, 92, 78 };\n', beklenenCikti: "En yüksek: 92", kurallar: { varUsed: ["puanlar"], anyConstruct: ["foreach", "for", "while"], constructs: ["if"] }, ipuclar: ['int enYuksek = puanlar[0]; ile başla.', 'Her elemanı enYuksek ile karşılaştır; büyükse enYuksek değerini güncelle.'] },
                        { unite: "Ünite 6: Sağlam Program Yazma", uniteAciklama: "Metotlar, giriş doğrulama ve hata durumları", dosyaAdi: "25_Metotlar.md", kisaAd: "Yardımcı Metot Yazma", baslik: "Ders 25: Tekrarlanan İşi Metoda Taşıma", aciklama: `<p>Metotlar kodu küçük, tekrar kullanılabilir parçalara ayırır. Parametre girdi, dönüş değeri sonuçtur.</p><pre>int Topla(int a, int b)\n{\n    return a + b;\n}</pre>`, gorev: 'İki sayıyı alan <code>Topla</code> metodunu çağır ve <strong>Sonuç: 17</strong> yazdır.', baslangicKodu: 'int Topla(int a, int b)\n{\n    return a + b;\n}\n', beklenenCikti: "Sonuç: 17", kurallar: { methods: ["Topla"], anyCall: ["Topla"], anyCall2: ["WriteLine"] }, ipuclar: ['Metodu Topla(8, 9) değerleriyle çağır.', 'Sonucu Console.WriteLine($"Sonuç: {Topla(8, 9)}"); ile yazdır.'] },
                        { dosyaAdi: "26_Dogrulama.md", kisaAd: "Girdi Doğrulama", baslik: "Ders 26: Geçersiz Veriyi Yakalama", aciklama: `<p>Bir değeri kullanmadan önce kabul edilebilir aralıkta olup olmadığını kontrol et. Bu, hatalı sonuçları önler.</p><pre>if (stokAdedi &lt; 0)\n    Console.WriteLine("Geçersiz");</pre>`, gorev: '<code>stokAdedi</code> sıfırın altındaysa <strong>Geçersiz stok</strong>, değilse <strong>Stok: 4</strong> yazdır.', baslangicKodu: 'int stokAdedi = 4;\n', beklenenCikti: "Stok: 4", kurallar: { varUsed: ["stokAdedi"], constructs: ["if"] }, ipuclar: ['if (stokAdedi < 0) koşulunu kur.', 'else içinde Console.WriteLine($"Stok: {stokAdedi}"); yazdır.'] },
                        { dosyaAdi: "27_HataMesaji.md", kisaAd: "Hata Mesajını Okuma", baslik: "Ders 27: Hataları Adım Adım Çözme", aciklama: `<p>Derleme hataları satır ve konum bildirir. Önce en üstteki ilk hatayı düzelt, sonra programı yeniden çalıştır.</p><p>Bu görevde bir hata mesajını kullanıcıya anlaşılır biçimde göstereceğiz.</p>`, gorev: 'Başarısız bir işlem için <strong>İşlem tamamlanamadı</strong> mesajını ekrana yazdır.', baslangicKodu: 'string hataMesaji = "İşlem tamamlanamadı";\n', beklenenCikti: "İşlem tamamlanamadı", kurallar: { varUsed: ["hataMesaji"], anyCall: ["WriteLine"] }, ipuclar: ['Hazır hataMesaji değişkenini kullan.', 'Console.WriteLine(hataMesaji); yaz.'] },
                        { unite: "Ünite 7: Kendi Projeni Kur", uniteAciklama: "İhtiyaç belirleme, özellikleri parçalara ayırma ve mini uygulama", dosyaAdi: "28_ProjePlani.md", kisaAd: "Proje Planı", baslik: "Ders 28: Fikirden Yapılacaklar Listesine", aciklama: `<p>Bir projeye başlamadan önce kullanıcıyı, tutacağın verileri ve ekranda göstereceğin sonuçları belirle. Büyük işi küçük, kontrol edilebilir adımlara böl.</p><ul><li>Veri: harcama adı ve tutarı</li><li>İş: harcamaları listele ve toplamı bul</li><li>Kontrol: bütçe aşılmış mı?</li></ul>`, gorev: 'Örnek harcama adını ve tutarını değişkende tutup <strong>Kitap: 120 TL</strong> biçiminde yazdır.', baslangicKodu: 'string ad = "Kitap";\nint tutar = 120;\n', beklenenCikti: "Kitap: 120 TL", kurallar: { varUsed: ["ad", "tutar"], anyCall: ["WriteLine"] }, ipuclar: ['Değişkenleri metinle birleştirmek için string interpolation kullan.', 'Console.WriteLine($"{ad}: {tutar} TL");'] },
                        { dosyaAdi: "29_ProjeVerileri.md", kisaAd: "Proje Verilerini Tutma", baslik: "Ders 29: Harcama Kayıtlarını Listeleme", aciklama: `<p>Harcamaları bir listede saklayıp her kaydı ekrana yazdırarak uygulamanın ilk özelliğini oluştur.</p>`, gorev: '<code>harcamalar</code> listesindeki tutarları ayrı satırlarda yazdır: <strong>120 TL</strong> ve <strong>80 TL</strong>.', baslangicKodu: 'var harcamalar = new List<int> { 120, 80 };\n', beklenenCikti: "120 TL\n80 TL", kurallar: { varUsed: ["harcamalar"], anyConstruct: ["foreach", "for", "while"] }, ipuclar: ['foreach (int tutar in harcamalar) ile kayıtları dolaş.', 'Console.WriteLine($"{tutar} TL"); yazdır.'] },
                        { dosyaAdi: "30_ProjeButce.md", kisaAd: "Proje Özeti ve Bütçe", baslik: "Ders 30: Toplam, Bütçe ve Rapor", aciklama: `<p>Bir uygulamanın raporu ham veriyi anlamlı bilgiye çevirir. Harcamaları topla, bütçeyle karşılaştır ve durumu yaz.</p>`, gorev: '<code>harcamalar</code> listesini topla ve bütçe 500 TL ile karşılaştır. Çıktı: <strong>Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde</strong>.', baslangicKodu: 'var harcamalar = new List<int> { 120, 80, 250 };\nint butce = 500;\n', beklenenCikti: "Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde", kurallar: { varUsed: ["harcamalar", "butce"], anyConstruct: ["foreach", "for", "while"], constructs: ["if"] }, ipuclar: ['Döngüde toplam değişkenine her tutarı ekle.', 'Toplamı yazdır, ardından if/else ile bütçeyi aşıp aşmadığını yaz.'] },
                        { projeMi: true, dosyaAdi: "31_ButceTakipProjesi.md", kisaAd: "Bitirme Projesi: Bütçe Takip", baslik: "Bitirme Projesi: Küçük Bir Bütçe Takipçisi", aciklama: `<p>Artık liste, döngü ve koşulları bir araya getirerek çalışan bir konsol uygulaması kurabilirsin. Bu örnekte uygulama kayıtlı harcamaları raporlar.</p><p>Sonraki geliştirme fikirleri: kategori ekle, yeni kayıt ekle, en yüksek harcamayı bul ve bütçeyi değiştir.</p>`, gorev: '<code>harcamalar</code> listesinin toplamını hesapla, bütçeyi kontrol et ve istenen üç satırlı raporu üret. Bu örnekte listedeki tutarları kullan; kendi kategorilerini ekleme fikrini proje notlarına yaz.', baslangicKodu: 'var harcamalar = new List<int> { 120, 80, 250 };\nint butce = 500;\n', beklenenCikti: "Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde", kurallar: { varUsed: ["harcamalar", "butce"], anyConstruct: ["foreach", "for", "while"], constructs: ["if"] }, ipuclar: ['Önce bir toplam değişkeni ve döngü oluştur.', 'Toplam, bütçe ve durum satırlarını ayrı ayrı yazdır.'] }
                    ].map((ders, i) => ({ unite: ders.unite || (i < 4 ? "Ünite 5: Koleksiyonlar ve Arama" : i < 7 ? "Ünite 6: Sağlam Program Yazma" : "Ünite 7: Kendi Projeni Kur"), ...ders }))
                ]
            },

            python: {
                id: "python",
                ad: "Python",
                rozet: "PY",
                rozetSinifi: "badge-py",
                dosyaAdi: "main.py",
                monacoDil: "python",
                aktif: true,
                aciklama: "Sade ve anlaşılır sözdizimiyle öğrenmesi en kolay dillerden biridir. Yapay zeka, veri bilimi, otomasyon ve web geliştirme alanlarında liderdir.",
                dersler: [
                    {
                        unite: "Ünite 1: Python Temelleri",
                        uniteAciklama: "print komutu, değişkenler ve f-string formatı",
                        dosyaAdi: "01_MerhabaPython.py",
                        kisaAd: "Ekrana Yazdırma",
                        baslik: "Ders 1: Ekrana Yazı Yazdırma (print)",
                        aciklama: `<p>Python dilinde ekrana yazı yazdırmak için <code>print()</code> fonksiyonu kullanılır. Python'da satır sonuna noktalı virgül konmaz.</p><pre>print("Merhaba Python")</pre>`,
                        gorev: 'Editörü kullanarak ekrana <strong>Merhaba Dünya</strong> yazdıran Python kodunu yaz ve çalıştır.',
                        baslangicKodu: 'print("")',
                        beklenenCikti: "Merhaba Dünya",
                        kurallar: { anyCall: ["print"] },
                        ipuclar: [
                            'Metni çift tırnak veya tek tırnak içerisine yazmalısın: print("...")',
                            'Tırnakların içine Merhaba Dünya yazıp kodu çalıştır.'
                        ]
                    },
                    {
                        dosyaAdi: "02_Degiskenler.py",
                        kisaAd: "Değişkenler ve Matematik",
                        baslik: "Ders 2: Değişkenler ve Sayılar",
                        aciklama: `<p>Python'da değişken tanımlarken veri tipi (int, string vb.) yazmana gerek yoktur; Python değeri otomatik tanır.</p><pre>a = 10\nb = 20\nprint(a + b)</pre>`,
                        gorev: '<code>sayi1</code> değeri <strong>15</strong> ve <code>sayi2</code> değeri <strong>25</strong> olan iki değişken tanımlayıp toplamlarını ekrana yazdır.',
                        baslangicKodu: 'sayi1 = 15\n',
                        beklenenCikti: "40",
                        kurallar: { varUsed: ["sayi1", "sayi2"], operators: ["+"] },
                        ipuclar: [
                            'İkinci satıra "sayi2 = 25" yazarak değişkeni tanımla.',
                            'Altına "print(sayi1 + sayi2)" yazarak sonucu ekrana bastır.'
                        ]
                    },
                    {
                        dosyaAdi: "03_FString.py",
                        kisaAd: "Metin Formatlama (f-string)",
                        baslik: "Ders 3: Metin Birleştirme (f-string)",
                        aciklama: `<p>Metinlerin içine değişken yerleştirmek için tırnağın başına <code>f</code> harfi koyar ve değişkeni süslü parantez <code>{ }</code> içine yazarız.</p><pre>ad = "Ece"\nprint(f"Selam {ad}")</pre>`,
                        gorev: '<code>dil</code> değişkenini kullanarak ekrana <strong>Ben Python öğreniyorum</strong> yazdır.',
                        baslangicKodu: 'dil = "Python"\n',
                        beklenenCikti: "Ben Python öğreniyorum",
                        kurallar: { varUsed: ["dil"] },
                        ipuclar: [
                            'Tırnağın hemen başına f koymalısın: print(f"...")',
                            'Tam komut: print(f"Ben {dil} öğreniyorum")'
                        ]
                    },
                    {
                        dosyaAdi: "04_TurDonusumu.py",
                        kisaAd: "Tür Dönüşümleri",
                        baslik: "Ders 4: Tür Dönüşümleri (int / str)",
                        aciklama: `<p>Metin olarak tutulan bir sayıyı tam sayıya çevirmek için <code>int()</code> fonksiyonu kullanılır.</p><pre>yazi = "30"\nsayi = int(yazi)\nprint(sayi + 5)</pre>`,
                        gorev: '<code>metin_sayi</code> değişkenini <code>int()</code> ile sayıya çevirip üzerine <strong>15</strong> ekleyerek ekrana yazdır.',
                        baslangicKodu: 'metin_sayi = "45"\n',
                        beklenenCikti: "60",
                        kurallar: { varUsed: ["metin_sayi"], anyCall: ["int"] },
                        ipuclar: [
                            'int(metin_sayi) ifadesi "45" metnini 45 sayısına dönüştürür.',
                            '"print(int(metin_sayi) + 15)" yazarak sonucu ekrana yazdır.'
                        ]
                    },
                    {
                        unite: "Ünite 2: Koşullar ve Döngüler",
                        uniteAciklama: "Girinti (indentation) mantığı, if-elif-else ve döngüler",
                        dosyaAdi: "05_Kosullar.py",
                        kisaAd: "Karar (if - else)",
                        baslik: "Ders 5: Karar Yapıları (if - else)",
                        aciklama: `<p>Python'da süslü parantez yerine <strong>iki nokta (:)</strong> ve <strong>4 boşluk girinti (Tab)</strong> kullanılır.</p><pre>puan = 80\nif puan >= 50:\n    print("Geçti")\nelse:\n    print("Kaldı")</pre>`,
                        gorev: '<code>notu</code> değişkeni <strong>50 ve üzerindeyse</strong> <strong>Geçti</strong>, değilse <strong>Kaldı</strong> yazdır.',
                        baslangicKodu: 'notu = 75\n',
                        beklenenCikti: "Geçti",
                        kurallar: { varUsed: ["notu"], constructs: ["if", "else"] },
                        ipuclar: [
                            '"if notu >= 50:" satırının altındaki print komutunu 1 Tab (4 boşluk) içeriden yaz.',
                            'else: bloğunun altına da girintili şekilde print("Kaldı") yaz.'
                        ]
                    },
                    {
                        dosyaAdi: "06_Elif.py",
                        kisaAd: "Çoklu Koşul (elif)",
                        baslik: "Ders 6: Çoklu Koşullar (elif)",
                        aciklama: `<p>Python'da "else if" kısaltılarak <code>elif</code> şeklinde yazılır.</p><pre>hiz = 70\nif hiz > 90:\n    print("Hızlı")\nelif hiz >= 50:\n    print("Normal")\nelse:\n    print("Yavaş")</pre>`,
                        gorev: '<code>sicaklik</code> <strong>30\'dan büyükse</strong> <strong>Sıcak</strong>, <strong>15 ve üzerindeyse</strong> <strong>Ilık</strong>, değilse <strong>Soğuk</strong> yazdır.',
                        baslangicKodu: 'sicaklik = 22\n',
                        beklenenCikti: "Ilık",
                        kurallar: { varUsed: ["sicaklik"], constructs: ["if", "elif"] },
                        ipuclar: [
                            'if sicaklik > 30: bloğundan sonra elif sicaklik >= 15: bloğunu yaz.',
                            'elif bloğunun içinde girintili olarak print("Ilık") yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "07_ForRange.py",
                        kisaAd: "For ve range()",
                        baslik: "Ders 7: Döngüler (for ve range)",
                        aciklama: `<p><code>range(1, 6)</code> fonksiyonu 1'den başlayıp 6'ya kadar (6 hariç, yani 1-5 arası) sayılar üretir.</p><pre>for i in range(1, 4):\n    print(i)</pre>`,
                        gorev: '<code>for</code> döngüsü ve <code>range()</code> kullanarak alt alta <strong>1</strong>\'den <strong>5</strong>\'e kadar olan sayıları yazdır.',
                        baslangicKodu: '',
                        beklenenCikti: "1\n2\n3\n4\n5",
                        kurallar: { constructs: ["for"], anyCall: ["range"] },
                        ipuclar: [
                            'range(1, 6) ifadesi 1, 2, 3, 4, 5 sayılarını üretir.',
                            '"for i in range(1, 6):" yazıp alt satırda girintili olarak "print(i)" yaz.'
                        ]
                    },
                    {
                        dosyaAdi: "08_WhileDongusu.py",
                        kisaAd: "While Döngüsü",
                        baslik: "Ders 8: Koşullu Döngü (while)",
                        aciklama: `<p>Koşul doğru olduğu sürece çalışan döngüdür.</p><pre>x = 3\nwhile x > 0:\n    print(x)\n    x -= 1</pre>`,
                        gorev: '<code>while</code> döngüsü ile <code>sayac</code> değişkenini <strong>3</strong>\'ten <strong>1</strong>\'e kadar geriye doğru yazdır.',
                        baslangicKodu: 'sayac = 3\n',
                        beklenenCikti: "3\n2\n1",
                        kurallar: { varUsed: ["sayac"], constructs: ["while"] },
                        ipuclar: [
                            '"while sayac > 0:" döngüsü başlat.',
                            'İçeride önce print(sayac) yazdır, sonra sayac -= 1 ile sayacı azalt.'
                        ]
                    },
                    {
                        unite: "Ünite 3: Listeler, Fonksiyonlar ve Sınıflar",
                        uniteAciklama: "Python veri yapıları, def fonksiyonları ve OOP",
                        dosyaAdi: "09_Listeler.py",
                        kisaAd: "Listeler (Lists)",
                        baslik: "Ders 9: Listeler ve İndeksleme",
                        aciklama: `<p>Listeler köşeli parantez <code>[]</code> ile tanımlanır. İndeks numarası <strong>0</strong>'dan başlar.</p><pre>renkler = ["Kırmızı", "Mavi"]\nprint(renkler[0])</pre>`,
                        gorev: '<code>sehirler</code> listesinin 2. elemanı olan <strong>İstanbul</strong> değerini ekrana yazdır.',
                        baslangicKodu: 'sehirler = ["Ankara", "İstanbul", "İzmir"]\n',
                        beklenenCikti: "İstanbul",
                        kurallar: { varUsed: ["sehirler"], constructs: ["indexAccess"] },
                        ipuclar: [
                            'İlk eleman 0. indekste, ikinci eleman 1. indekstedir.',
                            '"print(sehirler[1])" yazarak İstanbul değerini ekrana yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "10_ListeMetotlari.py",
                        kisaAd: "Liste Metotları",
                        baslik: "Ders 10: Listeye Eleman Ekleme (append & len)",
                        aciklama: `<p>Listeye yeni eleman eklemek için <code>.append()</code>, eleman sayısını bulmak için <code>len()</code> kullanılır.</p><pre>dersler = []\ndersler.append("Matematik")\nprint(len(dersler))</pre>`,
                        gorev: '<code>diller</code> listesine <code>.append()</code> ile <strong>"Lua"</strong> ekle ve listenin yeni uzunluğunu <code>len()</code> ile ekrana yazdır.',
                        baslangicKodu: 'diller = ["C#", "Python"]\n',
                        beklenenCikti: "3",
                        kurallar: { varUsed: ["diller"], anyCall: ["append"], anyCall2: ["len"] },
                        ipuclar: [
                            'diller.append("Lua") satırı ile listeye 3. elemanı ekle.',
                            'Ardından "print(len(diller))" komutuyla eleman sayısını yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "11_ListeDongu.py",
                        kisaAd: "Liste Toplamı",
                        baslik: "Ders 11: Liste Elemanlarını Toplama",
                        aciklama: `<p><code>for</code> döngüsü ile liste elemanları üzerinde doğrudan gezebilir veya <code>sum()</code> fonksiyonunu kullanabilirsin.</p><pre>sayilar = [5, 10]\ntoplam = 0\nfor s in sayilar:\n    toplam += s\nprint(toplam)</pre>`,
                        gorev: '<code>puanlar</code> listesindeki tüm sayıların toplamını hesaplayıp ekrana yazdır.',
                        baslangicKodu: 'puanlar = [10, 20, 30]\n',
                        beklenenCikti: "60",
                        kurallar: { varUsed: ["puanlar"], anyConstructOrCall: ["for", "while", "sum"] },
                        ipuclar: [
                            'toplam = 0 tanımlayıp for p in puanlar: döngüsüyle toplam += p yapabilirsin.',
                            'Veya doğrudan print(sum(puanlar)) yazarak toplamı ekrana basabilirsin.'
                        ]
                    },
                    {
                        dosyaAdi: "12_Sozlukler.py",
                        kisaAd: "Sözlükler (Dict)",
                        baslik: "Ders 12: Sözlükler (Dictionary)",
                        aciklama: `<p>Sözlükler (<code>{}</code>) verileri <strong>anahtar: değer</strong> çiftleri halinde saklar.</p><pre>ogrenci = {"ad": "Ali", "yas": 17}\nprint(ogrenci["ad"])</pre>`,
                        gorev: '<code>arac</code> sözlüğündeki <strong>"marka"</strong> anahtarının değerini ekrana yazdır.',
                        baslangicKodu: 'arac = {"marka": "Togg", "yil": 2026}\n',
                        beklenenCikti: "Togg",
                        kurallar: { varUsed: ["arac"], constructs: ["indexAccess"] },
                        ipuclar: [
                            'Sözlükten değer okumak için köşeli parantez içinde anahtar adını yaz: arac["marka"]',
                            '"print(arac["marka"])" yazarak ekrana Togg yazdır.'
                        ]
                    },
                    {
                        dosyaAdi: "13_Fonksiyonlar.py",
                        kisaAd: "Fonksiyonlar (def)",
                        baslik: "Ders 13: Fonksiyon Tanımlama (def)",
                        aciklama: `<p>Python'da fonksiyonlar <code>def</code> anahtar kelimesiyle tanımlanır.</p><pre>def topla(a, b):\n    return a + b\n\nprint(topla(3, 4))</pre>`,
                        gorev: '<code>kare_al</code> fonksiyonunun sayının karesini döndürmesini sağla ve <strong>7</strong> sayısının karesini ekrana yazdır.',
                        baslangicKodu: 'def kare_al(sayi):\n    return 0\n',
                        beklenenCikti: "49",
                        kurallar: { methods: ["kare_al"], anyCall: ["kare_al"] },
                        ipuclar: [
                            'Fonksiyon içindeki "return 0" satırını "return sayi * sayi" olarak değiştir.',
                            'Girintisiz olarak en alta "print(kare_al(7))" yaz.'
                        ]
                    },
                    {
                        dosyaAdi: "14_Siniflar.py",
                        kisaAd: "Sınıflar (class)",
                        baslik: "Ders 14: Sınıflar ve Nesneler",
                        aciklama: `<p>Python'da <code>class</code> ile sınıf oluşturulur ve sınıf adıyla nesne üretilir.</p><pre>class Oyuncu:\n    seviye = 1\n\no = Oyuncu()\nprint(o.seviye)</pre>`,
                        gorev: '<code>Kahraman</code> sınıfından bir nesne oluştur, <code>isim</code> özelliğini <strong>"Atlas"</strong> yap ve ekrana yazdır.',
                        baslangicKodu: 'class Kahraman:\n    isim = ""\n',
                        beklenenCikti: "Atlas",
                        kurallar: { classes: ["Kahraman"], anyCall: ["Kahraman"] },
                        ipuclar: [
                            'k = Kahraman() satırı ile yeni bir nesne oluştur.',
                            'k.isim = "Atlas" atamasını yapıp print(k.isim) yazdır.'
                        ]
                    },
                    {
                        unite: "Ünite 4: Python Kupa Meydan Okumaları",
                        uniteAciklama: "Her proje tamamlandığında 1 Kupa (🏆) ve +150 XP kazanırsın!",
                        projeMi: true,
                        dosyaAdi: "Proje1_VKI.py",
                        kisaAd: "Proje 1: VKİ Hesaplayıcı",
                        baslik: "Python Projesi 1: Vücut Kitle İndeksi",
                        aciklama: `<p><strong>Formül:</strong> <code>vki = kilo / (boy * boy)</code></p>`,
                        gorev: 'VKİ <strong>18.5\'ten küçükse</strong> <strong>Zayıf</strong>, <strong>25\'ten küçükse</strong> <strong>Normal</strong>, değilse <strong>Fazla Kilolu</strong> yazdır.',
                        baslangicKodu: 'kilo = 72\nboy = 1.75\n',
                        beklenenCikti: "Normal",
                        kurallar: { varUsed: ["kilo", "boy"], constructs: ["if"] },
                        ipuclar: [
                            'vki = kilo / (boy * boy) satırı ile indeksi hesapla.',
                            'if vki < 18.5: ... elif vki < 25: print("Normal") else: ... yapısını kur.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje2_MiniATM.py",
                        kisaAd: "Proje 2: Mini ATM",
                        baslik: "Python Projesi 2: Mini ATM Bakiye Kontrolü",
                        aciklama: `<p>Hesaptaki bakiyeyi kontrol ederek para çekme işlemini tamamla.</p>`,
                        gorev: '<code>cekilecek</code> bakiyeden küçük veya eşitse bakiyeden düş ve <strong>Kalan Bakiye: 650</strong> yazdır; değilse <strong>Yetersiz Bakiye</strong> yazdır.',
                        baslangicKodu: 'bakiye = 1000\ncekilecek = 350\n',
                        beklenenCikti: "Kalan Bakiye: 650",
                        kurallar: { varUsed: ["bakiye", "cekilecek"], constructs: ["if"] },
                        ipuclar: [
                            'if cekilecek <= bakiye: koşulu içinde bakiye = bakiye - cekilecek yap.',
                            'print(f"Kalan Bakiye: {bakiye}") ile kalan bakiyeyi ekrana yazdır.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje3_Ortalama.py",
                        kisaAd: "Proje 3: Not Ortalaması",
                        baslik: "Python Projesi 3: Sınıf Not Ortalaması",
                        aciklama: `<p>Listedeki notların tam sayı ortalamasını (<code>//</code> operatörü ile) hesapla.</p>`,
                        gorev: '<code>notlar</code> listesindeki notların ortalamasını bul ve <strong>Ortalama: 75</strong> formatında yazdır.',
                        baslangicKodu: 'notlar = [60, 80, 70, 90]\n',
                        beklenenCikti: "Ortalama: 75",
                        kurallar: { varUsed: ["notlar"], anyConstructOrCall: ["for", "while", "sum"] },
                        ipuclar: [
                            'ort = sum(notlar) // len(notlar) formülü ile tam sayı ortalamasını hesaplayabilirsin.',
                            'print(f"Ortalama: {ort}") yazarak ekrana bas.'
                        ]
                    },
                    {
                        projeMi: true,
                        dosyaAdi: "Proje4_Sepet.py",
                        kisaAd: "Proje 4: Sepet İndirimi",
                        baslik: "Python Projesi 4: E-Ticaret Sepet İndirimi",
                        aciklama: `<p>Toplam tutar <strong>500 ve üzerindeyse</strong> <strong>%10 indirim</strong> uygula (<code>int(toplam * 0.9)</code>).</p>`,
                        gorev: '<code>sepet</code> toplamını hesapla, 500 ve üzerindeyse %10 indirim uygula ve <strong>Ödenecek Tutar: 540</strong> yazdır.',
                        baslangicKodu: 'sepet = [250, 180, 170]\n',
                        beklenenCikti: "Ödenecek Tutar: 540",
                        kurallar: { varUsed: ["sepet"], constructs: ["if"] },
                        ipuclar: [
                            'toplam = sum(sepet) ile toplam tutarı bul.',
                            'if toplam >= 500: toplam = int(toplam * 0.9) yaptıktan sonra print(f"Ödenecek Tutar: {toplam}") yazdır.'
                        ]
                    },
                    ...[
                        { unite: "Ünite 5: Koleksiyonlar ve Arama", dosyaAdi: "19_Listeler.py", kisaAd: "Listeye Eleman Ekleme", baslik: "Ders 19: Listelerle Veri Toplama", aciklama: `<p>Listeler, çalışma sırasında yeni eleman ekleyip çıkarabileceğin sıralı veri koleksiyonlarıdır.</p><pre>puanlar = []\npuanlar.append(80)\nprint(len(puanlar))</pre>`, gorev: '<code>urun_fiyatlari</code> listesine 120 ve 80 değerlerini ekle, toplamı hesapla ve <strong>Toplam: 200</strong> yazdır.', baslangicKodu: 'urun_fiyatlari = []\n', beklenenCikti: "Toplam: 200", kurallar: { varUsed: ["urun_fiyatlari"], anyCall: ["append"], anyCall2: ["sum"] }, ipuclar: ['append ile 120 ve 80 değerlerini ekle.', 'print(f"Toplam: {sum(urun_fiyatlari)}") ile sonucu göster.'] },
                        { dosyaAdi: "20_ListedeArama.py", kisaAd: "Listede Arama", baslik: "Ders 20: Veriyi Bulma ve Filtreleme", aciklama: `<p>Döngü ve <code>if</code> kullanarak belirli koşula uyan kayıtları seçebilirsin.</p>`, gorev: '<code>puanlar</code> listesindeki 70 ve üzeri puanları yazdır. Sonuç iki satırda <strong>80</strong> ve <strong>95</strong> olmalı.', baslangicKodu: 'puanlar = [55, 80, 95]\n', beklenenCikti: "80\n95", kurallar: { varUsed: ["puanlar"], constructs: ["if"], anyConstruct: ["for", "while"] }, ipuclar: ['for puan in puanlar: ile listeyi dolaş.', 'if puan >= 70: koşulunda puanı yazdır.'] },
                        { dosyaAdi: "21_Sozluk.py", kisaAd: "Anahtar ve Değer", baslik: "Ders 21: Sözlüklerle İsimli Veriler", aciklama: `<p>Python sözlükleri, anahtar-değer çiftleriyle veriye anlamlı bir ad üzerinden ulaşır.</p><pre>stok = {"kalem": 12}\nprint(stok["kalem"])</pre>`, gorev: '<code>stok</code> sözlüğüne kalem için 12 ve defter için 5 adet ekle; kalem sayısını <strong>Kalem: 12</strong> yazdır.', baslangicKodu: 'stok = {}\n', beklenenCikti: "Kalem: 12", kurallar: { varUsed: ["stok"], anyCall: ["print"] }, ipuclar: ['stok["kalem"] = 12 ve stok["defter"] = 5 ile değerleri ata.', 'print(f"Kalem: {stok[\'kalem\']}") yazdır.'] },
                        { dosyaAdi: "22_EnYuksek.py", kisaAd: "En Büyük Değeri Bulma", baslik: "Ders 22: Karşılaştırma ve En Yüksek Değer", aciklama: `<p>Başlangıçta listedeki ilk değeri en yüksek kabul et; listedeki diğer değerlerle karşılaştırarak güncelle.</p>`, gorev: '<code>puanlar</code> listesindeki en yüksek değeri bul ve <strong>En yüksek: 92</strong> yazdır.', baslangicKodu: 'puanlar = [64, 92, 78]\n', beklenenCikti: "En yüksek: 92", kurallar: { varUsed: ["puanlar"], anyConstruct: ["for", "while"], constructs: ["if"] }, ipuclar: ['en_yuksek = puanlar[0] ile başla.', 'for puan in puanlar döngüsünde daha büyük değeri bulursan en_yuksek değerini güncelle.'] },
                        { unite: "Ünite 6: Sağlam Program Yazma", dosyaAdi: "23_Fonksiyonlar.py", kisaAd: "Yardımcı Fonksiyon Yazma", baslik: "Ders 23: Tekrarlanan İşi Fonksiyona Taşıma", aciklama: `<p>Fonksiyonlar tekrar kullanılabilir kod parçalarıdır. Parametre girdi, <code>return</code> ise geri verilen sonuçtur.</p><pre>def topla(a, b):\n    return a + b</pre>`, gorev: 'İki sayıyı alan <code>topla</code> fonksiyonunu çağır ve <strong>Sonuç: 17</strong> yazdır.', baslangicKodu: 'def topla(a, b):\n    return a + b\n', beklenenCikti: "Sonuç: 17", kurallar: { methods: ["topla"], anyCall: ["topla"], anyCall2: ["print"] }, ipuclar: ['Fonksiyonu topla(8, 9) değerleriyle çağır.', 'print(f"Sonuç: {topla(8, 9)}") yaz.'] },
                        { dosyaAdi: "24_Dogrulama.py", kisaAd: "Girdi Doğrulama", baslik: "Ders 24: Geçersiz Veriyi Yakalama", aciklama: `<p>Bir değeri kullanmadan önce kabul edilebilir olup olmadığını kontrol et. Böylece program hatalı veriye göre işlem yapmaz.</p>`, gorev: '<code>stok_adedi</code> sıfırın altındaysa <strong>Geçersiz stok</strong>, değilse <strong>Stok: 4</strong> yazdır.', baslangicKodu: 'stok_adedi = 4\n', beklenenCikti: "Stok: 4", kurallar: { varUsed: ["stok_adedi"], constructs: ["if"] }, ipuclar: ['if stok_adedi < 0: koşulunu kur.', 'else: içinde print(f"Stok: {stok_adedi}") yaz.'] },
                        { dosyaAdi: "25_HataMesaji.py", kisaAd: "Hata Mesajını Okuma", baslik: "Ders 25: Hata Mesajları ve Çözüm Adımları", aciklama: `<p>Hata mesajları sorunun türünü ve çoğu zaman satırını söyler. Önce ilk hatayı düzeltip programı tekrar çalıştır.</p><p>Şimdi anlaşılır bir hata mesajı değişkende tutacağız.</p>`, gorev: 'Başarısız bir işlem için <strong>İşlem tamamlanamadı</strong> mesajını yazdır.', baslangicKodu: 'hata_mesaji = "İşlem tamamlanamadı"\n', beklenenCikti: "İşlem tamamlanamadı", kurallar: { varUsed: ["hata_mesaji"], anyCall: ["print"] }, ipuclar: ['Hazır hata_mesaji değişkenini kullan.', 'print(hata_mesaji) yaz.'] },
                        { unite: "Ünite 7: Kendi Projeni Kur", dosyaAdi: "26_ProjePlani.py", kisaAd: "Proje Planı", baslik: "Ders 26: Fikirden Yapılacaklar Listesine", aciklama: `<p>Projeye başlamadan önce hangi verileri tutacağını, hangi işlemleri yapacağını ve nasıl sonuç göstereceğini yaz.</p><ul><li>Veri: harcama adı ve tutarı</li><li>İş: kayıtları listele, toplamı bul</li><li>Kontrol: bütçe aşıldı mı?</li></ul>`, gorev: 'Örnek harcama adını ve tutarını değişkende tutup <strong>Kitap: 120 TL</strong> yazdır.', baslangicKodu: 'ad = "Kitap"\ntutar = 120\n', beklenenCikti: "Kitap: 120 TL", kurallar: { varUsed: ["ad", "tutar"], anyCall: ["print"] }, ipuclar: ['Değişkenleri f-string içinde kullan.', 'print(f"{ad}: {tutar} TL") yaz.'] },
                        { dosyaAdi: "27_ProjeVerileri.py", kisaAd: "Proje Verilerini Tutma", baslik: "Ders 27: Harcama Kayıtlarını Listeleme", aciklama: `<p>Harcama tutarlarını bir listede sakla ve döngüyle her kaydı göster. Bu, uygulamanın ilk çalışan özelliğidir.</p>`, gorev: '<code>harcamalar</code> listesindeki tutarları ayrı satırlarda yazdır: <strong>120 TL</strong> ve <strong>80 TL</strong>.', baslangicKodu: 'harcamalar = [120, 80]\n', beklenenCikti: "120 TL\n80 TL", kurallar: { varUsed: ["harcamalar"], anyConstruct: ["for", "while"] }, ipuclar: ['for tutar in harcamalar: ile kayıtları dolaş.', 'print(f"{tutar} TL") yazdır.'] },
                        { dosyaAdi: "28_ProjeButce.py", kisaAd: "Proje Özeti ve Bütçe", baslik: "Ders 28: Toplam, Bütçe ve Rapor", aciklama: `<p>Harcamaları topla, bütçeyle karşılaştır ve kullanıcıya kısa bir özet ver.</p>`, gorev: '<code>harcamalar</code> listesini topla ve bütçeyi kontrol et. Çıktı: <strong>Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde</strong>.', baslangicKodu: 'harcamalar = [120, 80, 250]\nbutce = 500\n', beklenenCikti: "Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde", kurallar: { varUsed: ["harcamalar", "butce"], anyCall: ["sum"], constructs: ["if"] }, ipuclar: ['toplam = sum(harcamalar) ile hesapla.', 'if/else ile bütçeyi karşılaştırıp üç satırı yazdır.'] },
                        { projeMi: true, dosyaAdi: "29_ButceTakipProjesi.py", kisaAd: "Bitirme Projesi: Bütçe Takip", baslik: "Bitirme Projesi: Küçük Bir Bütçe Takipçisi", aciklama: `<p>Listeleri, döngüleri ve koşulları birleştirerek çalışan bir konsol uygulaması oluştur. Örnek, kayıtlı harcamalardan bütçe raporu üretir.</p><p>Geliştirme fikirleri: kategori ekle, yeni kayıt gir, en yüksek harcamayı göster, bütçeyi değiştir.</p>`, gorev: '<code>harcamalar</code> listesinin toplamını hesapla, bütçeyi kontrol et ve üç satırlı raporu üret. Bu örnekte listedeki tutarları kullan; yeni kategoriler eklemeyi sonraki proje adımı olarak planla.', baslangicKodu: 'harcamalar = [120, 80, 250]\nbutce = 500\n', beklenenCikti: "Toplam: 450\nBütçe: 500\nDurum: Bütçe içinde", kurallar: { varUsed: ["harcamalar", "butce"], anyCall: ["sum"], constructs: ["if"] }, ipuclar: ['Önce toplamı bul ve bütçe ile karşılaştır.', 'Sonucu Toplam, Bütçe ve Durum satırlarıyla yazdır.'] }
                    ].map((ders, i) => ({ unite: ders.unite || (i < 4 ? "Ünite 5: Koleksiyonlar ve Arama" : i < 7 ? "Ünite 6: Sağlam Program Yazma" : "Ünite 7: Kendi Projeni Kur"), ...ders }))
                ]
            },

            cpp: {
                id: "cpp",
                ad: "C++",
                rozet: "C++",
                rozetSinifi: "badge-cpp",
                aktif: false,
                aciklama: "Yüksek performanslı sistem programlama, oyun motorları (Unreal Engine) ve gömülü sistemlerin vazgeçilmez dili."
            },

            lua: {
                id: "lua",
                ad: "Lua",
                rozet: "LUA",
                rozetSinifi: "badge-lua",
                aktif: false,
                aciklama: "Hafif, hızlı ve esnek betik dili. Roblox Studio ve pek çok oyun motorunda oyun mekanikleri geliştirmek için kullanılır."
            }
        };
