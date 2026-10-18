---
{
  "concept": "Measures of Dispersion",
  "slug": "measures-of-dispersion",
  "grade": 11,
  "language": "od",
  "subject": "maths",
  "area": "Statistics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1871,
    "prompt_tokens": 2268,
    "total_tokens": 4139,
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
  "generated_at": "2026-10-18T21:27:17",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter13_003",
      "chapter": "chapter13",
      "section": "13.2 Measures of Dispersion"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter13_004",
      "chapter": "chapter13",
      "section": "13.3 Range"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter13_005",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter13_006",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
    },
    {
      "ref": "S5",
      "passage_id": "g11_maths_chapter13_007",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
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
      "5"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 999,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 17/18 declared terms are not bracketed with their English word (['measures of dispersion', 'range', 'mean deviation', 'standard deviation'])"
    ]
  },
  "terms": [
    "measures of dispersion",
    "range",
    "mean deviation",
    "standard deviation",
    "variance",
    "central tendency",
    "observations",
    "ungrouped data",
    "mean deviation about mean",
    "mean deviation about median",
    "absolute values",
    "deviations",
    "maximum value",
    "minimum value",
    "mean",
    "median",
    "central value",
    "scatter"
  ]
}
---

# ପ୍ରସାରର ମାପ

କ୍ରିକେଟ୍ ମ୍ୟାଚରେ ଦୁଇଜଣ ବ୍ୟାଟ୍ସମ୍ୟାନ୍‌ଙ୍କ ରନ୍ ଦେଖନ୍ତୁ। ଜଣେ କେତେବେଳେ ବହୁତ ଅଧିକ ଓ କେତେବେଳେ ବହୁତ କମ୍ ରନ୍ କରନ୍ତି, ଆଉ ଜଣେ ପ୍ରାୟ ସମାନ ରନ୍ କରନ୍ତି। ଦୁହିଁଙ୍କ ହାରାହାରି ସମାନ ହୋଇପାରେ, ତଥାପି ଫଳାଫଳ କେତେ ଛିଟିକି ଅଛି ତାହା ଭିନ୍ନ। ସଂଖ୍ୟାଗୁଡ଼ିକ ମାଧ୍ୟ (mean) ଚାରିପାଖରେ କେତେ ବିସ୍ତୃତ ଅଛି ତାହାକୁ ପ୍ରସାର (dispersion) କହନ୍ତି, ଏବଂ ଏହାକୁ ମାପିବାର ଅନେକ ଉପାୟ ଅଛି।

## ବ୍ୟାପ୍ତି

ପ୍ରସାର ମାପିବାର ସବୁଠାରୁ ସରଳ ଉପାୟ ହେଉଛି ସର୍ବାଧିକ ଓ ସର୍ବନିମ୍ନ ମୂଲ୍ୟର ଅନ୍ତର ନେବା। ଏହାକୁ ବ୍ୟାପ୍ତି (range) କୁହାଯାଏ: ବ୍ୟାପ୍ତି $=$ ସର୍ବାଧିକ ମୂଲ୍ୟ $-$ ସର୍ବନିମ୍ନ ମୂଲ୍ୟ। ଜଣେ ବ୍ୟାଟ୍ସମ୍ୟାନ୍‌ଙ୍କ ସର୍ବନିମ୍ନ ସ୍କୋର 0 ଓ ସର୍ବାଧିକ 117 ହେଲେ ବ୍ୟାପ୍ତି 117; ଅନ୍ୟ ଜଣଙ୍କ ସର୍ବନିମ୍ନ 46 ଓ ସର୍ବାଧିକ 60 ହେଲେ ବ୍ୟାପ୍ତି 14। ତେଣୁ ଦ୍ୱିତୀୟ ବ୍ୟାଟ୍ସମ୍ୟାନ୍ ଅଧିକ ସ୍ଥିର।

କିନ୍ତୁ ବ୍ୟାପ୍ତି କେବଳ ଦୁଇ ପ୍ରାନ୍ତ ଦେଖେ; ମଝିର ସଂଖ୍ୟାଗୁଡ଼ିକ କେନ୍ଦ୍ରୀୟ ମୂଲ୍ୟ ଚାରିପାଖରେ କେମିତି ଅଛି ତାହା କହେ ନାହିଁ। ସେଥିପାଇଁ କେନ୍ଦ୍ରୀୟ ମୂଲ୍ୟରୁ ବିଚ୍ୟୁତି (deviation) ଦେଖିବାକୁ ପଡ଼େ।

## ହାରାହାରି ବିଚ୍ୟୁତି

ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ମୂଲ୍ୟ $a$ ରୁ ପର୍ଯ୍ୟବେକ୍ଷଣ $x$ ର ବିଚ୍ୟୁତି ହେଉଛି ଅନ୍ତର $x - a$। ମାଧ୍ୟ $\bar{x}$ ରୁ ବିଚ୍ୟୁତିମାନଙ୍କର ଗଡ଼ ନେଲେ କିଛି ବିଚ୍ୟୁତି ଋଣାତ୍ମକ ଓ କିଛି ଧନାତ୍ମକ ହୋଇ ପରସ୍ପରକୁ କାଟିଦିଅନ୍ତି; ମାଧ୍ୟରୁ ବିଚ୍ୟୁତିମାନଙ୍କର ଯୋଗଫଳ ସର୍ବଦା ଶୂନ, ତେଣୁ ଗଡ଼ ମଧ୍ୟ ଶୂନ ଏବଂ ଏହା ପ୍ରସାର ମାପେ ନାହିଁ। ଏହାର ସମାଧାନ ପାଇଁ ପ୍ରତ୍ୟେକ ବିଚ୍ୟୁତିର ପରମ ମାନ (ଚିହ୍ନ ବାଦ) ନିଆଯାଏ ଏବଂ ସେମାନଙ୍କର ଗଡ଼ ବାହାର କରାଯାଏ। ଏହାକୁ ହାରାହାରି ବିଚ୍ୟୁତି (mean deviation) କୁହାଯାଏ:
$$ \text{M.D.}(a) = \frac{\sum_{i=1}^{n} |x_{i} - a|}{n} $$
ସାଧାରଣତଃ ମାଧ୍ୟ କିମ୍ବା ମଧ୍ୟମା $M$ ରୁ ନିଆଯାଏ:
$$ \text{M.D.}(\bar{x}) = \frac{1}{n}\sum_{i=1}^{n} |x_{i} - \bar{x}|, \qquad \text{M.D.}(M) = \frac{1}{n}\sum_{i=1}^{n} |x_{i} - M| $$

ଉଦାହରଣ: ପର୍ଯ୍ୟବେକ୍ଷଣ $6, 7, 10, 12, 13, 4, 8, 12$। ମାଧ୍ୟ $\bar{x} = \frac{72}{8} = 9$। ବିଚ୍ୟୁତି $x_{i} - 9$: $-3, -2, 1, 3, 4, -5, -1, 3$। ପରମ ମାନ: $3, 2, 1, 3, 4, 5, 1, 3$, ଯାହାର ଯୋଗଫଳ $22$। ତେଣୁ M.D.$(\bar{x}) = \frac{22}{8} = 2.75$।

## ପ୍ରସରଣ ଓ ମାନକ ବିଚ୍ୟୁତି

ହାରାହାରି ବିଚ୍ୟୁତିରେ ଚିହ୍ନର ସମସ୍ୟା ଏଡ଼ାଇବାର ଅନ୍ୟ ଉପାୟ ହେଉଛି ବିଚ୍ୟୁତିମାନଙ୍କୁ ବର୍ଗ କରିବା। ସବୁ ବର୍ଗ ଅଣ-ଋଣାତ୍ମକ ଏବଂ ବଡ଼ ବିଚ୍ୟୁତି ଅଧିକ ପ୍ରଭାବ ପକାଏ। $n$ ଟି ପର୍ଯ୍ୟବେକ୍ଷଣ $x_{1}, x_{2}, \ldots, x_{n}$ ର ପ୍ରସରଣ (variance) ହେଉଛି ମାଧ୍ୟରୁ ବିଚ୍ୟୁତିମାନଙ୍କ ବର୍ଗର ଗଡ଼:
$$ \sigma^{2} = \frac{1}{n}\sum_{i=1}^{n} (x_{i} - \bar{x})^{2} $$
ମାନକ ବିଚ୍ୟୁତି (standard deviation) ହେଉଛି ପ୍ରସରଣର ଧନାତ୍ମକ ବର୍ଗମୂଳ:
$$ \sigma = \sqrt{\frac{1}{n}\sum_{i=1}^{n} (x_{i} - \bar{x})^{2}} $$
ପ୍ରସରଣର ଏକକ ଉପାତ୍ତର ଏକକର ବର୍ଗ, କିନ୍ତୁ ମାନକ ବିଚ୍ୟୁତିର ଏକକ ଉପାତ୍ତ ସହ ସମାନ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଉପରେ ଥିବା ସେହି ଉପାତ୍ତ $6, 7, 10, 12, 13, 4, 8, 12$ ର ପ୍ରସରଣ ଓ ମାନକ ବିଚ୍ୟୁତି ବାହାର କରନ୍ତୁ। ମାଧ୍ୟ $\bar{x} = 9$ ଓ ବିଚ୍ୟୁତି $-3, -2, 1, 3, 4, -5, -1, 3$। ସେମାନଙ୍କ ବର୍ଗ: $9, 4, 1, 9, 16, 25, 1, 9$, ଯାହାର ଯୋଗଫଳ $74$। ତେଣୁ
$$ \sigma^{2} = \frac{74}{8} = 9.25, \qquad \sigma = \sqrt{9.25} \approx 3.04 $$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ବ୍ୟାପ୍ତି ପ୍ରସାରର ସରଳତମ ମାପ: ସର୍ବାଧିକ ମୂଲ୍ୟ $-$ ସର୍ବନିମ୍ନ ମୂଲ୍ୟ।
* ହାରାହାରି ବିଚ୍ୟୁତି ହେଉଛି ମାଧ୍ୟ କିମ୍ବା ମଧ୍ୟମାରୁ ବିଚ୍ୟୁତିମାନଙ୍କ ପରମ ମାନର ଗଡ଼।
* ମାଧ୍ୟରୁ ବିଚ୍ୟୁତିମାନଙ୍କର ଯୋଗଫଳ ସର୍ବଦା ଶୂନ, ତେଣୁ ପରମ ମାନ ନିଆଯାଏ।
* ପ୍ରସରଣ $\sigma^{2} = \frac{1}{n}\sum (x_{i} - \bar{x})^{2}$ ଏବଂ ମାନକ ବିଚ୍ୟୁତି $\sigma = \sqrt{\sigma^{2}}$।
* ମାନକ ବିଚ୍ୟୁତିର ଏକକ ଉପାତ୍ତ ସହ ସମାନ।
