let english = false;
try { english = localStorage.getItem("ka-language") === "en"; } catch {}
const t = (tr,en) => english ? en : tr;
document.documentElement.lang = t("tr","en");

function changeLanguage(value) {
    try { localStorage.setItem("ka-language",value); }
    catch { alert(t("Tarayıcı kayıt izni gerekiyor.","Allow browser storage to save your language.")); return; }
    location.reload();
}

if (english) {
    document.title = "Code Academy • Learn by building";
    const labels = {
        "Kod Akademisi":"Code Academy","KUPA":"TROPHIES","PUAN":"POINTS","İPUCU":"HINTS",
        "İlerlemeyi sıfırla":"Reset progress","Tüm ilerlemeyi sıfırla":"Reset all progress","Temayı değiştir":"Switch theme",
        "PROGRAMLAMA ÖĞREN":"LEARN TO CODE","Ne yapmak istiyorsun?":"What do you want to build?",
        "Proje atölyesi":"Project studio","Görev listesi geliştir veya boş bir dosyada kendi fikrini dene.":"Build a task list or try your own idea in a blank file.",
        "C# atölyesi →":"C# studio →","Python atölyesi →":"Python studio →","Diller":"Courses","puan":"points",
        "← Önceki":"← Previous","Sonraki Adım →":"Next step →","Çalıştır":"Run","Temizle":"Clear",
        "Çıktı & Kod İnceleme":"Output & review","İLERLEME":"PROGRESS","Rozetler":"Badges","Kapat":"Close",
        "HIZLI BAŞVURU":"REFERENCE","Kodlama sözlüğü":"Coding glossary","Terim ara":"Search terms",
        "Örn. döngü, fonksiyon...":"Try loop or function","Öğrenme özeti":"Learning summary","Dersler":"Courses"
    };
    for (const el of document.querySelectorAll("body *:not(script)")) {
        for (const node of el.childNodes) {
            if(node.nodeType !== 3) continue;
            const key = node.data.trim();
            if(Object.hasOwn(labels,key)) node.data = node.data.replace(key,labels[key]);
        }
        for(const attr of ["title","aria-label","placeholder"]) {
            const key = el.getAttribute(attr);
            if(Object.hasOwn(labels,key)) el.setAttribute(attr,labels[key]);
        }
    }

    const lessons = [
        ["Console output","A string is text between quotes. Each output call starts a new line.","Print the greeting shown below.","Keep the quotes around the text.","Hello World"],
        ["Integer variables","An assignment gives a value a name. Adding two numbers produces a new value.","Define sayi2 as 25 and print its sum with sayi1.","Use + between the names, outside quotes."],
        ["Decimal numbers","A double holds a fractional value. Use a dot as the decimal separator.","Multiply fiyat by two and print the result.","Use the * operator."],
        ["String interpolation","An interpolated string evaluates expressions inside braces.","Use dil in a sentence about the language you are learning.","Put {dil} inside the formatted string.","I am learning "],
        ["Comparisons","A comparison evaluates to true or false. A strict comparison excludes equality.","Print whether yas is greater than 18.","Compare with > instead of >=."],
        ["Type conversion","Digits inside quotes are text. Convert them before doing arithmetic.","Convert the provided text to an integer, then add ","Use int() in Python or Convert.ToInt32() in C#."],
        ["Two branches","A condition chooses which block runs. The else branch handles the remaining cases.","Print Pass if notu is at least 50, otherwise print Fail.","Include 50 using >=.","Pass"],
        ["Multiple branches","Only the first matching branch runs. Check the highest threshold first.","Classify sicaklik as Hot above 30, Warm from 15 through 30, or Cold below 15.","Use elif in Python or else if in C#.","Warm"],
        ["Switch statements","A switch chooses a case by matching a fixed value.","Map gun values 1, 2 and 3 to Monday, Tuesday and Wednesday.","End each case with break.","Wednesday"],
        ["Counting with for","A counter advances once per iteration. Decide whether the final value belongs in the sequence.","Print the numbers 1 through 5 on separate lines.","Use range(1, 6) in Python or i <= 5 in C#."],
        ["Counting down","A while loop checks its condition before each iteration.","Print sayac while positive, reducing it by one each time.","Print before decrementing."],
        ["Indexing","The first element has index zero. An index equal to the length is already out of bounds.","Print the second city from sehirler.","Use index 1."],
        ["Running totals","An accumulator starts at zero and grows with every item. Resetting it inside the loop loses earlier values.","Sum every number and print the final total once.","Use foreach and toplam in C# or sum(puanlar) in Python."],
        ["Growing a list","A list can grow at runtime. Its length changes each time you insert an item.","Add two course names to derslerListesi and print its size.","Use Add twice, then read Count."],
        ["Functions and return values","Parameters receive input. A return statement sends the result back to the caller.","Complete the square function and print its result for ","Multiply the parameter by itself."],
        ["Classes and objects","A class describes a type. Each instance can store its own data.","Create an Araba instance, set Marka to Togg and print the field.","Use new Araba() before assigning the field."],
        ["Filtering","A loop visits every record. A condition selects the ones to display.","Loop over puanlar and print scores of 70 or more.","Put the output call inside the condition."],
        ["Keyed data","A dictionary maps unique keys to values. Reading a missing key can fail.","Use Add to store pen with 12 and notebook with 5 in stok. Print the pen quantity.","Read stok[\"pen\"] after adding both keys.","Pen: 12"],
        ["Finding a maximum","Track the largest value seen so far. Starting at zero fails for all-negative data.","Use a loop and a condition to find the highest score in puanlar.","Start with puanlar[0] and update only for larger scores.","Highest: 92"],
        ["Input validation","Validate a value before it changes your data. Zero stock is valid.","If stock is negative print Invalid stock, otherwise show the quantity.","Compare the supplied quantity against zero.","Stock: 4"],
        ["Handling exceptions","An exception interrupts normal execution. A specific handler can explain the failure and let the program continue.","Handle division by zero and display the message below.","Place the output call in catch or except.","Cannot divide by zero"],
        ["Boundary cases","Values below, at and above a threshold reveal mistakes in comparisons.","Loop over notlar. Print each score with Pass for 50 or above and Fail otherwise.","Include the score before each result.","49: Fail\n50: Pass\n80: Pass"],
        ["Budget summary","Separate summing the records from deciding whether the total exceeds the budget.","Sum harcamalar and compare with butce using if. Report Over budget or Within budget.","Use a loop in C# or sum in Python.","Total: 450\nBudget: 500\nStatus: Within budget"],
        ["Final project · Budget tracker","Turn raw expenses into a report. A negative balance indicates overspending.","Calculate the total, budget, balance and status. Print one line for each.","Subtract the total from butce before deciding the status.","Total: 450\nBudget: 500\nBalance: 50\nStatus: Within budget"],
        ["List methods","append changes the list in place. len returns the current number of items.","Append one language to diller and print its new length.","Do not assign the result of append back to diller."],
        ["Dictionaries","A dictionary retrieves values by key instead of position.","Print the vehicle brand stored in arac.","Use the key marka inside square brackets."],
        ["Classes and objects","Calling a class creates an instance. Dot notation reads or writes its attributes.","Create a Kahraman instance, set isim to Atlas and print it.","Call Kahraman() before setting isim."]
    ];
    const units = ["Foundations","Control flow","Collections and objects","Searching and error handling","Final project"];
    const descriptions = ["Work with numbers, text and types.","Choose between branches and repeat actions.","Organize data and reuse logic.","Handle invalid values and check edge cases.","Build a budget tracker."];
    for(const course of Object.values(window.mufredat)) {
        const py = course.id === "python";
        course.aciklama = {python:"Automate tasks, analyze data and build small tools.",csharp:"Build games and applications with a typed language.",cpp:"Systems programming and game engines.",lua:"Lightweight scripting for games."}[course.id];
        if(!course.aktif) continue;
        let unit = -1;
        course.dersler.forEach((d,i)=>{
            const k = py ? [0,1,3,5,6,7,9,10,11,24,12,25,14,26,16,18,19,20,21,22,23][i] : i;
            const [title,idea,task,hint,output] = lessons[k];
            if(d.unite) {
                unit++;
                d.unite = "Unit "+(unit+1)+" · "+units[unit];
                d.uniteAciklama = descriptions[unit];
            }
            d.kisaAd = title;
            d.baslik = "Lesson "+(i+1)+": "+title;
            d.dosyaAdi = "Lesson-"+(i+1)+".md";
            const example = d.aciklama.match(/<pre>[\s\S]*?<\/pre>/)?.[0] || "";
            d.aciklama = "<p>"+idea+"</p>"+example.replaceAll("Sıfıra bölünemez","Cannot divide by zero").replaceAll("Her not için geçti/kaldı sonucunu üret","Classify each score").replaceAll("Merhaba","Hello").replaceAll("Başarılı","Pass").replaceAll("Tekrar Dene","Try again");
            if(output) d.beklenenCikti = output + (k===3 ? course.ad : "");
            d.gorev = task + (k===5 ? (py?"15.":"10.") : k===14 ? (py?"7.":"6.") : "");
            d.ogrenmeDetayi = null;
            d.ipuclar = [hint, "Check the output line by line. "+(py?"Use print(...) with consistent indentation.":"Use Console.WriteLine(...); and check the braces.")];
        });
    }
}
