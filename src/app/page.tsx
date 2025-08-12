"use client";
import { useEffect, useState, useCallback } from "react";
import "./globals.css";

export default function Home() {
  const [text, setText] = useState("Hello world! My name is shashi");
  const [ids, setIds] = useState<number[]>([]);
  const [decoded, setDecoded] = useState("");
  const [vocabSize, setVocabSize] = useState(0);


  useEffect(() => {
    fetch("/api/vocab")
      .then((r) => r.json())
      .then((a) => setVocabSize(a.length))
      .catch(() => {});
  }, []);

  const handleEncode = useCallback(async () => {
    try {
      const res = await fetch("/api/encode", {
        method: "POST",
        body: JSON.stringify({ text }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.ids) setIds(data.ids);
    } catch (err) {
      console.error(err);
    }
  }, [text]);

  useEffect(() => {
    const t = setTimeout(() => {
      handleEncode();
    }, 350);
    return () => clearTimeout(t);
  }, [handleEncode]);

  async function handleDecode() {
    try {
      const res = await fetch("/api/decode", {
        method: "POST",
        body: JSON.stringify({ ids }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      setDecoded(data.text ?? "");
    } catch (err) {
      console.error(err);
    }
  }

  function copyIds() {
    navigator.clipboard?.writeText(JSON.stringify(ids));
    alert("Copied token IDs to clipboard");
  }

  function pasteIdsToDecode() {
    const raw = prompt(
      "Paste token ids as JSON array (e.g. [4,5,6])",
      JSON.stringify(ids)
    );
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) setIds(parsed);
      else alert("Not an array");
    } catch (e) {
      alert(`Invalid JSON: ${e}`);
    }
  }

  return (
      <main className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
        <header className="flex items-center justify-between max-w-5xl mx-auto pb-4 border-b border-gray-300 dark:border-gray-700">
          <h1 className="text-3xl font-bold tracking-tight">
            Prebuilt Tokenizer — Demo
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              Vocab size:{" "}
              <strong className="font-semibold">{vocabSize}</strong>
            </div>
          </div>
        </header>

        <section className="max-w-5xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
            <label className="block font-semibold mb-2">Input Text</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-40 p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 outline-none resize-none"
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleEncode()}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Encode
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
            <label className="block font-semibold mb-2">Token IDs</label>
            <pre className="p-3 h-40 overflow-auto bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm">
              {JSON.stringify(ids)}
            </pre>
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={copyIds}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                Copy IDs
              </button>
              <button
                onClick={pasteIdsToDecode}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                Paste IDs to Edit
              </button>
              <button
                onClick={handleDecode}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Decode
              </button>
            </div>
            <div className="mt-4">
              <label className="block font-semibold mb-1">Decoded text</label>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg min-h-[48px]">
                {decoded}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto mt-8 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-2">How it works</h3>
          <ol className="list-decimal ml-6 space-y-1">
            <li>Server loads a predefined vocab (public/vocab.json).</li>
            <li>
              Tokenization uses a greedy longest-match — prefer full words then
              chars.
            </li>
            <li>No training needed; app is deterministic and fast.</li>
          </ol>
        </section>

        <footer className="max-w-5xl mx-auto mt-8 text-sm text-gray-500 dark:text-gray-400 text-center">
          Built for demo — modify public/vocab.json to customize tokens.
        </footer>
      </main>
  
  );
}
