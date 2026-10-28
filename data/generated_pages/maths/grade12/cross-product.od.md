---
{
  "concept": "Cross (Vector) Product",
  "slug": "cross-product",
  "grade": 12,
  "language": "od",
  "subject": "maths",
  "area": "Vectors",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2300,
    "prompt_tokens": 2493,
    "total_tokens": 4793,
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
  "generated_at": "2026-10-19T15:23:44",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_042",
      "chapter": "chapter4",
      "section": "10.6.3 Vector (or cross) product of two vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter4_026",
      "chapter": "chapter4",
      "section": "10.6 Product of Two Vectors"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 888,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 6/6 declared terms are not bracketed with their English word (['cross product', 'vector product', 'right-handed coordinate system', 'unit vector'])"
    ]
  },
  "terms": [
    "cross product",
    "vector product",
    "right-handed coordinate system",
    "unit vector",
    "magnitude",
    "determinant"
  ]
}
---

# ସଦିଶ ଗୁଣଫଳ

ସଦିଶ ଗୁଣଫଳ (କ୍ରସ୍ ଗୁଣଫଳ) ହେଉଛି ତ୍ରି-ମାତ୍ରିକ ସ୍ଥାନରେ ଦୁଇଟି ସଦିଶକୁ ଗୁଣନ କରିବାର ଏକ ଉପାୟ। ବିନ୍ଦୁ ଗୁଣଫଳ ଏକ ଅଦିଶ ଫଳାଫଳ ଦିଏ, କିନ୍ତୁ ସଦିଶ ଗୁଣଫଳ ଏକ ନୂତନ ସଦିଶ ଦେଇଥାଏ। ଏହି ସଦିଶଟି ଦୁଇଟି ମୂଳ ସଦିଶ ଦ୍ୱାରା ଗଠିତ ସମତଳ ପ୍ରତି ଲମ୍ବ ଅଟେ। ବଳ ଆଘୂର୍ଣ୍ଣ, କୋଣୀୟ ବେଗମାନ ଏବଂ ସାମାନ୍ତରିକ ଓ ତ୍ରିଭୁଜ ପରି ଜ୍ୟାମିତିକ ଆକାରର କ୍ଷେତ୍ରଫଳ ଗଣନା କରିବା ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ ଏବଂ ଇଞ୍ଜିନିୟରିଂରେ ସଦିଶ ଗୁଣଫଳ ବହୁତ ଉପଯୋଗୀ।

## ଡାହାଣହାତି ଆୟତୀୟ ନିର୍ଦ୍ଦେଶାଙ୍କ ବ୍ୟବସ୍ଥା

ସଦିଶ ଗୁଣଫଳକୁ ବ୍ୟାଖ୍ୟା କରିବା ପୂର୍ବରୁ, ଆମକୁ ଡାହାଣହାତି ଆୟତୀୟ ନିର୍ଦ୍ଦେଶାଙ୍କ ବ୍ୟବସ୍ଥା ବୁଝିବାକୁ ପଡ଼ିବ। ଏହି ବ୍ୟବସ୍ଥାରେ, ଯେତେବେଳେ ଧନାତ୍ମକ $x$-ଅକ୍ଷକୁ ଧନାତ୍ମକ $y$-ଅକ୍ଷ ଆଡ଼କୁ ଘଣ୍ଟା କଣ୍ଟାର ବିପରୀତ ଦିଗରେ ଘୂର୍ଣ୍ଣନ କରାଯାଏ, ଏକ ଡାହାଣହାତି (ମାନକ) ସ୍କ୍ରୁ ଧନାତ୍ମକ $z$-ଅକ୍ଷ ଦିଗରେ ଆଗକୁ ବଢ଼ିବ।

ଆପଣ ନିଜ ଡାହାଣ ହାତ ବ୍ୟବହାର କରି ମଧ୍ୟ ଏହାକୁ ମନେ ରଖିପାରିବେ। ଆପଣଙ୍କ ବୁଢ଼ା ଆଙ୍ଗୁଠିକୁ ଧନାତ୍ମକ $z$-ଅକ୍ଷ ଦିଗରେ ରଖନ୍ତୁ। ଆପଣଙ୍କର ଅନ୍ୟ ଆଙ୍ଗୁଠିଗୁଡ଼ିକୁ ଧନାତ୍ମକ $x$-ଅକ୍ଷରୁ ଧନାତ୍ମକ $y$-ଅକ୍ଷ ଆଡ଼କୁ ବଙ୍କା କରନ୍ତୁ।

## ସଦିଶ ଗୁଣଫଳର ସଂଜ୍ଞା

ଦୁଇଟି ଶୂନ୍ୟେତର ସଦିଶ $\vec{a}$ ଏବଂ $\vec{b}$ ର ସଦିଶ ଗୁଣଫଳକୁ $\vec{a} \times \vec{b}$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ ଏବଂ ଏହାକୁ ନିମ୍ନମତେ ବ୍ୟାଖ୍ୟା କରାଯାଏ:

$$
\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n},
$$

ଯେଉଁଠାରେ:
*   $\theta$ ହେଉଛି $\vec{a}$ ଏବଂ $\vec{b}$ ମଧ୍ୟରେ ଥିବା କୋଣ, ଯେଉଁଠାରେ $0 \leq \theta \leq \pi$।
*   $\hat{n}$ ହେଉଛି ଏକ ଏକକ ସଦିଶ ଯାହା ଉଭୟ $\vec{a}$ ଏବଂ $\vec{b}$ ପ୍ରତି ଲମ୍ବ ଅଟେ।
*   ସଦିଶ $\vec{a}$, $\vec{b}$, ଏବଂ $\hat{n}$ ନିଶ୍ଚିତ ଭାବରେ ଏକ ଡାହାଣହାତି ବ୍ୟବସ୍ଥା ଗଠନ କରିବା ଉଚିତ୍। ଏହାର ଅର୍ଥ ହେଉଛି $\vec{a}$ ରୁ $\vec{b}$ ଆଡ଼କୁ ଘୂର୍ଣ୍ଣିତ ଡାହାଣହାତି ସ୍କ୍ରୁ $\hat{n}$ ଦିଗରେ ଆଗକୁ ବଢ଼େ।

ଯଦି $\vec{a} = \vec{0}$ କିମ୍ବା $\vec{b} = \vec{0}$ ହୁଏ, ତେବେ ଆମେ $\vec{a} \times \vec{b} = \vec{0}$ ଭାବରେ ବ୍ୟାଖ୍ୟା କରୁ।

## ସଦିଶ ଗୁଣଫଳର ଗୁଣଧର୍ମ

ସଦିଶ ଗୁଣଫଳର ଅନେକ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଗୁଣ ରହିଛି।

1.  $\vec{a} \times \vec{b}$ ହେଉଛି ଏକ ସଦିଶ।
2.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ସମାନ୍ତରାଳ (କିମ୍ବା ସଂରେଖୀୟ) ହୁଅନ୍ତି, ତେବେ $\vec{a} \times \vec{b} = \vec{0}$। ଏହା ଘଟେ କାରଣ $\theta = 0$ କିମ୍ବା $\pi$, ଯାହା $\sin \theta = 0$ କରେ।
3.  ଯଦି $\theta = \frac{\pi}{2}$ ହୁଏ, ତେବେ $\vec{a} \times \vec{b} = |\vec{a}| |\vec{b}| \hat{n}$।
4.  ପରସ୍ପର ପ୍ରତି ଲମ୍ବ ଏକକ ସଦିଶ $\hat{i}, \hat{j}, \hat{k}$ ପାଇଁ, ଆମେ ପାଉ:
    $$ \begin{array}{l} \hat {i} \times \hat {i} = \hat {j} \times \hat {j} = \hat {k} \times \hat {k} = \vec {0} \\ \hat {i} \times \hat {j} = \hat {k}, \quad \hat {j} \times \hat {k} = \hat {i}, \quad \hat {k} \times \hat {i} = \hat {j} \end{array} $$
5.  ଦୁଇଟି ସଦିଶ $\vec{a}$ ଏବଂ $\vec{b}$ ମଧ୍ୟରେ ଥିବା କୋଣକୁ ନିମ୍ନ ସୂତ୍ର ବ୍ୟବହାର କରି ବାହାର କରାଯାଇପାରିବ:
    $$ \sin \theta = \frac {\left| \vec {a} \times \vec {b} \right|}{\left| \vec {a} \right| \left| \vec {b} \right|} $$
6.  ସଦିଶ ଗୁଣଫଳ ବିନିମୟୀ ନୁହେଁ। ସର୍ବଦା $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$ ହୁଏ।
7.  ଏହି ଅବିନିମୟୀ ଗୁଣରୁ, ଆମେ ପାଉ:
    $$ \hat {j} \times \hat {i} = - \hat {k}, \quad \hat {k} \times \hat {j} = - \hat {i}, \quad \hat {i} \times \hat {k} = - \hat {j}. $$
8.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ଏକ ତ୍ରିଭୁଜର ସଂଲଗ୍ନ ବାହୁଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରନ୍ତି, ତେବେ ଏହାର କ୍ଷେତ୍ରଫଳ ହେଉଛି $\frac {1}{2} | \vec {a} \times \vec {b} |$।
9.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ଏକ ସାମାନ୍ତରିକର ସଂଲଗ୍ନ ବାହୁଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରନ୍ତି, ତେବେ ଏହାର କ୍ଷେତ୍ରଫଳ ହେଉଛି $|\vec{a} \times \vec{b} |$।

## ବଣ୍ଟନ ଏବଂ ଘଟକ ରୂପ

ସଦିଶ ଗୁଣଫଳ ଯୋଗ ଉପରେ ବଣ୍ଟନଶୀଳ ଅଟେ। ଯଦି $\vec{a}, \vec{b}, \vec{c}$ ସଦିଶ ଅଟନ୍ତି ଏବଂ $\lambda$ ଏକ ଅଦିଶ ଅଟେ, ତେବେ:
*   $\vec{a} \times (\vec{b} +\vec{c}) = \vec{a} \times \vec{b} +\vec{a} \times \vec{c}$
*   $\lambda (\vec{a}\times \vec{b}) = (\lambda \vec{a})\times \vec{b} = \vec{a}\times (\lambda \vec{b})$

ଯଦି $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ ଏବଂ $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ ହୁଏ, ତେବେ ସେମାନଙ୍କର ସଦିଶ ଗୁଣଫଳ ହେଉଛି:
$$ \vec {a} \times \vec {b} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ a _ {1} & a _ {2} & a _ {3} \\ b _ {1} & b _ {2} & b _ {3} \end{array} \right| $$

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଧରାଯାଉ ଏକ ତ୍ରିଭୁଜର ଶୀର୍ଷବିନ୍ଦୁଗୁଡ଼ିକ ହେଉଛି A(1, 1, 1), B(1, 2, 3), ଏବଂ C(2, 3, 1)। ଏହାର କ୍ଷେତ୍ରଫଳ ବାହାର କରିବା।

**ସମାଧାନ:** ପ୍ରଥମେ, ଆମେ ତ୍ରିଭୁଜର ଦୁଇଟି ବାହୁକୁ ପ୍ରତିନିଧିତ୍ୱ କରୁଥିବା ସଦିଶଗୁଡ଼ିକୁ ବାହାର କରିବା:
$\overrightarrow{\mathrm{AB}} = \hat{j} + 2\hat{k}$
$\overrightarrow{\mathrm{AC}} = \hat{i} + 2\hat{j}$

ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ହେଉଛି $\frac{1}{2} |\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}}|$।

ବର୍ତ୍ତମାନ, ଆମେ ସଦିଶ ଗୁଣଫଳ ଗଣନା କରିବା:
$$
\overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 0 & 1 & 2 \\ 1 & 2 & 0 \end{array} \right| = - 4 \hat {i} + 2 \hat {j} - \hat {k}
$$

ତା'ପରେ, ଆମେ ଏହି ଫଳାଫଳ ସଦିଶର ପରିମାଣ ବାହାର କରିବା:
$$
\mid \overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} \mid = \sqrt {1 6 + 4 + 1} = \sqrt {2 1}
$$

ଶେଷରେ, ଆମେ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ବାହାର କରିବା:
$$
\Delta = \frac{1}{2} \mid \overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} \mid = \frac{1}{2}\sqrt{21}
$$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   ଦୁଇଟି ସଦିଶ $\vec{a}$ ଏବଂ $\vec{b}$ ର ସଦିଶ ଗୁଣଫଳ ହେଉଛି ଉଭୟ ପ୍ରତି ଲମ୍ବ ଥିବା ଏକ ସଦିଶ, ଯାହା $\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n}$ ଦ୍ୱାରା ଦିଆଯାଏ।
*   ସଦିଶ ଗୁଣଫଳ ଅବିନିମୟୀ, ଅର୍ଥାତ୍ $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$।
*   ଦୁଇଟି ସଂଲଗ୍ନ ସଦିଶ ଦ୍ୱାରା ଗଠିତ ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ସେମାନଙ୍କର ସଦିଶ ଗୁଣଫଳର ପରିମାଣର ଅଧା ଅଟେ।
*   ଦୁଇଟି ସଂଲଗ୍ନ ସଦିଶ ଦ୍ୱାରା ଗଠିତ ଏକ ସାମାନ୍ତରିକର କ୍ଷେତ୍ରଫଳ ହେଉଛି ସେମାନଙ୍କର ସଦିଶ ଗୁଣଫଳର ପରିମାଣ।
*   $\hat{i}, \hat{j}, \hat{k}$ ସହିତ ଏକ 3x3 ନିର୍ଣ୍ଣାୟକ ବ୍ୟବହାର କରି ସଦିଶ ଗୁଣଫଳ ଗଣନା କରାଯାଇପାରିବ।