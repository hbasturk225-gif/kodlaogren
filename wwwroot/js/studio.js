let atolye = null;

const projeAdimlari = [
    "Listeye kendi görevlerini ekle ve her birini ayrı satırda göster.",
    "Görevleri 1’den başlayarak numaralandır.",
    "Tamamlanan görevleri işaretle ve yalnızca kalanları listele.",
    "Hiç iş kalmadığında “Hepsi tamam” yazdır. Boş listeyle de dene."
];

function projeKaydet() {
    atolye.kod = getEditorKodu();
    const mesaj = document.getElementById("projeKaydi");
    try {
        localStorage.setItem(atolye.anahtar, JSON.stringify(atolye));
        mesaj.textContent = "Bu tarayıcıya kaydedildi";
        return true;
    } catch {
        mesaj.textContent = "Kaydedilemedi. Kodunu indirerek sakla.";
        return false;
    }
}

function atolyeAc(dilId, tur = "gorev") {
    if (atolye && !projeKaydet()) return;
    const dil = mufredat[dilId];
    const rehber = tur === "gorev";
    const anahtar = "atolye-v1:" + dilId + ":" + tur;
    let kayit;
    try { kayit = JSON.parse(localStorage.getItem(anahtar)); } catch {}
    const ornek = dilId === "python"
        ? 'gorevler = ["Kitap oku", "Bisiklete bin"]\nfor gorev in gorevler:\n    print(gorev)\n'
        : 'var gorevler = new List<string> { "Kitap oku", "Bisiklete bin" };\nforeach (var gorev in gorevler)\n{\n    Console.WriteLine(gorev);\n}\n';
    atolye = { anahtar, kod: kayit?.kod ?? (rehber ? ornek : ""), adimlar: kayit?.adimlar ?? [] };
    aktifDilId = dilId;
    ekraniGoster("workspaceScreen");
    document.querySelector(".path-return-btn").textContent = "‹ Ana sayfa";
    document.querySelector(".lesson-footer").classList.add("hidden");
    document.getElementById("tabLessonName").textContent = dil.ad + " atölyesi";
    document.getElementById("editorFileBadge").textContent = dil.rozet;
    document.getElementById("editorFileName").textContent = dilId === "python" ? "main.py" : "proje.csx";
    const panel = document.getElementById("dersIcerigi");
    panel.innerHTML = `
        <div class="studio-tabs">
            <button class="vs-btn" aria-pressed="${rehber}" onclick="atolyeAc(aktifDilId)">Görev listesi</button>
            <button class="vs-btn" aria-pressed="${!rehber}" onclick="atolyeAc(aktifDilId,'serbest')">Kendi projem</button>
        </div>
        <h1>${rehber ? "Günlük görev listem" : "Kendi projem"}</h1>
        <p>${rehber ? "Önce örneği çalıştır. Sonra her değişiklikten sonra çıktıyı kontrol edip bitirdiğin adımı işaretle." : "Programın ne yapacağını bir cümleyle yaz. Örnek verilerini koda ekle ve ilk özelliği çalıştır."}</p>
        ${rehber ? projeAdimlari.map((metin,i) => `<label class="studio-step"><input type="checkbox" ${atolye.adimlar[i] ? "checked" : ""}>${metin}</label>`).join("") : ""}
        <p>Burada istediğin çıktıyı üretebilirsin. Her sekmenin kodu ayrı saklanır. Çalıştırırken klavyeden veri girişi desteklenmiyor.</p>
        <button class="vs-btn primary" onclick="projeIndir()">Kodu indir</button>
        <button class="vs-btn" onclick="sozluguAc()">Sözlük</button>
        <p id="projeKaydi" role="status"></p>`;
    panel.querySelectorAll("input").forEach((kutucuk,i) => {
        kutucuk.onchange = () => {
            atolye.adimlar[i] = kutucuk.checked;
            projeKaydet();
        };
    });
    panel.scrollTop = 0;
    terminaliTemizle();
    document.getElementById("problemCountTab").textContent = "Sorunlar (0)";
    setEditorKodu(atolye.kod, dil.monacoDil);
    projeKaydet();
}

function projeIndir() {
    const link = document.createElement("a");
    link.download = document.getElementById("editorFileName").textContent;
    link.href = URL.createObjectURL(new Blob([getEditorKodu()], {type:"text/plain;charset=utf-8"}));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
