using System.Diagnostics;
using System.Text;
using System.Text.Json;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Scripting;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.CodeAnalysis.Scripting;

var builder = WebApplication.CreateBuilder(args);
var port = Environment.GetEnvironmentVariable("PORT");
if (int.TryParse(port, out var hostingPort) && hostingPort is > 0 and <= 65535)
    builder.WebHost.UseUrls($"http://0.0.0.0:{hostingPort}");

var app = builder.Build();
var sandboxConcurrency = new SemaphoreSlim(3, 3);

app.UseDefaultFiles();
app.UseStaticFiles();

var csharpAyarlari = ScriptOptions.Default
    .AddReferences(typeof(Console).Assembly, typeof(System.Linq.Enumerable).Assembly)
    .WithImports("System", "System.Collections.Generic", "System.Linq");

static string CSharpHataAcikla(Diagnostic d)
{
    var span = d.Location.GetLineSpan();
    int satir = span.StartLinePosition.Line + 1;
    int sutun = span.StartLinePosition.Character + 1;
    string orijinalMesaj = d.GetMessage();

    string aciklama = d.Id switch
    {
        "CS1002" => "Komutun sonuna noktalı virgül (;) koymayı unutmuşsun.",
        "CS0103" => "Yazdığın değişken veya komut adı tanımlı değil. İsim yazımını (büyük/küçük harf dahil) kontrol et.",
        "CS0029" => "Tür uyuşmazlığı var. Metin (string) beklenen yere sayı (int) veya tam tersini yazmış olabilirsin.",
        "CS1513" => "Açtığın bir süslü parantezi '}' kapatmayı unutmuşsun.",
        "CS1514" => "Blok başlatmak için '{' süslü parantezi eksik.",
        "CS1003" => "Parantez '(' yazmayı unutmuşsun veya sözdizimi eksik.",
        "CS1026" => "Açtığın normal parantezi ')' kapatmayı unutmuşsun.",
        "CS1010" => "Metin için açtığın çift tırnak (\") işaretini kapatmayı unutmuşsun.",
        "CS0161" => "Değer döndüren metodun tüm yollarında 'return' ile bir sonuç döndürmelisin.",
        "CS0246" => "Yazdığın veri tipi veya sınıf adı bulunamadı. Yazımını kontrol et.",
        "CS1501" => "Metoda verdiğin parametre sayısı hatalı.",
        "CS1503" => "Metoda gönderdiğin değerin veri tipi uyuşmuyor.",
        "CS0117" => "Bu sınıf veya değişkenin içinde böyle bir metot ya da özellik bulunmuyor.",
        "CS0019" => "Bu iki farklı veri tipi arasında yaptığın işlem (+, -, >, == vb.) geçersiz.",
        "CS0165" => "Henüz değer atamadığın bir değişkeni kullanmaya çalışıyorsun.",
        "CS0128" => "Aynı isimde bir değişkeni bu blokta zaten tanımlamışsın.",
        "CS0201" => "Tek başına geçersiz bir ifade yazmışsın.",
        "CS1525" => "Beklenmeyen bir karakter veya eksik ifade var.",
        "CS7036" => "Metodun zorunlu bir parametresini yazmayı unutmuşsun.",
        _ => orijinalMesaj
    };

    return $"❌ Satır {satir}, Sütun {sutun} konumunda hata var:\n   → {aciklama}\n   (Teknik Detay: {orijinalMesaj})";
}

static string PythonHataAcikla(string stderr)
{
    string satirBilgisi = "";
    var satirEslesme = System.Text.RegularExpressions.Regex.Match(stderr, @"line (\d+)");
    if (satirEslesme.Success)
    {
        satirBilgisi = $"Satır {satirEslesme.Groups[1].Value} konumunda ";
    }

    string aciklama = "Python kodunda bir yazım veya çalışma hatası oluştu.";
    if (stderr.Contains("SyntaxError"))
        aciklama = "Sözdizimi (yazım) hatası var. Parantezleri, tırnak işaretlerini veya satır sonundaki iki noktayı (:) kontrol et.";
    else if (stderr.Contains("IndentationError"))
        aciklama = "Girinti (boşluk) hatası var. if, for, while veya def bloklarının altındaki satırları 4 boşluk (Tab) içeriden yazmalısın.";
    else if (stderr.Contains("NameError"))
        aciklama = "Tanımlanmamış bir değişken veya fonksiyon adı kullandın. İsim yazımını ve büyük/küçük harfleri kontrol et.";
    else if (stderr.Contains("TypeError"))
        aciklama = "Tür uyuşmazlığı var. Örneğin bir metin (str) ile sayıyı (int) doğrudan toplamaya çalışmış olabilirsin.";
    else if (stderr.Contains("ZeroDivisionError"))
        aciklama = "Bir sayıyı sıfıra (0) bölmeye çalıştın. Matematiksel olarak sıfıra bölme yapılamaz.";
    else if (stderr.Contains("IndexError"))
        aciklama = "Listenin sınırları dışındaki bir indekse erişmeye çalıştın. İndekslerin 0'dan başladığını unutma.";
    else if (stderr.Contains("ValueError"))
        aciklama = "Fonksiyona gönderilen değer geçersiz. Örneğin harf içeren bir metni int() ile sayıya çeviremezsin.";
    else if (stderr.Contains("AttributeError"))
        aciklama = "Bu veri tipinde böyle bir metot veya özellik bulunmuyor.";

    var sonSatir = stderr.Trim().Split('\n').LastOrDefault()?.Trim() ?? stderr.Trim();
    return $"❌ {satirBilgisi}hata var:\n   → {aciklama}\n   (Teknik Detay: {sonSatir})";
}

static string YapiAdiTurkce(string yapi) => yapi switch
{
    "if" => "if koşul bloğu",
    "else" => "else bloğu",
    "elif" => "elif koşul bloğu",
    "switch" => "switch-case yapısı",
    "for" => "for döngüsü",
    "while" => "while döngüsü",
    "foreach" => "foreach döngüsü",
    "new" => "new ile nesne oluşturma",
    "indexAccess" => "köşeli parantez [] ile indeks erişimi",
    _ => yapi
};

static string? KurallariDenetle(
    KodKurallari? kurallar,
    HashSet<string> declaredVars,
    HashSet<string> usedVars,
    HashSet<string> constructs,
    HashSet<string> operators,
    HashSet<string> calls,
    HashSet<string> methods,
    HashSet<string> classes)
{
    if (kurallar == null) return null;

    if (kurallar.VarUsed != null)
    {
        foreach (var v in kurallar.VarUsed)
        {
            if (!declaredVars.Contains(v))
                return $"Görevde istenen \"{v}\" değişkenini tanımlamalısın. Farklı bir değişken adı kullandın veya hiç tanımlamadın.";
            if (!usedVars.Contains(v))
                return $"\"{v}\" değişkenini tanımladın ancak kod içinde kullanmadın! Sabit değer yazdırmak yerine değişkeni hesaplamada/çıktıda kullanmalısın.";
        }
    }

    if (kurallar.Constructs != null)
    {
        foreach (var c in kurallar.Constructs)
        {
            if (!constructs.Contains(c))
                return $"Bu görevde {YapiAdiTurkce(c)} kullanman gerekiyor.";
        }
    }

    if (kurallar.AnyConstruct != null && kurallar.AnyConstruct.Length > 0)
    {
        if (!kurallar.AnyConstruct.Any(c => constructs.Contains(c)))
        {
            var isimler = string.Join(" veya ", kurallar.AnyConstruct.Select(YapiAdiTurkce));
            return $"Bu görevde {isimler} kullanman gerekiyor.";
        }
    }

    if (kurallar.Operators != null)
    {
        foreach (var op in kurallar.Operators)
        {
            if (!operators.Contains(op))
                return $"İşlemde \"{op}\" operatörünü kullanmalısın; sonucu doğrudan sabit sayı olarak yazmamalısın.";
        }
    }

    if (kurallar.AnyCall != null && kurallar.AnyCall.Length > 0)
    {
        if (!kurallar.AnyCall.Any(c => calls.Contains(c)))
            return $"Kodunda \"{string.Join("\" veya \"", kurallar.AnyCall)}()\" metodunu/fonksiyonunu çağırmalısın.";
    }

    if (kurallar.AnyCall2 != null && kurallar.AnyCall2.Length > 0)
    {
        if (!kurallar.AnyCall2.Any(c => calls.Contains(c)))
            return $"Kodunda \"{string.Join("\" veya \"", kurallar.AnyCall2)}()\" metodunu/fonksiyonunu çağırmalısın.";
    }

    if (kurallar.AnyConstructOrCall != null && kurallar.AnyConstructOrCall.Length > 0)
    {
        bool bulundu = kurallar.AnyConstructOrCall.Any(x => constructs.Contains(x) || calls.Contains(x));
        if (!bulundu)
            return $"Bu görevde döngü (for/while) veya \"{string.Join("/", kurallar.AnyConstructOrCall)}\" fonksiyonunu kullanmalısın.";
    }

    if (kurallar.Methods != null)
    {
        foreach (var m in kurallar.Methods)
        {
            if (!methods.Contains(m))
                return $"\"{m}\" adında bir metot/fonksiyon tanımlamalısın.";
        }
    }

    if (kurallar.Classes != null)
    {
        foreach (var cls in kurallar.Classes)
        {
            if (!classes.Contains(cls))
                return $"\"{cls}\" adında bir sınıf (class) tanımlamalısın.";
        }
    }

    return null;
}

static string? CSharpKodIncele(string kod, KodKurallari? kurallar)
{
    if (kurallar == null) return null;

    var tree = CSharpSyntaxTree.ParseText(kod);
    var root = tree.GetRoot();

    var declaredVars = new HashSet<string>(
        root.DescendantNodes().OfType<VariableDeclaratorSyntax>().Select(v => v.Identifier.Text)
        .Concat(root.DescendantNodes().OfType<ForEachStatementSyntax>().Select(f => f.Identifier.Text))
    );

    var usedVars = new HashSet<string>(
        root.DescendantNodes().OfType<IdentifierNameSyntax>().Select(id => id.Identifier.Text)
    );

    var constructs = new HashSet<string>();
    if (root.DescendantNodes().OfType<IfStatementSyntax>().Any()) constructs.Add("if");
    if (root.DescendantNodes().OfType<ElseClauseSyntax>().Any()) constructs.Add("else");
    if (root.DescendantNodes().OfType<SwitchStatementSyntax>().Any()) constructs.Add("switch");
    if (root.DescendantNodes().OfType<ForStatementSyntax>().Any()) constructs.Add("for");
    if (root.DescendantNodes().OfType<WhileStatementSyntax>().Any()) constructs.Add("while");
    if (root.DescendantNodes().OfType<ForEachStatementSyntax>().Any()) constructs.Add("foreach");
    if (root.DescendantNodes().OfType<BaseObjectCreationExpressionSyntax>().Any()) constructs.Add("new");
    if (root.DescendantNodes().OfType<ElementAccessExpressionSyntax>().Any()) constructs.Add("indexAccess");

    var operators = new HashSet<string>(
        root.DescendantNodes().OfType<BinaryExpressionSyntax>().Select(b => b.OperatorToken.Text)
    );

    var calls = new HashSet<string>();
    foreach (var inv in root.DescendantNodes().OfType<InvocationExpressionSyntax>())
    {
        if (inv.Expression is MemberAccessExpressionSyntax ma)
            calls.Add(ma.Name.Identifier.Text);
        else if (inv.Expression is IdentifierNameSyntax id)
            calls.Add(id.Identifier.Text);
    }

    var methods = new HashSet<string>(
        root.DescendantNodes().OfType<MethodDeclarationSyntax>().Select(m => m.Identifier.Text)
        .Concat(root.DescendantNodes().OfType<LocalFunctionStatementSyntax>().Select(m => m.Identifier.Text))
    );

    var classes = new HashSet<string>(
        root.DescendantNodes().OfType<ClassDeclarationSyntax>().Select(c => c.Identifier.Text)
    );

    return KurallariDenetle(kurallar, declaredVars, usedVars, constructs, operators, calls, methods, classes);
}

static async Task<(bool Bulundu, int ExitCode, string Stdout, string Stderr)> PythonKomutuCalistir(string[] argsList, int timeoutMs = 5000)
{
    string[] adaylar = { "python", "python3", "py" };
    foreach (var komut in adaylar)
    {
        try
        {
            var psi = new ProcessStartInfo
            {
                FileName = komut,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false,
                CreateNoWindow = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };
            foreach (var arg in argsList)
                psi.ArgumentList.Add(arg);

            psi.Environment["PYTHONIOENCODING"] = "utf-8";

            using var proc = Process.Start(psi);
            if (proc == null) continue;

            using var cts = new CancellationTokenSource(timeoutMs);
            var stdoutTask = proc.StandardOutput.ReadToEndAsync(cts.Token);
            var stderrTask = proc.StandardError.ReadToEndAsync(cts.Token);

            try
            {
                await proc.WaitForExitAsync(cts.Token);
            }
            catch (OperationCanceledException)
            {
                try { proc.Kill(true); } catch { }
                return (true, -1, "", "TIMEOUT");
            }

            return (true, proc.ExitCode, await stdoutTask, await stderrTask);
        }
        catch (System.ComponentModel.Win32Exception)
        {
            continue;
        }
    }
    return (false, -1, "", "PYTHON_NOT_FOUND");
}

static async Task<(bool Basarili, int ExitCode, string Stdout, string Stderr)> RenderSandboxCalistir(string dil, string kod)
{
    string geciciDosya = Path.Combine(Path.GetTempPath(), $"kod-akademisi-{Guid.NewGuid():N}.{(dil == "python" ? "py" : "csx")}");
    await File.WriteAllTextAsync(geciciDosya, kod, new UTF8Encoding(false));

    try
    {
        string python = Environment.GetEnvironmentVariable("RENDER_SDK_PYTHON") ?? "python3";
        string adapter = Path.Combine(AppContext.BaseDirectory, "render_sandbox.py");
        var psi = new ProcessStartInfo
        {
            FileName = python,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        psi.ArgumentList.Add(adapter);
        psi.ArgumentList.Add(dil);
        psi.ArgumentList.Add(geciciDosya);

        using var proc = Process.Start(psi);
        if (proc == null) return (false, -1, "", "Sandbox servisi başlatılamadı.");

        using var cts = new CancellationTokenSource(75000);
        var stdoutTask = proc.StandardOutput.ReadToEndAsync(cts.Token);
        var stderrTask = proc.StandardError.ReadToEndAsync(cts.Token);
        try
        {
            await proc.WaitForExitAsync(cts.Token);
        }
        catch (OperationCanceledException)
        {
            try { proc.Kill(true); } catch { }
            return (false, -1, "", "Sandbox yanıt süresi aşıldı.");
        }

        string stdout = await stdoutTask;
        string stderr = await stderrTask;
        if (proc.ExitCode != 0)
            return (false, proc.ExitCode, "", string.IsNullOrWhiteSpace(stderr) ? "Sandbox çalıştırıcısı hata verdi." : stderr);

        using var json = JsonDocument.Parse(stdout);
        var root = json.RootElement;
        return (
            true,
            root.TryGetProperty("exitCode", out var exitCode) ? exitCode.GetInt32() : -1,
            root.TryGetProperty("stdout", out var output) ? output.GetString() ?? "" : "",
            root.TryGetProperty("stderr", out var errors) ? errors.GetString() ?? "" : ""
        );
    }
    catch (Exception ex)
    {
        return (false, -1, "", ex.Message);
    }
    finally
    {
        try { if (File.Exists(geciciDosya)) File.Delete(geciciDosya); } catch { }
    }
}

static string KodCalistiriciModu(IWebHostEnvironment environment) =>
    (Environment.GetEnvironmentVariable("CODE_RUNNER_MODE") ?? (environment.IsDevelopment() ? "local" : "disabled"))
    .Trim().ToLowerInvariant();

static async Task<string?> PythonKodIncele(string geciciDosya, KodKurallari? kurallar)
{
    if (kurallar == null) return null;

    string pyAstKod = """
import ast, json, sys
tree = ast.parse(open(sys.argv[1], encoding='utf-8').read())
decl, used, cons, ops, calls, meths, clss = set(), set(), set(), set(), set(), set(), set()
op_map = {ast.Add:'+', ast.Sub:'-', ast.Mult:'*', ast.Div:'/', ast.FloorDiv:'//', ast.Gt:'>', ast.GtE:'>=', ast.Lt:'<', ast.LtE:'<=', ast.Eq:'=='}
for n in ast.walk(tree):
    if isinstance(n, ast.Name):
        (decl if isinstance(n.ctx, ast.Store) else used).add(n.id)
    elif isinstance(n, ast.If):
        cons.add('if')
        if n.orelse:
            cons.add('elif' if isinstance(n.orelse[0], ast.If) else 'else')
    elif isinstance(n, ast.For):
        cons.add('for')
    elif isinstance(n, ast.While):
        cons.add('while')
    elif isinstance(n, ast.Subscript):
        cons.add('indexAccess')
    elif isinstance(n, ast.BinOp) and type(n.op) in op_map:
        ops.add(op_map[type(n.op)])
    elif isinstance(n, ast.Compare):
        for o in n.ops:
            if type(o) in op_map:
                ops.add(op_map[type(o)])
    elif isinstance(n, ast.Call):
        if isinstance(n.func, ast.Name):
            calls.add(n.func.id)
        elif isinstance(n.func, ast.Attribute):
            calls.add(n.func.attr)
    elif isinstance(n, ast.FunctionDef):
        meths.add(n.name)
    elif isinstance(n, ast.ClassDef):
        clss.add(n.name)
print(json.dumps({'decl':list(decl),'used':list(used),'cons':list(cons),'ops':list(ops),'calls':list(calls),'meths':list(meths),'clss':list(clss)}))
""";

    var res = await PythonKomutuCalistir(new[] { "-c", pyAstKod, geciciDosya }, 3000);
    if (!res.Bulundu || res.ExitCode != 0) return null;

    try
    {
        using var doc = JsonDocument.Parse(res.Stdout);
        var root = doc.RootElement;
        HashSet<string> OkuSet(string prop) =>
            root.TryGetProperty(prop, out var arr)
                ? arr.EnumerateArray().Select(x => x.GetString() ?? "").ToHashSet()
                : new HashSet<string>();

        return KurallariDenetle(
            kurallar,
            OkuSet("decl"),
            OkuSet("used"),
            OkuSet("cons"),
            OkuSet("ops"),
            OkuSet("calls"),
            OkuSet("meths"),
            OkuSet("clss")
        );
    }
    catch
    {
        return null;
    }
}

static async Task<string?> PythonMetniIncele(string kod, KodKurallari? kurallar)
{
    string path = Path.Combine(Path.GetTempPath(), $"py_kural_{Guid.NewGuid():N}.py");
    try
    {
        await File.WriteAllTextAsync(path, kod, new UTF8Encoding(false));
        return await PythonKodIncele(path, kurallar);
    }
    finally
    {
        try { if (File.Exists(path)) File.Delete(path); } catch { }
    }
}

app.MapPost("/calistir", async (KodIstegi istek) =>
{
    string dil = (istek.Dil ?? "csharp").ToLowerInvariant();
    string kod = istek.Kod ?? "";
    string calistiriciModu = KodCalistiriciModu(app.Environment);

    if (calistiriciModu == "disabled")
        return Results.Json(new { basarili = false, cikti = "Kod çalıştırma şu anda kapalı. Site yöneticisi güvenli sandbox ayarlarını tamamladığında yeniden açılacak." }, statusCode: 503);

    if (dil is not ("csharp" or "python"))
        return Results.BadRequest(new { basarili = false, cikti = "Desteklenmeyen programlama dili." });

    if (kod.Length > 12000)
        return Results.BadRequest(new { basarili = false, cikti = "Kod en fazla 12.000 karakter olabilir." });

    if (calistiriciModu == "render")
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("RENDER_API_KEY")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("RENDER_WORKSPACE_ID")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("RENDER_SANDBOX_GROUP_ID")) ||
            string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("RENDER_SANDBOX_IMAGE")))
        {
            return Results.Json(new { basarili = false, cikti = "Kod çalıştırma henüz ayarlanmadı. Sandbox grubu, çalıştırıcı imajı ve sunucu anahtarı eksik." }, statusCode: 503);
        }

        if (!await sandboxConcurrency.WaitAsync(0))
            return Results.Json(new { basarili = false, cikti = "Şu anda başka öğrenciler kod çalıştırıyor. Birkaç saniye sonra tekrar dene." }, statusCode: 429);

        try
        {
            var sandboxSonucu = await RenderSandboxCalistir(dil, kod);
            if (!sandboxSonucu.Basarili)
            {
                app.Logger.LogError("Render sandbox execution failed: {Error}", sandboxSonucu.Stderr);
                return Results.Json(new { basarili = false, cikti = "Sandbox çalıştırıcısına bağlanılamadı. Lütfen biraz sonra tekrar dene." }, statusCode: 503);
            }

            if (sandboxSonucu.ExitCode != 0)
            {
                string teknikHata = dil == "python"
                    ? PythonHataAcikla(sandboxSonucu.Stderr)
                    : $"❌ Kod çalışırken hata oluştu:\n   → {sandboxSonucu.Stderr.Trim()}";
                return Results.Ok(new { basarili = false, cikti = teknikHata });
            }

            string? incelemeHatasi = dil == "python"
                ? await PythonMetniIncele(kod, istek.Kurallar)
                : CSharpKodIncele(kod, istek.Kurallar);
            return Results.Ok(new { basarili = true, cikti = sandboxSonucu.Stdout, incelemeHatasi });
        }
        finally { sandboxConcurrency.Release(); }
    }

    if (calistiriciModu != "local")
        return Results.Json(new { basarili = false, cikti = "Kod çalıştırıcı modu geçersiz. Site yöneticisi ayarları kontrol etmeli." }, statusCode: 503);

    if (dil == "python")
    {
        string geciciDosya = Path.Combine(Path.GetTempPath(), $"py_ders_{Guid.NewGuid():N}.py");
        try
        {
            await File.WriteAllTextAsync(geciciDosya, kod, new UTF8Encoding(false));
            var sonuc = await PythonKomutuCalistir(new[] { geciciDosya });

            if (!sonuc.Bulundu)
            {
                return Results.Ok(new
                {
                    basarili = false,
                    cikti = "❌ Sistem Uyarısı:\n   → Bilgisayarında Python kurulu değil veya PATH ortam değişkenine eklenmemiş.\n   → Terminalde 'winget install -e --id Python.Python.3.12' komutuyla kurabilirsin."
                });
            }

            if (sonuc.Stderr == "TIMEOUT")
            {
                return Results.Ok(new
                {
                    basarili = false,
                    cikti = "❌ Zaman Aşımı Hatası:\n   → Kodun 5 saniyeden uzun sürdü. Sonsuz bir döngü (while) oluşturmuş olabilirsin."
                });
            }

            if (sonuc.ExitCode != 0)
            {
                return Results.Ok(new { basarili = false, cikti = PythonHataAcikla(sonuc.Stderr) });
            }

            string? pyIncelemeHatasi = await PythonKodIncele(geciciDosya, istek.Kurallar);
            return Results.Ok(new { basarili = true, cikti = sonuc.Stdout, incelemeHatasi = pyIncelemeHatasi });
        }
        finally
        {
            try { if (File.Exists(geciciDosya)) File.Delete(geciciDosya); } catch { }
        }
    }

    var orijinalCikti = Console.Out;
    using var yazici = new StringWriter();
    Console.SetOut(yazici);

    try
    {
        await CSharpScript.RunAsync(kod, csharpAyarlari);
        string sonuc = yazici.ToString();
        string? csIncelemeHatasi = CSharpKodIncele(kod, istek.Kurallar);
        return Results.Ok(new { basarili = true, cikti = sonuc, incelemeHatasi = csIncelemeHatasi });
    }
    catch (CompilationErrorException ex)
    {
        var hatalar = ex.Diagnostics
            .Where(d => d.Severity == DiagnosticSeverity.Error)
            .Select(CSharpHataAcikla);

        return Results.Ok(new { basarili = false, cikti = string.Join("\n\n", hatalar) });
    }
    catch (DivideByZeroException)
    {
        return Results.Ok(new { basarili = false, cikti = "❌ Çalışma Hatası:\n   → Bir sayıyı sıfıra (0) bölmeye çalıştın. Matematiksel olarak sıfıra bölme yapılamaz." });
    }
    catch (IndexOutOfRangeException)
    {
        return Results.Ok(new { basarili = false, cikti = "❌ Çalışma Hatası:\n   → Dizinin sınırları dışındaki bir indekse erişmeye çalıştın." });
    }
    catch (FormatException)
    {
        return Results.Ok(new { basarili = false, cikti = "❌ Çalışma Hatası:\n   → Tür dönüşümü başarısız oldu. Sayıya çevirmeye çalıştığın metin geçerli bir sayı içermiyor." });
    }
    catch (Exception ex)
    {
        return Results.Ok(new { basarili = false, cikti = "❌ Çalışma Hatası:\n   → Kod çalışırken beklenmeyen bir durum oluştu: " + ex.Message });
    }
    finally
    {
        Console.SetOut(orijinalCikti);
    }
});

app.MapPost("/analiz", async (KodIstegi istek) =>
{
    if (string.IsNullOrWhiteSpace(istek.Kod))
        return Results.Ok(Array.Empty<object>());

    if (istek.Kod.Length > 12000)
        return Results.BadRequest(new { mesaj = "Kod en fazla 12.000 karakter olabilir." });

    string dil = (istek.Dil ?? "csharp").ToLowerInvariant();

    if (dil == "python")
    {
        string geciciDosya = Path.Combine(Path.GetTempPath(), $"py_analiz_{Guid.NewGuid():N}.py");
        try
        {
            await File.WriteAllTextAsync(geciciDosya, istek.Kod, new UTF8Encoding(false));
            var sonuc = await PythonKomutuCalistir(new[] { "-c", "import ast, sys; ast.parse(open(sys.argv[1], encoding='utf-8').read())", geciciDosya }, 3000);
            if (!sonuc.Bulundu || sonuc.ExitCode == 0)
                return Results.Ok(Array.Empty<object>());

            int satir = 1;
            var m = System.Text.RegularExpressions.Regex.Match(sonuc.Stderr, @"line (\d+)");
            if (m.Success) int.TryParse(m.Groups[1].Value, out satir);

            return Results.Ok(new[]
            {
                new
                {
                    baslangicSatir = Math.Max(1, satir),
                    baslangicSutun = 1,
                    bitisSatir = Math.Max(1, satir),
                    bitisSutun = 100,
                    mesaj = PythonHataAcikla(sonuc.Stderr)
                }
            });
        }
        finally
        {
            try { if (File.Exists(geciciDosya)) File.Delete(geciciDosya); } catch { }
        }
    }

    var script = CSharpScript.Create(istek.Kod, csharpAyarlari);
    var hatalar = script.Compile()
        .Where(d => d.Severity == DiagnosticSeverity.Error)
        .Select(d =>
        {
            var span = d.Location.GetLineSpan();
            return new
            {
                baslangicSatir = span.StartLinePosition.Line + 1,
                baslangicSutun = span.StartLinePosition.Character + 1,
                bitisSatir = span.EndLinePosition.Line + 1,
                bitisSutun = Math.Max(span.EndLinePosition.Character + 1, span.StartLinePosition.Character + 2),
                mesaj = CSharpHataAcikla(d)
            };
        })
        .ToList();

    return Results.Ok(hatalar);
});

 app.MapGet("/saglik", () => Results.Ok(new { durum = "calisiyor" }));

app.Run();

record KodIstegi(string Kod, string? Dil, KodKurallari? Kurallar);
record KodKurallari(
    string[]? VarUsed,
    string[]? Constructs,
    string[]? AnyConstruct,
    string[]? Operators,
    string[]? AnyCall,
    string[]? AnyCall2,
    string[]? AnyConstructOrCall,
    string[]? Methods,
    string[]? Classes
);
