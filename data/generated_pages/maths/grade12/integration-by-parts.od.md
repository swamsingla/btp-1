---
{
  "concept": "Integration by Parts",
  "slug": "integration-by-parts",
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
    "completion_tokens": 1723,
    "prompt_tokens": 1927,
    "total_tokens": 3650,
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
  "generated_at": "2026-10-19T18:46:59",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_046",
      "chapter": "chapter1",
      "section": "7.6 Integration by Parts"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_002",
      "chapter": "chapter1",
      "section": "7.1 Introduction"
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
    "words": 790,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "28/28",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 14/16 declared terms are not bracketed with their English word (['product rule', 'liate rule', 'algebraic function', 'trigonometric function'])"
    ]
  },
  "terms": [
    "integration by parts",
    "product rule",
    "liate rule",
    "algebraic function",
    "trigonometric function",
    "exponential function",
    "logarithmic function",
    "inverse trigonometric function",
    "arbitrary constant",
    "anti-derivative",
    "indefinite integral",
    "differential coefficient",
    "primitive",
    "constant of integration",
    "integrand",
    "variable of integration"
  ]
}
---

# ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି

ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ହେଉଛି ଏକ ଶକ୍ତିଶାଳୀ କୌଶଳ ଯାହା $\int f(x) g(x) \, dx$ ଆକାରର ସମାକଳନର ମୂଲ୍ୟ ନିର୍ଣ୍ଣୟ କରିବା ପାଇଁ ବ୍ୟବହୃତ ହୁଏ, ଯେଉଁଠାରେ $f$ ଏବଂ $g$ ହେଉଛନ୍ତି $x$ ର ଫଳନ। ଏହି ପଦ୍ଧତି ବିଶେଷ ଭାବରେ ସେତେବେଳେ ଉପଯୋଗୀ ହୁଏ ଯେତେବେଳେ ସମାକଳ୍ୟ ଦୁଇଟି ଫଳନର ଗୁଣଫଳ ହୋଇଥାଏ ଏବଂ ସିଧାସଳଖ ସମାକଳନ କରିବା ସହଜ ନଥାଏ। ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତିର ମୂଳ ସୂତ୍ରଟି ଅବକଳନର ଗୁଣଫଳ ନିୟମରୁ ଉତ୍ପନ୍ନ ହୋଇଛି।

## ସୂତ୍ରର ଉତ୍ପତ୍ତି

ସୂତ୍ରଟି କିପରି କାମ କରେ ତାହା ବୁଝିବା ପାଇଁ, ଗୋଟିଏ ଚଳରାଶି $x$ ର ଦୁଇଟି ଅବକଳନୀୟ ଫଳନ, $u$ ଏବଂ $v$ କୁ ବିଚାର କରନ୍ତୁ। ଅବକଳନର ଗୁଣଫଳ ନିୟମ ଅନୁଯାୟୀ, ସେମାନଙ୍କର ଗୁଣଫଳର ଅବକଳଜ ହେଉଛି $\frac{d}{dx} (u v) = u \frac{d v}{d x} + v \frac{d u}{d x}$। ଉଭୟ ପାର୍ଶ୍ୱକୁ $x$ ସାପେକ୍ଷରେ ସମାକଳନ କଲେ, ଆମେ ପାଇବା $u v = \int u \frac{d v}{d x} d x + \int v \frac{d u}{d x} d x$। ଏହି ସମୀକରଣକୁ ପୁନର୍ବିନ୍ୟାସ କଲେ ଆମକୁ ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତିର ମୂଳ ସୂତ୍ର ମିଳିଥାଏ: $\int u \frac{d v}{d x} d x = u v - \int v \frac{d u}{d x} d x$।

ଏହାକୁ ଅଧିକ ସଂକ୍ଷେପରେ $\int u \, dv = u v - \int v \, du$ ଭାବରେ ଲେଖାଯାଇପାରିବ। ଏହି ସଙ୍କେତରେ, $u$ ହେଉଛି ପ୍ରଥମ ଫଳନ ଏବଂ $\frac{d v}{d x} = g(x)$ ହେଉଛି ଦ୍ୱିତୀୟ ଫଳନ। ଆମେ ଏହି ନିୟମକୁ $f(x)$ ଏବଂ $g(x)$ ମାଧ୍ୟମରେ ମଧ୍ୟ ପ୍ରକାଶ କରିପାରିବା। ଯଦି $u = f(x)$ ଏବଂ $\frac{d v}{d x} = g(x)$ ହୁଏ, ତେବେ $\frac{d u}{d x} = f'(x)$ ଏବଂ $v = \int g(x) d x$ ହେବ। ଏଗୁଡ଼ିକୁ ସୂତ୍ରରେ ପକାଇଲେ, ଆମେ ଦୁଇଟି ଫଳନର ଗୁଣଫଳର ସମାକଳନକୁ ପ୍ରଥମ ଫଳନ ଏବଂ ଦ୍ୱିତୀୟ ଫଳନର ସମାକଳନର ଗୁଣଫଳରୁ, ପ୍ରଥମ ଫଳନର ଅବକଳଜ ଏବଂ ଦ୍ୱିତୀୟ ଫଳନର ସମାକଳନର ଗୁଣଫଳର ସମାକଳନକୁ ବିୟୋଗ କରି ଭାବରେ ପାଇବା।

## LIATE ନିୟମ

ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ପ୍ରୟୋଗ କରିବାର ଏକ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଦିଗ ହେଉଛି କେଉଁ ଫଳନକୁ $u$ ଭାବରେ ନିଆଯିବ ତାହା ବାଛିବା। ଏକ ସାଧାରଣ ମାର୍ଗଦର୍ଶିକା ହେଉଛି LIATE ନିୟମ, ଯାହାର କ୍ରମ ହେଉଛି: ଲଗାରିଦମିକ୍, ବିପରୀତ ତ୍ରିକୋଣମିତିକ, ବୀଜଗାଣିତିକ, ତ୍ରିକୋଣମିତିକ ଏବଂ ସୂଚକୀୟ ଫଳନ। ଏହି ନିୟମ ସୂଚାଏ ଯେ ପ୍ରଥମ ଫଳନ, $u$, ସେହି ବର୍ଗରୁ ବଛାଯିବା ଉଚିତ୍ ଯାହା ସଂକ୍ଷିପ୍ତ ନାମରେ ପ୍ରଥମେ ଆସିଥାଏ।

ଏହାର ଅର୍ଥ ହେଉଛି ଯଦି ଏକ ସମାକଳ୍ୟରେ ଏକ ବିପରୀତ ତ୍ରିକୋଣମିତିକ କିମ୍ବା ଲଗାରିଦମିକ୍ ଫଳନ ଥାଏ, ତେବେ ଏହାକୁ ପ୍ରଥମ ଫଳନ $u$ ଭାବରେ ବଛାଯିବା ଉଚିତ୍। ଅନ୍ୟପକ୍ଷରେ, ଯଦି ସମାକଳ୍ୟରେ ଏକ ବହୁପଦୀ ଥାଏ, ତେବେ ଏହାକୁ ସାଧାରଣତଃ ପ୍ରଥମ ଫଳନ ଭାବରେ ବଛାଯାଏ। ଉଦାହରଣ ସ୍ୱରୂପ, ଯଦି ସମାକଳ୍ୟ $x \cos x$ ହୁଏ, ତେବେ ଆମେ $u = x$ ବାଛୁ କାରଣ ଏହା ଏକ ବୀଜଗାଣିତିକ ଫଳନ, ଏବଂ $dv = \cos x \, dx$ କାରଣ ଏହା ଏକ ତ୍ରିକୋଣମିତିକ ଫଳନ।

## ସ୍ୱତନ୍ତ୍ର କ୍ଷେତ୍ର: $\int e^{x}[f(x) + f'(x)]dx$

ଏକ ଫଳନ ଏବଂ ଏହାର ଅବକଳଜର ସମଷ୍ଟି ସହିତ ଗୁଣିତ ହୋଇଥିବା ସୂଚକୀୟ ଫଳନ $e^x$ ଥିବା ସମାକଳନଗୁଡ଼ିକ ପାଇଁ ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତିର ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଏବଂ ଅତ୍ୟନ୍ତ ଉପଯୋଗୀ ରୂପ ରହିଛି। ଯଦି ଆମ ପାଖରେ $\int e^{x}[f(x) + f'(x)]dx$ ଆକାରର ଏକ ସମାକଳନ ଥାଏ, ତେବେ ଆମେ ସାଧାରଣ ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ସୂତ୍ରକୁ ଦୁଇଥର ପ୍ରୟୋଗ ନକରି ଏହାକୁ ସିଧାସଳଖ ସମାଧାନ କରିପାରିବା।

ଏହା କାହିଁକି କାମ କରେ ତାହା ଦେଖିବା ପାଇଁ, ଧରିନିଅନ୍ତୁ $I = \int e^{x}[f(x) + f'(x)]dx$। ଏହାକୁ ଦୁଇଟି ସମାକଳନରେ ବିଭକ୍ତ କରାଯାଇପାରିବ: $I = \int e^{x} f(x) d x + \int e^{x} f'(x) d x$। ପ୍ରଥମ ସମାକଳନରେ ସାଧାରଣ ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ସୂତ୍ର ପ୍ରୟୋଗ କଲେ, ଯେଉଁଠାରେ $u = f(x)$ ଏବଂ $dv = e^x \, dx$, ଆମେ ପାଇବା $\int e^{x} f(x) d x = f(x)e^x - \int f'(x)e^xdx$। ଏହାକୁ ପୁଣି $I$ ର ସମୀକରଣରେ ପକାଇଲେ, ବାକି ଥିବା ଦୁଇଟି ସମାକଳନ ପରସ୍ପରକୁ କାଟିଦିଅନ୍ତି, ଏବଂ ଶେଷରେ $I = e^x f(x) + C$ ରହିଯାଏ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ $\int \log x \, dx$ ର ସମାକଳନ ବାହାର କରିବା। ଆମେ ସିଧାସଳଖ ଏପରି ଏକ ଫଳନ ଅନୁମାନ କରିପାରିବା ନାହିଁ ଯାହାର ଅବକଳଜ ହେଉଛି $\log x$, ତେଣୁ ଆମକୁ ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ବ୍ୟବହାର କରିବାକୁ ପଡିବ। LIATE ନିୟମ ଅନୁଯାୟୀ, ଲଗାରିଦମିକ୍ ଫଳନ $\log x$ କୁ ପ୍ରଥମ ଫଳନ $u$ ଭାବରେ ଏବଂ ଧ୍ରୁବକ ଫଳନ $1$ କୁ ଦ୍ୱିତୀୟ ଫଳନ ଭାବରେ ବଛାଯିବା ଉଚିତ୍।

ଦ୍ୱିତୀୟ ଫଳନ $1$ ର ସମାକଳନ କେବଳ $x$ ଅଟେ। ସୂତ୍ର ପ୍ରୟୋଗ କଲେ, ଆମେ ପାଇବା $\int (\log x \cdot 1) \, dx = \log x \int 1 \, dx - \int \left[ \frac{d}{d x} (\log x) \int 1 \, dx \right] d x$। ଏହା ସରଳୀକୃତ ହୋଇ $(\log x) \cdot x - \int \frac{1}{x} x \, dx$ ହୁଏ। ବାକି ଥିବା ସମାକଳନର ମୂଲ୍ୟ ବାହାର କଲେ $x \log x - \int 1 \, dx = x \log x - x + C$ ମିଳେ।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

- ସମାକଳନ ଖଣ୍ଡନ ପଦ୍ଧତି ଫଳନଗୁଡ଼ିକର ଗୁଣଫଳର ସମାକଳନ ପାଇଁ ବ୍ୟବହୃତ ହୁଏ, ବିଶେଷକରି ଯେତେବେଳେ $\int u \, dv = uv - \int v \, du$।
- LIATE ନିୟମ ପ୍ରଥମ ଫଳନ $u$ ନିର୍ଦ୍ଧାରଣ କରିବାରେ ସାହାଯ୍ୟ କରେ: ପ୍ରଥମେ ଲଗାରିଦମିକ୍, ତା'ପରେ ବିପରୀତ ତ୍ରିକୋଣମିତିକ, ତା'ପରେ ବୀଜଗାଣିତିକ, ତା'ପରେ ତ୍ରିକୋଣମିତିକ, ତା'ପରେ ସୂଚକୀୟ ଫଳନ ବାଛନ୍ତୁ।
- ସୂତ୍ରରେ, ଦ୍ୱିତୀୟ ଫଳନର ସମାକଳନ ଏକ ଧ୍ରୁବକ ଯୋଗ ନକରି ବାହାର କରାଯାଏ, କାରଣ ଏହା ଚୂଡ଼ାନ୍ତ ଫଳାଫଳ ପାଇଁ ଅନାବଶ୍ୟକ ଅଟେ।
- ସ୍ୱତନ୍ତ୍ର କ୍ଷେତ୍ର $\int e^{x}[f(x) + f'(x)]dx$ ସିଧାସଳଖ $e^x f(x) + C$ ରେ ପରିଣତ ହୁଏ।
- ସ୍ୱେଚ୍ଛାକୃତ ଧ୍ରୁବକ $C$ ଏକ ପ୍ରଦତ୍ତ ଫଳନର ସମସ୍ତ ସମ୍ଭାବ୍ୟ ପ୍ରତିସମାକଳର ପରିବାରକୁ ପ୍ରତିନିଧିତ୍ୱ କରେ।