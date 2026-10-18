---
{
  "concept": "Slope of a Line",
  "slug": "slope-of-a-line",
  "grade": 11,
  "language": "od",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2303,
    "prompt_tokens": 2448,
    "total_tokens": 4751,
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
  "generated_at": "2026-10-18T21:27:54",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter9_008",
      "chapter": "chapter9",
      "section": "9.2 Slope of a Line"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter9_021",
      "chapter": "chapter9",
      "section": "9.4 Distance of a Point From a Line"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter9_022",
      "chapter": "chapter9",
      "section": "9.4.1 Distance between two"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1000,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 7,
    "ok": true,
    "tags_vs_english": "0/0",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 4/9 declared terms are not bracketed with their English word (['angle', 'x-axis', 'y-axis', 'tangent'])"
    ]
  },
  "terms": [
    "slope",
    "gradient",
    "inclination",
    "angle",
    "x-axis",
    "y-axis",
    "tangent",
    "non-vertical line",
    "coordinate plane"
  ]
}
---

# ରେଖାର ଢାଲ୍

କଳ୍ପନା କରନ୍ତୁ ଆପଣ ଏକ ପାହାଡ଼ ତଳେ ଛିଡ଼ା ହୋଇଛନ୍ତି। ଆଗକୁ ଚାଲିଲେ ଆପଣଙ୍କ ଉଚ୍ଚତା କେତେ ଶୀଘ୍ର ବଦଳେ, ତାହା ପାହାଡ଼ର ଖାଡ଼ାପଣ (steepness) କହେ। ସ୍ଥାନାଙ୍କ ଜ୍ୟାମିତିରେ ଏହି ଧାରଣାକୁ ରେଖାର ଢାଲ୍ (slope) କହନ୍ତି। ସ୍ଥାନାଙ୍କ ସମତଳରେ ଏକ ରେଖା ଉପରକୁ ଉଠୁଛି ନା ତଳକୁ ଓହ୍ଲାଉଛି, ଏବଂ କେତେ ଖାଡ଼ା, ତାହା ଢାଲ୍ ଜଣାଏ। ଦୁଇ ରେଖା ସମାନ୍ତର କି ଲମ୍ବ, କିମ୍ବା କେଉଁ କୋଣରେ କାଟନ୍ତି, ତାହା ବୁଝିବାକୁ ଢାଲ୍ ଦରକାର।

## ରେଖାର ଢାଲ୍ କୋଣ

ଢାଲ୍ ବୁଝିବା ପୂର୍ବରୁ ରେଖାର ଢାଲ୍ କୋଣ (inclination) ଦେଖିବା। ସମତଳରେ ଏକ ରେଖା $l$ ଟାଣିଲେ ଏହା $x$-ଅକ୍ଷ ସହ ଦୁଇଟି କୋଣ କରେ, ଯାହା ପରସ୍ପରର ସମ୍ପୂରକ। $x$-ଅକ୍ଷର ଧନାତ୍ମକ ଦିଗରୁ ଘଣ୍ଟା କଣ୍ଟାର ବିପରୀତ ଦିଗରେ ରେଖା $l$ ପର୍ଯ୍ୟନ୍ତ ମପାଯାଉଥିବା କୋଣକୁ $\theta$ ନିଅନ୍ତୁ; ଏହାକୁ ରେଖାର ଢାଲ୍ କୋଣ କହନ୍ତି। ସ୍ପଷ୍ଟତଃ $0^{\circ} \leq \theta \leq 180^{\circ}$।

$x$-ଅକ୍ଷ ସହ ସମାନ୍ତର କିମ୍ବା ଏକାକାର ରେଖାର ଢାଲ୍ କୋଣ $0^{\circ}$। $y$-ଅକ୍ଷ ସହ ସମାନ୍ତର କିମ୍ବା ଏକାକାର ଖାଡ଼ା ରେଖାର ଢାଲ୍ କୋଣ $90^{\circ}$।

## ଢାଲ୍‌ର ସଂଜ୍ଞା

ରେଖା $l$ ର ଢାଲ୍ କୋଣ $\theta$ ହେଲେ $\tan \theta$ କୁ ରେଖାର ଢାଲ୍ ବା ଗ୍ରେଡିଏଣ୍ଟ୍ କହନ୍ତି। ଢାଲ୍‌କୁ $m$ ଲେଖାଯାଏ: $\theta \neq 90^{\circ}$ ହେଲେ $m = \tan \theta$।

$x$-ଅକ୍ଷର ଢାଲ୍ ଶୂନ। ଢାଲ୍ କୋଣ $90^{\circ}$ ଥିବା ରେଖାମାନଙ୍କର, $y$-ଅକ୍ଷ ସମେତ, ଢାଲ୍ ସଂଜ୍ଞାତ ନୁହେଁ।

## ଦୁଇ ବିନ୍ଦୁରୁ ଢାଲ୍

ରେଖା ଉପରେ ଦୁଇଟି ବିନ୍ଦୁ ଜଣାଥିଲେ ରେଖା ସମ୍ପୂର୍ଣ୍ଣ ନିର୍ଣ୍ଣୟ ହୁଏ। ତେଣୁ ସେହି ଦୁଇ ବିନ୍ଦୁର ସ୍ଥାନାଙ୍କରୁ ଢାଲ୍ ବାହାର କରିବା।

ଢାଲ୍ କୋଣ $\theta$ ଥିବା ଏକ ଅଣ-ଖାଡ଼ା ରେଖା $l$ ଉପରେ $P(x_{1}, y_{1})$ ଓ $Q(x_{2}, y_{2})$ ନିଅନ୍ତୁ। ରେଖା ଖାଡ଼ା ନୁହେଁ, ତେଣୁ $x_{1} \neq x_{2}$। $M$ କୁ $(x_{2}, y_{1})$ ନିଅନ୍ତୁ; ତେବେ $PM$ ଭୂସମାନ୍ତର ଓ $MQ$ ଖାଡ଼ା।

କ୍ଷେତ୍ର I: $\theta$ ସୂକ୍ଷ୍ମକୋଣ ହେଲେ $\angle MPQ = \theta$, $PM = x_{2} - x_{1}$, $MQ = y_{2} - y_{1}$, ତେଣୁ $m = \tan \theta = \frac{MQ}{PM} = \frac{y_{2} - y_{1}}{x_{2} - x_{1}}$।

କ୍ଷେତ୍ର II: $\theta$ ସ୍ଥୂଳକୋଣ ହେଲେ $\angle MPQ = 180^{\circ} - \theta$, $PM = x_{1} - x_{2}$, $MQ = y_{2} - y_{1}$। ତେଣୁ
$$ m = \tan \theta = -\tan \angle MPQ = -\frac{y_{2} - y_{1}}{x_{1} - x_{2}} = \frac{y_{2} - y_{1}}{x_{2} - x_{1}} $$

ଦୁଇ କ୍ଷେତ୍ରରେ $(x_{1}, y_{1})$ ଓ $(x_{2}, y_{2})$ ଦେଇ ଯାଉଥିବା ରେଖାର ଢାଲ୍
$$ m = \frac{y_{2} - y_{1}}{x_{2} - x_{1}} $$

## ସମାନ୍ତର ଓ ଲମ୍ବ ରେଖା

ଅଣ-ଖାଡ଼ା ରେଖା $l_{1}$, $l_{2}$ ର ଢାଲ୍ ଯଥାକ୍ରମେ $m_{1}$, $m_{2}$ ହେଉ।

ଦୁଇ ରେଖା ସମାନ୍ତର ହେବେ ଯଦି ଓ କେବଳ ଯଦି ସେମାନଙ୍କର ଢାଲ୍ ସମାନ:
$$ m_{1} = m_{2} $$

ଦୁଇ ରେଖା ପରସ୍ପର ଲମ୍ବ ହେବେ ଯଦି ଓ କେବଳ ଯଦି ଢାଲ୍ ଦୁଇଟି ପରସ୍ପରର ଋଣାତ୍ମକ ପ୍ରତିଲୋମ:
$$ m_{2} = -\frac{1}{m_{1}}, \quad \text{ଅର୍ଥାତ୍} \quad m_{1} m_{2} = -1 $$

## ଦୁଇ ରେଖା ମଧ୍ୟରେ କୋଣ

$L_{1}$, $L_{2}$ ଅଣ-ଖାଡ଼ା ରେଖା, ଢାଲ୍ $m_{1}$, $m_{2}$ ଓ ଢାଲ୍ କୋଣ $\alpha_{1}$, $\alpha_{2}$ ହେଉ। ତେବେ $m_{1} = \tan \alpha_{1}$, $m_{2} = \tan \alpha_{2}$। ରେଖା ଦୁଇଟି ମଧ୍ୟରେ ସୂକ୍ଷ୍ମକୋଣ $\theta$ ହେଲେ
$$ \tan \theta = \left| \frac{m_{2} - m_{1}}{1 + m_{1} m_{2}} \right|, \quad 1 + m_{1} m_{2} \neq 0 $$
ସ୍ଥୂଳକୋଣ $\phi = 180^{\circ} - \theta$ ଦ୍ୱାରା ମିଳେ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

$(-2, 6)$ ଓ $(4, 8)$ ଦେଇ ଯାଉଥିବା ରେଖା, $(8, 12)$ ଓ $(x, 24)$ ଦେଇ ଯାଉଥିବା ରେଖାକୁ ଲମ୍ବ ହେଲେ $x$ ର ମୂଲ୍ୟ ବାହାର କରନ୍ତୁ।

ପ୍ରଥମ ରେଖାର ଢାଲ୍: $m_{1} = \frac{8 - 6}{4 - (-2)} = \frac{2}{6} = \frac{1}{3}$।

ଦ୍ୱିତୀୟ ରେଖାର ଢାଲ୍: $m_{2} = \frac{24 - 12}{x - 8} = \frac{12}{x - 8}$।

ରେଖା ଲମ୍ବ ହେତୁ $m_{1} m_{2} = -1$:
$$ \frac{1}{3} \times \frac{12}{x - 8} = -1, \quad \frac{4}{x - 8} = -1, \quad x - 8 = -4, \quad x = 4 $$

ଯାଞ୍ଚ: $x = 4$ ହେଲେ $m_{2} = \frac{12}{4 - 8} = -3$ ଏବଂ $\frac{1}{3} \times (-3) = -1$। ତେଣୁ $x = 4$।

ଆଉ ଏକ ଉଦାହରଣ: ଢାଲ୍ $1$ ଓ $\frac{1}{3}$ ଥିବା ଦୁଇ ରେଖା ମଧ୍ୟରେ ସୂକ୍ଷ୍ମକୋଣ $\theta$ ହେଲେ $\tan \theta = \left| \frac{\frac{1}{3} - 1}{1 + \frac{1}{3}} \right| = \left| \frac{-\frac{2}{3}}{\frac{4}{3}} \right| = \frac{1}{2}$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ରେଖାର ଢାଲ୍ କୋଣ $\theta$ ହେଉଛି ଧନାତ୍ମକ $x$-ଅକ୍ଷରୁ ଘଣ୍ଟା କଣ୍ଟାର ବିପରୀତ ଦିଗରେ ମପାଯାଉଥିବା କୋଣ, $0^{\circ} \leq \theta \leq 180^{\circ}$।
* $\theta \neq 90^{\circ}$ ହେଲେ ଢାଲ୍ $m = \tan \theta$।
* $(x_{1}, y_{1})$ ଓ $(x_{2}, y_{2})$ ଦେଇ ଯାଉଥିବା ରେଖାର ଢାଲ୍ $m = \frac{y_{2} - y_{1}}{x_{2} - x_{1}}$।
* ଦୁଇ ଅଣ-ଖାଡ଼ା ରେଖା ସମାନ୍ତର ହେବେ ଯଦି ଓ କେବଳ ଯଦି $m_{1} = m_{2}$।
* ଦୁଇ ଅଣ-ଖାଡ଼ା ରେଖା ଲମ୍ବ ହେବେ ଯଦି ଓ କେବଳ ଯଦି $m_{1} m_{2} = -1$।
* ଢାଲ୍ $m_{1}$, $m_{2}$ ଥିବା ରେଖା ମଧ୍ୟରେ ସୂକ୍ଷ୍ମକୋଣ $\theta$ ପାଇଁ $\tan \theta = \left| \frac{m_{2} - m_{1}}{1 + m_{1} m_{2}} \right|$, $1 + m_{1} m_{2} \neq 0$।
* $x$-ଅକ୍ଷର ଢାଲ୍ ଶୂନ; ଖାଡ଼ା ରେଖାର ଢାଲ୍ ସଂଜ୍ଞାତ ନୁହେଁ।
