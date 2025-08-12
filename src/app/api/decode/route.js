import path from "path";
import GreedyTokenizer from "../../../../lib/tokenizer.js"; 

export async function POST(req) {
  try {
    const body = await req.json();
    const ids = body?.ids ?? [];
    if (!Array.isArray(ids)) throw new Error("ids must be an array of integers");
    const tokenizer = new GreedyTokenizer({ vocabPath: path.join(process.cwd(), "public", "vocab.json") });
    const text = tokenizer.decode(ids);
    return new Response(JSON.stringify({ text }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}
