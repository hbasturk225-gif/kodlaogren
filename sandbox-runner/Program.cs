using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp.Scripting;
using Microsoft.CodeAnalysis.Scripting;

if (args.Length != 1)
{
    Console.Error.WriteLine("Kullanım: Runner <dosya>");
    return 2;
}

try
{
    string code = await File.ReadAllTextAsync(args[0]);
    var options = ScriptOptions.Default
        .AddReferences(typeof(Console).Assembly, typeof(System.Linq.Enumerable).Assembly)
        .WithImports("System", "System.Collections.Generic", "System.Linq");
    await CSharpScript.RunAsync(code, options);
    return 0;
}
catch (CompilationErrorException ex)
{
    foreach (var diagnostic in ex.Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error))
        Console.Error.WriteLine(diagnostic.ToString());
    return 1;
}
catch (Exception ex)
{
    Console.Error.WriteLine($"{ex.GetType().Name}: {ex.Message}");
    return 1;
}
