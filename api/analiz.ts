type Request = { method?: string };
type Response = {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(value: unknown): void;
};

export default function handler(req: Request, res: Response) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ mesaj: "Yalnızca POST desteklenir." });
  }

  // Sözdizimi ve çalışma hataları Çalıştır düğmesine basıldığında sandbox'tan döner.
  return res.status(200).json([]);
}
