        const mufredat = window.mufredat;

const DURUM_ANAHTARI = "kod_akademisi_durum_v2";
const MUFREDAT_SURUMU = 2;
const ESKI_DERS_DOSYALARI = {
    v1: {
        csharp: ["01_MerhabaDunya.md", "02_Degiskenler.md", "03_OndalikliSayilar.md", "04_Metinler.md", "05_Mantiksal.md", "06_TurDonusumleri.md", "07_Kosullar.md", "08_CokluKosullar.md", "09_SwitchCase.md", "10_ForDongusu.md", "11_WhileDongusu.md", "12_Diziler.md", "13_ForeachDongusu.md", "14_Listeler.md", "15_Metotlar.md", "16_SiniflarOOP.md", "Proje1_VKI.md", "Proje2_MiniATM.md", "Proje3_NotOrtalamasi.md", "Proje4_SepetIndirimi.md"],
        python: ["01_MerhabaPython.py", "02_Degiskenler.py", "03_FString.py", "04_TurDonusumu.py", "05_Kosullar.py", "06_Elif.py", "07_ForRange.py", "08_WhileDongusu.py", "09_Listeler.py", "10_ListeMetotlari.py", "11_ListeDongu.py", "12_Sozlukler.py", "13_Fonksiyonlar.py", "14_Siniflar.py", "Proje1_VKI.py", "Proje2_MiniATM.py", "Proje3_Ortalama.py", "Proje4_Sepet.py"]
    },
    v2: {
        csharp: ["01_MerhabaDunya.md", "02_Degiskenler.md", "03_OndalikliSayilar.md", "04_Metinler.md", "05_Mantiksal.md", "06_TurDonusumleri.md", "07_Kosullar.md", "08_CokluKosullar.md", "09_SwitchCase.md", "10_ForDongusu.md", "11_WhileDongusu.md", "12_Diziler.md", "13_ForeachDongusu.md", "14_Listeler.md", "15_Metotlar.md", "16_SiniflarOOP.md", "Proje1_VKI.md", "Proje2_MiniATM.md", "Proje3_NotOrtalamasi.md", "Proje4_SepetIndirimi.md", "21_Listeler.md", "22_ListedeArama.md", "23_Sozluk.md", "24_Siralama.md", "25_Metotlar.md", "26_Dogrulama.md", "27_HataMesaji.md", "28_ProjePlani.md", "29_ProjeVerileri.md", "30_ProjeButce.md", "31_ButceTakipProjesi.md"],
        python: ["01_MerhabaPython.py", "02_Degiskenler.py", "03_FString.py", "04_TurDonusumu.py", "05_Kosullar.py", "06_Elif.py", "07_ForRange.py", "08_WhileDongusu.py", "09_Listeler.py", "10_ListeMetotlari.py", "11_ListeDongu.py", "12_Sozlukler.py", "13_Fonksiyonlar.py", "14_Siniflar.py", "Proje1_VKI.py", "Proje2_MiniATM.py", "Proje3_Ortalama.py", "Proje4_Sepet.py", "19_Listeler.py", "20_ListedeArama.py", "21_Sozluk.py", "22_EnYuksek.py", "23_Fonksiyonlar.py", "24_Dogrulama.py", "25_HataMesaji.py", "26_ProjePlani.py", "27_ProjeVerileri.py", "28_ProjeButce.py", "29_ButceTakipProjesi.py"]
    }
};
let varsayilanDurum = {
            xp: 0,
            kupalar: 0,
            kalanIpucu: 5,
            tamamlananlar: { csharp: [], python: [] },
            acilanIpuclari: { csharp: {}, python: {} },
            kodTaslaklari: {},
            tamamlanmaTarihleri: {},
            gunlukSeri: 0,
            gunlukHedef: 2,
            sonCalismaTarihi: null,
            mufredatSurumu: MUFREDAT_SURUMU
        };

        function eskiDersIndexiniBul(dilId, eskiIndex, kaynakSurumu) {
            const eskiDosya = ESKI_DERS_DOSYALARI[kaynakSurumu]?.[dilId]?.[eskiIndex];
            if (!eskiDosya) return -1;
            return mufredat[dilId]?.dersler.findIndex(ders => ders.id === eskiDosya || ders.dosyaAdi === eskiDosya) ?? -1;
        }

        function eskiDersKaydiniTasi(kayit, kaynakSurumu) {
            const tasinanTamamlananlar = { csharp: [], python: [] };
            const tasinanIpuclari = { csharp: {}, python: {} };
            const tasinanTaslaklar = {};
            const tasinanTarihler = {};

            for (const dilId of ["csharp", "python"]) {
                for (const eskiIndex of kayit.tamamlananlar?.[dilId] || []) {
                    const yeniIndex = eskiDersIndexiniBul(dilId, eskiIndex, kaynakSurumu);
                    if (yeniIndex >= 0 && !tasinanTamamlananlar[dilId].includes(yeniIndex)) tasinanTamamlananlar[dilId].push(yeniIndex);
                }
                for (const [eskiIndex, miktar] of Object.entries(kayit.acilanIpuclari?.[dilId] || {})) {
                    const yeniIndex = eskiDersIndexiniBul(dilId, Number(eskiIndex), kaynakSurumu);
                    if (yeniIndex >= 0) tasinanIpuclari[dilId][yeniIndex] = miktar;
                }
            }

            for (const [anahtar, deger] of Object.entries(kayit.kodTaslaklari || {})) {
                const eslesme = /^(csharp|python):(\d+)$/.exec(anahtar);
                if (!eslesme) continue;
                const [, dilId, eskiIndex] = eslesme;
                const yeniIndex = eskiDersIndexiniBul(dilId, Number(eskiIndex), kaynakSurumu);
                if (yeniIndex >= 0) tasinanTaslaklar[`${dilId}:${yeniIndex}`] = deger;
            }

            for (const [anahtar, deger] of Object.entries(kayit.tamamlanmaTarihleri || {})) {
                const eslesme = /^(csharp|python):(\d+)$/.exec(anahtar);
                if (!eslesme) continue;
                const [, dilId, eskiIndex] = eslesme;
                const yeniIndex = eskiDersIndexiniBul(dilId, Number(eskiIndex), kaynakSurumu);
                if (yeniIndex >= 0) tasinanTarihler[`${dilId}:${yeniIndex}`] = deger;
            }

            return { tamamlananlar: tasinanTamamlananlar, acilanIpuclari: tasinanIpuclari, kodTaslaklari: tasinanTaslaklar, tamamlanmaTarihleri: tasinanTarihler };
        }

        function durumuYukle() {
            try {
                const yeniKayit = JSON.parse(localStorage.getItem(DURUM_ANAHTARI) || "null");
                const eskiKayit = yeniKayit ? null : JSON.parse(localStorage.getItem("kod_akademisi_durum_v1") || "null");
                const kayit = yeniKayit || eskiKayit || {};
                const surum = kayit.mufredatSurumu === MUFREDAT_SURUMU ? MUFREDAT_SURUMU : eskiKayit ? "v1" : "v2";
                const tasinmisKayit = surum === MUFREDAT_SURUMU ? kayit : { ...kayit, ...eskiDersKaydiniTasi(kayit, surum), mufredatSurumu: MUFREDAT_SURUMU };
                const sonuc = {
                    ...varsayilanDurum,
                    ...tasinmisKayit,
                    tamamlananlar: { ...varsayilanDurum.tamamlananlar, ...(tasinmisKayit.tamamlananlar || {}) },
                    acilanIpuclari: { ...varsayilanDurum.acilanIpuclari, ...(tasinmisKayit.acilanIpuclari || {}) },
                    kodTaslaklari: tasinmisKayit.kodTaslaklari || {},
                    tamamlanmaTarihleri: tasinmisKayit.tamamlanmaTarihleri || {},
                    gunlukSeri: Number.isFinite(tasinmisKayit.gunlukSeri) ? tasinmisKayit.gunlukSeri : 0,
                    gunlukHedef: [1, 2, 3, 5].includes(Number(tasinmisKayit.gunlukHedef)) ? Number(tasinmisKayit.gunlukHedef) : 2,
                    mufredatSurumu: MUFREDAT_SURUMU
                };
                if (surum !== MUFREDAT_SURUMU) {
                    try { localStorage.setItem(DURUM_ANAHTARI, JSON.stringify(sonuc)); } catch { }
                }
                return sonuc;
            } catch {
                return structuredClone(varsayilanDurum);
            }
        }

        let durum = durumuYukle();
        let aktifDilId = "csharp";
        let aktifDersIndex = 0;
        let monacoEditor = null;
        let editorSurumu = 0;
        let sonCalistirma = -1;
        let analizZamanlayici = null;
        let taslakZamanlayici = null;

        function temaDugmeleriniGuncelle() {
            const koyu = document.documentElement.dataset.theme === "dark";
            document.querySelectorAll(".theme-toggle").forEach(btn => {
                btn.textContent = koyu ? "Açık tema" : "Koyu tema";
                btn.setAttribute("aria-pressed", String(koyu));
            });
        }

        function temayiDegistir() {
            const yeniTema = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = yeniTema;
            try { localStorage.setItem("kod_akademisi_tema_v1", yeniTema); } catch { }
            temaDugmeleriniGuncelle();
        }

        try {
            document.documentElement.dataset.theme = localStorage.getItem("kod_akademisi_tema_v1") === "dark" ? "dark" : "light";
        } catch {
            document.documentElement.dataset.theme = "light";
        }

        function durumuKaydet() {
            localStorage.setItem(DURUM_ANAHTARI, JSON.stringify(durum));
            hudGuncelle();
        }

        function bugununTarihi() {
            const simdi = new Date();
            return `${simdi.getFullYear()}-${String(simdi.getMonth() + 1).padStart(2, "0")}-${String(simdi.getDate()).padStart(2, "0")}`;
        }

        function tarihFarki(guncel, onceki) {
            if (!guncel || !onceki) return Infinity;
            const [gy, ga, gg] = guncel.split("-").map(Number);
            const [oy, oa, og] = onceki.split("-").map(Number);
            return Math.round((Date.UTC(gy, ga - 1, gg) - Date.UTC(oy, oa - 1, og)) / 86400000);
        }

        function bugunTamamlananDersSayisi() {
            const bugun = bugununTarihi();
            return Object.values(durum.tamamlanmaTarihleri).filter(tarih => tarih === bugun).length;
        }

        function calismaGununuKaydet() {
            const bugun = bugununTarihi();
            if (durum.sonCalismaTarihi !== bugun) {
                durum.gunlukSeri = tarihFarki(bugun, durum.sonCalismaTarihi) === 1
                    ? (durum.gunlukSeri || 0) + 1
                    : 1;
                durum.sonCalismaTarihi = bugun;
            }
        }

        function dersTaslakAnahtari(dilId = aktifDilId, dersIndex = aktifDersIndex) {
            return `${dilId}:${dersIndex}`;
        }

        function taslagiKaydet() {
            if (sonCalistirma === editorSurumu) {
                terminaliTemizle();
                document.getElementById("cikti").textContent = "Kod değişti. Güncel sonucu görmek için tekrar çalıştır.";
            }
            editorSurumu++;
            if (document.getElementById("workspaceScreen").classList.contains("hidden")) return;
            if (atolye) return projeKaydet();
            if (!monacoEditor && !document.getElementById("fallbackTextarea")) return;
            durum.kodTaslaklari[dersTaslakAnahtari()] = getEditorKodu();
            clearTimeout(taslakZamanlayici);
            taslakZamanlayici = setTimeout(() => {
                try { localStorage.setItem(DURUM_ANAHTARI, JSON.stringify(durum)); } catch { }
            }, 250);
        }

        window.addEventListener("pagehide", () => {
            if (document.getElementById("workspaceScreen").classList.contains("hidden")) return;
            if (atolye) return projeKaydet();
            if (!monacoEditor && !document.getElementById("fallbackTextarea")) return;
            durum.kodTaslaklari[dersTaslakAnahtari()] = getEditorKodu();
            try { localStorage.setItem(DURUM_ANAHTARI, JSON.stringify(durum)); } catch { }
        });

        function metniNormallestir(metin) {
            return metin
                .replace(/\r\n/g, "\n")
                .trim()
                .toLocaleLowerCase('tr-TR')
                .replace(/ğ/g, 'g')
                .replace(/ü/g, 'u')
                .replace(/ş/g, 's')
                .replace(/ı/g, 'i')
                .replace(/i̇/g, 'i')
                .replace(/ö/g, 'o')
                .replace(/ç/g, 'c');
        }

        function hudGuncelle() {
            document.getElementById("homeXp").innerText = durum.xp;
            document.getElementById("homeTrophies").innerText = durum.kupalar;
            document.getElementById("pathXp").innerText = durum.xp;
            document.getElementById("pathTrophies").innerText = durum.kupalar;
            document.getElementById("pathHints").innerText = durum.kalanIpucu;
            document.getElementById("wsXp").innerText = durum.xp;
        }

        function ekraniGoster(ekranId) {
            editorSurumu++;
            if (ekranId !== "workspaceScreen") atolye = null;
            document.getElementById("homeScreen").classList.add("hidden");
            document.getElementById("pathScreen").classList.add("hidden");
            document.getElementById("workspaceScreen").classList.add("hidden");
            document.getElementById(ekranId).classList.remove("hidden");
        }

        function anaEkranaDon() {
            anaEkraniCiz();
            ekraniGoster("homeScreen");
        }

        function yolaDon() {
            yoluCiz();
            ekraniGoster("pathScreen");
        }

        function diliSec(dilId) {
            const dil = mufredat[dilId];
            if (!dil || !dil.aktif) return;
            aktifDilId = dilId;
            durum.sonSecilenDil = dilId;
            durumuKaydet();
            yoluCiz();
            ekraniGoster("pathScreen");
        }

        function siradakiDers(dilId) {
            const dil = mufredat[dilId];
            if (!dil || !dil.aktif) return null;
            const bitenler = durum.tamamlananlar[dilId] || [];
            const index = dil.dersler.findIndex((_, i) => !bitenler.includes(i));
            return index < 0 ? null : { dil, index, ders: dil.dersler[index] };
        }

        function ogrenmeyeDevamEt() {
            const tercihEdilen = siradakiDers(durum.sonSecilenDil);
            const sonraki = tercihEdilen
                || Object.keys(mufredat).map(siradakiDers).find(Boolean);
            if (!sonraki) {
                diliSec(durum.sonSecilenDil || "csharp");
                return;
            }
            aktifDilId = sonraki.dil.id;
            aktifDersIndex = sonraki.index;
            durum.sonSecilenDil = aktifDilId;
            durumuKaydet();
            ekraniGoster("workspaceScreen");
            dersiYukle();
        }

        function ogrenmeOzetiniCiz() {
            const aktifDiller = Object.values(mufredat).filter(dil => dil.aktif);
            const toplamDers = aktifDiller.reduce((toplam, dil) => toplam + dil.dersler.length, 0);
            const tamamlananDers = aktifDiller.reduce((toplam, dil) => toplam + (durum.tamamlananlar[dil.id] || []).length, 0);
            const gunlukHedef = durum.gunlukHedef || 2;
            const gunlukIlerleme = Math.min(bugunTamamlananDersSayisi(), gunlukHedef);
            const seriDevamEdiyor = tarihFarki(bugununTarihi(), durum.sonCalismaTarihi) <= 1;
            const sonraki = siradakiDers(durum.sonSecilenDil) || aktifDiller.map(dil => siradakiDers(dil.id)).find(Boolean);
            const dashboard = document.getElementById("studyDashboard");

            dashboard.innerHTML = `
                <div class="dashboard-next">
                    <div class="dashboard-eyebrow">ÖĞRENME PLANI</div>
                    <h2>${sonraki ? "Kaldığın yerden devam et" : "Harika iş, tüm dersleri tamamladın!"}</h2>
                    <p>${sonraki ? `${sonraki.dil.ad} · ${sonraki.ders.baslik}` : "Yeni bir dil seçerek öğrenmeye devam edebilirsin."}</p>
                    <button class="dashboard-continue" onclick="ogrenmeyeDevamEt()">${sonraki ? "Derse devam et →" : "Ders yolunu aç →"}</button>
                </div>
                <div class="dashboard-metrics">
                    <div class="dashboard-metric"><span>ÇALIŞMA SERİSİ</span><strong>${seriDevamEdiyor ? durum.gunlukSeri : 0} gün</strong></div>
                    <div class="dashboard-metric"><span>TAMAMLANAN DERS</span><strong>${tamamlananDers} / ${toplamDers}</strong></div>
                    <div class="dashboard-goal">
                        <div><span>Bugünkü hedef</span><strong>${gunlukIlerleme} / ${gunlukHedef} ders</strong></div>
                        <div class="goal-controls"><div class="goal-track"><span style="width:${Math.round((gunlukIlerleme / gunlukHedef) * 100)}%"></span></div>
                        <label>Günlük hedef <select aria-label="Günlük ders hedefi" onchange="gunlukHedefiAyarla(this.value)">${[1, 2, 3, 5].map(sayi => `<option value="${sayi}" ${sayi === gunlukHedef ? "selected" : ""}>${sayi} ders</option>`).join("")}</select></label></div>
                    </div>
                    <button class="dashboard-badges" onclick="rozetleriAc()">Rozetler · ${kazanilanRozetSayisi()}/${ROZETLER.length}</button>
                </div>`;
        }

        function gunlukHedefiAyarla(deger) {
            const hedef = Number(deger);
            if (![1, 2, 3, 5].includes(hedef)) return;
            durum.gunlukHedef = hedef;
            durumuKaydet();
            ogrenmeOzetiniCiz();
        }

        const ROZETLER = [
            { ad: "İlk Adım", aciklama: "İlk dersini tamamla.", kosul: ({ ders }) => ders >= 1 },
            { ad: "Düzenli Çalışan", aciklama: "5 ders tamamla.", kosul: ({ ders }) => ders >= 5 },
            { ad: "Meraklı", aciklama: "10 ders tamamla.", kosul: ({ ders }) => ders >= 10 },
            { ad: "Uygulamacı", aciklama: "İlk proje dersini tamamla.", kosul: ({ proje }) => proje >= 1 },
            { ad: "Üretici", aciklama: "5 proje görevi tamamla.", kosul: ({ proje }) => proje >= 5 },
            { ad: "Bir Haftalık Seri", aciklama: "7 günlük çalışma serisine ulaş.", kosul: ({ seri }) => seri >= 7 },
            { ad: "Hedef Tamam", aciklama: "Günlük hedefine ulaş.", kosul: ({ bugun, hedef }) => bugun >= hedef },
            { ad: "Kurs Mezunu", aciklama: "Bir dilin tüm derslerini bitir.", kosul: ({ kurs }) => kurs }
        ];

        function rozetDurumu() {
            const tamamlanan = Object.entries(durum.tamamlananlar).flatMap(([dilId, dersler]) => (dersler || []).map(index => ({ dilId, index })));
            const proje = tamamlanan.filter(({ dilId, index }) => mufredat[dilId]?.dersler[index]?.projeMi).length;
            const kurs = Object.values(mufredat).some(dil => dil.aktif && dil.dersler.length > 0 && dil.dersler.every((_, index) => (durum.tamamlananlar[dil.id] || []).includes(index)));
            return { ders: tamamlanan.length, proje, seri: durum.gunlukSeri || 0, bugun: bugunTamamlananDersSayisi(), hedef: durum.gunlukHedef || 2, kurs };
        }

        function kazanilanRozetSayisi() {
            const bilgiler = rozetDurumu();
            return ROZETLER.filter(rozet => rozet.kosul(bilgiler)).length;
        }

        function rozetleriAc() {
            const bilgiler = rozetDurumu();
            document.getElementById("achievementList").innerHTML = ROZETLER.map(rozet => {
                const acik = rozet.kosul(bilgiler);
                return `<article class="achievement-card ${acik ? "earned" : "locked"}"><span class="achievement-icon">${acik ? "★" : "◇"}</span><div><strong>${rozet.ad}</strong><p>${rozet.aciklama}</p></div><span class="achievement-state">${acik ? "Kazanıldı" : "Kilitli"}</span></article>`;
            }).join("");
            document.getElementById("achievementDialog").showModal();
        }

        const SOZLUK = [
            ["Algoritma", "Bir problemi çözmek için izlenen, sıralı ve sonlu adımlar.", "Bir sayının tek mi çift mi olduğunu bulma adımları."],
            ["Değişken", "Programda kullanacağımız veriye isim veren alan.", "int yas = 16; içindeki yas bir değişkendir."],
            ["Veri tipi", "Bir değerin hangi tür bilgiyi tuttuğunu belirtir.", "int tam sayı, string metin, bool doğru/yanlış tutar."],
            ["Koşul", "Bir ifade doğruysa farklı, yanlışsa farklı kod çalıştırır.", "if (puan >= 50)"],
            ["Döngü", "Kod parçasını belirli koşullarla tekrar çalıştırır.", "for ve while döngü örnekleridir."],
            ["Dizi / Liste", "Birden çok değeri sıralı biçimde saklar.", "int[] notlar = {70, 85, 90};"],
            ["Sözlük (Dictionary)", "Anahtar-değer çiftleriyle veriye isim üzerinden ulaşır.", "Ürün kodunu ürün adıyla eşleştirebilirsin."],
            ["Metot / Fonksiyon", "Belirli işi yapan, çağrıldığında çalışan isimli kod bölümü.", "Topla(3, 4) bir fonksiyon çağrısıdır."],
            ["Parametre", "Bir metoda gönderilen girdinin adıdır.", "Topla(int a, int b) metodunda a ve b parametredir."],
            ["Dönüş değeri", "Metodun hesaplayıp çağıran koda geri verdiği sonuç.", "return toplam;"],
            ["Sınıf ve nesne", "Sınıf taslaktır; nesne bu taslaktan oluşturulan örnektir.", "Urun sınıfından bir kalem nesnesi üretilebilir."],
            ["Hata ayıklama", "Programdaki hatanın kaynağını bulup düzeltme süreci.", "Değişkenleri ve hata mesajını incelemek yardımcı olur."],
            ["Test", "Kodun beklenen sonucu üretip üretmediğini kontrol eder.", "2 + 3 işleminin sonucunun 5 olduğunu doğrulamak."],
            ["Doğrulama", "Kullanıcı girdisinin kurallara uygunluğunu kontrol eder.", "Negatif miktar girilmesini engellemek."],
            ["İstisna", "Çalışma sırasında oluşan ve ele alınabilen hata durumudur.", "Sayı beklerken metin girilmesi dönüşüm hatası verebilir."]
        ];

        function sozluguAc() {
            sozlukSonuclariniCiz();
            document.getElementById("glossaryDialog").showModal();
            document.getElementById("glossarySearch").focus();
        }

        function sozlukSonuclariniCiz() {
            const arama = metniNormallestir(document.getElementById("glossarySearch").value);
            document.getElementById("glossaryList").innerHTML = SOZLUK.filter(([terim, aciklama, ornek]) => metniNormallestir(`${terim} ${aciklama} ${ornek}`).includes(arama))
                .map(([terim, aciklama, ornek]) => `<article class="glossary-item"><h3>${terim}</h3><p>${aciklama}</p><code>${ornek}</code></article>`).join("") || `<p class="empty-state">Bu aramayla eşleşen terim yok.</p>`;
        }

        function testRaporunuCiz({ calisma, cikti, yapi }) {
            const testler = [
                ["Kod çalıştı", calisma, calisma ? "Program sorunsuz çalıştı." : "Önce derleme veya çalışma hatasını düzelt."],
                ["Beklenen çıktı", cikti, cikti ? "Çıktı görevdeki sonuçla eşleşti." : "Ekrana yazdırdığın sonucu görevle karşılaştır."],
                ["Kod kuralları", yapi, yapi === null ? "Program çalıştıktan sonra bu kontrol yapılacak." : yapi ? "Gerekli değişken ve yapılar bulundu." : "Görevde istenen kod yapısını tamamla."]
            ];
            document.getElementById("durum").innerHTML = `<section class="test-report" aria-live="polite"><h3>Görev kontrolü</h3>${testler.map(([baslik, tamam, aciklama]) => `<div class="test-row ${tamam === null ? "pending" : tamam ? "passed" : "failed"}"><span>${tamam === null ? "–" : tamam ? "✓" : "·"}</span><div><strong>${baslik}</strong><small>${aciklama}</small></div><b>${tamam === null ? "Bekliyor" : tamam ? "Geçti" : "Eksik"}</b></div>`).join("")}</section>`;
        }

        function anaEkraniCiz() {
            hudGuncelle();
            ogrenmeOzetiniCiz();
            const grid = document.getElementById("langGrid");
            let html = "";

            Object.values(mufredat).forEach(dil => {
                if (dil.aktif) {
                    const toplam = dil.dersler.length;
                    const biten = (durum.tamamlananlar[dil.id] || []).length;
                    const yuzde = Math.round((biten / toplam) * 100);

                    html += `
                        <div class="lang-card" onclick="diliSec('${dil.id}')">
                            <div>
                                <div class="lang-top">
                                    <div class="lang-badge ${dil.rozetSinifi}">${dil.rozet}</div>
                                    <span class="status-tag tag-active">Aktif Müfredat</span>
                                </div>
                                <h2>${dil.ad}</h2>
                                <p>${dil.aciklama}</p>
                            </div>
                            <div>
                                <div class="progress-wrap">
                                    <div class="progress-labels">
                                        <span>İlerleme: ${biten} / ${toplam} Adım</span>
                                        <span>%${yuzde}</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill" style="width: ${yuzde}%"></div>
                                    </div>
                                </div>
                                <button class="start-lang-btn">${biten > 0 ? 'Yola Devam Et →' : 'Öğrenmeye Başla →'}</button>
                            </div>
                        </div>
                    `;
                } else {
                    html += `
                        <div class="lang-card locked">
                            <div>
                                <div class="lang-top">
                                    <div class="lang-badge ${dil.rozetSinifi}">${dil.rozet}</div>
                                    <span class="status-tag tag-soon">Yakında Eklenecek</span>
                                </div>
                                <h2>${dil.ad}</h2>
                                <p>${dil.aciklama}</p>
                            </div>
                            <div>
                                <button class="start-lang-btn" disabled>🔒 Yakında Açılacak</button>
                            </div>
                        </div>
                    `;
                }
            });

            grid.innerHTML = html;
        }

        function yoluCiz() {
            hudGuncelle();
            const dil = mufredat[aktifDilId];
            const tamamlananListesi = durum.tamamlananlar[aktifDilId] || [];
            document.getElementById("pathLangTitle").innerText = `${dil.ad} İlerleme Yolu`;

            let siradakiIndex = 0;
            while (tamamlananListesi.includes(siradakiIndex) && siradakiIndex < dil.dersler.length - 1) {
                siradakiIndex++;
            }

            const wrapper = document.getElementById("pathWrapper");
            let html = "";

            dil.dersler.forEach((ders, idx) => {
                if (ders.unite) {
                    const projeSinifi = ders.projeMi ? "project-unit" : "";
                    html += `
                        <div class="unit-banner ${projeSinifi}">
                            <div>
                                <h3>${ders.unite}</h3>
                                <p>${ders.uniteAciklama}</p>
                            </div>
                            <span class="unit-type">${ders.projeMi ? 'PROJE' : 'ÜNİTE'}</span>
                        </div>
                    `;
                }

                const tamamlandi = tamamlananListesi.includes(idx);
                const suAnki = !tamamlandi && idx === siradakiIndex;
                const kilitli = !tamamlandi && idx > siradakiIndex;

                let durumSinifi = "node-locked";
                let ikon = "—";

                if (tamamlandi) {
                    durumSinifi = "node-completed";
                    ikon = "✓";
                } else if (suAnki) {
                    durumSinifi = "node-current";
                    ikon = idx + 1;
                }

                if (ders.projeMi) durumSinifi += " node-project";

                const balonHtml = suAnki ? `<div class="start-bubble">SIRADAKİ</div>` : "";
                const tiklama = kilitli ? "" : `onclick="derseBasla(${idx})"`;

                html += `
                    <div class="path-node-row">
                        <button class="node-btn ${durumSinifi}" ${tiklama} title="${kilitli ? 'Önceki adımı tamamla' : ders.baslik}">
                            ${ikon}
                        </button>
                        <div class="node-label">${ders.kisaAd}</div>
                        ${balonHtml}
                    </div>
                `;
            });

            wrapper.innerHTML = html;
        }

        function derseBasla(index) {
            aktifDersIndex = index;
            ekraniGoster("workspaceScreen");
            dersiYukle();
        }

        function kodOnerileriniKaydet(monaco) {
            monaco.languages.registerCompletionItemProvider("csharp", {
                triggerCharacters: ["."],
                provideCompletionItems: function (model, position) {
                    const textUntilPosition = model.getValueInRange({
                        startLineNumber: position.lineNumber, startColumn: 1,
                        endLineNumber: position.lineNumber, endColumn: position.column
                    });
                    const word = model.getWordUntilPosition(position);
                    const range = {
                        startLineNumber: position.lineNumber, endLineNumber: position.lineNumber,
                        startColumn: word.startColumn, endColumn: word.endColumn
                    };
                    const K = monaco.languages.CompletionItemKind;
                    const Snippet = monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet;

                    const dotMatch = textUntilPosition.match(/([a-zA-Z_]\w*)\.\w*$/);
                    if (dotMatch) {
                        const prefix = dotMatch[1];
                        if (prefix === "Console") {
                            return {
                                suggestions: [
                                    { label: "WriteLine", kind: K.Method, insertText: "WriteLine($0);", insertTextRules: Snippet, detail: "Console.WriteLine()", range },
                                    { label: "Write", kind: K.Method, insertText: "Write($0);", insertTextRules: Snippet, detail: "Console.Write()", range }
                                ]
                            };
                        }
                        if (prefix === "Convert") {
                            return {
                                suggestions: [
                                    { label: "ToInt32", kind: K.Method, insertText: "ToInt32($1)", insertTextRules: Snippet, detail: "Convert.ToInt32()", range },
                                    { label: "ToDouble", kind: K.Method, insertText: "ToDouble($1)", insertTextRules: Snippet, detail: "Convert.ToDouble()", range }
                                ]
                            };
                        }
                        return {
                            suggestions: [
                                { label: "Length", kind: K.Property, insertText: "Length", detail: "Dizi/Metin uzunluğu", range },
                                { label: "Count", kind: K.Property, insertText: "Count", detail: "Liste eleman sayısı", range },
                                { label: "Add", kind: K.Method, insertText: "Add($1);", insertTextRules: Snippet, detail: "Listeye ekle", range },
                                { label: "ToUpper", kind: K.Method, insertText: "ToUpper()", detail: "Büyük harfe çevir", range },
                                { label: "ToLower", kind: K.Method, insertText: "ToLower()", detail: "Küçük harfe çevir", range }
                            ]
                        };
                    }

                    const oneriler = [
                        { label: "cw", kind: K.Snippet, insertText: "Console.WriteLine($0);", insertTextRules: Snippet, detail: "Console.WriteLine()", range },
                        { label: "for", kind: K.Snippet, insertText: "for (int i = 0; i < $1; i++)\n{\n\t$0\n}", insertTextRules: Snippet, detail: "for döngüsü", range },
                        { label: "foreach", kind: K.Snippet, insertText: "foreach (var $1 in $2)\n{\n\t$0\n}", insertTextRules: Snippet, detail: "foreach döngüsü", range },
                        { label: "if", kind: K.Snippet, insertText: "if ($1)\n{\n\t$0\n}", insertTextRules: Snippet, detail: "if koşulu", range },
                        { label: "ifelse", kind: K.Snippet, insertText: "if ($1)\n{\n\t$2\n}\nelse\n{\n\t$0\n}", insertTextRules: Snippet, detail: "if-else bloğu", range },
                        { label: "while", kind: K.Snippet, insertText: "while ($1)\n{\n\t$0\n}", insertTextRules: Snippet, detail: "while döngüsü", range },
                        { label: "Console", kind: K.Class, insertText: "Console", range },
                        { label: "Convert", kind: K.Class, insertText: "Convert", range },
                        { label: "List", kind: K.Class, insertText: "List<$1>", insertTextRules: Snippet, range },
                        { label: "int", kind: K.Keyword, insertText: "int ", range },
                        { label: "string", kind: K.Keyword, insertText: "string ", range },
                        { label: "double", kind: K.Keyword, insertText: "double ", range },
                        { label: "bool", kind: K.Keyword, insertText: "bool ", range },
                        { label: "else", kind: K.Keyword, insertText: "else\n{\n\t$0\n}", insertTextRules: Snippet, range },
                        { label: "return", kind: K.Keyword, insertText: "return ", range }
                    ];

                    const tamKod = model.getValue();
                    const varRegex = /\b(?:int|string|double|bool|char|var|Araba)\s+([a-zA-Z_]\w*)/g;
                    const eklenen = new Set();
                    let m;
                    while ((m = varRegex.exec(tamKod)) !== null) {
                        if (!eklenen.has(m[1])) {
                            eklenen.add(m[1]);
                            oneriler.push({ label: m[1], kind: K.Variable, insertText: m[1], detail: "Değişken", range });
                        }
                    }
                    return { suggestions: oneriler };
                }
            });

            monaco.languages.registerCompletionItemProvider("python", {
                triggerCharacters: ["."],
                provideCompletionItems: function (model, position) {
                    const textUntilPosition = model.getValueInRange({
                        startLineNumber: position.lineNumber, startColumn: 1,
                        endLineNumber: position.lineNumber, endColumn: position.column
                    });
                    const word = model.getWordUntilPosition(position);
                    const range = {
                        startLineNumber: position.lineNumber, endLineNumber: position.lineNumber,
                        startColumn: word.startColumn, endColumn: word.endColumn
                    };
                    const K = monaco.languages.CompletionItemKind;
                    const Snippet = monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet;

                    if (/\.\w*$/.test(textUntilPosition)) {
                        return {
                            suggestions: [
                                { label: "append", kind: K.Method, insertText: "append($1)", insertTextRules: Snippet, detail: "Listeye eleman ekler", range },
                                { label: "upper", kind: K.Method, insertText: "upper()", detail: "Metni BÜYÜK harfe çevirir", range },
                                { label: "lower", kind: K.Method, insertText: "lower()", detail: "Metni küçük harfe çevirir", range },
                                { label: "strip", kind: K.Method, insertText: "strip()", detail: "Baştaki ve sondaki boşlukları siler", range },
                                { label: "replace", kind: K.Method, insertText: "replace($1, $2)", insertTextRules: Snippet, detail: "Metin değiştirir", range }
                            ]
                        };
                    }

                    const oneriler = [
                        { label: "print", kind: K.Function, insertText: "print($0)", insertTextRules: Snippet, detail: "Ekrana yazdırır", range },
                        { label: "range", kind: K.Function, insertText: "range($1, $2)", insertTextRules: Snippet, detail: "Sayı aralığı üretir", range },
                        { label: "len", kind: K.Function, insertText: "len($1)", insertTextRules: Snippet, detail: "Uzunluk / eleman sayısı", range },
                        { label: "sum", kind: K.Function, insertText: "sum($1)", insertTextRules: Snippet, detail: "Liste elemanlarını toplar", range },
                        { label: "int", kind: K.Function, insertText: "int($1)", insertTextRules: Snippet, detail: "Tam sayıya dönüştürür", range },
                        { label: "str", kind: K.Function, insertText: "str($1)", insertTextRules: Snippet, detail: "Metne dönüştürür", range },
                        { label: "float", kind: K.Function, insertText: "float($1)", insertTextRules: Snippet, detail: "Ondalıklı sayıya dönüştürür", range },
                        { label: "for", kind: K.Snippet, insertText: "for ${1:i} in ${2:range(5)}:\n\t$0", insertTextRules: Snippet, detail: "for döngüsü", range },
                        { label: "while", kind: K.Snippet, insertText: "while ${1:kosul}:\n\t$0", insertTextRules: Snippet, detail: "while döngüsü", range },
                        { label: "if", kind: K.Snippet, insertText: "if ${1:kosul}:\n\t$0", insertTextRules: Snippet, detail: "if koşulu", range },
                        { label: "ifelse", kind: K.Snippet, insertText: "if ${1:kosul}:\n\t$2\nelse:\n\t$0", insertTextRules: Snippet, detail: "if-else bloğu", range },
                        { label: "elif", kind: K.Snippet, insertText: "elif ${1:kosul}:\n\t$0", insertTextRules: Snippet, detail: "elif koşulu", range },
                        { label: "def", kind: K.Snippet, insertText: "def ${1:fonksiyon_adi}(${2:parametre}):\n\t$0", insertTextRules: Snippet, detail: "Fonksiyon tanımla", range },
                        { label: "class", kind: K.Snippet, insertText: "class ${1:SinifAdi}:\n\t$0", insertTextRules: Snippet, detail: "Sınıf tanımla", range },
                        { label: "return", kind: K.Keyword, insertText: "return ", range },
                        { label: "True", kind: K.Keyword, insertText: "True", range },
                        { label: "False", kind: K.Keyword, insertText: "False", range }
                    ];

                    const tamKod = model.getValue();
                    const varRegex = /^([a-zA-Z_]\w*)\s*=/gm;
                    const eklenen = new Set();
                    let m;
                    while ((m = varRegex.exec(tamKod)) !== null) {
                        if (!eklenen.has(m[1])) {
                            eklenen.add(m[1]);
                            oneriler.push({ label: m[1], kind: K.Variable, insertText: m[1], detail: "Değişken", range });
                        }
                    }
                    return { suggestions: oneriler };
                }
            });
        }

        async function canliHataKontrolu() {
            if (!monacoEditor) return;
            const surum = editorSurumu;
            try {
                const yanit = await fetch("/analiz", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ kod: monacoEditor.getValue(), dil: aktifDilId })
                });
                if (!yanit.ok) return;
                const hatalar = await yanit.json();
                if (surum !== editorSurumu || sonCalistirma === surum) return;
                const markers = hatalar.map(h => ({
                    severity: monaco.MarkerSeverity.Error,
                    startLineNumber: h.baslangicSatir,
                    startColumn: h.baslangicSutun,
                    endLineNumber: h.bitisSatir,
                    endColumn: h.bitisSutun,
                    message: h.mesaj
                }));
                monaco.editor.setModelMarkers(monacoEditor.getModel(), "kod_analiz", markers);
                document.getElementById("problemCountTab").innerText = `Sorunlar (${hatalar.length})`;
            } catch (e) { }
        }

        if (typeof require !== "undefined") {
            require.config({ paths: { vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs" } });
            require(["vs/editor/editor.main"], function () {
                kodOnerileriniKaydet(monaco);

                const container = document.getElementById("editorContainer");
                const mevcutKod = getEditorKodu();
                container.innerHTML = "";
                monacoEditor = monaco.editor.create(container, {
                    value: mevcutKod,
                    language: mufredat[aktifDilId].monacoDil,
                    theme: "vs-dark",
                    fontSize: 15,
                    fontFamily: "Consolas, 'Courier New', monospace",
                    automaticLayout: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    padding: { top: 14 },
                    quickSuggestions: { other: true, comments: false, strings: false },
                    suggestOnTriggerCharacters: true,
                    snippetSuggestions: "top",
                    tabCompletion: "on",
                    wordBasedSuggestions: "off"
                });

                monacoEditor.onDidChangeModelContent(() => {
                    taslagiKaydet();
                    clearTimeout(analizZamanlayici);
                    analizZamanlayici = setTimeout(canliHataKontrolu, 650);
                });

                monacoEditor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function () {
                    koduCalistir();
                });
            });
        }

        function getEditorKodu() {
            return monacoEditor ? monacoEditor.getValue() : document.getElementById("fallbackTextarea").value;
        }

        function setEditorKodu(kod, monacoDil) {
            if (monacoEditor) {
                const model = monacoEditor.getModel();
                monaco.editor.setModelLanguage(model, monacoDil);
                monacoEditor.setValue(kod);
            } else {
                document.getElementById("fallbackTextarea").value = kod;
            }
        }

        document.getElementById("fallbackTextarea").addEventListener("input", taslagiKaydet);

        function terminaliTemizle() {
            editorSurumu++;
            const ciktiDiv = document.getElementById("cikti");
            ciktiDiv.innerText = "";
            ciktiDiv.classList.remove("cikti-hata");
            document.getElementById("durum").innerHTML = "";
        }

        function ipucuKullan() {
            if (!durum.acilanIpuclari[aktifDilId]) durum.acilanIpuclari[aktifDilId] = {};
            const dersKullanilan = durum.acilanIpuclari[aktifDilId][aktifDersIndex] || 0;

            if (dersKullanilan >= 2 || durum.kalanIpucu <= 0) return;

            durum.acilanIpuclari[aktifDilId][aktifDersIndex] = dersKullanilan + 1;
            durum.kalanIpucu--;
            durumuKaydet();
            ipucuArayuzunuGuncelle();
        }

        function ipucuArayuzunuGuncelle() {
            const dil = mufredat[aktifDilId];
            const ders = dil.dersler[aktifDersIndex];
            const dilIpuclari = durum.acilanIpuclari[aktifDilId] || {};
            const dersKullanilan = dilIpuclari[aktifDersIndex] || 0;

            const btn = document.getElementById("ipucuBtn");
            const listDiv = document.getElementById("ipucuListesi");
            if (!btn || !listDiv) return;

            if (dersKullanilan >= 2) {
                btn.disabled = true;
                btn.innerText = `İpuçları açıldı (2/2)`;
            } else if (durum.kalanIpucu <= 0) {
                btn.disabled = true;
                btn.innerText = `İpucu hakkın bitti (0/5)`;
            } else {
                btn.disabled = false;
                btn.innerText = `İpucu göster (${dersKullanilan}/2 · kalan ${durum.kalanIpucu})`;
            }

            let html = "";
            for (let i = 0; i < dersKullanilan; i++) {
                html += `<div class="hint-item"><strong>İpucu ${i + 1}:</strong> ${ders.ipuclar[i]}</div>`;
            }
            listDiv.innerHTML = html;
        }

        function dersiYukle() {
            editorSurumu++;
            document.querySelector(".path-return-btn").textContent = "‹ Kursa dön";
            document.querySelector(".lesson-footer").classList.remove("hidden");
            document.getElementById("dersIcerigi").scrollTop = 0;
            const dil = mufredat[aktifDilId];
            const ders = dil.dersler[aktifDersIndex];
            const tamamlananListesi = durum.tamamlananlar[aktifDilId] || [];
            const uniteDersi = [...dil.dersler.slice(0, aktifDersIndex + 1)].reverse().find(adim => adim.unite);
            const uniteAdi = uniteDersi?.unite || `${dil.ad} Öğrenme Yolu`;
            const seviye = aktifDersIndex < 4 ? "Başlangıç" : aktifDersIndex < 11 ? "Temel" : "Uygulama";
            const tahminiDakika = Math.max(6, Math.min(18, Math.round((ders.aciklama.length + ders.gorev.length) / 110)));

            document.getElementById("tabLessonName").innerText = ders.dosyaAdi;
            document.getElementById("editorFileBadge").innerText = dil.rozet;
            document.getElementById("editorFileName").innerText = dil.dosyaAdi;

            document.getElementById("dersIcerigi").innerHTML = `
                <div class="lesson-meta-row">
                    <span class="lesson-unit-tag">${uniteAdi}</span>
                    <span>Seviye: ${seviye}</span>
                    <span>⏱ ${tahminiDakika} dk</span>
                    <span>${aktifDersIndex + 1} / ${dil.dersler.length}</span>
                    <button class="glossary-open" onclick="sozluguAc()">Sözlüğü aç</button>
                </div>
                <h1>${ders.baslik}</h1>
                <div class="lesson-objective">
                    <strong>Bu dersin hedefi</strong>
                    <p>${ders.baslik.replace(/^Ders \d+:\s*/, "")} konusunu öğrenip küçük bir kod göreviyle uygulamak.</p>
                </div>
                ${ders.aciklama}
                ${ders.ogrenmeDetayi ? `<aside class="lesson-detail-card"><div><strong>Temel fikir</strong><p>${ders.ogrenmeDetayi.anaFikir}</p></div><div><strong>Nerede kullanılır?</strong><p>${ders.ogrenmeDetayi.neden}</p></div><div class="lesson-common-mistake"><strong>Dikkat</strong><p>${ders.ogrenmeDetayi.dikkat}</p></div></aside>` : ""}
                <div class="learning-steps" aria-label="Ders adımları">
                    <span><b>1</b> Konuyu oku</span><span><b>2</b> Görevi çöz</span><span><b>3</b> Çıktını kontrol et</span>
                </div>
                <div class="task-card">
                    <h3>
                        <span>Sıra sende</span>
                        <span class="inspect-badge">Kod kontrolü açık</span>
                    </h3>
                    <p style="margin-bottom:0">${ders.gorev}</p>
                    <div class="hint-area">
                        <button class="hint-btn" id="ipucuBtn" onclick="ipucuKullan()">İpucu göster</button>
                        <div class="hint-list" id="ipucuListesi"></div>
                    </div>
                </div>
            `;

            ipucuArayuzunuGuncelle();
            const taslak = durum.kodTaslaklari[dersTaslakAnahtari()];
            setEditorKodu(taslak ?? ders.baslangicKodu, dil.monacoDil);

            const ciktiDiv = document.getElementById("cikti");
            ciktiDiv.innerText = "Kod çıktısı burada görünecek...";
            ciktiDiv.classList.remove("cikti-hata");
            document.getElementById("durum").innerHTML = "";
            document.getElementById("problemCountTab").innerText = "Sorunlar (0)";

            document.getElementById("oncekiBtn").disabled = aktifDersIndex === 0;
            document.getElementById("sonrakiBtn").disabled = !tamamlananListesi.includes(aktifDersIndex) || aktifDersIndex === dil.dersler.length - 1;
            setTimeout(canliHataKontrolu, 300);
        }

        function dersDegistir(yon) {
            aktifDersIndex += yon;
            dersiYukle();
        }

        async function koduCalistir() {
            const kod = getEditorKodu();
            if (!kod.trim()) {
                terminaliTemizle();
                document.getElementById("cikti").textContent = "Önce editöre kod yaz.";
                return;
            }
            const surum = ++editorSurumu;
            sonCalistirma = surum;
            const ciktiDiv = document.getElementById("cikti");
            const durumDiv = document.getElementById("durum");
            const dil = mufredat[aktifDilId];
            const ders = dil.dersler[aktifDersIndex];

            ciktiDiv.classList.remove("cikti-hata");
            ciktiDiv.innerText = atolye ? "Çalıştırılıyor..." : "Çalıştırılıyor ve kod inceleniyor...";
            durumDiv.innerHTML = "";

            try {
                const yanit = await fetch("/calistir", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ kod, dil: aktifDilId, kurallar: atolye ? null : ders.kurallar || null })
                });

                const veri = await yanit.json();
                if (surum !== editorSurumu) return;
                ciktiDiv.innerText = veri.cikti;
                if (atolye || !yanit.ok) {
                    ciktiDiv.classList.toggle("cikti-hata", !veri.basarili);
                    document.getElementById("problemCountTab").textContent = veri.basarili ? "Sorunlar (0)" : "Sorunlar (1)";
                    if (veri.basarili && !veri.cikti) ciktiDiv.textContent = "Program çalıştı ve çıktı üretmedi.";
                    return;
                }

                if (!veri.basarili) {
                    ciktiDiv.classList.add("cikti-hata");
                    document.getElementById("problemCountTab").innerText = "Sorunlar (1)";
                    testRaporunuCiz({ calisma: false, cikti: false, yapi: null });
                    return;
                }

                const kullaniciCiktisi = metniNormallestir(veri.cikti);
                const hedefCikti = metniNormallestir(ders.beklenenCikti);
                const ciktiDogru = kullaniciCiktisi === hedefCikti;
                const yapiDogru = !veri.incelemeHatasi;
                const sorunSayisi = Number(!ciktiDogru) + Number(!yapiDogru);
                document.getElementById("problemCountTab").innerText = `Sorunlar (${sorunSayisi})`;

                if (sorunSayisi) {
                    testRaporunuCiz({ calisma: true, cikti: ciktiDogru, yapi: yapiDogru });
                    const mesaj = document.createElement("div");
                    mesaj.className = "msg-warn";
                    const notlar = [];
                    if (!ciktiDogru) {
                        const beklenen = ders.beklenenCikti.trim().split(/\r?\n/);
                        const gelen = veri.cikti.trim().split(/\r?\n/);
                        const satirlar = kullaniciCiktisi.split("\n");
                        const fark = hedefCikti.split("\n").findIndex((s, i) => s !== satirlar[i]);
                        const i = fark < 0 ? beklenen.length : fark;
                        notlar.push(`${i + 1}. satırda fark var.\nBeklenen: ${beklenen[i] ?? "(satır yok)"}\nSenin çıktın: ${gelen[i] || "(boş)"}`);
                    }
                    if (!yapiDogru) notlar.push(veri.incelemeHatasi);
                    mesaj.textContent = notlar.join("\n");
                    durumDiv.append(mesaj);
                    return;
                }

                document.getElementById("problemCountTab").innerText = "Sorunlar (0)";

                if (!durum.tamamlananlar[aktifDilId]) durum.tamamlananlar[aktifDilId] = [];
                let odulMesaji = "";

                if (!durum.tamamlananlar[aktifDilId].includes(aktifDersIndex)) {
                    durum.tamamlananlar[aktifDilId].push(aktifDersIndex);
                    durum.tamamlanmaTarihleri[dersTaslakAnahtari()] = bugununTarihi();
                    calismaGununuKaydet();
                    if (ders.projeMi) {
                        durum.xp += 150;
                        durum.kupalar += 1;
                        odulMesaji = " (+150 puan ve 1 kupa)";
                    } else {
                        durum.xp += 50;
                        odulMesaji = " (+50 puan)";
                    }
                    durumuKaydet();
                }

                testRaporunuCiz({ calisma: true, cikti: true, yapi: true });
                durumDiv.innerHTML += `<div class="msg-ok">Doğru. Çıktı ve kod yapısı kontrol edildi.${odulMesaji}</div>`;
                if (aktifDersIndex < dil.dersler.length - 1) {
                    document.getElementById("sonrakiBtn").disabled = false;
                } else {
                    durumDiv.innerHTML += `<div class="msg-ok">${dil.ad} öğrenme yolunu tamamladın.</div>`;
                }
            } catch (err) {
                if (surum === editorSurumu) ciktiDiv.innerText = "Kod çalıştırma hizmetine ulaşılamadı. Biraz sonra tekrar dene.";
            }
        }

        function ilerlemeyiSifirla() {
            if (!confirm("Tüm dillerdeki ilerlemen, puanların, kupaların ve ipucu hakların sıfırlansın mı?")) return;
            durum = {
                xp: 0,
                kupalar: 0,
                kalanIpucu: 5,
                tamamlananlar: { csharp: [], python: [] },
                acilanIpuclari: { csharp: {}, python: {} },
                kodTaslaklari: {},
                tamamlanmaTarihleri: {},
                gunlukSeri: 0,
                gunlukHedef: 2,
                sonCalismaTarihi: null,
                mufredatSurumu: MUFREDAT_SURUMU
            };
            durumuKaydet();
            anaEkranaDon();
        }

        temaDugmeleriniGuncelle();
        anaEkraniCiz();

