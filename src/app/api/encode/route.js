import path from "path";
import GreedyTokenizer from "../../../../lib/tokenizer.js";

export async function POST(req) {
  try {
    const body = await req.json();
    const text = body?.text ?? "";
    const tokenizer = new GreedyTokenizer({ vocabPath: path.join(process.cwd(), "public", "vocab.json") });
    const ids = tokenizer.encode(text, { addSOS, addEOS });
    return new Response(JSON.stringify({ ids }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}
