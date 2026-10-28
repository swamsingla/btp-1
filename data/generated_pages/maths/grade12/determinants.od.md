---
{
  "concept": "Determinants",
  "slug": "determinants",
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
    "completion_tokens": 3384,
    "prompt_tokens": 3656,
    "total_tokens": 7040,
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
  "generated_at": "2026-10-19T15:24:17",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter4_009",
      "chapter": "chapter4",
      "section": "4.2.3 Determinant of a matrix of order $3 \\times 3$"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter4_004",
      "chapter": "chapter4",
      "section": "4.2.2 Determinant of a matrix of order two"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter4_001",
      "chapter": "chapter4",
      "section": "4.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1257,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "26/26",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 7/9 declared terms are not bracketed with their English word (['matrix', 'row', 'column', \"sarrus' rule\"])"
    ]
  },
  "terms": [
    "determinant",
    "matrix",
    "cofactor expansion",
    "row",
    "column",
    "sarrus' rule",
    "second-order determinant",
    "order of a matrix",
    "minor"
  ]
}
---

# ନିର୍ଣ୍ଣାୟକ

ରୈଖିକ ସମୀକରଣ ନିକାୟକୁ ମ୍ୟାଟ୍ରିକ୍ସ ଆକାରରେ ପ୍ରକାଶ କରାଯାଇପାରିବ, ଯେପରିକି $\begin{bmatrix} a_1 & b_1 \\ a_2 & b_2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} c_1 \\ c_2 \end{bmatrix}$। ଏପରି ଏକ ନିକାୟର ଅନନ୍ୟ ସମାଧାନ ଅଛି କି ନାହିଁ ତାହା ମ୍ୟାଟ୍ରିକ୍ସ ସହିତ ଜଡିତ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ସଂଖ୍ୟା ଦ୍ୱାରା ନିର୍ଦ୍ଧାରିତ ହୁଏ। ଏହି ସଂଖ୍ୟାକୁ ନିର୍ଣ୍ଣାୟକ କୁହାଯାଏ। ଏକ $2 \times 2$ ମ୍ୟାଟ୍ରିକ୍ସ $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ ପାଇଁ, ନିର୍ଣ୍ଣାୟକକୁ $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = a_{11} a_{22} - a_{21} a_{12}$ ଭାବରେ ବ୍ୟାଖ୍ୟା କରାଯାଏ। ଇଞ୍ଜିନିୟରିଂ, ବିଜ୍ଞାନ, ଅର୍ଥନୀତି, ସାମାଜିକ ବିଜ୍ଞାନ ଇତ୍ୟାଦିରେ ନିର୍ଣ୍ଣାୟକର ବ୍ୟାପକ ପ୍ରୟୋଗ ରହିଛି।

## ଏକ $2 \times 2$ ମ୍ୟାଟ୍ରିକ୍ସର ନିର୍ଣ୍ଣାୟକ

$2 \times 2$ କ୍ରମର ଏକ ମ୍ୟାଟ୍ରିକ୍ସର ନିର୍ଣ୍ଣାୟକ ମୁଖ୍ୟ କର୍ଣ୍ଣ ଉପାଦାନଗୁଡ଼ିକର ଗୁଣଫଳ ନେଇ ଏବଂ ଅଣ-କର୍ଣ୍ଣ ଉପାଦାନଗୁଡ଼ିକର ଗୁଣଫଳକୁ ବିୟୋଗ କରି ଗଣନା କରାଯାଏ। ଯଦି ଆପଣଙ୍କ ପାଖରେ ଏକ ମ୍ୟାଟ୍ରିକ୍ସ $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ ଅଛି, ତେବେ $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$।

**ଉଦାହରଣ:** $\begin{vmatrix} 2 & 4 \\ -1 & 2 \end{vmatrix}$ ର ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ।

**ସମାଧାନ:** ଆମ ପାଖରେ $\begin{vmatrix}2 & 4 \\ -1 & 2\end{vmatrix} = 2(2) - 4(-1) = 4 + 4 = 8$ ଅଛି।

**ଉଦାହରଣ:** $\begin{vmatrix} x & x + 1 \\ x - 1 & x \end{vmatrix}$ ର ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ।

**ସମାଧାନ:** ଆମ ପାଖରେ $\left| \begin{array}{c c} x & x + 1 \\ x - 1 & x \end{array} \right| = x(x) - (x + 1)(x - 1) = x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1$ ଅଛି।

## ଏକ $3 \times 3$ ମ୍ୟାଟ୍ରିକ୍ସର ନିର୍ଣ୍ଣାୟକ

ଏକ $3 \times 3$ ମ୍ୟାଟ୍ରିକ୍ସ ପାଇଁ, ନିର୍ଣ୍ଣାୟକକୁ ଦ୍ୱିତୀୟ କ୍ରମର ନିର୍ଣ୍ଣାୟକ ଆକାରରେ ପ୍ରକାଶ କରି ନିର୍ଦ୍ଧାରଣ କରାଯାଏ। ଏହି ପ୍ରକ୍ରିୟାକୁ ଏକ ଧାଡ଼ି (କିମ୍ବା ଏକ ସ୍ତମ୍ଭ) ଅନୁସାରେ ନିର୍ଣ୍ଣାୟକର ବିସ୍ତାର କୁହାଯାଏ। କ୍ରମ 3 ର ଏକ ନିର୍ଣ୍ଣାୟକକୁ ବିସ୍ତାର କରିବାର ଛଅଟି ଉପାୟ ଅଛି, ଯାହା ତିନୋଟି ଧାଡ଼ି ($R_1$, $R_2$, ଏବଂ $R_3$) ଏବଂ ତିନୋଟି ସ୍ତମ୍ଭ ($C_1$, $C_2$, ଏବଂ $C_3$) ସହିତ ସମ୍ପୃକ୍ତ, ଏବଂ ସେଗୁଡ଼ିକ ସମସ୍ତେ ସମାନ ମୂଲ୍ୟ ଦିଅନ୍ତି।

ଏକ ବର୍ଗ ମ୍ୟାଟ୍ରିକ୍ସ $\mathrm{A} = [a_{ij}]_{3 \times 3}$ ର ନିର୍ଣ୍ଣାୟକକୁ ବିଚାର କରନ୍ତୁ, ଅର୍ଥାତ୍,
$$
\mid \mathrm{A} \mid = \left| \begin{array}{c c c} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right|
$$।

### ପ୍ରଥମ ଧାଡ଼ି ଅନୁସାରେ ବିସ୍ତାର

ପ୍ରଥମ ଧାଡ଼ି ଅନୁସାରେ ବିସ୍ତାର ନିମ୍ନଲିଖିତ ଚାରୋଟି ପଦକ୍ଷେପ ଅନୁସରଣ କରି କରାଯାଏ।

**ପଦକ୍ଷେପ 1:** $R_1$ ର ପ୍ରଥମ ଉପାଦାନ $a_{11}$ କୁ $(-1)^{1+1}$ ସହିତ ଗୁଣନ୍ତୁ ଏବଂ $R_1$ ଏବଂ $C_1$ ର ଉପାଦାନଗୁଡ଼ିକୁ ବାଦ୍ ଦେଇ ପ୍ରାପ୍ତ ଦ୍ୱିତୀୟ କ୍ରମର ନିର୍ଣ୍ଣାୟକ ସହିତ ଗୁଣନ୍ତୁ।
$$
(-1)^{1+1} a_{11} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right|
$$

**ପଦକ୍ଷେପ 2:** $R_1$ ର ଦ୍ୱିତୀୟ ଉପାଦାନ $a_{12}$ କୁ $(-1)^{1+2}$ ସହିତ ଗୁଣନ୍ତୁ ଏବଂ $R_1$ ଏବଂ $C_2$ ର ଉପାଦାନଗୁଡ଼ିକୁ ବାଦ୍ ଦେଇ ପ୍ରାପ୍ତ ଦ୍ୱିତୀୟ କ୍ରମର ନିର୍ଣ୍ଣାୟକ ସହିତ ଗୁଣନ୍ତୁ।
$$
(-1)^{1+2} a_{12} \left| \begin{array}{c c} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right|
$$

**ପଦକ୍ଷେପ 3:** $R_1$ ର ତୃତୀୟ ଉପାଦାନ $a_{13}$ କୁ $(-1)^{1+3}$ ସହିତ ଗୁଣନ୍ତୁ ଏବଂ $R_1$ ଏବଂ $C_3$ ର ଉପାଦାନଗୁଡ଼ିକୁ ବାଦ୍ ଦେଇ ପ୍ରାପ୍ତ ଦ୍ୱିତୀୟ କ୍ରମର ନିର୍ଣ୍ଣାୟକ ସହିତ ଗୁଣନ୍ତୁ।
$$
(-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$

**ପଦକ୍ଷେପ 4:** $\det \mathrm{A}$ ର ବିସ୍ତାର ହେଉଛି ପଦକ୍ଷେପ 1, 2, ଏବଂ 3 ରେ ପ୍ରାପ୍ତ ସମସ୍ତ ତିନୋଟି ପଦର ସମଷ୍ଟି।
$$
\det \mathrm{A} = | \mathrm{A} | = (-1)^{1+1} a_{11} \left| \begin{array}{l l} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{1+2} a_{12} \left| \begin{array}{l l} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$
କିମ୍ବା
$$
\begin{array}{r l}
\mid \mathrm{A} \mid & = a_{11} (a_{22} a_{33} - a_{32} a_{23}) - a_{12} (a_{21} a_{33} - a_{31} a_{23}) \\
& + a_{13} (a_{21} a_{32} - a_{31} a_{22})
\end{array}
$$।

### ଦ୍ୱିତୀୟ ଧାଡ଼ି ଅନୁସାରେ ବିସ୍ତାର

$R_2$ ଅନୁସାରେ ବିସ୍ତାର କଲେ, ଆମେ ପାଉ
$$
\begin{array}{l}
\mid \mathrm{A} \mid = (-1)^{2+1} a_{21} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{2+2} a_{22} \left| \begin{array}{c c} a_{11} & a_{13} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{2+3} a_{23} \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{31} & a_{32} \end{array} \right| \\
= - a_{21} (a_{12} a_{33} - a_{32} a_{13}) + a_{22} (a_{11} a_{33} - a_{31} a_{13}) - a_{23} (a_{11} a_{32} - a_{31} a_{12})
\end{array}
$$।

### ପ୍ରଥମ ସ୍ତମ୍ଭ ଅନୁସାରେ ବିସ୍ତାର

$C_1$ ଅନୁସାରେ ବିସ୍ତାର କଲେ, ଆମେ ପାଉ
$$
\begin{array}{r l}
\mid \mathrm{A} \mid = & a_{11} (-1)^{1+1} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + a_{21} (-1)^{2+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + a_{31} (-1)^{3+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{22} & a_{23} \end{array} \right| \\
= & a_{11} (a_{22} a_{33} - a_{23} a_{32}) - a_{21} (a_{12} a_{33} - a_{13} a_{32}) + a_{31} (a_{12} a_{23} - a_{13} a_{22})
\end{array}
$$।

ସ୍ପଷ୍ଟ ଭାବରେ, ଯେକୌଣସି ଧାଡ଼ି କିମ୍ବା ସ୍ତମ୍ଭ ଅନୁସାରେ ବିସ୍ତାର କଲେ $|\mathrm{A}|$ ର ମୂଲ୍ୟ ସମାନ ରହେ।

## ସାରୁସ୍ ନିୟମ

$3 \times 3$ ନିର୍ଣ୍ଣାୟକ ପାଇଁ ସାରୁସ୍ ନିୟମ ଏକ ମାନକ ପଦ୍ଧତି। ଆପଣ ନିର୍ଣ୍ଣାୟକର ଡାହାଣ ପାର୍ଶ୍ୱରେ ତାହାର ପ୍ରଥମ ଦୁଇଟି ସ୍ତମ୍ଭ ପୁନର୍ବାର ଲେଖନ୍ତି। ତାପରେ, ଆପଣ ତିନୋଟି ମୁଖ୍ୟ କର୍ଣ୍ଣର ଗୁଣଫଳର ସମଷ୍ଟି ଗଣନା କରନ୍ତି ଏବଂ ତିନୋଟି ବିପରୀତ କର୍ଣ୍ଣର ଗୁଣଫଳର ସମଷ୍ଟିକୁ ବିୟୋଗ କରନ୍ତି।

**ଉଦାହରଣ:** ନିର୍ଣ୍ଣାୟକ $\Delta = \begin{vmatrix} 1 & 2 & 4 \\ -1 & 3 & 0 \\ 4 & 1 & 0 \end{vmatrix}$ ର ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ।

**ସମାଧାନ:** ଧ୍ୟାନ ଦିଅନ୍ତୁ ଯେ ତୃତୀୟ ସ୍ତମ୍ଭରେ ଦୁଇଟି ଉପାଦାନ ଶୂନ୍ୟ ଅଟେ। ତେଣୁ ତୃତୀୟ ସ୍ତମ୍ଭ ($C_3$) ଅନୁସାରେ ବିସ୍ତାର କଲେ, ଆମେ ପାଉ
$$
\begin{array}{r l}
\Delta = 4 \left| \begin{array}{c c} -1 & 3 \\ 4 & 1 \end{array} \right| - 0 \left| \begin{array}{c c} 1 & 2 \\ 4 & 1 \end{array} \right| + 0 \left| \begin{array}{c c} 1 & 2 \\ -1 & 3 \end{array} \right| \\
= 4 (-1 - 12) - 0 + 0 = -52
\end{array}
$$।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

**ଉଦାହରଣ:** $\Delta = \begin{vmatrix} 0 & \sin \alpha & -\cos \alpha \\ -\sin \alpha & 0 & \sin \beta \\ \cos \alpha & -\sin \beta & 0 \end{vmatrix}$ ର ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ।

**ସମାଧାନ:** ଆମେ ପ୍ରଥମ ଧାଡ଼ି ଅନୁସାରେ ବିସ୍ତାର କରୁ।
$$
\Delta = 0 \left| \begin{array}{c c} 0 & \sin \beta \\ -\sin \beta & 0 \end{array} \right| - \sin \alpha \left| \begin{array}{c c} -\sin \alpha & \sin \beta \\ \cos \alpha & 0 \end{array} \right| + (-\cos \alpha) \left| \begin{array}{c c} -\sin \alpha & 0 \\ \cos \alpha & -\sin \beta \end{array} \right|
$$
$$
= - \sin \alpha (0 - \sin \beta \cos \alpha) - \cos \alpha (\sin \alpha \sin \beta - 0)
$$
$$
= \sin \alpha \sin \beta \cos \alpha - \cos \alpha \sin \alpha \sin \beta = 0
$$

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   ଏକ $2 \times 2$ ମ୍ୟାଟ୍ରିକ୍ସ $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}$ ର ନିର୍ଣ୍ଣାୟକ ହେଉଛି $\det (\mathrm{A}) = a_{11} a_{22} - a_{21} a_{12}$।
*   ଏକ $3 \times 3$ ନିର୍ଣ୍ଣାୟକକୁ ଯେକୌଣସି ଧାଡ଼ି କିମ୍ବା ସ୍ତମ୍ଭ ଅନୁସାରେ ବିସ୍ତାର କରାଯାଇପାରିବ, ଏବଂ ସମସ୍ତ ଛଅଟି ବିସ୍ତାର ସମାନ ମୂଲ୍ୟ ଦିଅନ୍ତି।
*   ବିସ୍ତାରରେ ପ୍ରତ୍ୟେକ ପଦର ଚିହ୍ନ $(-1)^{i+j}$ ଦ୍ୱାରା ନିର୍ଦ୍ଧାରିତ ହୁଏ, ଯେଉଁଠାରେ $i$ ଏବଂ $j$ ହେଉଛି ଉପାଦାନର ଧାଡ଼ି ଏବଂ ସ୍ତମ୍ଭ ସୂଚକାଙ୍କ।
*   ସହଜ ଗଣନା ପାଇଁ, ସର୍ବାଧିକ ସଂଖ୍ୟକ ଶୂନ୍ୟ ଥିବା ଧାଡ଼ି କିମ୍ବା ସ୍ତମ୍ଭ ଅନୁସାରେ ନିର୍ଣ୍ଣାୟକକୁ ବିସ୍ତାର କରନ୍ତୁ।
*   ଯଦି $\mathrm{A} = k\mathrm{B}$ ଯେଉଁଠାରେ $\mathrm{A}$ ଏବଂ $\mathrm{B}$ ହେଉଛି କ୍ରମ $n$ ର ବର୍ଗ ମ୍ୟାଟ୍ରିକ୍ସ, ତେବେ $|\mathrm{A}| = k^n |\mathrm{B}|$, ଯେଉଁଠାରେ $n$ ହେଉଛି ବର୍ଗ ମ୍ୟାଟ୍ରିକ୍ସର କ୍ରମ।