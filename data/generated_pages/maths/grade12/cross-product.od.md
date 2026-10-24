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

# କ୍ରସ୍ (ଭେକ୍ଟର) ପ୍ରଡକ୍ଟ

କ୍ରସ୍ ପ୍ରଡକ୍ଟ ହେଉଛି ତ୍ରି-ମାତ୍ରିକ ସ୍ଥାନରେ ଦୁଇଟି ଭେକ୍ଟରକୁ ଗୁଣନ କରିବାର ଏକ ଉପାୟ। ଡଟ୍ ପ୍ରଡକ୍ଟ ଯାହା ଏକ ସ୍କାଲାର୍ ଫଳାଫଳ ଦିଏ, ତାହା ବିପରୀତରେ କ୍ରସ୍ ପ୍ରଡକ୍ଟ ଏକ ନୂତନ ଭେକ୍ଟର ଦେଇଥାଏ। ଏହି ଭେକ୍ଟରଟି ଦୁଇଟି ମୂଳ ଭେକ୍ଟର ଦ୍ୱାରା ଗଠିତ ସମତଳ ପ୍ରତି ଲମ୍ବ ଅଟେ। ଟର୍କ, ଆଙ୍ଗୁଲାର ମୋମେଣ୍ଟମ୍ ଏବଂ ସମାନ୍ତର ଚତୁର୍ଭୁଜ ଓ ତ୍ରିଭୁଜ ପରି ଜ୍ୟାମିତିକ ଆକାରର କ୍ଷେତ୍ରଫଳ ଗଣନା କରିବା ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ ଏବଂ ଇଞ୍ଜିନିୟରିଂରେ କ୍ରସ୍ ପ୍ରଡକ୍ଟ ବହୁତ ଉପଯୋଗୀ।

## ରାଇଟ୍-ହ୍ୟାଣ୍ଡେଡ୍ କୋଅର୍ଡିନେଟ୍ ସିଷ୍ଟମ୍

କ୍ରସ୍ ପ୍ରଡକ୍ଟକୁ ବ୍ୟାଖ୍ୟା କରିବା ପୂର୍ବରୁ, ଆମକୁ ରାଇଟ୍-ହ୍ୟାଣ୍ଡେଡ୍ ଆୟତାକାର କୋଅର୍ଡିନେଟ୍ ସିଷ୍ଟମ୍ ବୁଝିବାକୁ ପଡିବ। ଏହି ସିଷ୍ଟମରେ, ଯେତେବେଳେ ଧନାତ୍ମକ $x$-ଅକ୍ଷକୁ ଧନାତ୍ମକ $y$-ଅକ୍ଷ ଆଡକୁ ଘଣ୍ଟା କଣ୍ଟାର ବିପରୀତ ଦିଗରେ ଘୂର୍ଣ୍ଣନ କରାଯାଏ, ଏକ ରାଇଟ୍-ହ୍ୟାଣ୍ଡେଡ୍ (ଷ୍ଟାଣ୍ଡାର୍ଡ) ସ୍କ୍ରୁ ଧନାତ୍ମକ $z$-ଅକ୍ଷ ଦିଗରେ ଆଗକୁ ବଢିବ।

ଆପଣ ନିଜ ଡାହାଣ ହାତ ବ୍ୟବହାର କରି ମଧ୍ୟ ଏହାକୁ ମନେ ରଖିପାରିବେ। ଆପଣଙ୍କ ବୁଢ଼ା ଆଙ୍ଗୁଠିକୁ ଧନାତ୍ମକ $z$-ଅକ୍ଷ ଦିଗରେ ରଖନ୍ତୁ। ଆପଣଙ୍କର ଆଙ୍ଗୁଠିଗୁଡ଼ିକୁ ଧନାତ୍ମକ $x$-ଅକ୍ଷରୁ ଧନାତ୍ମକ $y$-ଅକ୍ଷ ଆଡକୁ ବଙ୍କା କରନ୍ତୁ।

## ଭେକ୍ଟର ପ୍ରଡକ୍ଟର ସଂଜ୍ଞା

ଦୁଇଟି ଶୂନ୍ୟହୀନ ଭେକ୍ଟର $\vec{a}$ ଏବଂ $\vec{b}$ ର ଭେକ୍ଟର ପ୍ରଡକ୍ଟକୁ $\vec{a} \times \vec{b}$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ ଏବଂ ଏହାକୁ ନିମ୍ନମତେ ବ୍ୟାଖ୍ୟା କରାଯାଏ:

$$
\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n},
$$

ଯେଉଁଠାରେ:
*   $\theta$ ହେଉଛି $\vec{a}$ ଏବଂ $\vec{b}$ ମଧ୍ୟରେ ଥିବା କୋଣ, ଯେଉଁଠାରେ $0 \leq \theta \leq \pi$।
*   $\hat{n}$ ହେଉଛି ଏକ ୟୁନିଟ୍ ଭେକ୍ଟର ଯାହା ଉଭୟ $\vec{a}$ ଏବଂ $\vec{b}$ ପ୍ରତି ଲମ୍ବ ଅଟେ।
*   ଭେକ୍ଟର $\vec{a}$, $\vec{b}$, ଏବଂ $\hat{n}$ ନିଶ୍ଚିତ ଭାବରେ ଏକ ରାଇଟ୍-ହ୍ୟାଣ୍ଡେଡ୍ ସିଷ୍ଟମ୍ ଗଠନ କରିବା ଉଚିତ୍। ଏହାର ଅର୍ଥ ହେଉଛି $\vec{a}$ ରୁ $\vec{b}$ ପର୍ଯ୍ୟନ୍ତ ଘୂର୍ଣ୍ଣିତ ଡାହାଣହାତି ସ୍କ୍ରୁ $\hat{n}$ ଦିଗରେ ଆଗକୁ ବଢେ।

ଯଦି $\vec{a} = \vec{0}$ କିମ୍ବା $\vec{b} = \vec{0}$ ହୁଏ, ତେବେ ଆମେ $\vec{a} \times \vec{b} = \vec{0}$ ଭାବରେ ବ୍ୟାଖ୍ୟା କରୁ।

## ଭେକ୍ଟର ପ୍ରଡକ୍ଟର ଗୁଣଧର୍ମ

କ୍ରସ୍ ପ୍ରଡକ୍ଟର ଅନେକ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଗୁଣ ଏବଂ ପର୍ଯ୍ୟବେକ୍ଷଣ ରହିଛି।

1.  $\vec{a} \times \vec{b}$ ହେଉଛି ଏକ ଭେକ୍ଟର।
2.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ସମାନ୍ତରାଳ (କିମ୍ବା ସମରେଖୀୟ) ହୁଅନ୍ତି, ତେବେ $\vec{a} \times \vec{b} = \vec{0}$। ଏହା ଘଟେ କାରଣ $\theta = 0$ କିମ୍ବା $\pi$, ଯାହା $\sin \theta = 0$ କରେ।
3.  ଯଦି $\theta = \frac{\pi}{2}$ ହୁଏ, ତେବେ $\vec{a} \times \vec{b} = |\vec{a}| |\vec{b}| \hat{n}$।
4.  ପରସ୍ପର ପ୍ରତି ଲମ୍ବ ୟୁନିଟ୍ ଭେକ୍ଟର $\hat{i}, \hat{j}, \hat{k}$ ପାଇଁ, ଆମେ ପାଉ:
    $$ \begin{array}{l} \hat {i} \times \hat {i} = \hat {j} \times \hat {j} = \hat {k} \times \hat {k} = \vec {0} \\ \hat {i} \times \hat {j} = \hat {k}, \quad \hat {j} \times \hat {k} = \hat {i}, \quad \hat {k} \times \hat {i} = \hat {j} \end{array} $$
5.  ଦୁଇଟି ଭେକ୍ଟର $\vec{a}$ ଏବଂ $\vec{b}$ ମଧ୍ୟରେ ଥିବା କୋଣକୁ ନିମ୍ନ ସୂତ୍ର ବ୍ୟବହାର କରି ବାହାର କରାଯାଇପାରିବ:
    $$ \sin \theta = \frac {\left| \vec {a} \times \vec {b} \right|}{\left| \vec {a} \right| \left| \vec {b} \right|} $$
6.  ଭେକ୍ଟର ପ୍ରଡକ୍ଟ ବିନିମୟୀ ନୁହେଁ। ଆମ ପାଖରେ ସର୍ବଦା $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$ ଥାଏ।
7.  ଅବିନିମୟୀ ଗୁଣରୁ, ଆମେ ପାଉ:
    $$ \hat {j} \times \hat {i} = - \hat {k}, \quad \hat {k} \times \hat {j} = - \hat {i}, \quad \hat {i} \times \hat {k} = - \hat {j}. $$
8.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ଏକ ତ୍ରିଭୁଜର ସଂଲଗ୍ନ ବାହୁଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରନ୍ତି, ତେବେ ଏହାର କ୍ଷେତ୍ରଫଳ ହେଉଛି $\frac {1}{2} | \vec {a} \times \vec {b} |$।
9.  ଯଦି $\vec{a}$ ଏବଂ $\vec{b}$ ଏକ ସମାନ୍ତର ଚତୁର୍ଭୁଜର ସଂଲଗ୍ନ ବାହୁଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରନ୍ତି, ତେବେ ଏହାର କ୍ଷେତ୍ରଫଳ ହେଉଛି $|\vec{a} \times \vec{b} |$।

## ବିତରଣ ଏବଂ ଉପାଦାନ ରୂପ

ଭେକ୍ଟର ପ୍ରଡକ୍ଟ ଯୋଗ ଉପରେ ବିତରଣଶୀଳ ଅଟେ। ଯଦି $\vec{a}, \vec{b}, \vec{c}$ ଭେକ୍ଟର ଅଟନ୍ତି ଏବଂ $\lambda$ ଏକ ସ୍କାଲାର୍ ଅଟେ, ତେବେ:
*   $\vec{a} \times (\vec{b} +\vec{c}) = \vec{a} \times \vec{b} +\vec{a} \times \vec{c}$
*   $\lambda (\vec{a}\times \vec{b}) = (\lambda \vec{a})\times \vec{b} = \vec{a}\times (\lambda \vec{b})$

ଯଦି $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ ଏବଂ $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ ହୁଏ, ତେବେ ସେମାନଙ୍କର କ୍ରସ୍ ପ୍ରଡକ୍ଟ ହେଉଛି:
$$ \vec {a} \times \vec {b} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ a _ {1} & a _ {2} & a _ {3} \\ b _ {1} & b _ {2} & b _ {3} \end{array} \right| $$

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଧରାଯାଉ ଏକ ତ୍ରିଭୁଜର ଶୀର୍ଷବିନ୍ଦୁଗୁଡ଼ିକ ହେଉଛି A(1, 1, 1), B(1, 2, 3), ଏବଂ C(2, 3, 1)। ଏହାର କ୍ଷେତ୍ରଫଳ ବାହାର କରିବା।

ପ୍ରଥମେ, ଆମେ ତ୍ରିଭୁଜର ଦୁଇଟି ବାହୁକୁ ପ୍ରତିନିଧିତ୍ୱ କରୁଥିବା ଭେକ୍ଟରଗୁଡ଼ିକୁ ବାହାର କରିବା:
$\overrightarrow{\mathrm{AB}} = \hat{j} + 2\hat{k}$
$\overrightarrow{\mathrm{AC}} = \hat{i} + 2\hat{j}$

ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ହେଉଛି $\frac{1}{2} |\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}}|$।

ବର୍ତ୍ତମାନ, ଆମେ କ୍ରସ୍ ପ୍ରଡକ୍ଟ ଗଣନା କରିବା:
$$
\overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 0 & 1 & 2 \\ 1 & 2 & 0 \end{array} \right| = - 4 \hat {i} + 2 \hat {j} - \hat {k}
$$

ତା'ପରେ, ଆମେ ଏହି ଫଳାଫଳ ଭେକ୍ଟରର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ (ପରିମାଣ) ବାହାର କରିବା:
$$
\mid \overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} \mid = \sqrt {1 6 + 4 + 1} = \sqrt {2 1}
$$

ଶେଷରେ, ଆମେ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ବାହାର କରିବା:
$$
\Delta = \frac{1}{2} \mid \overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} \mid = \frac{1}{2}\sqrt{21}
$$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   ଦୁଇଟି ଭେକ୍ଟର $\vec{a}$ ଏବଂ $\vec{b}$ ର କ୍ରସ୍ ପ୍ରଡକ୍ଟ ହେଉଛି ଉଭୟ ପ୍ରତି ଲମ୍ବ ଥିବା ଏକ ଭେକ୍ଟର, ଯାହା $\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n}$ ଦ୍ୱାରା ଦିଆଯାଏ।
*   ଫଳାଫଳ ରାଇଟ୍-ହ୍ୟାଣ୍ଡେଡ୍ କୋଅର୍ଡିନେଟ୍ ସିଷ୍ଟମ୍ ଉପରେ ନିର୍ଭର କରେ, ଯାହାର ଅର୍ଥ ହେଉଛି $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$।
*   ଦୁଇଟି ସଂଲଗ୍ନ ଭେକ୍ଟର ଦ୍ୱାରା ଗଠିତ ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ସେମାନଙ୍କର କ୍ରସ୍ ପ୍ରଡକ୍ଟର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ର ଅଧା ଅଟେ।
*   ଦୁଇଟି ସଂଲଗ୍ନ ଭେକ୍ଟର ଦ୍ୱାରା ଗଠିତ ଏକ ସମାନ୍ତର ଚତୁର୍ଭୁଜର କ୍ଷେତ୍ରଫଳ ହେଉଛି ସେମାନଙ୍କର କ୍ରସ୍ ପ୍ରଡକ୍ଟର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍।
*   $\hat{i}, \hat{j}, \hat{k}$ ସହିତ ଏକ 3x3 ମ୍ୟାଟ୍ରିକ୍ସର ନିର୍ଣ୍ଣାୟକ ବ୍ୟବହାର କରି କ୍ରସ୍ ପ୍ରଡକ୍ଟ ଗଣନା କରାଯାଇପାରିବ।