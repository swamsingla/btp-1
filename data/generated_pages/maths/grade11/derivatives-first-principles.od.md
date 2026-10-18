---
{
  "concept": "Derivatives — First Principles",
  "slug": "derivatives-first-principles",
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
    "completion_tokens": 1588,
    "prompt_tokens": 1803,
    "total_tokens": 3391,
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
  "generated_at": "2026-10-18T21:25:30",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_037",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 699,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "16/16",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'even' should read 'ଯୁଗ୍ମ' but that does not appear on the page",
      "glossary: 'factor' should read 'ଗୁଣନୀୟକ' but that does not appear on the page"
    ]
  },
  "terms": [
    "derivative",
    "first principle",
    "limit",
    "difference quotient",
    "tangent",
    "slope",
    "leibniz notation",
    "leibniz rule"
  ]
}
---

# ଅବକଳଜ: ପ୍ରଥମ ନୀତି

ଏକ ବିନ୍ଦୁରେ ଏକ ଫଳନର ଅବକଳଜ ମାପେ ଯେ ଫଳନର ମୂଲ୍ୟ ଚଳରାଶିର ପରିବର୍ତ୍ତନ ସହ କେଉଁ ହାରରେ ବଦଳୁଛି। ଜଳଭଣ୍ଡାରର ଗଭୀରତା କେତେ ଶୀଘ୍ର ବଢ଼ୁଛି ତାହା ଜାଣିବା କିମ୍ବା ଏକ ଉପଗ୍ରହର ବେଗ ନିର୍ଣ୍ଣୟ କରିବା ଭଳି ବାସ୍ତବ ପରିସ୍ଥିତିରେ ଏହା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।

## ପ୍ରଥମ ନୀତିରୁ ସଂଜ୍ଞା

$f$ ଏକ ବାସ୍ତବ-ମୂଲ୍ୟବିଶିଷ୍ଟ ଫଳନ ଏବଂ $a$ ଏହାର ପ୍ରଦେଶ (domain) ରେ ଏକ ବିନ୍ଦୁ ହେଲେ, $a$ ରେ $f$ ର ଅବକଳଜ ହେଉଛି $h$ ଶୂନର ନିକଟତର ହେଲେ ଭେଦ-ଭାଗଫଳର ସୀମା:
$$ f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} $$
ଯଦି ଏହି ସୀମା ଅଛି। ଯେକୌଣସି ବିନ୍ଦୁ $x$ ପାଇଁ ସାଧାରଣ କଲେ:
$$ f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} $$
ଏହାକୁ ଅବକଳଜର ପ୍ରଥମ ନୀତି କୁହାଯାଏ। ଏଠାରେ $h \neq 0$, ତେଣୁ ସୀମା ବାହାର କଲାବେଳେ ଲବ ଓ ହରରୁ $h$ କାଟିହୁଏ; $h$ କେବଳ ଶୂନର ନିକଟତର ହୁଏ, ଶୂନ ସହ ସମାନ ହୁଏ ନାହିଁ।

## ଜ୍ୟାମିତିକ ବ୍ୟାଖ୍ୟା

ଜ୍ୟାମିତିକ ଭାବରେ, ଏକ ବିନ୍ଦୁରେ ଫଳନର ଅବକଳଜ ହେଉଛି ସେହି ବିନ୍ଦୁରେ ବକ୍ରର ସ୍ପର୍ଶକର ଢାଲ୍। $y = f(x)$ ର ଲେଖଚିତ୍ର ଉପରେ ଦୁଇଟି ବିନ୍ଦୁ $P = (a, f(a))$ ଓ $Q = (a + h, f(a + h))$ ନିଅନ୍ତୁ। ଅନୁପାତ $\frac{f(a + h) - f(a)}{h}$ ହେଉଛି $P$ ଓ $Q$ କୁ ଯୋଡ଼ୁଥିବା ଛେଦକ ରେଖାର ଢାଲ୍। $h \to 0$ ହେଲେ $Q$ ବିନ୍ଦୁ $P$ ର ଅତି ନିକଟକୁ ଆସେ ଏବଂ ଛେଦକ ରେଖା $P$ ରେ ସ୍ପର୍ଶକର ନିକଟତର ହୁଏ। ତେଣୁ ଛେଦକର ଢାଲ୍‌ର ସୀମା ହେଉଛି $P$ ରେ ସ୍ପର୍ଶକର ଢାଲ୍, ଅର୍ଥାତ୍ $f'(a)$।

## ସଂକେତ

$f(x)$ ର ଅବକଳଜକୁ ପ୍ରାୟତଃ $f'(x)$ କିମ୍ବା $\frac{d}{dx}\big(f(x)\big)$ ଲେଖାଯାଏ। $y = f(x)$ ହେଲେ ଅବକଳଜକୁ $\frac{dy}{dx}$ ମଧ୍ୟ ଲେଖାଯାଏ। $x = a$ ରେ $f$ ର ଅବକଳଜକୁ $\frac{df}{dx}\bigg|_{x=a}$ ଭାବରେ ମଧ୍ୟ ଲେଖିହେବ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ପ୍ରଥମ ନୀତିରୁ $f(x) = x^{2}$ ର ଅବକଳଜ ବାହାର କରିବା:
$$ f'(x) = \lim_{h \to 0} \frac{(x + h)^{2} - x^{2}}{h} $$
ଲବ $(x + h)^{2} - x^{2} = 2xh + h^{2}$, ତେଣୁ
$$ f'(x) = \lim_{h \to 0} \frac{2xh + h^{2}}{h} = \lim_{h \to 0} (2x + h) $$
(ଏଠାରେ $h \neq 0$ ହେତୁ ଲବ ଓ ହରରୁ $h$ କଟାଯାଇଛି।) $h \to 0$ ହେଲେ $h$ ପଦ ଲୋପ ପାଏ, ତେଣୁ $f'(x) = 2x$।

ଏହି ଫଳାଫଳରୁ $x = 3$ ରେ ଅବକଳଜର ମୂଲ୍ୟ $2 \times 3 = 6$, ଅର୍ଥାତ୍ $y = x^{2}$ ବକ୍ରର $(3, 9)$ ବିନ୍ଦୁରେ ସ୍ପର୍ଶକର ଢାଲ୍ 6।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

- $a$ ରେ $f$ ର ଅବକଳଜ $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$, ଯଦି ସୀମା ଅଛି।
- ଅବକଳଜ $f'(a)$ ହେଉଛି $a$ ରେ $x$ ସାପେକ୍ଷରେ $f(x)$ ର ପରିବର୍ତ୍ତନ ହାର ଏବଂ $a$ ରେ ସ୍ପର୍ଶକର ଢାଲ୍।
- ପ୍ରଥମ ନୀତି ହେଉଛି ସଂଜ୍ଞା $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$ ନିଜେ।
- $y = f(x)$ ହେଲେ ଅବକଳଜକୁ $f'(x)$, $\frac{d}{dx}\big(f(x)\big)$ କିମ୍ବା $\frac{dy}{dx}$ ଲେଖାଯାଏ।
- $f'(x)$ ର ପ୍ରଦେଶ ହେଉଛି ଯେଉଁ ଯେଉଁ $x$ ରେ ଏହି ସୀମା ଅଛି।
