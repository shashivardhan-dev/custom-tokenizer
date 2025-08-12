# 🧠 Custom Tokenizer - GenAI with JavaScript 1.0

A **custom tokenizer** built in **Next.js** with **Tailwind CSS**, implementing **Greedy Longest-Match tokenization** that learns vocabulary from text, supports **ENCODE / DECODE**, and handles **special tokens**.

Deployed on **Vercel** for live demo access.

---

## ✨ Features
- 📚 Learns vocabulary dynamically from provided text input
- 🔄 Encode text → token IDs
- 🔓 Decode token IDs → original text
- ⚡ Uses **Greedy Longest-Match** algorithm for token generation
- 🏷 Supports special tokens:
  - `<PAD>` → Padding
  - `<UNK>` → Unknown token
  - `<SOS>` → Start of sequence
  - `<EOS>` → End of sequence
- 🌐 Web-based UI (Next.js + Tailwind CSS)
- ☁️ Hosted on Vercel

---

## 🖥 Live Demo
[Live Deployment](https://your-vercel-deployment-url.vercel.app)

---

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/custom-tokenizer.git
cd custom-tokenizer
```

### 2️⃣  Install Dependencies
```bash
npm install
```

### 4️⃣ Run in Development Mode
```bash
npm run dev
```
Open http://localhost:3000 in your browser.
