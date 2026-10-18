---
{
  "concept": "Modulus and Argument of a Complex Number",
  "slug": "modulus-and-argument",
  "grade": 11,
  "language": "od",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1122,
    "prompt_tokens": 1433,
    "total_tokens": 2555,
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
  "generated_at": "2026-10-18T19:56:15",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter4_010",
      "chapter": "chapter4",
      "section": "4.4 The Modulus and the Conjugate of a Complex Number"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_018",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter4_005",
      "chapter": "chapter4",
      "section": "4.3 Algebra of Complex Numbers"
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
    "words": 477,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 6/13 declared terms are not bracketed with their English word (['complex number', 'standard equation', 'minor axis', 'eccentricity'])"
    ]
  },
  "terms": [
    "modulus",
    "argument",
    "complex number",
    "conjugate",
    "multiplicative inverse",
    "polar form",
    "ellipse",
    "standard equation",
    "major axis",
    "minor axis",
    "eccentricity",
    "focus",
    "vertex"
  ]
}
---

# ଏକ ଜଟିଳ ସଂଖ୍ୟାର ମଡ୍ୟୁଲସ୍ ଏବଂ କୋଣାଙ୍କ

ଜଟିଳ ସଂଖ୍ୟା (complex numbers) ଗଣିତରେ ଏକ ଶକ୍ତିଶାଳୀ ଉପକରଣ, ଯାହା ଆମକୁ ଉଭୟ ମାତ୍ରା ଏବଂ ଦିଗ ଥିବା ପରିମାଣଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରିବାକୁ ଅନୁମତି ଦିଏ। ଯେତେବେଳେ କି ସାଧାରଣ ଗଣିତ ସରଳ ବାସ୍ତବ ସଂଖ୍ୟା (real numbers) ସହିତ କାମ କରେ, ଜଟିଳ ସଂଖ୍ୟା ସମସ୍ୟା ସମାଧାନରେ ଏକ ନୂତନ ଦିଗ ଆଣିଥାଏ। ଉଚ୍ଚ-ସ୍ତରୀୟ ଗଣିତ ଏବଂ ଯନ୍ତ୍ରବିଜ୍ଞାନ ପ୍ରୟୋଗ ପାଇଁ ଏହି ସଂଖ୍ୟାଗୁଡ଼ିକର ଆକାର ଏବଂ ଦିଗ ବୁଝିବା ଅତ୍ୟନ୍ତ ଜରୁରୀ।

## ମଡ୍ୟୁଲସ୍

ଏକ ଜଟିଳ ସଂଖ୍ୟାର ମଡ୍ୟୁଲସ୍ (modulus) ଏହାର ମାତ୍ରା କିମ୍ବା ପରମ ମୂଲ୍ୟକୁ ଦର୍ଶାଏ। ଯଦି ଆମ ପାଖରେ ଏକ ଜଟିଳ ସଂଖ୍ୟା $z = a + ib$ ଥାଏ, ତେବେ ମଡ୍ୟୁଲସ୍, ଯାହାକୁ $|z|$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ, ତାହାକୁ ଅଣ-ଋଣାତ୍ମକ ବାସ୍ତବ ସଂଖ୍ୟା $\sqrt{a^2 + b^2}$ ଭାବରେ ବ୍ୟାଖ୍ୟା କରାଯାଏ, ଅର୍ଥାତ୍ $|z| = \sqrt{a^2 + b^2}$। ଏହା ପାଇଥାଗୋରାସ୍ ଉପପାଦ୍ୟରୁ ଉତ୍ପନ୍ନ ହୋଇଛି, ଯେଉଁଥିରେ ବାସ୍ତବ ଅଂଶ $a$ କୁ ଭୂମି ଏବଂ କାଳ୍ପନିକ ଅଂଶ $b$ କୁ ଉଚ୍ଚତା ଭାବରେ ନିଆଯାଏ।

ଉଦାହରଣ ସ୍ୱରୂପ, ଯଦି ଆମେ ଜଟିଳ ସଂଖ୍ୟା $3 + i$ ନେଉ, ତେବେ ଏହାର ମଡ୍ୟୁଲସ୍ $\left| 3 + i \right| = \sqrt{3^2 + 1^2} = \sqrt{10}$ ଭାବରେ ହିସାବ କରାଯାଏ। ସେହିପରି, $2 - 5i$ ପାଇଁ, ମଡ୍ୟୁଲସ୍ ହେଉଛି $\left| 2 - 5i \right| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$।

## କୋଣାଙ୍କ

ଏକ ଜଟିଳ ସଂଖ୍ୟାର କୋଣାଙ୍କ (argument), ଯାହାକୁ $\arg(z)$ ଭାବରେ ସୂଚିତ କରାଯାଏ, ତାହା ହେଉଛି ମୂଳବିନ୍ଦୁରୁ ବିନ୍ଦୁ $(a, b)$ ପର୍ଯ୍ୟନ୍ତ ରେଖା ଧନାତ୍ମକ ବାସ୍ତବ ଅକ୍ଷ ସହିତ କରୁଥିବା କୋଣ। ସାଧାରଣତଃ $\theta$ ର ମୂଲ୍ୟ $\tan\theta = \frac{b}{a}$ ଏବଂ ବିନ୍ଦୁ କେଉଁ ଚତୁର୍ଥାଂଶରେ ଅଛି ତାହା ଦ୍ୱାରା ନିର୍ଣ୍ଣୟ ହୁଏ।

ଏହା ଧ୍ୟାନ ଦେବା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଯେ କୋଣାଙ୍କ ଜଟିଳ ସଂଖ୍ୟାଟି କେଉଁ ଚତୁର୍ଥାଂଶ (quadrant) ରେ ଅଛି ତାହା ଉପରେ ନିର୍ଭର କରେ। $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$ (ଏକ ସୂକ୍ଷ୍ମକୋଣ) ଧରିଲେ:
- ପ୍ରଥମ ଚତୁର୍ଥାଂଶ ($a > 0, b > 0$): $\arg(z) = \alpha$
- ଦ୍ୱିତୀୟ ଚତୁର୍ଥାଂଶ ($a < 0, b > 0$): $\arg(z) = \pi - \alpha$
- ତୃତୀୟ ଚତୁର୍ଥାଂଶ ($a < 0, b < 0$): $\arg(z) = -(\pi - \alpha)$
- ଚତୁର୍ଥ ଚତୁର୍ଥାଂଶ ($a > 0, b < 0$): $\arg(z) = -\alpha$

ଏଠାରେ $-\pi < \theta \leq \pi$ ଅନ୍ତରାଳରେ ଥିବା ମୂଲ୍ୟକୁ ମୁଖ୍ୟ କୋଣାଙ୍କ (principal argument) କୁହାଯାଏ। ଉଦାହରଣ ସ୍ୱରୂପ, $-1 + i$ ଦ୍ୱିତୀୟ ଚତୁର୍ଥାଂଶରେ ଅଛି, $\alpha = \frac{\pi}{4}$, ତେଣୁ ଏହାର ମୁଖ୍ୟ କୋଣାଙ୍କ $\frac{3\pi}{4}$। $\tan^{-1}(b/a)$ ସିଧାସଳଖ ବ୍ୟବହାର କଲେ ଏଠାରେ ଭୁଲ ଉତ୍ତର $-\frac{\pi}{4}$ ମିଳିବ।

## ପୋଲାର ରୂପ

ଜଟିଳ ସଂଖ୍ୟାଗୁଡ଼ିକୁ ପୋଲାର ରୂପ (polar form) ରେ ପ୍ରକାଶ କରାଯାଇପାରିବ, ଯାହା ଗୁଣନ ଏବଂ ହରଣ ପାଇଁ ଅତ୍ୟନ୍ତ ଉପଯୋଗୀ। ପୋଲାର ରୂପରେ, ଏକ ଜଟିଳ ସଂଖ୍ୟାକୁ $z = r(\cos \theta + i \sin \theta)$ ଭାବରେ ଲେଖାଯାଏ, ଯେଉଁଠାରେ $r$ ହେଉଛି ମଡ୍ୟୁଲସ୍ ଏବଂ $\theta$ ହେଉଛି କୋଣାଙ୍କ।

ଏହି ଉପସ୍ଥାପନା ଅନେକ ଜଟିଳ ଗଣନାକୁ ସରଳ କରିଥାଏ। ଉଦାହରଣ ସ୍ୱରୂପ, ପୋଲାର ରୂପରେ ଦୁଇଟି ଜଟିଳ ସଂଖ୍ୟାକୁ ଗୁଣନ କରିବାରେ ସେମାନଙ୍କର ମଡ୍ୟୁଲସ୍ ଗୁଣିବା ଏବଂ ସେମାନଙ୍କର କୋଣାଙ୍କ ଯୋଗ କରିବା ଅନ୍ତର୍ଭୁକ୍ତ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ ଜଟିଳ ସଂଖ୍ୟା $2 - 3i$ ର ମଡ୍ୟୁଲସ୍ ଏବଂ କୋଣାଙ୍କ ବାହାର କରିବା।

ପ୍ରଥମେ, ଆମେ ମଡ୍ୟୁଲସ୍ ହିସାବ କରୁ:
$|2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$।

ତା'ପରେ, ଆମେ କୋଣାଙ୍କ ବାହାର କରୁ:
$\arg(2 - 3i) = \tan^{-1}(-3/2)$।

ଯେହେତୁ ଜଟିଳ ସଂଖ୍ୟାଟି ଚତୁର୍ଥ ଚତୁର୍ଥାଂଶରେ ଅଛି (ଧନାତ୍ମକ ବାସ୍ତବ ଅଂଶ, ଋଣାତ୍ମକ କାଳ୍ପନିକ ଅଂଶ), ମୁଖ୍ୟ କୋଣାଙ୍କ ହେଉଛି $-\tan^{-1}(3/2)$; ଏହାକୁ $2\pi - \tan^{-1}(3/2)$ ଭାବରେ ମଧ୍ୟ ଲେଖାଯାଇପାରେ।

## ସଂଯୁଗ୍ମୀ ଓ ବିପରୀତ

$z = a + ib$ ର ସଂଯୁଗ୍ମୀ $\bar{z} = a - ib$ ଏବଂ $z\bar{z} = a^2 + b^2 = |z|^2$। ତେଣୁ ଶୂନ ନଥିବା $z$ ପାଇଁ ଗୁଣନାତ୍ମକ ବିପରୀତ $z^{-1} = \frac{\bar{z}}{|z|^2}$। ଉଦାହରଣ ସ୍ୱରୂପ, $z = 3 + 4i$ ପାଇଁ $|z|^2 = 25$, ତେଣୁ $z^{-1} = \frac{3 - 4i}{25}$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ଏକ ଜଟିଳ ସଂଖ୍ୟା $z = a + ib$ ର ମଡ୍ୟୁଲସ୍ ହେଉଛି $|z| = \sqrt{a^2 + b^2}$।
* $z$ ର କୋଣାଙ୍କ $\theta$ ପାଇଁ $\tan\theta = \frac{b}{a}$, କିନ୍ତୁ ଚତୁର୍ଥାଂଶ ଅନୁସାରେ ମୂଲ୍ୟ ସଜାଡ଼ିବାକୁ ହୁଏ; ମୁଖ୍ୟ କୋଣାଙ୍କ $-\pi < \theta \leq \pi$ ମଧ୍ୟରେ ଥାଏ।
* $z$ ର ସଂଯୁଗ୍ମୀ (conjugate), ଯାହାକୁ $\bar{z}$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ, ତାହା ହେଉଛି $a - ib$।
* ଏକ ଶୂନ ନଥିବା ଜଟିଳ ସଂଖ୍ୟା $z$ ର ଗୁଣନାତ୍ମକ ବିପରୀତ (multiplicative inverse) ହେଉଛି $z^{-1} = \frac{\bar{z}}{|z|^2}$।