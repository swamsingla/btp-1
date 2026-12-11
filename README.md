# A Knowledge-Graph-Driven Multilingual Educational Platform

School Mathematics and Science for **Grades 6 to 12** in **English, Hindi, Telugu and Odia**, organised by concept instead of textbook chapter. Each concept links to what a student should study before it and what it leads to.

**Live website (Concept Compass):** https://concept-compass-seven.vercel.app/

| | |
|---|---|
| Concepts | 413 |
| Prerequisite links | 560 |
| Concept pages (one per concept and grade) | 457 |
| Pages across the four languages | 1,828 |

B.Tech Project, IIIT Hyderabad. Saksham Chitkara and Swam Singla, advised by Prof. Vasudeva Varma.

- [Report](report/btp_final_report.tex) (LaTeX)
- [Presentation](presentation.pdf)

## How it works

```
NCERT textbook PDFs
   |  extract_markdown.py     MinerU: Markdown with formulas kept as LaTeX
   |  build_passages.py       passages labelled with grade, subject, chapter, section, page
   |  build_index.py          hybrid search index (BM25 + bge-small embeddings)
   v
Knowledge graph (graph_v2.json)
   |  match_concepts.py       finds the passages that teach each concept
   |  build_context.py        one prompt per concept and grade (RAG)
   |  generate_pages.py       Sarvam AI writes the English page
   v
Review and correction of the English page
   |  generate_pages.py       Sarvam AI writes Hindi, Telugu and Odia from the corrected page
   v
Next.js website
```

**Knowledge graph.** Concepts were gathered from NCERT, ICSE and state board syllabi and linked by prerequisites, with no cycles. A concept gets a page for a grade only when that grade's NCERT textbook teaches it.

**Generation.** Each request to `sarvam-105b` carries the concept, its prerequisites, the later-grade topics to avoid and the matching textbook passages, which the model has to cite.

**Problems.** The model is good with Indian languages but made mistakes in arithmetic and stated wrong science facts. Asking a model to check the pages, a MiniCheck grounding check and a calculation checker in code could not catch these reliably.

**Review.** We read a sample of pages line by line to learn which mistakes the model makes, then audited all pages with Claude following written instructions.

**Languages.** The corrected English page is the source for the other three. A dictionary of technical terms for each language (`data/knowledge_graph/glossary.json`) is sent with the request, so that a term is translated the same way across pages.

## Repository layout

```
data/
  input/                  NCERT PDFs by grade and subject
  intermediate/           extracted Markdown, passages, search index, concept evidence,
                          tagged English pages
  knowledge_graph/        graph_v2.json for maths and science, glossary.json
  generated_pages/        published pages: <subject>/grade<N>/<slug>[.hi|.te|.od].md
scripts/                  the pipeline and its checks
webapp/                   the website (Next.js)
graph-viz/                interactive view of the knowledge graph (Vite)
report/                   report source
```

Science pages are stored under `physics/`, `chemistry/` and `biology/`.

## Running the website

Needs Node.js 20.9 or later. No database, API server or environment variables are required: lessons are read from `data/generated_pages`.

```bash
cd webapp
npm install
npm run dev          # http://localhost:3000
```

For a production build, use `npm run build` and then `npm start`.

## Running the pipeline

Needs Python 3.10 or later.

```bash
pip install numpy rank_bm25 sentence-transformers
```

PDF extraction also needs a local [MinerU](https://github.com/opendatalab/MinerU) installation. The grounding check needs PyTorch and [MiniCheck](https://github.com/Liyan06/MiniCheck).

To generate pages, create a `.env` file in the project root (it is gitignored):

```env
SARVAM_API_KEY=your_key
```

### Textbooks to search index

```bash
python scripts/extract_markdown.py --mineru /path/to/mineru
python scripts/build_passages.py --stats
python scripts/build_index.py --device cuda
python scripts/build_index.py --selftest
python scripts/match_concepts.py
```

### Knowledge graph

Edit only `data/knowledge_graph/{maths,science}/graph_v2.json`, then validate it and copy it to the website:

```bash
python scripts/sync_graphs.py --check     # validate only
python scripts/sync_graphs.py             # validate and sync
```

### Pages

Without `--send`, the prompts are only written to disk and nothing is sent to the API.

```bash
# English
python scripts/generate_pages.py --concept solar-eclipse --grade 7 --subject science --send

# Hindi, Telugu and Odia, after the English page has been corrected
python scripts/generate_pages.py --concept solar-eclipse --grade 7 --subject science --langs hi,te,od --send
```

Two things to keep in mind:

- Generating a page again **overwrites** the reviewed version. Use `--resume` to skip pages that already exist.
- Translation reads the **tagged** English copy in `data/intermediate/generated_tagged/`, not the published one. Make corrections in both.

### Checks

```bash
python scripts/check_pages.py             # structure, repetition, length
python scripts/check_arithmetic.py --all  # recomputes calculations
python scripts/check_grounding.py --all   # does each cited passage support its sentence?
python scripts/check_translations.py      # sections, numbers, formulas and terms match English
python scripts/build_glossary.py          # collects new terms (add --write to save them)
```

These checks do not catch every mistake, so they do not replace reading the page.
