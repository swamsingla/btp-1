---
{
  "concept": "Chain Rule",
  "slug": "chain-rule",
  "grade": 12,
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
    "completion_tokens": 1569,
    "prompt_tokens": 1780,
    "total_tokens": 3349,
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
  "generated_at": "2026-10-19T15:23:03",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_029",
      "chapter": "chapter5",
      "section": "5.3.1 Derivatives of composite functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_008",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 635,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "12/12",
    "localisation_problems": []
  },
  "terms": [
    "composite functions",
    "derivative",
    "chain rule",
    "indefinite integral",
    "differentiation",
    "trigonometric functions",
    "power rule"
  ]
}
---

# ଶୃଙ୍ଖଳା ନିୟମ

ଯେତେବେଳେ ଆପଣ ଏକ ଫଳନର ଫଳନକୁ ଅବକଳନ କରନ୍ତି, ଆପଣ ଭିତର ଫଳନ ସହିତ ବାହାର ଫଳନର ପରିବର୍ତ୍ତନର ହାର ଖୋଜିଥାନ୍ତି। ଏହା ହେଉଛି ଶୃଙ୍ଖଳା ନିୟମ ର ମୂଳତତ୍ତ୍ୱ, ଯାହା ସଂଯୁକ୍ତ ଫଳନର ଅବକଳଜ ଖୋଜିବା ପାଇଁ କାଲକୁଲସ୍ର ଏକ ମୌଳିକ ଉପକରଣ। ଏହା ଆପଣଙ୍କୁ ଜଟିଳ ଫଳନଗୁଡ଼ିକୁ ସରଳ ଭାଗରେ ବିଭକ୍ତ କରିବାକୁ ଅନୁମତି ଦିଏ, ଯାହା ଅବକଳନକୁ ସହଜ କରିଥାଏ।

## ମୌଳିକ ନିୟମ

ଶୃଙ୍ଖଳା ନିୟମ କହୁଛି ଯେ ଯଦି ଏକ ଫଳନ $f$ ଦୁଇଟି ଫଳନ $u$ ଏବଂ $v$ ର ଏକ ସଂଯୁକ୍ତ ଅଟେ; ଅର୍ଥାତ୍, $f = v \circ u$। ଯଦି $t = u(x)$ ଏବଂ ଯଦି ଉଭୟ $\frac{dt}{dx}$ ଏବଂ $\frac{dv}{dt}$ ବିଦ୍ୟମାନ ଥାଏ, ତେବେ ଆମେ ପାଇବା $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$। ଏହି ନିୟମକୁ ତିନୋଟି ଫଳନ ପାଇଁ ବିସ୍ତାର କରାଯାଇପାରିବ, ଯେଉଁଠାରେ ଯଦି $f$, $u, v$ ଏବଂ $w$ ର ଏକ ସଂଯୁକ୍ତ ଅଟେ; ଅର୍ଥାତ୍, $f = (w \circ u) \circ v$। ଯଦି $t = v(x)$ ଏବଂ $s = u(t)$, ତେବେ $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$, ଯଦି ବିବୃତ୍ତିରେ ଥିବା ସମସ୍ତ ଅବକଳଜ ବିଦ୍ୟମାନ ଥାଏ।

## ସଂଯୁକ୍ତ ଫଳନ ପାଇଁ ଘାତ ନିୟମ

ଶୃଙ୍ଖଳା ନିୟମ ର ଏକ ସାଧାରଣ ପ୍ରୟୋଗ ହେଉଛି ରୈଖିକ ଫଳନର ଘାତକୁ ଅବକଳନ କରିବା। ଫଳନ $f(x) = (2x + 1)^3$ କୁ ବିଚାର କରନ୍ତୁ। ଗୋଟିଏ ଉପାୟ ହେଉଛି ଦ୍ୱିପଦ ଉପପାଦ୍ୟ ବ୍ୟବହାର କରି $(2x + 1)^3$ କୁ ବିସ୍ତାର କରିବା ଏବଂ ଅବକଳଜକୁ ଏକ ବହୁପଦୀ ଫଳନ ଭାବରେ ଖୋଜିବା। ତଥାପି, ଶୃଙ୍ଖଳା ନିୟମ ହିସାବକୁ ସରଳ କରିଥାଏ। ଆମେ $f(x) = (h \circ g)(x)$ ଲେଖିପାରିବା ଯେଉଁଠାରେ $g(x) = 2x + 1$ ଏବଂ $h(x) = x^3$। $t = g(x) = 2x + 1$ ରଖନ୍ତୁ। ତାପରେ $f(x) = h(t) = t^3$। ଅବକଳଜ ହେଉଛି $\frac{df}{dx} = 6(2x + 1)^2 = 3(2x + 1)^2 \cdot 2 = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx}$। ଏହିପରି ପର୍ଯ୍ୟବେକ୍ଷଣର ଲାଭ ହେଉଛି ଯେ ଏହା, ଧରିନିଅନ୍ତୁ, $(2x + 1)^{100}$ ର ଅବକଳଜ ଖୋଜିବାରେ ହିସାବକୁ ସରଳ କରିଥାଏ।

## ତ୍ରିକୋଣମିତିକ ଫଳନରେ ଶୃଙ୍ଖଳା ନିୟମ

ଶୃଙ୍ଖଳା ନିୟମ ତ୍ରିକୋଣମିତିକ ଫଳନରେ ମଧ୍ୟ ପ୍ରଯୁଜ୍ୟ। ଉଦାହରଣ ସ୍ୱରୂପ, $f(x) = \sin(x^2)$ ର ଅବକଳଜ ଖୋଜିବା ପାଇଁ। ଲକ୍ଷ୍ୟ କରନ୍ତୁ ଯେ ପ୍ରଦତ୍ତ ଫଳନ ଦୁଇଟି ଫଳନର ଏକ ସଂଯୁକ୍ତ ଅଟେ। ପ୍ରକୃତରେ, ଯଦି $t = u(x) = x^2$ ଏବଂ $v(t) = \sin t$, ତେବେ $f(x) = (v \circ u)(x) = v(u(x)) = v(x^2) = \sin x^2$। $t = u(x) = x^2$ ରଖନ୍ତୁ। ଲକ୍ଷ୍ୟ କରନ୍ତୁ ଯେ $\frac{dv}{dt} = \cos t$ ଏବଂ $\frac{dt}{dx} = 2x$ ବିଦ୍ୟମାନ ଅଛି। ତେଣୁ, ଶୃଙ୍ଖଳା ନିୟମ ଦ୍ୱାରା $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$। ଚୂଡ଼ାନ୍ତ ଫଳାଫଳକୁ କେବଳ $x$ ଆକାରରେ ପ୍ରକାଶ କରିବା ଏକ ସାଧାରଣ ଅଭ୍ୟାସ। ତେଣୁ $\frac{df}{dx} = \cos t \cdot 2x = 2x \cos x^2$।

## ସମାକଳନ ସହିତ ବିପରୀତ ସମ୍ପର୍କ

ଅବକଳନ ଏବଂ ସମାକଳନ ପରସ୍ପରର ବିପରୀତ ପ୍ରକ୍ରିୟା। ନିମ୍ନଲିଖିତ ଫଳାଫଳଗୁଡ଼ିକ ଅର୍ଥରେ ଅବକଳନ ଏବଂ ସମାକଳନ ପ୍ରକ୍ରିୟା ପରସ୍ପରର ବିପରୀତ ଅଟେ। $\frac{d}{dx} \int f(x) dx = f(x)$ ଏବଂ $\int f'(x)dx = f(x) + C$, ଯେଉଁଠାରେ $C$ ହେଉଛି ଯେକୌଣସି ସ୍ୱେଚ୍ଛାକୃତ ଧ୍ରୁବକ। ଏହାର ଅର୍ଥ ହେଉଛି ଯଦି ଆପଣ ଏକ ସମାକଳକୁ ଅବକଳନ କରନ୍ତି, ତେବେ ଆପଣ ମୂଳ ଫଳନ ଫେରାଇ ପାଆନ୍ତି।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ ଏକ ଫଳନରେ ଶୃଙ୍ଖଳା ନିୟମ ପ୍ରୟୋଗ କରିବା ଯାହା ତିନୋଟି ଫଳନର ଏକ ସଂଯୁକ୍ତ ଅଟେ। ଧରିନିଅନ୍ତୁ $f(x) = (x^2 + 1)^3$। ଆମେ ଏହାକୁ $f(x) = (h \circ u)(t)$ ଭାବରେ ଲେଖିପାରିବା ଯେଉଁଠାରେ $t = g(x) = x^2 + 1$ ଏବଂ $u(t) = t^3$। ତାପରେ $f(x) = (h \circ u)(g(x)) = (x^2 + 1)^3$। ଅବକଳଜ ଖୋଜିବା ପାଇଁ, ଆମେ ତିନୋଟି ଫଳନ ପାଇଁ ଶୃଙ୍ଖଳା ନିୟମ ବ୍ୟବହାର କରୁ। ପ୍ରଥମେ, $\frac{du}{dt} = 3t^2$। ଦ୍ୱିତୀୟରେ, $\frac{dt}{dx} = 2x$। ତେଣୁ, $\frac{df}{dx} = \frac{du}{dt} \cdot \frac{dt}{dx} = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ସଂଯୁକ୍ତ ଫଳନର ଅବକଳଜ ଖୋଜିବା ପାଇଁ ଶୃଙ୍ଖଳା ନିୟମ ବ୍ୟବହାର କରାଯାଏ।
* ଦୁଇଟି ଫଳନ ପାଇଁ ମୌଳିକ ନିୟମ ହେଉଛି $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$।
* ଶୃଙ୍ଖଳା ନିୟମ କୁ ତିନୋଟି କିମ୍ବା ଅଧିକ ଫଳନ ପାଇଁ ବିସ୍ତାର କରାଯାଇପାରିବ।
* ଶୃଙ୍ଖଳା ନିୟମ ର ଫଳାଫଳ ସାଧାରଣତଃ ମୂଳ ଚଳରାଶି $x$ ଆକାରରେ ପ୍ରକାଶ କରାଯାଏ।
* ଅବକଳନ ଏବଂ ସମାକଳନ ପରସ୍ପରର ବିପରୀତ ପ୍ରକ୍ରିୟା।