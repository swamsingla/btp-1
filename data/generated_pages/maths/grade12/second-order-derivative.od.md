---
{
  "concept": "Second Order Derivative",
  "slug": "second-order-derivative",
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
    "completion_tokens": 950,
    "prompt_tokens": 1282,
    "total_tokens": 2232,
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
  "generated_at": "2026-10-19T18:49:03",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_054",
      "chapter": "chapter5",
      "section": "5.7 Second Order Derivative"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_049",
      "chapter": "chapter5",
      "section": "5.6 Derivatives of Functions in Parametric Forms"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter5_032",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 411,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "4/4",
    "localisation_problems": []
  },
  "terms": [
    "second order derivative",
    "first order derivative",
    "concavity",
    "acceleration"
  ]
}
---

# ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ

ଏକ ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ ମାପିଥାଏ ଯେ ଏକ ଫଳନର ପରିବର୍ତ୍ତନର ହାର ନିଜେ କିପରି ବଦଳୁଛି। ଯଦି ପ୍ରଥମ ଅବକଳନ ଆମକୁ କୌଣସି ବିନ୍ଦୁରେ ବକ୍ରର ଢାଲ୍ ବିଷୟରେ ଜଣାଏ, ତେବେ ଦ୍ୱିତୀୟ ଅବକଳନ ଆମକୁ ଜଣାଏ ଯେ ସେହି ଢାଲ୍ କିପରି ବଙ୍କା ହେଉଛି କିମ୍ବା ତ୍ୱରାନ୍ୱିତ ହେଉଛି। ପଦାର୍ଥ ବିଜ୍ଞାନରେ ତ୍ୱରଣ ବୁଝିବା ପାଇଁ ଏବଂ ଗଣିତରେ ଏକ ବକ୍ରର ବକ୍ରତା ନିର୍ଦ୍ଧାରଣ କରିବା ପାଇଁ ଏହି ଧାରଣା ଅତ୍ୟନ୍ତ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।

## ସଂଜ୍ଞା ଏବଂ ସଙ୍କେତ

ଯଦି $y = f(x)$, ତେବେ ପ୍ରଥମ କ୍ରମ ଅବକଳଜ $\frac{dy}{dx} = f'(x)$ ଦ୍ୱାରା ଦିଆଯାଏ। ଯଦି $f'(x)$ ଅବକଳନୀୟ ହୁଏ, ତେବେ ଆମେ $f'(x)$ କୁ $x$ ସାପେକ୍ଷରେ ପୁନର୍ବାର ଅବକଳନ କରିପାରିବା। ତେବେ, ବାମ ପାଖ $\frac{d}{dx}\left(\frac{dy}{dx}\right)$ ହୋଇଯାଏ ଯାହାକୁ $x$ ସାପେକ୍ଷରେ $y$ ର ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ କୁହାଯାଏ ଏବଂ ଏହାକୁ $\frac{d^2y}{dx^2}$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ। $f(x)$ ର ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜକୁ $f''(x)$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ। ଯଦି $y = f(x)$ ହୁଏ ତେବେ ଏହାକୁ $D^2y$ କିମ୍ବା $y''$ କିମ୍ବା $y_2$ ଦ୍ୱାରା ମଧ୍ୟ ସୂଚିତ କରାଯାଏ।

## ଭୌତିକ ବ୍ୟାଖ୍ୟା

ଗତି ଦୃଷ୍ଟିରୁ ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜର ଏକ ସିଧାସଳଖ ଭୌତିକ ବ୍ୟାଖ୍ୟା ରହିଛି। ଯଦି $y$ ସମୟ $x$ ରେ ଏକ କଣିକାର ବିସ୍ଥାପନକୁ ଦର୍ଶାଏ, ତେବେ $\frac{dy}{dx}$ ହେଉଛି କଣିକାର ବେଗ। ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ $\frac{d^2y}{dx^2}$ କଣିକାର ତ୍ୱରଣକୁ ଦର୍ଶାଏ। ଏକ ଧନାତ୍ମକ ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ ସୂଚାଏ ଯେ ବେଗ ବୃଦ୍ଧି ପାଉଛି, ଯେତେବେଳେ କି ଏକ ଋଣାତ୍ମକ ମୂଲ୍ୟ ସୂଚାଏ ଯେ ବେଗ ହ୍ରାସ ପାଉଛି।

## ବକ୍ରର ବକ୍ରତା

ଜ୍ୟାମିତି ପରିପ୍ରେକ୍ଷୀରେ, ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ ଏକ ବକ୍ରର ବକ୍ରତା କୁ ସୂଚାଏ। ଯଦି $\frac{d^2y}{dx^2} > 0$, ତେବେ ବକ୍ରଟି ଉପରକୁ ବଙ୍କା ହୋଇଥାଏ, ଅର୍ଥାତ୍ ଏହା ଏକ କପ୍ ପରି ଉପରକୁ ଖୋଲା ଥାଏ। ଯଦି $\frac{d^2y}{dx^2} < 0$, ତେବେ ବକ୍ରଟି ତଳକୁ ବଙ୍କା ହୋଇଥାଏ, ଅର୍ଥାତ୍ ଏହା ଏକ ଟୋପି ପରି ତଳକୁ ଖୋଲା ଥାଏ। ଏକ ଗ୍ରାଫର ଆକାର ବିଶ୍ଳେଷଣ କରିବା ଏବଂ ଏହାର ପରିବର୍ତ୍ତନ ବିନ୍ଦୁଗୁଡ଼ିକର ପ୍ରକୃତି ନିର୍ଦ୍ଧାରଣ କରିବା ପାଇଁ ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ ଏକ ଶକ୍ତିଶାଳୀ ଉପକରଣ ଅଟେ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଉଦାହରଣ: $\frac{d^2y}{dx^2}$ ନିର୍ଣ୍ଣୟ କରନ୍ତୁ, ଯଦି $y = x^3 + \tan x$।

ସମାଧାନ: ଦିଆଯାଇଛି ଯେ $y = x^{3} + \tan x$। ତେବେ

$$
\frac {d y}{d x} = 3 x ^ {2} + \sec^ {2} x
$$

$$
\begin{array}{r l} \frac {d ^ {2} y}{d x ^ {2}} & = \frac {d}{d x} \left(3 x ^ {2} + \sec^ {2} x\right) \\ & = 6 x + 2 \sec x. \sec x \tan x = 6 x + 2 \sec^ {2} x \tan x \end{array}
$$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ଦ୍ୱିତୀୟ କ୍ରମ ଅବକଳଜ ହେଉଛି ପ୍ରଥମ କ୍ରମ ଅବକଳଜର ଅବକଳନ।
* ଏହାକୁ $\frac{d^2y}{dx^2}$, $f''(x)$, $D^2y$, କିମ୍ବା $y''$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ।
* ଏହା ପଦାର୍ଥ ବିଜ୍ଞାନରେ ତ୍ୱରଣକୁ ଦର୍ଶାଏ।
* ଏହା ଏକ ବକ୍ରର ବକ୍ରତା ନିର୍ଦ୍ଧାରଣ କରେ।
* ଉଚ୍ଚ କ୍ରମ ଅବକଳଜଗୁଡ଼ିକୁ ସମାନ ଭାବରେ ବ୍ୟାଖ୍ୟା କରାଯାଇପାରେ।