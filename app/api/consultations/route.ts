import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { validate } from "@/lib/consultation";

export const runtime = "nodejs";
const hits = new Map<string, number[]>();
const maxBytes = 24_576;
function tooMany(key: string, max: number) {
  const now = Date.now(),
    cutoff = now - 600_000;
  for (const [id, times] of hits)
    if (times[times.length - 1] < cutoff) hits.delete(id);
  const recent = (hits.get(key) ?? []).filter((time) => time > cutoff);
  if (recent.length >= max) return true;
  hits.set(key, [...recent, now]);
  return false;
}
const reject = (status: number) => Response.json({ saved: false }, { status });
export async function POST(req: Request) {
  if (
    req.headers.get("content-type")?.split(";")[0].trim() !== "application/json"
  )
    return reject(415);
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return reject(403);
  if (Number(req.headers.get("content-length")) > maxBytes) return reject(413);
  if (!req.body) return reject(400);
  const reader = req.body.getReader();
  let raw: unknown;
  try {
    const bytes: Uint8Array[] = [];
    let length = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > maxBytes) {
        await reader.cancel();
        return reject(413);
      }
      bytes.push(value);
    }
    raw = JSON.parse(Buffer.concat(bytes).toString("utf8"));
  } catch {
    return reject(400);
  }
  const data = validate(raw);
  if (!data) return reject(422);
  if (tooMany("all", 100) || tooMany(data.email.toLowerCase(), 4))
    return reject(429);
  const id = randomUUID();
  const dir =
    process.env.CONSULTATION_DIR ||
    join(process.cwd(), ".data", "consultations");
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(
      join(dir, id + ".json"),
      JSON.stringify({ id, received: new Date().toISOString(), ...data }),
      { flag: "wx", mode: 0o600, flush: true },
    );
    return Response.json(
      { saved: true, id },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reject(503);
  }
}
