import path from "path";
import fs from "fs";

export async function GET() {
  try {
    const p = path.join(process.cwd(), "public", "vocab.json");
    const data = fs.readFileSync(p, "utf8");
    return new Response(data, { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}
