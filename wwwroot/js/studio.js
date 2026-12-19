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
        mesaj.textContent = t("Bu tarayıcıya kaydedildi","Saved in this browser");
        return true;
    } catch {
        mesaj.textContent = t("Kaydedilemedi. Kodunu indirerek sakla.","Save failed. Download your code.");
        return false;
    }
}

function atolyeAc(dilId, tur = "gorev") {
    if (atolye && !projeKaydet()) return;
    const dil = mufredat[dilId];
    const project = paths[tur];
    const rehber = tur === "gorev";
    const steps = project?.steps ?? (rehber ? (english ? ["Add your own tasks.","Number each task starting at one.","Show only unfinished tasks.","Try an empty list."] : projeAdimlari) : []);
    const anahtar = "atolye-v1:" + dilId + ":" + tur;
    let kayit;
    try { kayit = JSON.parse(localStorage.getItem(anahtar)); } catch {}
    const ornek = dilId === "python"
        ? 'gorevler = ["Kitap oku", "Bisiklete bin"]\nfor gorev in gorevler:\n    print(gorev)\n'
        : 'var gorevler = new List<string> { "Kitap oku", "Bisiklete bin" };\nforeach (var gorev in gorevler)\n{\n    Console.WriteLine(gorev);\n}\n';
    atolye = { tur, anahtar, kod: kayit?.kod ?? project?.code ?? (rehber ? (english ? ornek.replace("Kitap oku","Read").replace("Bisiklete bin","Cycle") : ornek) : ""), adimlar: kayit?.adimlar ?? [] };
    aktifDilId = dilId;
    ekraniGoster("workspaceScreen");
    document.querySelector(".path-return-btn").textContent = t("‹ Ana sayfa","‹ Home");
    document.querySelector(".lesson-footer").classList.add("hidden");
    document.getElementById("tabLessonName").textContent = dil.ad + t(" atölyesi"," studio");
    document.getElementById("editorFileBadge").textContent = dil.rozet;
    document.getElementById("editorFileName").textContent = dilId === "python" ? "main.py" : "proje.csx";
    const panel = document.getElementById("dersIcerigi");
    panel.innerHTML = `
        <div class="studio-tabs">
            <button class="vs-btn" aria-pressed="${rehber}" onclick="atolyeAc(aktifDilId)">${t("Görev listesi","Task list")}</button>
            <button class="vs-btn" aria-pressed="${tur==="serbest"}" onclick="atolyeAc(aktifDilId,'serbest')">${t("Kendi projem","My project")}</button>
        </div>
        <h1>${project?.title ?? (rehber ? t("Günlük görev listem","My task list") : t("Kendi projem","My project"))}</h1>
        <p>${project?.intro ?? t("Kodunu çalıştır ve her adımda çıktıyı kontrol et.","Run your code and check the output after each change.")}</p>
        ${steps.length ? steps.map((metin,i) => `<label class="studio-step"><input type="checkbox" ${atolye.adimlar[i] ? "checked" : ""}>${metin}</label>`).join("") : ""}
        <p>${t("Kod bu tarayıcıda saklanır. Klavyeden veri girişi desteklenmiyor.","Code is stored in this browser. Interactive input is unavailable.")}</p>
        <button class="vs-btn" onclick="shareCode()">${t("Bağlantıyı kopyala","Copy link")}</button>
        <output id="shareStatus"></output>
        <button class="vs-btn primary" onclick="projeIndir()">${t("Kodu indir","Download")}</button>
        <button class="vs-btn" onclick="sozluguAc()">${t("Sözlük","Glossary")}</button>
        <p id="projeKaydi" role="status"></p>`;
    panel.querySelectorAll("input").forEach((kutucuk,i) => {
        kutucuk.onchange = () => {
            atolye.adimlar[i] = kutucuk.checked;
            projeKaydet();
        };
    });
    panel.scrollTop = 0;
    terminaliTemizle();
    document.getElementById("problemCountTab").textContent = t("Sorunlar (0)","Issues (0)");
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
