<p align="center">
  <img src="public/legallk-logo.png" alt="LegalAI.LK Logo" width="120" />
</p>

<h1 align="center">LegalAI.LK</h1>

<p align="center">
  <strong>🇱🇰 Bilingual AI-Powered Sri Lankan Legal Intelligence Platform</strong>
</p>

<p align="center">
  Get instant, citation-backed answers to your Sri Lankan legal questions in <strong>English</strong> and <strong>සිංහල (Sinhala)</strong>.<br/>
  Powered by Retrieval-Augmented Generation (RAG), grounded in real Sri Lankan legislation.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Weaviate-00C853?logo=weaviate&logoColor=white" alt="Weaviate" />
  <img src="https://img.shields.io/badge/Cohere-FF6F00?logo=cohere&logoColor=white" alt="Cohere" />
  <img src="https://img.shields.io/badge/OpenAI-412991?logo=openai&logoColor=white" alt="OpenAI" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

---

## ✨ Features

- **🤖 RAG-Powered Legal Q&A** — Ask legal questions in natural language and receive AI-generated answers grounded in actual Sri Lankan legal documents, with source citations.
- **🌐 Bilingual Support (EN / සිං)** — Full English and Sinhala UI with a one-click language toggle. The AI responds in the same language as your query.
- **🔍 Semantic Legal Document Search** — Browse and search through Sri Lankan legal texts using AI-powered vector search (Cohere embeddings).
- **📄 Legal Document Library** — View and download original Sri Lankan legal PDFs directly from the platform.
- **🎨 Premium Dark UI** — Glassmorphism design with gold accents, smooth animations, and a professional legal aesthetic.

---

## 📢 Current Coverage

> **🚦 Currently, LegalAI.LK's knowledge base covers the Sri Lankan Motor Traffic Act.**
>
> We are actively expanding our database to include other Sri Lankan legal domains such as Criminal Law, Labour Law, Property Law, Family Law, and more. Stay tuned for updates!

---

## 🛠️ Tech Stack

| Layer          | Technology                                                                 |
| -------------- | -------------------------------------------------------------------------- |
| **Framework**  | [Next.js](https://nextjs.org/) (App Router)                               |
| **Language**   | [TypeScript](https://www.typescriptlang.org/)                              |
| **Styling**    | [Tailwind CSS](https://tailwindcss.com/) + custom glassmorphism design     |
| **Vector DB**  | [Weaviate Cloud](https://weaviate.io/) (managed vector database)           |
| **Embeddings** | [Cohere](https://cohere.com/) `embed-multilingual-v3.0`                    |
| **Generative** | [OpenAI](https://openai.com/) (via Weaviate generative module)             |
| **Font**       | [Inter](https://fonts.google.com/specimen/Inter) + Noto Sans Sinhala       |

---

## 📋 Prerequisites

Before you begin, ensure you have the following:

- **Node.js** ≥ 18 ([download](https://nodejs.org/))
- **npm** (bundled with Node.js)
- **Weaviate Cloud account** — [Sign up free](https://console.weaviate.cloud/)
- **Cohere API key** — [Get one here](https://dashboard.cohere.com/api-keys)
- **OpenAI API key** — [Get one here](https://platform.openai.com/api-keys)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/LegalAI.LK.git
cd LegalAI.LK
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
WEAVIATE_HOST_URL=<your-weaviate-cloud-cluster-url>
WEAVIATE_ADMIN_KEY=<your-weaviate-api-key>
COHERE_API_KEY=<your-cohere-api-key>
OPENAI_API_KEY=<your-openai-api-key>
```

> **Note:** The `.env` file is git-ignored and will **not** be committed. You must create it yourself with your own API keys.

### 4. Set Up the Weaviate Collection & Import Data

The project uses a Weaviate collection called `LegalLKData` to store vectorised Sri Lankan legal documents. You need to create this collection and populate it with the provided dataset.

**Option A — First-time setup (create collection + import data):**

Open `utils/import.ts` and uncomment the `createCollection()` line, then run:

```bash
npx tsx utils/import.ts
```

**Option B — Rebuild from scratch (deletes & recreates the collection):**

```bash
npx tsx utils/rebuild-collection.ts
```

This will:
1. Delete the existing `LegalLKData` collection (if any)
2. Recreate it with the Cohere multilingual vectorizer and OpenAI generative module
3. Import all legal documents from `utils/LegalLKDataRAG.jsonp`

### 5. Start the Development Server

```bash
npm run dev
```

The app will be available at **[http://localhost:3004](http://localhost:3004)**.

---

## 📁 Project Structure

```
LegalAI.LK/
├── app/
│   ├── globals.css           # Design system (glassmorphism, gold accents, animations)
│   ├── layout.tsx            # Root layout with metadata & Inter font
│   ├── page.tsx              # Home page — RAG-powered legal Q&A
│   ├── VS/
│   │   └── page.tsx          # Legal Doc Search — vector similarity search
│   └── LawDocuments/
│       └── page.tsx          # Document library — browse & download PDFs
├── components/
│   ├── Header.tsx            # Sticky nav bar with bilingual toggle
│   ├── RAGResult.tsx         # Main Q&A interface (search + AI response)
│   ├── GenResult.tsx         # Rendered AI-generated answer (Markdown)
│   ├── References.tsx        # Source citations panel
│   ├── VectorSearchResult.tsx# Vector search result cards
│   ├── SearchResult.tsx      # Search result display
│   ├── Loading.tsx           # Animated loading state
│   ├── Cover.tsx             # Cover component
│   ├── Container.tsx         # Layout container
│   ├── Grid.tsx              # Grid layout
│   └── InputCover.tsx        # Input wrapper
├── utils/
│   ├── actions.ts            # Server actions — vectorSearch() & RAG()
│   ├── i18n.ts               # Bilingual translations (EN / SI)
│   ├── import.ts             # Create collection & import data to Weaviate
│   ├── rebuild-collection.ts # Drop + recreate + re-import pipeline
│   ├── check-schema.ts       # Weaviate schema inspection utility
│   ├── LegalLKDataRAG.jsonp  # Full legal dataset (JSONL format)
│   └── LegalLKDataRAGExample.jsonp  # Sample data (7 entries)
├── public/
│   ├── legallk-logo.png      # App logo
│   ├── 08-2009_E.pdf         # Legal document (English)
│   └── 08-2009_S.pdf         # Legal document (Sinhala)
├── __tests__/                # Jest unit tests
├── types.ts                  # TypeScript type definitions
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── jest.config.mjs           # Jest test configuration
└── package.json
```

---

## 📖 Usage

### Home Page — AI Legal Q&A (`/`)

Ask any Sri Lankan legal question in English or Sinhala. The RAG pipeline retrieves relevant legal text from Weaviate and generates a citation-backed answer using OpenAI.

**Example queries:**
- `"What are tenant rights in Sri Lanka?"`
- `"මුදල් නීතිය"`
- `"What is the Right to Information Act?"`
- `"ගෘහස්ථ ප්‍රචණ්ඩත්ව පනත"`

### Legal Doc Search (`/VS`)

Perform semantic vector searches across the legal document corpus. Returns the most relevant legal text chunks ranked by similarity.

### Documents (`/LawDocuments`)

Browse and download original Sri Lankan legal PDF documents in English and Sinhala.

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

---

## 📝 Data Format

Legal documents are stored in JSONL format (`utils/LegalLKDataRAG.jsonp`). Each line is a JSON object:

```json
{
  "title": "Prevention of Domestic Violence Act, No. 34 of 2005 - Section 2",
  "url": "08-2009_E.pdf",
  "text": "A person, in respect of whom an act of domestic violence has been, is, or is likely to be, committed..."
}
```

To add your own legal documents, append entries in this format to the JSONP file and re-run the import script.

---

## ⚙️ Available Scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start development server (port 3004)     |
| `npm run build`    | Build for production                     |
| `npm run start`    | Start production server                  |
| `npm test`         | Run Jest test suite                      |
| `npm run test:watch` | Run tests in watch mode                |

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## ⚠️ Disclaimer

> **LegalAI.LK is an AI-powered legal information tool. It does not constitute legal advice.**
> Always consult a qualified lawyer for legal matters.

---

## 📄 License

This project is part of an undergraduate research project. Please contact the author for licensing information.

---

<p align="center">
  <strong>Powered by AI · Grounded in Sri Lankan Law 🇱🇰</strong>
</p>
