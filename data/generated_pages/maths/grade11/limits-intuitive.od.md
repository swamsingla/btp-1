---
{
  "concept": "Limits — Intuitive Idea",
  "slug": "limits-intuitive",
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
    "completion_tokens": 2073,
    "prompt_tokens": 2318,
    "total_tokens": 4391,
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
  "generated_at": "2026-10-18T21:27:06",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_006",
      "chapter": "chapter12",
      "section": "12.3 Limits"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter12_009",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter12_010",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter12_011",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S5",
      "passage_id": "g11_maths_chapter12_012",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S6",
      "passage_id": "g11_maths_chapter12_013",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S7",
      "passage_id": "g11_maths_chapter12_014",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "4",
      "5",
      "6",
      "7"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 986,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "15/15",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'even' should read 'ଯୁଗ୍ମ' but that does not appear on the page"
    ]
  },
  "terms": [
    "limit",
    "left hand limit",
    "right hand limit",
    "function",
    "tend to"
  ]
}
---

# ସୀମା: ସହଜ ଧାରଣା

ସୀମା କଳନ ବିଜ୍ଞାନ (calculus) ର ମୂଳଦୁଆ। ଚଳରାଶି $x$ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ସଂଖ୍ୟାର ନିକଟତର ହେଲେ ଫଳନର ମୂଲ୍ୟ କେଉଁ ଦିଗରେ ଯାଏ, ତାହା ସୀମା ବୁଝାଏ। ଏହା ଫଳନ ଯେଉଁ ବିନ୍ଦୁରେ ସଂଜ୍ଞାତ ନୁହେଁ ସେଠାରେ ମଧ୍ୟ ଏହାର ଆଚରଣ ବିଶ୍ଳେଷଣ କରିବାକୁ ଦିଏ।

## ସୀମା କ'ଣ?

$f(x) = x^{2}$ ନିଅନ୍ତୁ। $x$ ର ମୂଲ୍ୟ $0$ ର ଅତି ନିକଟତର ହେଲେ $f(x)$ ର ମୂଲ୍ୟ ମଧ୍ୟ $0$ ର ନିକଟତର ହୁଏ। ଆମେ ଲେଖୁ
$$ \lim_{x \to 0} f(x) = 0 $$
ଏହାକୁ “$x$, $0$ ର ନିକଟତର ହେଲେ $f(x)$ ର ସୀମା ଶୂନ” ପଢ଼ାଯାଏ।

ସାଧାରଣତଃ $x \to a$ ହେଲେ $f(x) \to l$ ହେଲେ $l$ କୁ $f(x)$ ର ସୀମା କହନ୍ତି ଏବଂ $\lim_{x \to a} f(x) = l$ ଲେଖାଯାଏ। ସୀମା ବାହାର କଲାବେଳେ $x$ କେବଳ $a$ ର ନିକଟତର ହୁଏ, $a$ ସହ ସମାନ ନୁହେଁ; ତେଣୁ $a$ ରେ ଫଳନ ସଂଜ୍ଞାତ ନ ହେଲେ ମଧ୍ୟ ସୀମା ଥାଇପାରେ।

ଉଦାହରଣ: $g(x) = |x|$ କୁ $x \neq 0$ ପାଇଁ ନିଅନ୍ତୁ। $x$, $0$ ର ଅତି ନିକଟତର ହେଲେ $g(x)$ ମଧ୍ୟ $0$ ର ନିକଟତର ହୁଏ, ତେଣୁ $\lim_{x \to 0} g(x) = 0$, ଯଦିଓ $g$ କୁ $0$ ରେ ସଂଜ୍ଞାତ କରାଯାଇ ନାହିଁ।

## ଏକ ବିନ୍ଦୁର ନିକଟତର ହେବା

$x$ ସଂଖ୍ୟା $a$ ର ନିକଟତର ହେବାର ଦୁଇଟି ଉପାୟ: ବାମ ପାର୍ଶ୍ୱରୁ ବା ଡାହାଣ ପାର୍ଶ୍ୱରୁ। ଏଥିରୁ ଦୁଇ ପ୍ରକାର ସୀମା ମିଳେ: ଡାହାଣ ପାର୍ଶ୍ୱ ସୀମା (right-hand limit) ଓ ବାମ ପାର୍ଶ୍ୱ ସୀମା (left-hand limit)। $x$, $a$ ଠାରୁ ବଡ଼ ମୂଲ୍ୟରୁ ଆସିଲେ $f$ ର ମୂଲ୍ୟ ଯେଉଁଠି ପହଞ୍ଚେ ତାହା ଡାହାଣ ପାର୍ଶ୍ୱ ସୀମା $\lim_{x \to a^{+}} f(x)$; ଛୋଟ ମୂଲ୍ୟରୁ ଆସିଲେ ବାମ ପାର୍ଶ୍ୱ ସୀମା $\lim_{x \to a^{-}} f(x)$।

ଉଦାହରଣ ସ୍ୱରୂପ,
$$ f(x) = \begin{cases} 1, & x \leq 0 \\ 2, & x > 0 \end{cases} $$
$x \leq 0$ ପାଇଁ $f(x) = 1$, ତେଣୁ $\lim_{x \to 0^{-}} f(x) = 1$। $x > 0$ ପାଇଁ $f(x) = 2$, ତେଣୁ $\lim_{x \to 0^{+}} f(x) = 2$। ଦୁଇ ସୀମା ଭିନ୍ନ, ତେଣୁ $x \to 0$ ହେଲେ $f(x)$ ର ସୀମା ନାହିଁ (ଯଦିଓ $f(0) = 1$ ସଂଜ୍ଞାତ)।

## ଯେତେବେଳେ ସୀମା ଅଛି

ଡାହାଣ ଓ ବାମ ପାର୍ଶ୍ୱ ସୀମା ସମାନ ହେଲେ ସେହି ସାଧାରଣ ମୂଲ୍ୟ $x \to a$ ହେଲେ $f(x)$ ର ସୀମା $\lim_{x \to a} f(x)$। ଦୁଇଟି ଭିନ୍ନ ହେଲେ ସୀମା ନାହିଁ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

$f(x) = x + 10$ ର $x \to 5$ ହେଲେ ସୀମା ବାହାର କରନ୍ତୁ। $5$ ର ନିକଟତର କେତୋଟି ମୂଲ୍ୟ ନିଅନ୍ତୁ:

| $x$ | 4.9 | 4.99 | 4.999 | 5.001 | 5.01 | 5.1 |
| --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | 14.9 | 14.99 | 14.999 | 15.001 | 15.01 | 15.1 |

ବାମ ପାର୍ଶ୍ୱରୁ $f(x)$, $15$ ର ନିକଟତର ହୁଏ, ତେଣୁ $\lim_{x \to 5^{-}} f(x) = 15$। ଡାହାଣ ପାର୍ଶ୍ୱରୁ ମଧ୍ୟ $15$ ର ନିକଟତର, ତେଣୁ $\lim_{x \to 5^{+}} f(x) = 15$। ଦୁଇ ସୀମା ସମାନ, ତେଣୁ $\lim_{x \to 5} f(x) = 15$।

ଆଉ ଏକ ଉଦାହରଣ: $f(x) = \frac{x^{2} - 1}{x - 1}$, $x \neq 1$। $x = 1$ ରେ ଫଳନ ସଂଜ୍ଞାତ ନୁହେଁ। $x \neq 1$ ପାଇଁ $f(x) = \frac{(x - 1)(x + 1)}{x - 1} = x + 1$। ତେଣୁ $x$, $1$ ର ନିକଟତର ହେଲେ $f(x)$, $2$ ର ନିକଟତର ହୁଏ, ଅର୍ଥାତ୍ $\lim_{x \to 1} f(x) = 2$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* $x \to a$ ହେଲେ $f(x)$ ଯେଉଁ ମୂଲ୍ୟର ନିକଟତର ହୁଏ, ତାହା ସୀମା $\lim_{x \to a} f(x)$।
* ସୀମା ବାହାର କଲାବେଳେ $x$, $a$ ର ନିକଟତର ହୁଏ କିନ୍ତୁ $a$ ସହ ସମାନ ନୁହେଁ; ତେଣୁ $a$ ରେ ଫଳନ ସଂଜ୍ଞାତ ନ ହେଲେ ମଧ୍ୟ ସୀମା ଥାଇପାରେ।
* ଡାହାଣ ପାର୍ଶ୍ୱ ସୀମା $x$ ଡାହାଣରୁ, ବାମ ପାର୍ଶ୍ୱ ସୀମା $x$ ବାମରୁ $a$ ର ନିକଟତର ହେଲେ।
* ଦୁଇ ପାର୍ଶ୍ୱର ସୀମା ସମାନ ହେଲେ ତାହା $x = a$ ରେ $f(x)$ ର ସୀମା।
* ଦୁଇ ପାର୍ଶ୍ୱର ସୀମା ଭିନ୍ନ ହେଲେ ସୀମା ନାହିଁ।
