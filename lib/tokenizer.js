import fs from "fs";
import path from "path";


export default class GreedyTokenizer {
  constructor(options = {}) {
    this.vocabPath = options.vocabPath || path.join(process.cwd(), "public", "vocab.json");
    this.id2token = [];
    this.token2id = {};
    this.maxTokenLength = 0;
    this.loaded = false;
    if (options.autoload !== false) this.load();
  }

  load(customPath) {
    const p = customPath || this.vocabPath;
    if (!fs.existsSync(p)) throw new Error("vocab.json not found at " + p);
    const raw = fs.readFileSync(p, "utf8");
    this.id2token = JSON.parse(raw);
    this.token2id = {};
    this.maxTokenLength = 0;
    for (let i = 0; i < this.id2token.length; i++) {
      const t = this.id2token[i];
      this.token2id[t] = i;
      if (t.length > this.maxTokenLength) this.maxTokenLength = t.length;
    }
    this.loaded = true;
  }

  
  longestMatch(text, i) {
    const maxLen = Math.min(this.maxTokenLength, text.length - i);
    for (let len = maxLen; len > 0; len--) {
      const substr = text.slice(i, i + len);
      if (this.token2id.hasOwnProperty(substr)) return substr;
    }
    return null;
  }

  encode(text) {
    if (!this.loaded) this.load();
    let i = 0;
    const ids = [];
    if (this.token2id["<SOS>"] !== undefined) ids.push(this.token2id["<SOS>"]);
    while (i < text.length) {
      const match = this.longestMatch(text, i);
      if (match) {
        ids.push(this.token2id[match]);
        i += match.length;
      } else {
        // character fallback: take single char if exists else UNK
        const ch = text[i];
        if (this.token2id.hasOwnProperty(ch)) {
          ids.push(this.token2id[ch]);
        } else {
          ids.push(this.token2id["<UNK>"] ?? 1);
        }
        i++;
      }
    }
    if (this.token2id["<EOS>"] !== undefined) ids.push(this.token2id["<EOS>"]);
    return ids;
  }

  decode(ids) {
    if (!this.loaded) this.load();
    const tokens = ids.map(id => (this.id2token[id] ?? "<UNK>"));
    // Remove special tokens in output for readability
    const specials = new Set(["<PAD>", "<SOS>", "<EOS>"]);
    const filtered = tokens.filter(t => !specials.has(t));
    // Join tokens directly — vocab includes spaces and common multi-word tokens
    return filtered.join("");
  }

  getVocab() {
    if (!this.loaded) this.load();
    return this.id2token;
  }
}
