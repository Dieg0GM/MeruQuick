import { promises as fs } from "node:fs";
import path from "node:path";
process.loadEnvFile(".env.local");
const model = "gemini-flash-latest";
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log("No GEMINI_API_KEY");
  process.exit(1);
}
const fixtureDir = path.resolve("scripts/ai-benchmark/fixtures/images");
const fixtures = (await fs.readdir(fixtureDir))
  .filter((f) => f.endsWith(".jpg"))
  .sort();
console.log(`Found ${fixtures.length} fixtures`);

async function loadImageAsBase64(p: string) {
  const buf = await fs.readFile(p);
  return { mimeType: "image/jpeg", data: buf.toString("base64") };
}

async function call(label: string, body: unknown): Promise<void> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  const start = Date.now();
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timer);
    const text = await r.text();
    const json = JSON.parse(text) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      usageMetadata?: {
        promptTokenCount?: number;
        candidatesTokenCount?: number;
      };
    };
    const out = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "(no text)";
    const usage = json.usageMetadata;
    console.log(
      `${label}: ${r.status} ${r.ok ? "OK" : "FAIL"} latency=${Date.now() - start}ms ` +
        `in=${usage?.promptTokenCount ?? 0} out=${usage?.candidatesTokenCount ?? 0} :: ` +
        out.slice(0, 100).replace(/\s+/g, " "),
    );
  } catch (err) {
    clearTimeout(timer);
    console.log(`${label}: ERROR ${String(err).slice(0, 100)}`);
  }
}

for (const n of [1, 3, 5, 8]) {
  const imgs = await Promise.all(
    fixtures.slice(0, n).map((f) => loadImageAsBase64(path.join(fixtureDir, f))),
  );
  await call(
    `vision ${n}img plain JSON`,
    {
      contents: [
        {
          role: "user",
          parts: [
            { text: "Respond with JSON: {\"count\":<number of images>}" },
            ...imgs.map((i) => ({ inlineData: i })),
          ],
        },
      ],
      generationConfig: { responseMimeType: "application/json", temperature: 0 },
    },
  );
  await call(
    `vision ${n}img responseSchema`,
    {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "Count the products in the photos. Respond in the schema.",
            },
            ...imgs.map((i) => ({ inlineData: i })),
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0,
        responseSchema: {
          type: "OBJECT",
          properties: { count: { type: "INTEGER" } },
          required: ["count"],
        },
      },
    },
  );
}
