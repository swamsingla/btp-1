---
{
  "concept": "Implicit Differentiation",
  "slug": "implicit-differentiation",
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
    "completion_tokens": 2087,
    "prompt_tokens": 2188,
    "total_tokens": 4275,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    900,
    1450
  ],
  "generated_at": "2026-10-19T15:26:05",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_031",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter3_001",
      "chapter": "chapter3",
      "section": "9.1 Introduction"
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
    "words": 839,
    "target_words": [
      900,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "20/20",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 8/12 declared terms are not bracketed with their English word (['derivative', 'constant function', 'differential equation', 'continuous'])"
    ]
  },
  "terms": [
    "implicit differentiation",
    "explicit function",
    "chain rule",
    "product rule",
    "derivative",
    "constant function",
    "differential equation",
    "continuous",
    "differentiable",
    "inverse trigonometric functions",
    "exponential functions",
    "logarithmic functions"
  ]
}
---

# ଅସ୍ପଷ୍ଟ ଅବକଳନ

ସାଧାରଣତଃ ଫଳନଗୁଡ଼ିକୁ $y = f(x)$ ଆକାରରେ ଲେଖାଯାଏ। ତଥାପି, ଏହା ଜରୁରୀ ନୁହେଁ ଯେ ଫଳନଗୁଡ଼ିକ ସବୁବେଳେ ଏହି ଆକାରରେ ପ୍ରକାଶିତ ହେବ। $x$ ଏବଂ $y$ ମଧ୍ୟରେ ଏପରି ଅନେକ ସମ୍ପର୍କ ଅଛି ଯାହାକୁ $y$ କୁ ଅଲଗା କରିବା ପାଇଁ ସହଜରେ ସମାଧାନ କରାଯାଇପାରିବ ନାହିଁ। ଉଦାହରଣ ସ୍ୱରୂପ, ସମୀକରଣ $x + \sin(xy) - y = 0$ କୁ ବିଚାର କରନ୍ତୁ। ଏହି କ୍ଷେତ୍ରରେ, $y$ ପାଇଁ ସମାଧାନ କରିବାକୁ କୌଣସି ସହଜ ଉପାୟ ଥିବା ପରି ମନେହୁଏ ନାହିଁ। ତଥାପି, $x$ ଉପରେ $y$ ର ନିର୍ଭରଶୀଳତା ବିଷୟରେ କୌଣସି ସନ୍ଦେହ ନାହିଁ। ଯେତେବେଳେ $x$ ଏବଂ $y$ ମଧ୍ୟରେ ଥିବା ସମ୍ପର୍କକୁ ଏପରି ଭାବରେ ପ୍ରକାଶ କରାଯାଏ ଯେ $y$ ପାଇଁ ସମାଧାନ କରି $y = f(x)$ ଲେଖିବା ସହଜ ହୁଏ, ଆମେ କହୁ ଯେ $y$ କୁ $x$ ର ଏକ ସ୍ପଷ୍ଟ ଫଳନ ଭାବରେ ଦିଆଯାଇଛି। ଅନ୍ୟ କ୍ଷେତ୍ରରେ, $y$ ଯେ $x$ ର ଏକ ଫଳନ ତାହା ସିଧାସଳଖ ଦେଖାଯାଏ ନାହିଁ, ଏବଂ ଆମେ କହୁ ଯେ ସମ୍ପର୍କଟି ଫଳନକୁ ଅସ୍ପଷ୍ଟ ଭାବରେ ଦେଇଥାଏ।

## ମୌଳିକ ଧାରଣା

ଯେତେବେଳେ $x$ ଏବଂ $y$ ମଧ୍ୟରେ ସମ୍ପର୍କ ଅସ୍ପଷ୍ଟ ଭାବରେ ଦିଆଯାଇଥାଏ, ସେତେବେଳେ $\frac{dy}{dx}$ ଖୋଜିବା ପାଇଁ ଅସ୍ପଷ୍ଟ ଅବକଳନ ହେଉଛି ବ୍ୟବହୃତ କୌଶଳ। ପ୍ରଥମେ $y$ ପାଇଁ ସମାଧାନ କରିବା ପରିବର୍ତ୍ତେ, ଆପଣ ସମ୍ପୂର୍ଣ୍ଣ ସମ୍ପର୍କକୁ ସିଧାସଳଖ $x$ ସାପେକ୍ଷରେ ଅବକଳନ କରନ୍ତି।

ଯେତେବେଳେ ଆପଣ $y$ ଥିବା ଏକ ପଦକୁ ଅବକଳନ କରନ୍ତି, ଯେପରିକି ନିଜେ $y$ କିମ୍ବା $\sin(y)$, ଆପଣଙ୍କୁ ଶୃଙ୍ଖଳା ନିୟମ ପ୍ରୟୋଗ କରିବାକୁ ପଡ଼ିବ। ଯେହେତୁ $y$ ହେଉଛି $x$ ର ଏକ ଫଳନ, $x$ ସାପେକ୍ଷରେ $y$ ର ଅବକଳଜ ହେଉଛି $\frac{dy}{dx}$। ତେଣୁ, $y$ ଥିବା ଯେକୌଣସି ପଦର ଅବକଳଜ $\frac{dy}{dx}$ ଦ୍ୱାରା ଗୁଣିତ ହେବ।

ଉଦାହରଣ ସ୍ୱରୂପ, ଯଦି ଆପଣ $y$ କୁ ଅବକଳନ କରନ୍ତି, ଆପଣ $\frac{dy}{dx}$ ପାଆନ୍ତି। ଯଦି ଆପଣ $\sin(y)$ କୁ ଅବକଳନ କରନ୍ତି, ଆପଣ $\cos(y) \cdot \frac{dy}{dx}$ ପାଆନ୍ତି। ଏହାର କାରଣ ହେଉଛି ବାହ୍ୟ ଫଳନ ହେଉଛି ସାଇନ୍ ଏବଂ ଆଭ୍ୟନ୍ତରୀଣ ଫଳନ ହେଉଛି $y$, ଏବଂ ଆଭ୍ୟନ୍ତରୀଣ ଫଳନ $y$ ର ଅବକଳଜ ହେଉଛି $\frac{dy}{dx}$।

## ଧ୍ରୁବକଗୁଡ଼ିକୁ ଅବକଳନ କରିବା

ଯେତେବେଳେ ଆପଣ ଏକ ସମ୍ପର୍କକୁ $x$ ସାପେକ୍ଷରେ ଅସ୍ପଷ୍ଟ ଭାବରେ ଅବକଳନ କରନ୍ତି, ଆପଣ ପ୍ରତ୍ୟେକ ପଦକୁ $x$ ର ଏକ ଫଳନ ଭାବରେ ବିଚାର କରନ୍ତି।

ଏକ ଧ୍ରୁବକ ହେଉଛି ଏକ ଫଳନ ଯାହା ସବୁଠାରେ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ମୂଲ୍ୟ ନେଇଥାଏ। ଉଦାହରଣ ସ୍ୱରୂପ, ଯଦି ଆପଣଙ୍କ ପାଖରେ $\pi$ ପଦ ଅଛି, ଏହା ଏକ ଧ୍ରୁବକ ଫଳନ ଯାହା ସବୁ $x$ ପାଇଁ $\pi$ ମୂଲ୍ୟ ନେଇଥାଏ। ଯେକୌଣସି ଧ୍ରୁବକର ଅବକଳଜ ଶୂନ୍ୟ ଅଟେ।

ତେଣୁ, ଯଦି ଆପଣଙ୍କ ପାଖରେ ସମୀକରଣ $x - y = \pi$ ଅଛି, ଏବଂ ଆପଣ ଉଭୟ ପାର୍ଶ୍ୱକୁ $x$ ସାପେକ୍ଷରେ ଅବକଳନ କରନ୍ତି, ଆପଣ ପାଆନ୍ତି:
$$ \frac{d}{dx}(x - y) = \frac{d\pi}{dx} $$
ଏହା ସୂଚାଏ ଯେ:
$$ \frac{d}{dx}(x) - \frac{d}{dx}(y) = 0 $$
ଯାହା ଆହୁରି ସୂଚାଏ ଯେ:
$$ \frac{dy}{dx} = \frac{dx}{dx} = 1 $$
ତେଣୁ, $\frac{dy}{dx} = 1$।

## ଶୃଙ୍ଖଳା ନିୟମ ପ୍ରୟୋଗ କରିବା

ଅସ୍ପଷ୍ଟ ଅବକଳନ ପାଇଁ ଶୃଙ୍ଖଳା ନିୟମ ଅତ୍ୟନ୍ତ ଜରୁରୀ। ଯେତେବେଳେ ଆପଣ ଏକ ସଂଯୁକ୍ତ ଫଳନକୁ ଅବକଳନ କରନ୍ତି, ଆପଣ ବାହ୍ୟ ଫଳନର ଅବକଳଜକୁ ଆଭ୍ୟନ୍ତରୀଣ ଫଳନର ଅବକଳଜ ସହିତ ଗୁଣନ କରନ୍ତି।

ସମୀକରଣ $y + \sin(y) = \cos(x)$ କୁ ବିଚାର କରନ୍ତୁ। $\frac{dy}{dx}$ ଖୋଜିବା ପାଇଁ, ଆମେ ସମ୍ପର୍କକୁ ସିଧାସଳଖ $x$ ସାପେକ୍ଷରେ ଅବକଳନ କରୁ।

ବାମ ପାର୍ଶ୍ୱକୁ ଅବକଳନ କରି, ଆମେ ପାଉ:
$$ \frac{d}{dx}(y) + \frac{d}{dx}(\sin(y)) $$
ଦ୍ୱିତୀୟ ପଦ ପାଇଁ ଶୃଙ୍ଖଳା ନିୟମ ବ୍ୟବହାର କରି, ଆମେ ପାଉ:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} $$
ଡାହାଣ ପାର୍ଶ୍ୱକୁ ଅବକଳନ କରି, ଆମେ ପାଉ:
$$ \frac{d}{dx}(\cos(x)) = -\sin(x) $$
ତେଣୁ, ସମୀକରଣଟି ହୁଏ:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} = -\sin(x) $$
$\frac{dy}{dx}$ କୁ ସାଧାରଣ ଗୁଣନୀୟକ ଭାବେ ବାହାର କରି, ଆମେ ପାଉ:
$$ \frac{dy}{dx} (1 + \cos(y)) = -\sin(x) $$
$\frac{dy}{dx}$ ପାଇଁ ସମାଧାନ କରି, ଆମେ ପାଉ:
$$ \frac{dy}{dx} = -\frac{\sin(x)}{1 + \cos(y)} $$
ଏହା ସେଠାରେ ବୈଧ ଯେଉଁଠାରେ $y \neq (2n + 1)\pi$।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ସମୀକରଣ $x^2 + xy + y^2 = 1$ ପାଇଁ $\frac{dy}{dx}$ ଖୋଜନ୍ତୁ।

**ସମାଧାନ:** ପ୍ରଥମେ, ଆମେ ଉଭୟ ପାର୍ଶ୍ୱକୁ $x$ ସାପେକ୍ଷରେ ଅବକଳନ କରୁ।

$x^2$ କୁ ଅବକଳନ କରି, ଆମେ $2x$ ପାଉ।

$xy$ କୁ ଅବକଳନ କରି, ଆମେ ଗୁଣନ ନିୟମ ବ୍ୟବହାର କରୁ। ଗୁଣନ ନିୟମ କହୁଛି ଯେ $uv$ ର ଅବକଳଜ ହେଉଛି $u'v + uv'$, ଯେଉଁଠାରେ $u$ ଏବଂ $v$ ହେଉଛି $x$ ର ଫଳନ। ଏଠାରେ, $u = x$ ଏବଂ $v = y$। ତେଣୁ, $xy$ ର ଅବକଳଜ ହେଉଛି:
$$ \frac{d}{dx}(x) \cdot y + x \cdot \frac{d}{dx}(y) = 1 \cdot y + x \cdot \frac{dy}{dx} = y + x\frac{dy}{dx} $$
ଯେହେତୁ $y$ ହେଉଛି $x$ ର ଏକ ଫଳନ, $y$ ର ଅବକଳଜ ହେଉଛି $\frac{dy}{dx}$।

$y^2$ କୁ ଅବକଳନ କରି, ଆମେ ଶୃଙ୍ଖଳା ନିୟମ ବ୍ୟବହାର କରୁ। $y^2$ ର ଅବକଳଜ ହେଉଛି $2y \cdot \frac{dy}{dx}$।

ଧ୍ରୁବକ $1$ କୁ ଅବକଳନ କରି, ଆମେ $0$ ପାଉ।

ଏସବୁକୁ ଏକାଠି କରି, ଆମେ ପାଉ:
$$ 2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 $$
ବର୍ତ୍ତମାନ, ଆମେ $\frac{dy}{dx}$ ପାଇଁ ସମାଧାନ କରୁ। ଗୋଟିଏ ପାର୍ଶ୍ୱରେ $\frac{dy}{dx}$ ଥିବା ପଦଗୁଡ଼ିକୁ ଏକତ୍ର କରି:
$$ x\frac{dy}{dx} + 2y\frac{dy}{dx} = -2x - y $$
$\frac{dy}{dx}$ କୁ ସାଧାରଣ ଗୁଣନୀୟକ ଭାବେ ବାହାର କରି:
$$ \frac{dy}{dx}(x + 2y) = -2x - y $$
ଶେଷରେ, $\frac{dy}{dx}$ ପାଇଁ ସମାଧାନ କରି:
$$ \frac{dy}{dx} = \frac{-2x - y}{x + 2y} $$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   ଅସ୍ପଷ୍ଟ ଅବକଳନ ସେତେବେଳେ ବ୍ୟବହୃତ ହୁଏ ଯେତେବେଳେ $x$ ଏବଂ $y$ ମଧ୍ୟରେ ସମ୍ପର୍କ ଏପରି ଏକ ଆକାରରେ ଦିଆଯାଇଥାଏ ଯାହା $y$ ପାଇଁ ସମାଧାନ ହୋଇନଥାଏ।
*   ଆପଣ $y$ କୁ $x$ ର ଏକ ଫଳନ ଭାବରେ ବିଚାର କରି, ସମ୍ପୂର୍ଣ୍ଣ ସମ୍ପର୍କକୁ ସିଧାସଳଖ $x$ ସାପେକ୍ଷରେ ଅବକଳନ କରନ୍ତି।
*   ଶୃଙ୍ଖଳା ନିୟମ ଯୋଗୁଁ $y$ ଥିବା ଯେକୌଣସି ପଦର ଅବକଳଜ $\frac{dy}{dx}$ ଦ୍ୱାରା ଗୁଣିତ ହୁଏ।
*   ଏକ ଧ୍ରୁବକର ଅବକଳଜ ଶୂନ୍ୟ ଅଟେ।
*   $x$ ଏବଂ $y$ ର ଗୁଣଫଳକୁ ଅବକଳନ କରିବା ସମୟରେ, ଆପଣଙ୍କୁ ଗୁଣନ ନିୟମ ବ୍ୟବହାର କରିବାକୁ ପଡ଼ିବ, ମନେ ରଖିବାକୁ ହେବ ଯେ $y$ ର ଅବକଳଜ ହେଉଛି $\frac{dy}{dx}$।