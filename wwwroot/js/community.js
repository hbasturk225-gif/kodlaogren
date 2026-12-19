document.getElementById("locale").value = document.documentElement.lang;
function ruleHelp(message,rules) {
    const name = message.match(/"([^"]+)"/)?.[1];
    if (name && message.includes("değişken")) return message.includes("kullanmadın") || message.includes("kullanmalısın")
        ? "Use "+name+" in your calculation or output." : "Declare a variable named "+name+".";
    if(name && message.includes("operatör")) return "Use the "+name+" operator.";
    if(message.includes("çağrı")) return "Call "+(message.match(/"[^"]+"/g)||[]).join(" or ")+".";
    const labels={varUsed:"Read these variables",constructs:"Required syntax",anyConstruct:"Use one of",methods:"Define",classes:"Create a class",anyCall:"Call",anyCall2:"Also call",operators:"Use",anyConstructOrCall:"Use one of"};
    return Object.entries(rules||{}).map(([key,values])=>labels[key]+" · "+values.join(", ")).join("\n");
}
const dailyPanel = document.getElementById("daily");
function drawDaily(){
    dailyPanel.innerHTML = '<div><h2>'+t("Günün kodlama sorusu","Daily challenge")+'</h2><p>'+daily[0]+' · '+t("Her gün UTC gece yarısında yenilenir","Resets at midnight UTC")+'</p></div>';
    for (const lang of ["csharp","python"]) {
        const button = document.createElement("button");
        button.className = "vs-btn";
        button.textContent = mufredat[lang].ad + (durum.daily?.[lang]===dayIndex ? " ✓" : " →");
        button.onclick = ()=>dailyOpen(lang);
        dailyPanel.append(button);
    }
}
drawDaily();

function projectOutput(output) {
    const project = paths[atolye.tur];
    const area = document.getElementById("durum");
    if(project?.expected) {
        const correct = output.trim().replaceAll("\r","") === project.expected;
        area.textContent = correct ? t("Doğru çıktı!","Correct output!") : t("Beklenen çıktı","Expected output")+"\n"+project.expected;
        if(correct) {
            durum.daily ??= {};
            durum.daily[aktifDilId] = dayIndex;
            durumuKaydet();
            drawDaily();
            submitDaily();
        }
    }
    if(atolye.tur==="web"){
        const preview = document.createElement("iframe");
        preview.title = t("Sayfa önizlemesi","Page preview");
        preview.setAttribute("sandbox","");
        preview.srcdoc = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">'+output;
        area.append(preview);
    }
}

function explainError(data,status) {
    const message = String(data.cikti);
    const reasons = [
        [/CS1002/, "Satırın sonuna ; ekle.","Add a semicolon at the end of the statement."],
        [/CS0103|NameError/, "İsmi tanımladığın satırla karşılaştır. Harflerin büyüklüğü önemli.","Check the name against its declaration. Capitalization matters."],
        [/IndentationError/, "Aynı bloktaki satırları eşit miktarda girintile.","Align lines in the same block."],
        [/IndexError|IndexOutOfRange/, "Son geçerli indeks eleman sayısından bir eksiktir.","The last valid index is the length minus one."],
        [/ZeroDivision|DivideByZero/, "Bölmeden önce paydanın sıfır olup olmadığını kontrol et.","Check for a zero divisor before dividing."],
        [/TypeError|CS0029/, "İşlemdeki veri türlerini karşılaştır.","Compare the types on each side of the operation."],
        [/SyntaxError|CS1026/, "Parantezleri, tırnakları ve önceki satırı kontrol et.","Check brackets, quotes and the previous line."]
    ];
    const reason = reasons.find(([re])=>re.test(message));
    if(reason) document.getElementById("cikti").prepend(t(reason[1],reason[2])+"\n");
    else if(english && status>=400) document.getElementById("cikti").textContent =
        ({402:"Free execution quota exhausted.",413:"Code exceeds 12,000 bytes.",503:"Runner unavailable. Try again later."})[status] || "Request failed ("+status+")";
    else if(english && message.startsWith("Kodun 8")) document.getElementById("cikti").textContent="Time limit exceeded. Check for infinite loops.";
}

async function shareCode(){
    const status = document.getElementById("shareStatus");
    const code = getEditorKodu();
    if(!code.trim()) return;
    const url = location.origin+location.pathname+"#"+new URLSearchParams({lang:aktifDilId,code});
    try {
        await navigator.clipboard.writeText(url);
        status.textContent = t("Kodun bir kopyasını içeren bağlantı panoda.","Link copied with a snapshot of your code.");
    } catch {
        prompt(t("Bağlantıyı kopyala","Copy link"),url);
    }
}
const shared = new URLSearchParams(location.hash.slice(1));
if(["python","csharp"].includes(shared.get("lang")) && shared.get("code")?.trim() && shared.get("code").length<=12000){
    const lang = shared.get("lang");
    const id = "shared-"+crypto.randomUUID();
    paths[id]={lang,title:t("Paylaşılan proje","Shared project"),intro:t("Çalıştırmadan önce kodu incele.","Review the code before running it."),steps:[],code:shared.get("code")};
    history.replaceState(null,"",location.pathname);
    atolyeAc(lang,id);
}

const account = document.getElementById("account");
const cloud = window.cloudConfig;
let session;
function accountButton(label, action){
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.className = "vs-btn";
    btn.onclick = async ()=>{
        btn.disabled = true;
        try { await action(); }
        catch(error){ account.querySelector("output").textContent = error.message; }
        finally { btn.disabled = false; }
    };
    account.append(btn);
}
async function request(path,method="GET",data){
    const headers = {apikey:cloud.key,"Content-Type":"application/json"};
    if(session) headers.Authorization = "Bearer "+session.access_token;
    if(method==="POST") headers.Prefer = "resolution=merge-duplicates";
    const response = await fetch(cloud.url+path,{method,headers,body:JSON.stringify(data)});
    if(!response.ok) throw Error(t("İşlem başarısız. Bilgilerini kontrol et veya tekrar giriş yap.","Request failed. Check your details or sign in again."));
    const body = await response.text();
    return body ? JSON.parse(body) : null;
}
function snapshot(){
    const projects = {};
    for(const key of Object.keys(localStorage)) if(/^atolye-v1:(csharp|python):[\w-]+$/.test(key)) projects[key]=localStorage.getItem(key);
    return {progress:durum,projects};
}
function restore(copy){
    if(!copy?.progress || copy.progress.mufredatSurumu!==MUFREDAT_SURUMU) throw Error(t("Uyumsuz kayıt","Incompatible backup"));
    const p = copy.progress;
    const invalid = new Error(t("Geçersiz yedek","Invalid backup"));
    for(const field of ["xp","kupalar","kalanIpucu","gunlukSeri","gunlukHedef"]) {
        if(!Number.isSafeInteger(p[field]) || p[field]<0) throw invalid;
    }
    if(p.hedef && !["ai","game","web","auto","mobile"].includes(p.hedef)) throw invalid;
    if(p.sonSecilenDil && !["csharp","python"].includes(p.sonSecilenDil)) throw invalid;
    if(p.sonCalismaTarihi && typeof p.sonCalismaTarihi!=="string") throw invalid;
    for(const lang of ["csharp","python"]){
        const completed = p.tamamlananlar?.[lang];
        if(!Array.isArray(completed) || !completed.every(i=>Number.isInteger(i) && mufredat[lang].dersler[i])) throw invalid;
        if(!Object.values(p.acilanIpuclari?.[lang]||{}).every(n=>[0,1,2].includes(n))) throw invalid;
    }
    if(!Object.values(p.kodTaslaklari||{}).every(code=>typeof code==="string")) throw invalid;
    for(const value of Object.values(copy.projects||{})){
        const project = JSON.parse(value);
        if(typeof project.kod!=="string" || !Array.isArray(project.adimlar)) throw invalid;
    }
    if(!confirm(t("Bu cihazdaki ilerleme ve eşleşen projeler değiştirilsin mi?","Replace progress and matching projects on this device?"))) return;
    for(const [key,value] of Object.entries(copy.projects||{})) if(/^atolye-v1:(csharp|python):[\w-]+$/.test(key)) localStorage.setItem(key,value);
    localStorage.setItem(DURUM_ANAHTARI,JSON.stringify(copy.progress));
    location.reload();
}
async function submitDaily(){
    if(!session) return;
    try {
        await request("/rest/v1/challenges","POST",{owner:session.user.id,day:dayIndex,lang:aktifDilId});
        await showRank();
    } catch { document.getElementById("durum").append(t(" Sonuç yalnızca cihazda."," Result saved locally only.")); }
}
async function showRank(){
    const rank = await request("/rest/v1/rpc/daily_rank","POST",{});
    account.querySelector("output").textContent=rank ? t("Bugünkü sıran ","Daily rank ")+rank : t("Önce giriş yapıp günlük soruyu çöz.","Solve the daily challenge while signed in first.");
}
function drawAccount(){
    account.innerHTML="<div><h2>"+t("İlerlemem","My progress")+"</h2><output role='status'></output></div>";
    const status=account.querySelector("output");
    accountButton(t("Yedek indir","Export backup"),()=>{
        const link=document.createElement("a");
        link.download="academy.json";
        link.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot())],{type:"application/json"}));
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    });
    accountButton(t("Yedek yükle","Import backup"),()=>{
        const file=document.createElement("input");
        file.type="file";
        file.accept=".json";
        file.onchange=async()=>{
            if(!file.files.length) return;
            try { restore(JSON.parse(await file.files[0].text())); }
            catch { status.textContent=t("Yedek yüklenemedi.","Could not import backup."); }
        };
        file.click();
    });
    if(!cloud?.url || !cloud.key){
        status.textContent=t("Kayıtlar bu tarayıcıda tutuluyor.","Saved in this browser.");
        return;
    }
    if(session){
        status.textContent=session.user.email;
        accountButton(t("Buluta kaydet","Save to cloud"),async()=>{
            await request("/rest/v1/backups","POST",{owner:session.user.id,data:snapshot()});
            status.textContent=t("Buluta kaydedildi","Saved to cloud");
        });
        accountButton(t("Buluttan yükle","Load backup"),async()=>{
            const rows = await request("/rest/v1/backups?select=data");
            restore(rows[0]?.data);
        });
        accountButton(t("Günlük sıralamam","Daily rank"),showRank);
        accountButton(t("Çıkış","Sign out"),async()=>{
            try {await request("/auth/v1/logout","POST");} finally { session=null; drawAccount(); }
        });
        return;
    }
    const email=document.createElement("input"), pass=document.createElement("input");
    email.type="email"; email.placeholder=t("E-posta","Email");
    pass.type="password"; pass.placeholder=t("Şifre","Password");
    account.append(email,pass);
    for(const signup of [false,true]) accountButton(signup?t("Kayıt ol","Register"):t("Giriş","Sign in"),async()=>{
        const result=await request("/auth/v1/"+(signup?"signup":"token?grant_type=password"),"POST",{email:email.value.trim(),password:pass.value});
        pass.value="";
        if(result.access_token){ session=result; drawAccount(); }
        else status.textContent=t("E-postanı doğrula ve giriş yap.","Confirm your email and sign in.");
    });
}
drawAccount();
if("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});
