import { Sandbox } from "@vercel/sandbox";

type Rules = {
  varUsed?: string[];
  constructs?: string[];
  anyConstruct?: string[];
  operators?: string[];
  anyCall?: string[];
  anyCall2?: string[];
  anyConstructOrCall?: string[];
  methods?: string[];
  classes?: string[];
};

type Body = { kod?: unknown; dil?: unknown; kurallar?: Rules | null };
type Request = { method?: string; body?: Body | string };
type Response = {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(value: unknown): void;
};

const MAX_CODE_BYTES = 12_000;
const MAX_OUTPUT_BYTES = 20_000;

function stripLiteralsAndComments(code: string, language: string): string {
  const pattern = language === "python"
    ? /(?:(?:[fF][rR]?|[rR][fF])("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|#.*$)/gm
    : /(\$@"(?:""|[^"])*"|@\$"(?:""|[^"])*"|\$"(?:\\.|[^"\\])*"|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*$|\/\*[\s\S]*?\*\/)/gm;

  return code.replace(pattern, (match, interpolatedString) => {
    const masked = match.replace(/[^\r\n]/g, " ");
    if (!interpolatedString) return masked;

    const expressionPattern = /(?<!\{)\{([^{}]+)\}(?!\})/g;
    let result = masked;
    const offset = match.indexOf(interpolatedString);
    const expressions = [...interpolatedString.matchAll(expressionPattern)];
    for (const expression of expressions.reverse()) {
      const start = offset + expression.index + 1;
      const end = start + expression[1].length;
      result = result.slice(0, start) + expression[1] + result.slice(end);
    }
    return result;
  });
}

function checkRules(code: string, language: string, rules?: Rules | null): string | null {
  if (!rules) return null;
  const clean = stripLiteralsAndComments(code, language);
  const constructs = new Set<string>();
  const operators = new Set<string>();
  const calls = new Set<string>();
  const declarations = new Set<string>();
  const methods = new Set<string>();
  const classes = new Set<string>();
  const has = (pattern: RegExp) => pattern.test(clean);

  if (has(language === "python" ? /\bif\s+/ : /\bif\s*\(/)) constructs.add("if");
  if (has(/\belse\b/)) constructs.add("else");
  if (has(language === "python" ? /\belif\s+/ : /\belse\s+if\s*\(/)) constructs.add("elif");
  if (has(/\bswitch\s*\(/)) constructs.add("switch");
  if (has(language === "python" ? /\bfor\s+/ : /\bfor\s*\(/)) constructs.add("for");
  if (has(/\bwhile\s*\(/) || (language === "python" && has(/\bwhile\s+/))) constructs.add("while");
  if (has(/\bforeach\s*\(/)) constructs.add("foreach");
  if (has(/\bnew\s+[A-Za-z_]/)) constructs.add("new");
  if (has(/\[[^\]\r\n]+\]/)) constructs.add("indexAccess");

  for (const op of [">=", "<=", "==", "!=", "//", "+", "-", "*", "/", ">", "<"]) {
    const escaped = op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (has(new RegExp("\\s" + escaped + "\\s"))) operators.add(op);
  }
  const callPattern = /(?:\.\s*)?([A-Za-z_]\w*)\s*\(/g;
  for (const match of clean.matchAll(callPattern)) calls.add(match[1]);

  if (language === "python") {
    for (const match of clean.matchAll(/^\s*([A-Za-z_]\w*)\s*=/gm)) declarations.add(match[1]);
    for (const match of clean.matchAll(/^\s*def\s+([A-Za-z_]\w*)\s*\(/gm)) methods.add(match[1]);
  } else {
    for (const match of clean.matchAll(/\b(?:var|int|string|double|float|bool|char|decimal)\s+([A-Za-z_]\w*)\s*(?:=|;|,)/g)) declarations.add(match[1]);
    for (const match of clean.matchAll(/\b(?:void|int|string|double|float|bool|char|decimal)\s+([A-Za-z_]\w*)\s*\(/g)) methods.add(match[1]);
  }
  for (const match of clean.matchAll(/\bclass\s+([A-Za-z_]\w*)/g)) classes.add(match[1]);

  for (const name of rules.varUsed ?? []) {
    if (!declarations.has(name)) return "Görevde istenen \"" + name + "\" değişkenini tanımlamalısın.";
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const count = clean.match(new RegExp("\\b" + escapedName + "\\b", "g"))?.length ?? 0;
    if (count < 2) return "\"" + name + "\" değişkenini tanımladın ancak kod içinde kullanmadın.";
  }
  for (const construct of rules.constructs ?? []) {
    if (!constructs.has(construct)) return "Bu görevde " + construct + " yapısını kullanman gerekiyor.";
  }
  if (rules.anyConstruct?.length && !rules.anyConstruct.some(item => constructs.has(item)))
    return "Bu görevde " + rules.anyConstruct.join(" veya ") + " yapılarından birini kullanman gerekiyor.";
  for (const operator of rules.operators ?? []) {
    if (!operators.has(operator)) return "İşlemde \"" + operator + "\" operatörünü kullanmalısın.";
  }
  for (const group of [rules.anyCall, rules.anyCall2]) {
    if (group?.length && !group.some(call => calls.has(call)))
      return "Kodunda " + group.map(call => "\"" + call + "()\"").join(" veya ") + " çağrılarından birini kullanmalısın.";
  }
  if (rules.anyConstructOrCall?.length && !rules.anyConstructOrCall.some(item => constructs.has(item) || calls.has(item)))
    return "Bu görevde " + rules.anyConstructOrCall.join("/") + " yapılarından veya fonksiyonlarından birini kullanmalısın.";
  for (const method of rules.methods ?? []) {
    if (!methods.has(method)) return "\"" + method + "\" adında bir metot/fonksiyon tanımlamalısın.";
  }
  for (const name of rules.classes ?? []) {
    if (!classes.has(name)) return "\"" + name + "\" adında bir sınıf tanımlamalısın.";
  }
  return null;
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ basarili: false, cikti: "Yalnızca POST desteklenir." });
  }

  let body: Body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) as Body : req.body ?? {};
  } catch {
    return res.status(400).json({ basarili: false, cikti: "İstek okunamadı." });
  }

  const language = typeof body.dil === "string" ? body.dil.toLowerCase() : "csharp";
  const code = typeof body.kod === "string" ? body.kod : "";
  if (language !== "csharp" && language !== "python")
    return res.status(400).json({ basarili: false, cikti: "Desteklenmeyen programlama dili." });
  if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES)
    return res.status(413).json({ basarili: false, cikti: "Kod en fazla 12.000 bayt olabilir." });

  let sandbox: Awaited<ReturnType<typeof Sandbox.create>> | undefined;
  try {
    sandbox = await Sandbox.create({
      image: process.env.VERCEL_SANDBOX_IMAGE || "kod-akademisi-runner:latest",
      resources: { vcpus: 1 },
      timeout: 20_000,
      persistent: false,
      networkPolicy: "deny-all",
    });

    const sourcePath = language === "python" ? "/root/kod.py" : "/root/kod.csx";
    await sandbox.writeFiles([{ path: sourcePath, content: Buffer.from(code, "utf8") }]);
    const incelemeHatasi = checkRules(code, language, body.kurallar);
    const command = language === "python"
      ? { cmd: "timeout", args: ["--signal=KILL", "8s", "python3", "-I", sourcePath], timeoutMs: 10_000 }
      : { cmd: "timeout", args: ["--signal=KILL", "8s", "dotnet", "/runner/Runner.dll", sourcePath], timeoutMs: 10_000 };
    const execution = await sandbox.runCommand(command);
    const stdout = await execution.stdout();
    const stderr = await execution.stderr();

    if (execution.exitCode !== 0) {
      const timedOut = execution.exitCode === 124 || execution.exitCode === 137;
      const output = (stdout + (stderr ? "\n" + stderr : "")).slice(0, MAX_OUTPUT_BYTES);
      return res.status(200).json({
        basarili: false,
        cikti: timedOut ? "Kodun 8 saniyelik çalışma süresini aştı. Sonsuz döngü olup olmadığını kontrol et." : output.trim() || "Kod çalışırken hata oluştu.",
      });
    }

    return res.status(200).json({
      basarili: true,
      cikti: stdout.slice(0, MAX_OUTPUT_BYTES),
      incelemeHatasi,
    });
  } catch (error) {
    console.error("Vercel Sandbox execution failed:", error);
    const message = error instanceof Error ? error.message : "";
    const exhausted = /402|quota|limit/i.test(message);
    return res.status(exhausted ? 402 : 503).json({
      basarili: false,
      cikti: exhausted
        ? "Bu ayki ücretsiz kod çalıştırma kotası doldu. Kota yenilenince yeniden çalıştırabilirsin; ek ücret alınmaz."
        : "Sandbox şu anda başlatılamadı. Biraz sonra tekrar dene.",
    });
  } finally {
    if (sandbox) {
      try { await sandbox.stop(); } catch (error) { console.error("Sandbox stop failed:", error); }
    }
  }
}
