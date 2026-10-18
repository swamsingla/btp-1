---
{
  "concept": "Algebra of Limits",
  "slug": "limits-algebra",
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
    "completion_tokens": 1637,
    "prompt_tokens": 1962,
    "total_tokens": 3599,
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
  "generated_at": "2026-10-18T21:26:54",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_019",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter12_020",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter12_021",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter12_022",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S5",
      "passage_id": "g11_maths_chapter12_023",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S6",
      "passage_id": "g11_maths_chapter12_024",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S7",
      "passage_id": "g11_maths_chapter12_025",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [
      "5",
      "6",
      "7"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 811,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": true,
    "tags_vs_english": "5/5",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 9/11 declared terms are not bracketed with their English word (['limit', 'algebra of limits', 'polynomial', 'rational function'])"
    ]
  },
  "terms": [
    "limit",
    "algebra of limits",
    "polynomial",
    "rational function",
    "indeterminate form",
    "sum rule",
    "difference rule",
    "product rule",
    "quotient rule",
    "constant multiple",
    "limit of a polynomial"
  ]
}
---

# ସୀମାର ବୀଜଗଣିତ

କାନ୍ଥ ଆଡ଼କୁ ଚାଲିଲେ ଆପଣ କ୍ରମାଗତ ଭାବେ ଅଧିକ ପାଖକୁ ଯାଆନ୍ତି, ହେଲେ ହୁଏତ କାନ୍ଥକୁ ଛୁଅନ୍ତି ନାହିଁ। ଗଣିତରେ ଏହି “ପାଖକୁ ଯିବା”କୁ ସୀମା (limit) ଦ୍ୱାରା ପ୍ରକାଶ କରାଯାଏ। ସୀମାର ବୀଜଗଣିତ ଆମକୁ ସରଳ ଫଳନର ସୀମା ଜାଣି ଜଟିଳ ଫଳନର ସୀମା ବାହାର କରିବାକୁ ଦିଏ।

## ସୀମାର ଯୋଗ ଓ ବିୟୋଗ

ଦୁଇଟି ଫଳନ $f(x)$ ଓ $g(x)$ ର ଯୋଗଫଳ ବା ଅନ୍ତରର ସୀମା ହେଉଛି ପୃଥକ୍ ସୀମାମାନଙ୍କର ଯୋଗଫଳ ବା ଅନ୍ତର, ଯଦି ଦୁଇଟି ସୀମା ଅଛି:
$$ \lim_{x \to a} [f(x) \pm g(x)] = \lim_{x \to a} f(x) \pm \lim_{x \to a} g(x) $$
ଉଦାହରଣ: $x \to 1$ ହେଲେ $x^{3} - x^{2} + 1$ ର ସୀମା। $x^{3}$ ର ସୀମା $1$, $x^{2}$ ର ସୀମା $1$, ଧ୍ରୁବକ $1$ ର ସୀମା $1$; ତେଣୁ ସୀମା $1 - 1 + 1 = 1$।

## ସୀମାର ଗୁଣନ ଓ ଭାଗ

ଗୁଣଫଳର ସୀମା ପୃଥକ୍ ସୀମାମାନଙ୍କର ଗୁଣଫଳ, ଏବଂ ଧ୍ରୁବକ $c$ ପାଇଁ $\lim [c\,f(x)] = c \lim f(x)$। ଭାଗଫଳର ସୀମା ହେଉଛି ସୀମାମାନଙ୍କର ଭାଗଫଳ, ଯଦି ହରର ସୀମା ଶୂନ ନୁହେଁ:
$$ \lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\lim_{x \to a} f(x)}{\lim_{x \to a} g(x)}, \quad \lim_{x \to a} g(x) \neq 0 $$

ବହୁପଦୀ $p(x) = a_{0} + a_{1}x + a_{2}x^{2} + \cdots + a_{n}x^{n}$ ପାଇଁ ଏହି ନିୟମରୁ $x \to a$ ହେଲେ ସୀମା କେବଳ $p(a)$। ପରିମେୟ ଫଳନ (ଦୁଇଟି ବହୁପଦୀର ଭାଗଫଳ) ପାଇଁ $x = a$ ରେ ହର ଶୂନ ନ ହେଲେ ସୀମା ହେଉଛି $a$ ରେ ଲବ ଓ ହରର ମୂଲ୍ୟର ଭାଗଫଳ। ଉଦାହରଣ: $x \to 1$ ହେଲେ $\frac{x^{2} + 1}{x + 100}$ ର ସୀମା $\frac{1^{2} + 1}{1 + 100} = \frac{2}{101}$।

## ଅନିର୍ଦ୍ଧାରିତ ରୂପ

କେତେବେଳେ ମୂଲ୍ୟ ବସାଇଲେ ଲବ ଓ ହର ଦୁହେଁ ଶୂନ ହୁଅନ୍ତି, ଅର୍ଥାତ୍ $\frac{0}{0}$ ମିଳେ। ଏହା ଏକ ଅନିର୍ଦ୍ଧାରିତ ରୂପ (indeterminate form); ଏଥିରୁ ସୀମା ଅଛି କି ନାହିଁ କହିହୁଏ ନାହିଁ। ଏହିକ୍ଷେତ୍ରରେ ଉଭୟ ଲବ ଓ ହରକୁ ଉତ୍ପାଦକରେ ଭାଙ୍ଗି ସାଧାରଣ ଉତ୍ପାଦକ କାଟି ସରଳ କରିବାକୁ ହୁଏ। $x \to a$ ହେଲେ $x \neq a$, ତେଣୁ $(x - a)$ କାଟିବା ଠିକ୍।

ଉଦାହରଣ: $x \to 2$ ହେଲେ $\frac{x^{3} - 4x^{2} + 4x}{x^{2} - 4}$। $x = 2$ ବସାଇଲେ $\frac{0}{0}$। ଲବ $= x(x - 2)^{2}$ ଓ ହର $= (x + 2)(x - 2)$। $(x - 2)$ କାଟିଲେ $\frac{x(x - 2)}{x + 2}$। ଏବେ $x = 2$ ବସାଇଲେ $\frac{2 \cdot 0}{4} = 0$। ତେଣୁ ସୀମା $0$।

ସୀମା ନ ଥିବାର ଉଦାହରଣ: $x \to 2$ ହେଲେ $\frac{x^{2} - 4}{x^{3} - 4x^{2} + 4x}$। ଲବ $= (x + 2)(x - 2)$ ଓ ହର $= x(x - 2)^{2}$। $(x - 2)$ କାଟିଲେ $\frac{x + 2}{x(x - 2)}$। ଏବେ $x \to 2$ ହେଲେ ଲବ $4$ ରେ ପହଞ୍ଚେ କିନ୍ତୁ ହର $0$ ର ନିକଟତର ହୁଏ, ତେଣୁ ମୂଲ୍ୟ ଅସୀମ ଭାବେ ବଢ଼େ ଏବଂ ସୀମା ନାହିଁ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

$x \to 1$ ହେଲେ $\frac{x - 2}{x^{2} - x} - \frac{1}{x^{3} - 3x^{2} + 2x}$ ର ସୀମା ବାହାର କରନ୍ତୁ।

ହର ଉତ୍ପାଦକରେ: $x^{2} - x = x(x - 1)$ ଓ $x^{3} - 3x^{2} + 2x = x(x - 1)(x - 2)$। ସାଧାରଣ ହର $x(x - 1)(x - 2)$। ତେଣୁ
$$ \frac{x - 2}{x(x - 1)} - \frac{1}{x(x - 1)(x - 2)} = \frac{(x - 2)^{2} - 1}{x(x - 1)(x - 2)} $$
ଲବ $(x - 2)^{2} - 1 = x^{2} - 4x + 3 = (x - 1)(x - 3)$। $(x - 1)$ କାଟିଲେ $\frac{x - 3}{x(x - 2)}$। ଏବେ $x = 1$ ବସାଇଲେ $\frac{1 - 3}{1 \cdot (1 - 2)} = \frac{-2}{-1} = 2$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ଯୋଗଫଳ/ଅନ୍ତରର ସୀମା ସୀମାମାନଙ୍କର ଯୋଗଫଳ/ଅନ୍ତର; ଗୁଣଫଳର ସୀମା ସୀମାମାନଙ୍କର ଗୁଣଫଳ।
* ଭାଗଫଳର ସୀମା ସୀମାମାନଙ୍କର ଭାଗଫଳ, ଯଦି ହରର ସୀମା ଶୂନ ନୁହେଁ।
* ଧ୍ରୁବକ ଗୁଣିତକର ସୀମା ହେଉଛି ଧ୍ରୁବକ ଗୁଣ ଫଳନର ସୀମା।
* ବହୁପଦୀ ପାଇଁ $x \to a$ ହେଲେ ସୀମା $p(a)$।
* $\frac{0}{0}$ ଅନିର୍ଦ୍ଧାରିତ ରୂପ ମିଳିଲେ ଉତ୍ପାଦକ କରି ସରଳ କରନ୍ତୁ; ସରଳ କଲା ପରେ ହର ଶୂନ ଓ ଲବ ଅଣଶୂନ ରହିଲେ ସୀମା ନାହିଁ।
