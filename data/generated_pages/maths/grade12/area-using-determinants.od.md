---
{
  "concept": "Area of Triangle Using Determinants",
  "slug": "area-using-determinants",
  "grade": 12,
  "language": "od",
  "subject": "maths",
  "area": "Linear Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1506,
    "prompt_tokens": 1854,
    "total_tokens": 3360,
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
  "generated_at": "2026-10-19T15:22:05",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter4_015",
      "chapter": "chapter4",
      "section": "4.3 Area of a Triangle"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter2_004",
      "chapter": "chapter2",
      "section": "8.2 Area under Simple Curves"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter4_004",
      "chapter": "chapter4",
      "section": "4.2.2 Determinant of a matrix of order two"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 625,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "15/15",
    "localisation_problems": []
  },
  "terms": [
    "determinant",
    "matrix",
    "absolute value",
    "collinear",
    "coordinates"
  ]
}
---

# ନିର୍ଣ୍ଣାୟକ ବ୍ୟବହାର କରି ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ

ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ଏହାର ଶୀର୍ଷବିନ୍ଦୁଗୁଡ଼ିକର ସ୍ଥାନାଙ୍କ ବ୍ୟବହାର କରି ନିର୍ଣ୍ଣୟ କରାଯାଇପାରିବ। ଯେଉଁ ତ୍ରିଭୁଜର ଶୀର୍ଷବିନ୍ଦୁଗୁଡ଼ିକ $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, ଏବଂ $(x_{3}, y_{3})$ ଅଟେ, ତାହାର କ୍ଷେତ୍ରଫଳ $\frac{1}{2}[x_{1}(y_{2}-y_{3}) + x_{2}(y_{3}-y_{1}) + x_{3}(y_{1}-y_{2})]$ ସୂତ୍ର ଦ୍ୱାରା ମିଳିଥାଏ। ଏହି ଅଭିବ୍ୟକ୍ତିକୁ ଏକ ନିର୍ଣ୍ଣାୟକ ଆକାରରେ $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x _ {1} & y _ {1} & 1 \\ x _ {2} & y _ {2} & 1 \\ x _ {3} & y _ {3} & 1 \end{array} \right|$ ଭାବରେ ଲେଖାଯାଇପାରିବ। ଏହି ପଦ୍ଧତି ସ୍ଥାନାଙ୍କ ଜ୍ୟାମିତିରେ ଏକ ଶକ୍ତିଶାଳୀ ଉପକରଣ, ଯାହା କ୍ଷେତ୍ରଫଳକୁ ସଂକ୍ଷିପ୍ତ ଏବଂ ବ୍ୟବସ୍ଥିତ ଭାବରେ ଗଣନା କରିବାରେ ସାହାଯ୍ୟ କରେ।

## ନିର୍ଣ୍ଣାୟକ ସୂତ୍ର

ଏକ ନିର୍ଣ୍ଣାୟକ ହେଉଛି ଏକ ସ୍ୱତନ୍ତ୍ର ସଂଖ୍ୟା ଯାହାକୁ ଏକ ବର୍ଗ ମ୍ୟାଟ୍ରିକ୍ସରୁ ଗଣନା କରାଯାଇପାରିବ। ଏକ $2 \times 2$ ମ୍ୟାଟ୍ରିକ୍ସ $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ ପାଇଁ, ନିର୍ଣ୍ଣାୟକକୁ $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$ ଭାବରେ ବ୍ୟାଖ୍ୟା କରାଯାଏ। ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ବାହାର କରିବା ପାଇଁ, ଆମେ ଏକ $3 \times 3$ ମ୍ୟାଟ୍ରିକ୍ସ ବ୍ୟବହାର କରୁ ଯେଉଁଠାରେ ପ୍ରଥମ ସ୍ତମ୍ଭରେ $x$-ସ୍ଥାନାଙ୍କ, ଦ୍ୱିତୀୟ ସ୍ତମ୍ଭରେ $y$-ସ୍ଥାନାଙ୍କ ଏବଂ ତୃତୀୟ ସ୍ତମ୍ଭରେ ପ୍ରତ୍ୟେକ ଶୀର୍ଷବିନ୍ଦୁ ପାଇଁ ସ୍ଥିର ସଂଖ୍ୟା $1$ ଥାଏ।

ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ପାଇଁ ସୂତ୍ର ହେଉଛି $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$। କ୍ଷେତ୍ରଫଳ ଏକ ଧନାତ୍ମକ ପରିମାଣ ହୋଇଥିବାରୁ ଏହାର ପରମ ମୂଲ୍ୟ ନିଆଯାଏ। ଯଦି କ୍ଷେତ୍ରଫଳ ଦିଆଯାଇଥାଏ, ତେବେ ଗଣନା ପାଇଁ ଆମେ ନିର୍ଣ୍ଣାୟକର ଉଭୟ ଧନାତ୍ମକ ଏବଂ ଋଣାତ୍ମକ ମୂଲ୍ୟ ବ୍ୟବହାର କରିପାରିବା।

## ନିର୍ଣ୍ଣାୟକର ଗଣନା

କ୍ଷେତ୍ରଫଳ ଗଣନା କରିବା ପାଇଁ, ଆମେ ପ୍ରଥମ ଧାଡ଼ି (row) ଅନୁଯାୟୀ $3 \times 3$ ନିର୍ଣ୍ଣାୟକକୁ ବିସ୍ତାର କରୁ। ସୂତ୍ରଟି ହେଉଛି $\frac {1}{2} [ x_{1} (y_{2} \cdot 1 - 1 \cdot y_{3}) - y_{1} (x_{2} \cdot 1 - 1 \cdot x_{3}) + 1 (x_{2} y_{3} - y_{2} x_{3}) ]$। ଏହା ସରଳୀକୃତ ହୋଇ $\frac {1}{2} [ x_{1} (y_{2} - y_{3}) - y_{1} (x_{2} - x_{3}) + (x_{2} y_{3} - x_{3} y_{2}) ]$ ହୁଏ।

ତିନୋଟି ସମରେଖୀୟ ବିନ୍ଦୁ ଦ୍ୱାରା ଗଠିତ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ଶୂନ ଅଟେ। ଏହାର କାରଣ ହେଉଛି ବିନ୍ଦୁଗୁଡ଼ିକ ଏକ ସରଳରେଖାରେ ଥାଆନ୍ତି, ତେଣୁ ସେଗୁଡ଼ିକ ଶୂନ ନୁହେଁ ଏପରି କ୍ଷେତ୍ରଫଳ ବିଶିଷ୍ଟ ତ୍ରିଭୁଜ ଗଠନ କରନ୍ତି ନାହିଁ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଯେଉଁ ତ୍ରିଭୁଜର ଶୀର୍ଷବିନ୍ଦୁଗୁଡ଼ିକ (3, 8), (-4, 2) ଏବଂ (5, 1) ଅଟେ, ତାର କ୍ଷେତ୍ରଫଳ ବାହାର କରନ୍ତୁ।

**ସମାଧାନ:** ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ନିମ୍ନଲିଖିତ ଭାବରେ ଦିଆଯାଇଛି
$$
\Delta = \frac {1}{2} \left| \begin{array}{c c c} 3 & 8 & 1 \\ - 4 & 2 & 1 \\ 5 & 1 & 1 \end{array} \right|
$$

ପ୍ରଥମ ଧାଡ଼ି ଅନୁଯାୟୀ ନିର୍ଣ୍ଣାୟକକୁ ବିସ୍ତାର କଲେ:
$$
\begin{array}{l}
= \frac {1}{2} [ 3 (2 \cdot 1 - 1 \cdot 1) - 8 ((-4) \cdot 1 - 1 \cdot 5) + 1 ((-4) \cdot 1 - 2 \cdot 5) ] \\
= \frac {1}{2} [ 3 (2 - 1) - 8 (-4 - 5) + 1 (-4 - 10) ] \\
= \frac {1}{2} [ 3(1) - 8(-9) + 1(-14) ] \\
= \frac {1}{2} [ 3 + 72 - 14 ] \\
= \frac {1}{2} [ 61 ] \\
= \frac {61}{2}
\end{array}
$$

## ମୁଖ୍ୟ ବିନ୍ଦୁ
- ଶୀର୍ଷବିନ୍ଦୁ $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, ଏବଂ $(x_{3}, y_{3})$ ଥିବା ଏକ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$ ଦ୍ୱାରା ଦିଆଯାଏ।
- କ୍ଷେତ୍ରଫଳ ଏକ ଧନାତ୍ମକ ପରିମାଣ ହୋଇଥିବାରୁ ଏହାର ପରମ ମୂଲ୍ୟ ନିଆଯାଏ।
- ଯଦି କ୍ଷେତ୍ରଫଳ ଦିଆଯାଇଥାଏ, ତେବେ ଗଣନା ପାଇଁ ନିର୍ଣ୍ଣାୟକର ଉଭୟ ଧନାତ୍ମକ ଏବଂ ଋଣାତ୍ମକ ମୂଲ୍ୟ ବ୍ୟବହାର କରନ୍ତୁ।
- ତିନୋଟି ସମରେଖୀୟ ବିନ୍ଦୁ ଦ୍ୱାରା ଗଠିତ ତ୍ରିଭୁଜର କ୍ଷେତ୍ରଫଳ ଶୂନ ଅଟେ।
- ଏହି ସୂତ୍ରକୁ ଯେକୌଣସି ଧାଡ଼ି କିମ୍ବା ସ୍ତମ୍ଭ ଅନୁଯାୟୀ ବିସ୍ତାର କରାଯାଇପାରିବ।