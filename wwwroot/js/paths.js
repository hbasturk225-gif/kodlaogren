const englishGlossary = [
    ["Algorithm","An ordered set of steps.","Read, compare, report"],
    ["Variable","A name for a value.","score = 10"],
    ["Type","The kind of value you can store.","int, string, bool"],
    ["Condition","A true or false expression.","score >= 50"],
    ["Loop","Repeats a block of code.","for, while"],
    ["Array / List","An ordered collection.","scores[0]"],
    ["Dictionary","Maps keys to values.",'stock["pen"]'],
    ["Function / Method","Reusable code that you call.","sum(scores)"],
    ["Parameter","Named input in a definition.","x in square(x)"],
    ["Return value","A result sent back to the caller.","return x * x"],
    ["Class / Object","A template and an instance of it.","new Car()"],
    ["Debugging","Finding the cause of a bug.","Inspect the first error."],
    ["Test","Checks a result against an expectation.","2 + 3 equals 5"],
    ["Validation","Checks whether data is acceptable.","amount >= 0"],
    ["Exception","A runtime error you can handle.","ZeroDivisionError"]
];
const paths = {
    game: {
        name:t("Oyun","Games"), lang:"csharp", end:13,
        title:t("Hazine avı","Treasure hunt"),
        intro:t("Bir oyuncunun hamlelerini işle, puanını ve kalan canını hesapla.","Process moves and track the player’s score and lives."),
        code:'int lives = 3;\nint score = 0;\nstring[] moves = { "coin", "trap", "coin" };\nforeach (var move in moves) {\n    if (move == "coin") score += 10;\n}\nConsole.WriteLine($"Score: {score}, Lives: {lives}");',
        steps:[t("Her trap için bir can düşür. Örnekte 2 can kalmalı.","Subtract one life per trap. Expect 2 lives."),t("Can sıfıra indiğinde break ile dur.","Stop at zero lives using break."),t("Üç tuzak ve ardından bir altın ekle. Son altın sayılmamalı.","Try three traps then a coin. The last coin should not count.")]
    },
    web:{
        name:"Web",lang:"python",end:10,title:t("Portföy sayfası","Portfolio page"),
        intro:t("Python ile proje listesinden bir HTML sayfası üret.","Generate an HTML page from a list of projects using Python."),
        code:'from html import escape\nprojects = ["Notes", "Quiz"]\nprint("<!doctype html><meta charset=utf-8><title>Portfolio</title>")\nprint("<h1>Portfolio</h1>")\nfor name in projects:\n    print(f"<h2>{escape(name)}</h2>")',
        steps:[t("Üçüncü bir proje ekle.","Add a third project."),t("Başlığın altına bir tanıtım paragrafı yaz.","Add an introduction paragraph below the heading."),t("Bir style etiketiyle renkleri ayarla ve önizlemeyi aç.","Set colors with a style tag and open the preview.")]
    },
    mobile:{
        name:t("Mobil","Mobile"),lang:"csharp",end:15,title:t("Alışkanlık takibi","Habit tracker"),
        intro:t("Bir mobil uygulamanın seri ve hedef hesaplarını konsolda geliştir.","Build the streak and goal logic for a mobile app in the console."),
        code:'bool[] days = { true, true, false, true, true, true };\nint streak = 0;\nforeach (bool done in days) {\n    if (done) streak++;\n}\nConsole.WriteLine(streak);',
        steps:[t("Boş geçen günde seriyi sıfırla. Son seri 3 olmalı.","Reset on a missed day. Expect a final streak of 3."),t("En uzun seriyi ayrı tut.","Track the longest streak separately."),t("Seri hesabını bir metoda taşı ve boş diziyle dene.","Extract a method and try an empty array.")]
    },
    ai:{
        name:t("Yapay zekâ","AI"),lang:"python",end:16,title:t("En yakın örnek","Nearest neighbor"),
        intro:t("Etiketli örneklerden yararlanarak bir meyveyi ağırlığına göre sınıflandır.","Classify a fruit by weight using labeled examples."),
        code:'samples = {110: "plum", 170: "apple", 210: "apple"}\nweight = 158\nfor grams in samples:\n    distance = abs(grams - weight)\n    print(samples[grams], distance)',
        steps:[t("En küçük mesafeyi ve etiketini sakla.","Store the smallest distance and its label."),t("158 için apple, 115 için plum tahminini kontrol et.","Check apple for 158 and plum for 115."),t("Eşit mesafelerde hangi etiket seçiliyor? Örnek sırasını değiştir.","Which label wins a tie? Reverse the sample order.")]
    },
    auto:{
        name:t("Otomasyon","Automation"),lang:"python",end:12,title:t("Stok uyarıları","Stock alerts"),
        intro:t("Her sabah kontrol edilecek ürünleri otomatik listele.","Automatically list products that need attention."),
        code:'stock = {"pen": 2, "paper": 10, "book": 0}\nlimit = 3\nfor product in stock:\n    print(product, stock[product])',
        steps:[t("Yalnızca sınırın altındakileri göster.","Show only items below the limit."),t("Her ürünün eksik miktarını yaz.","Print how many more units are needed."),t("Hiç eksik yoksa tek satırlık bir onay yaz.","Print one confirmation if nothing is missing.")]
    }
};

// Optional unit projects have independent drafts and do not change lesson IDs.
const workshops = [
    [t("Kafe fişi","Café receipt"),t("Fiyat ve adetten toplam hesaplayan bir fiş hazırla.","Build a receipt from unit price and quantity."),
    "price = 12\nquantity = 3\nprint(price)", "int price = 12;\nint quantity = 3;\nConsole.WriteLine(price);",
    t("Adet ile fiyatı çarp. 36 elde etmelisin.","Multiply price by quantity. Expect 36."),
    t("Ürün adı, adet ve toplamı aynı satıra yaz.","Show the item, quantity and total on one line.")],
    [t("Asansör","Elevator"),t("Bir asansörün hedef kata ulaşmasını simüle et.","Simulate an elevator moving to a target floor."),
    "floor = 2\ntarget = 5\nprint(floor)", "int floor = 2;\nint target = 5;\nConsole.WriteLine(floor);",
    t("Her adımda tek kat ilerleyip kat numarasını yaz.","Move one floor per step and print the floor."),
    t("Hedef 0 olduğunda aşağı in. Aynı kattaysan dur.","Go down for target 0. Stop if already there.")],
    [t("Kitaplık","Bookshelf"),t("Bir kitap listesini numaralı kataloğa dönüştür.","Turn a book list into a numbered catalogue."),
    'books = ["Dune", "Emma"]\nprint(len(books))','var books = new List<string> { "Dune", "Emma" };\nConsole.WriteLine(books.Count);',
    t("Bir kitap daha ekleyip listeyi numaralandır.","Add another book and number the list."),
    t("Katalog yazdırma işini bir fonksiyona taşı.","Move catalogue printing into a function.")],
    [t("Sensör raporu","Sensor report"),t("Hatalı okumaları ayıklayarak sıcaklık raporu hazırla.","Filter bad readings before reporting temperatures."),
    "values = [-5, 0, 120, 20]\nprint(values)", "int[] values = { -5, 0, 120, 20 };\nConsole.WriteLine(values.Length);",
    t("Sadece −40 ile 60 arasındaki değerleri kabul et. İki sınırı da dahil et.","Accept only values from −40 through 60 inclusive."),
    t("Geçerli değerlerin ortalamasını bul. Hiç değer yoksa bölme yapma.","Average valid values. Avoid division when none are valid.")],
    [t("Bütçe tahmini","Budget forecast"),t("Bitirme projesine gelecek ay tahmini ekle.","Extend your final project with a forecast."),
    "expenses = [120, 80, 250]\nbudget = 500\nprint(sum(expenses))","var expenses = new List<int> { 120, 80, 250 };\nint budget = 500;\nConsole.WriteLine(expenses.Count);",
    t("Her gideri yüzde 10 artır ve yeni toplamı hesapla.","Increase each expense by 10% and compute the new total."),
    t("Yeni toplamı bütçeyle karşılaştır. 5 kalmalı.","Compare with your budget. Expect 5 left.")]
];
for(const lang of ["csharp","python"]){
    workshops.forEach(([title,intro,py,cs,...steps],i)=>{
        paths[lang+"-unit-"+i]={title,intro,lang,steps,code:lang==="python"?py:cs};
    });
}

const dayIndex = Math.floor(Date.parse(new Date().toISOString().slice(0,10))/86400000);
const daily = [
    [t("Çift sayıları topla","Sum even numbers"),"2, 7, 8, 11","10"],
    [t("Sıfırları say","Count zeroes"),"0, 1, 0, 0, 7","3"],
    [t("En küçük sayıyı bul","Find the minimum"),"6, -4, 2","-4"],
    [t("Sayıları ters sırayla yaz","Print in reverse order"),"8, 5, 3","3\n5\n8"],
    [t("Pozitif sayıları say","Count positive numbers"),"-1, 0, 7, 3","2"],
    [t("En büyük ve en küçük sayının farkını bul","Find the range"),"2, 11, 6","9"],
    [t("Sayıların karelerini topla","Sum the squares"),"2, 3, 4","29"]
][dayIndex % 7];

function dailyOpen(lang) {
    const id = "day-"+dayIndex;
    paths[id] = {lang,title:daily[0],intro:t("Diziyle hesapla. Beklenen çıktı","Calculate using the array. Expected output")+" · "+daily[2].replaceAll("\n"," ↵ "),
        code:lang==="python" ? "numbers = ["+daily[1]+"]\n" : "int[] numbers = { "+daily[1]+" };\n",
        steps:[],expected:daily[2]};
    atolyeAc(lang,id);
}

function drawPaths() {
    const key = durum.hedef;
    const path = paths[key];
    const area = document.getElementById("goals");
    area.innerHTML = Object.entries(paths).filter(([,p])=>p.name).map(([id,p])=>
        '<button class="vs-btn" aria-pressed="'+(key===id)+'" onclick="chooseGoal(\''+id+'\')">'+p.name+'</button>').join("")+
        '<button class="vs-btn" aria-pressed="'+(!path)+'" onclick="chooseGoal(null)">'+t("Tüm dersler","All courses")+'</button>';
    if(!path?.name) return;
    const course = mufredat[path.lang];
    const done = durum.tamamlananlar[path.lang].filter(i=>i<path.end).length;
    const panel = document.querySelector(".dashboard-next");
    panel.innerHTML = '<div class="dashboard-eyebrow">'+course.ad+' · '+done+' / '+path.end+' '+t("ders","lessons")+'</div><h2>'+path.title+'</h2><p>'+path.intro+'</p>';
    const next = siradakiDers(path.lang);
    if(next && next.index<path.end) panel.innerHTML += '<button class="dashboard-continue" onclick="continueGoal()">'+next.ders.baslik+' →</button> ';
    panel.innerHTML += '<button class="vs-btn" onclick="openGoal()">'+t("Projeyi aç","Open project")+' →</button>';
    const plan = document.createElement("details");
    plan.innerHTML = "<summary>"+t("Çalışma planım","My study plan")+"</summary>";
    const list = document.createElement("ol");
    course.dersler.slice(0,path.end).forEach((lesson,index)=>{
        const row = document.createElement("li");
        row.textContent = lesson.kisaAd + (durum.tamamlananlar[path.lang].includes(index) ? " ✓" : "");
        list.append(row);
    });
    plan.append(list);
    panel.append(plan);
}
function continueGoal(){
    aktifDilId = paths[durum.hedef].lang;
    derseBasla(siradakiDers(aktifDilId).index);
}
function chooseGoal(key) {
    durum.hedef = key;
    if(key) durum.sonSecilenDil = paths[key].lang;
    durumuKaydet();
    ogrenmeOzetiniCiz();
}
function openGoal() {
    atolyeAc(paths[durum.hedef].lang,durum.hedef);
}
