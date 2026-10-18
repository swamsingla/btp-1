---
{
  "concept": "Basic Differentiation Rules",
  "slug": "derivatives-rules-basic",
  "grade": 11,
  "language": "od",
  "subject": "maths",
  "area": "Calculus",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1293,
    "prompt_tokens": 1712,
    "total_tokens": 3005,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    1050,
    1450
  ],
  "generated_at": "2026-10-18T21:25:40",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_040",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter12_001",
      "chapter": "chapter12",
      "section": "12.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 651,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "5/5",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'multiple' should read 'ଗୁଣିତକ' but that does not appear on the page",
      "brackets: 7/7 declared terms are not bracketed with their English word (['derivative', 'differentiation', 'power rule', 'constant multiple'])"
    ]
  },
  "terms": [
    "derivative",
    "differentiation",
    "power rule",
    "constant multiple",
    "sum rule",
    "difference rule",
    "first principle"
  ]
}
---

# ଅବକଳନର ମୌଳିକ ନିୟମ

କଳ୍ପନା କରନ୍ତୁ ଆପଣ ଏକ ବଡ଼ ଜଳଭଣ୍ଡାରରେ ଜଳସ୍ତର ଦେଖୁଛନ୍ତି। ବିଭିନ୍ନ ସମୟରେ ଗଭୀରତା ଜାଣିବା ଲାଭଦାୟକ, କିନ୍ତୁ ଜଳସ୍ତର କେତେ ଶୀଘ୍ର ବଢ଼ୁଛି ବା କମୁଛି ତାହା ଜାଣିଲେ ଜଳ ଉଛୁଳିବା ରୋକାଯାଇପାରେ। ଗଣିତରେ ଏହି ପରିବର୍ତ୍ତନ ହାରକୁ ଅବକଳଜ ମାପେ। ପ୍ରଥମ ନୀତି ଓ ସୀମା ବ୍ୟବହାର କରି ଏହା ବାହାର କରିହୁଏ, କିନ୍ତୁ ପ୍ରତ୍ୟେକ ଫଳନ ପାଇଁ ତାହା ଧୀର। ମୌଳିକ ନିୟମ ଅବକଳଜ ବାହାର କରିବାର ଦ୍ରୁତ ଉପାୟ ଦିଏ, ଏବଂ ଜଟିଳ ଫଳନକୁ ସରଳ ଅଂଶରେ ଭାଙ୍ଗି ଅବକଳନ କରିବାକୁ ଅନୁମତି ଦିଏ।

## ଘାତ ନିୟମ

$f(x) = x^{n}$ ଯେଉଁଠି $n$ ଏକ ଧନାତ୍ମକ ପୂର୍ଣ୍ଣସଂଖ୍ୟା, ତେବେ ଅବକଳଜ $nx^{n-1}$। ଅର୍ଥାତ୍ ଘାତକୁ ସହଗୁଣକ ଭାବରେ ଆଗକୁ ଆଣି ଘାତକୁ ଏକ କମ୍ କରନ୍ତୁ।

ଉଦାହରଣ: $f(x) = x^{2}$ ର ଅବକଳଜ $2x^{2-1} = 2x$।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ:** $f(x) = 5x^{3}$ ର ଅବକଳଜ ବାହାର କରନ୍ତୁ। ଘାତ ନିୟମ ଅନୁସାରେ ସହଗୁଣକ 5 କୁ ଘାତ 3 ସହ ଗୁଣି $15$ ମିଳେ, ଘାତ ଏକ କମ୍ ହୋଇ $x^{3-1} = x^{2}$। ତେଣୁ $5x^{3}$ ର ଅବକଳଜ $15x^{2}$।

## ଧ୍ରୁବକ ଫଳନର ଅବକଳଜ

ଧ୍ରୁବକ $c$ ପାଇଁ $f(x) = c$ ର ମୂଲ୍ୟ କେବେ ବଦଳେ ନାହିଁ, ତେଣୁ ଏହାର ଅବକଳଜ ଶୂନ।

## ଧ୍ରୁବକ ଗୁଣିତକ ନିୟମ

ଫଳନକୁ ଏକ ଧ୍ରୁବକ ଦ୍ୱାରା ଗୁଣିଲେ, ଗୁଣଫଳର ଅବକଳଜ ହେଉଛି ଧ୍ରୁବକ ଗୁଣିତ ଫଳନର ଅବକଳଜ। $f(x) = c \cdot g(x)$ ହେଲେ $f'(x) = c \cdot g'(x)$।

ଉଦାହରଣ: $f(x) = 10x = 10 \cdot x$ ପାଇଁ $x$ ର ଅବକଳଜ $1$, ତେଣୁ $f'(x) = 10 \cdot 1 = 10$।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ:** $f(x) = 8x^{4}$ ର ଅବକଳଜ। ଧ୍ରୁବକ 8, ଫଳନ $x^{4}$ ର ଅବକଳଜ $4x^{3}$। ତେଣୁ $f'(x) = 8 \cdot 4x^{3} = 32x^{3}$।

## ଯୋଗ ଓ ବିୟୋଗ ନିୟମ

ଦୁଇ ଫଳନର ଯୋଗଫଳର ଅବକଳଜ ସେମାନଙ୍କ ଅବକଳଜର ଯୋଗଫଳ, ଏବଂ ଅନ୍ତରର ଅବକଳଜ ସେମାନଙ୍କ ଅବକଳଜର ଅନ୍ତର। $f(x) = g(x) + h(x)$ ହେଲେ $f'(x) = g'(x) + h'(x)$; $f(x) = g(x) - h(x)$ ହେଲେ $f'(x) = g'(x) - h'(x)$।

ଉଦାହରଣ: $f(x) = 2x^{2} + 3x - 5$। ପ୍ରତ୍ୟେକ ପଦକୁ ଅଲଗା ଅବକଳନ କରିବା: $2x^{2}$ ର $4x$, $3x$ ର $3$, ଧ୍ରୁବକ $-5$ ର $0$। ତେଣୁ $f'(x) = 4x + 3$।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ:** $f(x) = 3x^{3} - 6x^{2} + 2x$ ର ଅବକଳଜ:
- $3x^{3}$ ର ଅବକଳଜ $9x^{2}$।
- $-6x^{2}$ ର ଅବକଳଜ $-12x$।
- $2x$ ର ଅବକଳଜ $2$।

ତେଣୁ $f'(x) = 9x^{2} - 12x + 2$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ଘାତ ନିୟମ: $x^{n}$ ର ଅବକଳଜ $nx^{n-1}$।
* ଧ୍ରୁବକ ଗୁଣିତକ ନିୟମ: $c \cdot f(x)$ ର ଅବକଳଜ $c \cdot f'(x)$।
* ଯୋଗ ନିୟମ: $f(x) + g(x)$ ର ଅବକଳଜ $f'(x) + g'(x)$।
* ବିୟୋଗ ନିୟମ: $f(x) - g(x)$ ର ଅବକଳଜ $f'(x) - g'(x)$।
* ଧ୍ରୁବକ ଫଳନର ଅବକଳଜ ସର୍ବଦା ଶୂନ।
