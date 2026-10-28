---
{
  "concept": "Geometric Progressions",
  "slug": "geometric-progressions",
  "grade": 11,
  "language": "od",
  "subject": "maths",
  "area": "Sequences",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 867,
    "prompt_tokens": 1250,
    "total_tokens": 2117,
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
  "generated_at": "2026-10-18T21:26:23",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter8_008",
      "chapter": "chapter8",
      "section": "8.4 Geometric Progression (G. P.)"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 406,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 3/6 declared terms are not bracketed with their English word (['geometric progression', 'general term', 'sum to n terms'])"
    ]
  },
  "terms": [
    "geometric progression",
    "common ratio",
    "first term",
    "general term",
    "sum to n terms",
    "geometric mean"
  ]
}
---

# ଗୁଣୋତ୍ତର ପ୍ରଗତି

ଗୁଣୋତ୍ତର ପ୍ରଗତି (G.P.) ହେଉଛି ଏପରି ଏକ ଅନୁକ୍ରମ ଯେଉଁଥିରେ ପ୍ରଥମ ପଦ ପରେ ପ୍ରତ୍ୟେକ ପଦ ତା'ର ପୂର୍ବ ପଦକୁ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଅଣଶୂନ୍ୟ ସଂଖ୍ୟାରେ ଗୁଣିଲେ ମିଳେ। ସେହି ସଂଖ୍ୟାକୁ ସାଧାରଣ ଅନୁପାତ (common ratio) କହନ୍ତି। ଚକ୍ରବୃଦ୍ଧି ସୁଧ, ତେଜସ୍କ୍ରିୟ ପଦାର୍ଥର କ୍ଷୟ, ପିଢ଼ି ପରେ ପିଢ଼ି ପରିବାର ବୃଦ୍ଧି ଭଳି ବାସ୍ତବ ବୃଦ୍ଧି ଓ ହ୍ରାସ ବୁଝିବାରେ ଏହା ସହାୟକ।

## ସାଧାରଣ ଅନୁପାତ ଓ ସାଧାରଣ ପଦ

$2, 4, 8, 16, \ldots$ ଅନୁକ୍ରମରେ $\frac{4}{2} = 2$, $\frac{8}{4} = 2$, ଏହିପରି। ଏହି ସ୍ଥିର ମୂଲ୍ୟ $r$ ହେଉଛି ସାଧାରଣ ଅନୁପାତ।

ଅନୁକ୍ରମ $a_{1}, a_{2}, a_{3}, \ldots$ ର ପ୍ରତ୍ୟେକ ପଦ ଶୂନ ନୁହେଁ ଏବଂ $k \geq 1$ ପାଇଁ $\frac{a_{k+1}}{a_{k}} = r$ (ସ୍ଥିର) ହେଲେ ଅନୁକ୍ରମକୁ G.P. କୁହାଯାଏ। $a_{1} = a$ ନେଲେ G.P. ହୁଏ $a, ar, ar^{2}, ar^{3}, \ldots$, ଯେଉଁଠି $a$ ପ୍ରଥମ ପଦ ଓ $r$ ସାଧାରଣ ଅନୁପାତ। $n$-ତମ ପଦ (ସାଧାରଣ ପଦ) ହେଉଛି
$$ a_{n} = ar^{n-1} $$
ଏହି ସୂତ୍ରରେ ପୂର୍ବ ସମସ୍ତ ପଦ ନ ବାହାର କରି ଯେକୌଣସି ପଦ ସିଧା ବାହାର କରିହୁଏ।

## $n$ ପଦର ଯୋଗଫଳ

$n$ ପଦର ଯୋଗଫଳକୁ $S_{n}$ ଲେଖାଯାଏ।

$r = 1$ ହେଲେ ସବୁ ପଦ $a$, ତେଣୁ $S_{n} = na$।

$r \neq 1$ ହେଲେ: $S_{n} = a + ar + ar^{2} + \cdots + ar^{n-1}$। ଉଭୟ ପାର୍ଶ୍ୱକୁ $r$ ରେ ଗୁଣିଲେ $rS_{n} = ar + ar^{2} + \cdots + ar^{n}$। ପ୍ରଥମଟିରୁ ଦ୍ୱିତୀୟଟି ବିୟୋଗ କଲେ ମଝିର ପଦମାନେ କଟିଯାଆନ୍ତି: $S_{n} - rS_{n} = a - ar^{n}$, ଅର୍ଥାତ୍ $S_{n}(1 - r) = a(1 - r^{n})$। ତେଣୁ
$$ S_{n} = \frac{a(r^{n} - 1)}{r - 1} $$

## ଗୁଣୋତ୍ତର ମାଧ୍ୟମ

ଦୁଇଟି ଧନାତ୍ମକ ସଂଖ୍ୟା $a$ ଓ $b$ ର ଗୁଣୋତ୍ତର ମାଧ୍ୟମ (geometric mean) ହେଉଛି $\sqrt{ab}$। ଉଦାହରଣ ସ୍ୱରୂପ, 2 ଓ 8 ର ଗୁଣୋତ୍ତର ମାଧ୍ୟମ $\sqrt{16} = 4$, ଏବଂ $2, 4, 8$ ଏକ G.P.।

ଏହା ଅଧିକ ସାଧାରଣ ଭାବରେ ମଧ୍ୟ ସତ୍ୟ। $a$ ଓ $b$ ମଧ୍ୟରେ $G$ ଏପରି ଏକ ସଂଖ୍ୟା ହେଉ ଯେପରି $a, G, b$ ଏକ G.P. ହୁଏ। ତେବେ $\frac{G}{a} = \frac{b}{G}$, ଅର୍ଥାତ୍ $G^{2} = ab$, ତେଣୁ $G = \sqrt{ab}$। ସେହିପରି, $a$ ଓ $b$ ମଧ୍ୟରେ $n$ ଟି ସଂଖ୍ୟା $G_{1}, G_{2}, \ldots, G_{n}$ ଏପରି ବସାଇପାରିବା ଯେପରି $a, G_{1}, G_{2}, \ldots, G_{n}, b$ ଏକ G.P. ହେବ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

G.P. $3, 6, 12, 24, \ldots$ ର $8$-ତମ ପଦ ଓ ପ୍ରଥମ $5$ ପଦର ଯୋଗଫଳ ବାହାର କରନ୍ତୁ।

ଏଠାରେ $a = 3$ ଓ $r = \frac{6}{3} = 2$। $8$-ତମ ପଦ $a_{8} = 3 \times 2^{7} = 3 \times 128 = 384$। ପ୍ରଥମ $5$ ପଦର ଯୋଗଫଳ $S_{5} = \frac{3(2^{5} - 1)}{2 - 1} = 3 \times 31 = 93$। ଯାଞ୍ଚ: $3 + 6 + 12 + 24 + 48 = 93$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

- G.P. ରେ ପ୍ରତ୍ୟେକ ପଦକୁ ପୂର୍ବ ପଦରେ ଭାଗ କଲେ ସ୍ଥିର ସାଧାରଣ ଅନୁପାତ $r$ ମିଳେ।
- $n$-ତମ ପଦ $a_{n} = ar^{n-1}$।
- $r = 1$ ହେଲେ $S_{n} = na$; $r \neq 1$ ହେଲେ $S_{n} = \frac{a(r^{n} - 1)}{r - 1}$।
- ଧନାତ୍ମକ ସଂଖ୍ୟା $a$, $b$ ର ଗୁଣୋତ୍ତର ମାଧ୍ୟମ $\sqrt{ab}$।
