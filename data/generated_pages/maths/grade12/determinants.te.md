---
{
  "concept": "Determinants",
  "slug": "determinants",
  "grade": 12,
  "language": "te",
  "subject": "maths",
  "area": "Linear Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 3486,
    "prompt_tokens": 3651,
    "total_tokens": 7137,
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
  "generated_at": "2026-10-19T14:03:45",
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
    "words": 1224,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "26/26",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 8/9 declared terms are not bracketed with their English word (['matrix', 'cofactor expansion', 'row', 'column'])"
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

# డిటెర్మినెంట్స్

లీనియర్ ఈక్వేషన్ల వ్యవస్థను మాత్రికల రూపంలో వ్యక్తపరచవచ్చు, ఉదాహరణకు $\begin{bmatrix} a_1 & b_1 \\ a_2 & b_2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} c_1 \\ c_2 \end{bmatrix}$. అటువంటి వ్యవస్థకు ఒకే ఒక పరిష్కారం (unique solution) ఉందా లేదా అనేది మాత్రికతో ముడిపడి ఉన్న ఒక నిర్దిష్ట సంఖ్య ద్వారా నిర్ణయించబడుతుంది. ఈ సంఖ్యను డిటెర్మినెంట్ (determinant) అంటారు. ఒక $2 \times 2$ మాత్రిక $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ కి, డిటెర్మినెంట్‌ను $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = a_{11} a_{22} - a_{21} a_{12}$ గా నిర్వచిస్తారు. ఇంజనీరింగ్, సైన్స్, ఎకనామిక్స్, సోషల్ సైన్స్ మొదలైన వాటిలో డిటెర్మినెంట్లకు విస్తృతమైన ఉపయోగాలు ఉన్నాయి.

## $2 \times 2$ మాత్రిక యొక్క డిటెర్మినెంట్

$2 \times 2$ ఆర్డర్ ఉన్న మాత్రిక యొక్క డిటెర్మినెంట్‌ను, ప్రధాన వికర్ణ (main diagonal) మూలకాల లబ్ధాన్ని తీసుకుని, వికర్ణేతర (off-diagonal) మూలకాల లబ్ధాన్ని తీసివేయడం ద్వారా లెక్కిస్తారు. మీ వద్ద $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ అనే మాత్రిక ఉంటే, అప్పుడు $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$.

**ఉదాహరణ:** $\begin{vmatrix} 2 & 4 \\ -1 & 2 \end{vmatrix}$ విలువను కనుక్కోండి.
**పరిష్కారం:** $\begin{vmatrix}2 & 4 \\ -1 & 2\end{vmatrix} = 2(2) - 4(-1) = 4 + 4 = 8$.

**ఉదాహరణ:** $\begin{vmatrix} x & x + 1 \\ x - 1 & x \end{vmatrix}$ విలువను కనుక్కోండి.
**పరిష్కారం:** $\left| \begin{array}{c c} x & x + 1 \\ x - 1 & x \end{array} \right| = x(x) - (x + 1)(x - 1) = x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1$.

## $3 \times 3$ మాత్రిక యొక్క డిటెర్మినెంట్

ఒక $3 \times 3$ మాత్రిక కోసం, డిటెర్మినెంట్‌ను సెకండ్-ఆర్డర్ డిటెర్మినెంట్స్ (second-order determinants) రూపంలో వ్యక్తపరచడం ద్వారా నిర్ణయిస్తారు. ఈ ప్రక్రియను ఒక అడ్డు వరుస (లేదా నిలువు వరుస) వెంబడి డిటెర్మినెంట్ విస్తరణ (expansion) అని పిలుస్తారు. 3 ఆర్డర్ ఉన్న డిటెర్మినెంట్‌ను విస్తరించడానికి ఆరు మార్గాలు ఉన్నాయి, ఇవి మూడు అడ్డు వరుసలు ($R_1$, $R_2$, మరియు $R_3$) మరియు మూడు నిలువు వరుసలు ($C_1$, $C_2$, మరియు $C_3$) కు అనుగుణంగా ఉంటాయి, మరియు అవన్నీ ఒకే విలువను ఇస్తాయి.

ఒక స్క్వేర్ మాత్రిక (square matrix) $\mathrm{A} = [a_{ij}]_{3 \times 3}$ యొక్క డిటెర్మినెంట్‌ను తీసుకుందాం, అనగా,
$$
\mid \mathrm{A} \mid = \left| \begin{array}{c c c} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right|
$$.

### మొదటి అడ్డు వరుస వెంబడి విస్తరణ

మొదటి అడ్డు వరుస వెంబడి విస్తరణను ఈ క్రింది నాలుగు దశలను అనుసరించడం ద్వారా చేస్తారు.

**దశ 1:** $R_1$ యొక్క మొదటి మూలకం $a_{11}$ ని $(-1)^{1+1}$ తో మరియు $R_1$ మరియు $C_1$ మూలకాలను తొలగించడం ద్వారా పొందిన సెకండ్-ఆర్డర్ డిటెర్మినెంట్‌తో గుణించండి.
$$
(-1)^{1+1} a_{11} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right|
$$

**దశ 2:** $R_1$ యొక్క రెండవ మూలకం $a_{12}$ ని $(-1)^{1+2}$ తో మరియు $R_1$ మరియు $C_2$ మూలకాలను తొలగించడం ద్వారా పొందిన సెకండ్-ఆర్డర్ డిటెర్మినెంట్‌తో గుణించండి.
$$
(-1)^{1+2} a_{12} \left| \begin{array}{c c} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right|
$$

**దశ 3:** $R_1$ యొక్క మూడవ మూలకం $a_{13}$ ని $(-1)^{1+3}$ తో మరియు $R_1$ మరియు $C_3$ మూలకాలను తొలగించడం ద్వారా పొందిన సెకండ్-ఆర్డర్ డిటెర్మినెంట్‌తో గుణించండి.
$$
(-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$

**దశ 4:** $\det \mathrm{A}$ యొక్క విస్తరణ అనేది 1, 2, మరియు 3 దశలలో పొందిన మూడు పదాల మొత్తం.
$$
\det \mathrm{A} = | \mathrm{A} | = (-1)^{1+1} a_{11} \left| \begin{array}{l l} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{1+2} a_{12} \left| \begin{array}{l l} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$
లేదా
$$
\begin{array}{r l}
\mid \mathrm{A} \mid & = a_{11} (a_{22} a_{33} - a_{32} a_{23}) - a_{12} (a_{21} a_{33} - a_{31} a_{23}) \\
& + a_{13} (a_{21} a_{32} - a_{31} a_{22})
\end{array}
$$.

### రెండవ అడ్డు వరుస వెంబడి విస్తరణ

$R_2$ వెంబడి విస్తరిస్తే, మనకు ఇది వస్తుంది
$$
\begin{array}{l}
\mid \mathrm{A} \mid = (-1)^{2+1} a_{21} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{2+2} a_{22} \left| \begin{array}{c c} a_{11} & a_{13} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{2+3} a_{23} \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{31} & a_{32} \end{array} \right| \\
= - a_{21} (a_{12} a_{33} - a_{32} a_{13}) + a_{22} (a_{11} a_{33} - a_{31} a_{13}) - a_{23} (a_{11} a_{32} - a_{31} a_{12})
\end{array}
$$.

### మొదటి నిలువు వరుస వెంబడి విస్తరణ

$C_1$ వెంబడి విస్తరిస్తే, మనకు ఇది వస్తుంది
$$
\begin{array}{r l}
\mid \mathrm{A} \mid = & a_{11} (-1)^{1+1} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + a_{21} (-1)^{2+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + a_{31} (-1)^{3+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{22} & a_{23} \end{array} \right| \\
= & a_{11} (a_{22} a_{33} - a_{23} a_{32}) - a_{21} (a_{12} a_{33} - a_{13} a_{32}) + a_{31} (a_{12} a_{23} - a_{13} a_{22})
\end{array}
$$.

స్పష్టంగా, ఏదైనా అడ్డు వరుస లేదా నిలువు వరుస వెంబడి విస్తరించడం ద్వారా $|\mathrm{A}|$ విలువలు సమానంగా ఉంటాయి.

## సరుస్ నియమం (Sarrus' Rule) మరియు సున్నాలతో సులభ లెక్కింపు

ఈ భాగాలు ప్రధానంగా కోఫ్యాక్టర్ విస్తరణను వివరిస్తున్నప్పటికీ, $3 \times 3$ డిటెర్మినెంట్లకు సరుస్ నియమం (Sarrus' rule) ఒక ప్రామాణిక పద్ధతి. మీరు మాత్రిక యొక్క మొదటి రెండు నిలువు వరుసలను మాత్రిక కుడి వైపున రాస్తారు. ఆపై, మూడు ప్రధాన వికర్ణాల (main diagonals) లబ్దాల మొత్తాన్ని లెక్కించి, మూడు వికర్ణేతరాల (anti-diagonals) లబ్దాల మొత్తాన్ని తీసివేస్తారు.

**ఉదాహరణ:** $\Delta = \begin{vmatrix} 1 & 2 & 4 \\ -1 & 3 & 0 \\ 4 & 1 & 0 \end{vmatrix}$ డిటెర్మినెంట్ విలువను కనుక్కోండి.
**పరిష్కారం:** మూడవ నిలువు వరుసలో రెండు ఎంట్రీలు సున్నా అని గమనించండి. కాబట్టి మూడవ నిలువు వరుస ($C_3$) వెంబడి విస్తరిస్తే, మనకు ఇది వస్తుంది
$$
\begin{array}{r l}
\Delta = 4 \left| \begin{array}{c c} -1 & 3 \\ 4 & 1 \end{array} \right| - 0 \left| \begin{array}{c c} 1 & 2 \\ 4 & 1 \end{array} \right| + 0 \left| \begin{array}{c c} 1 & 2 \\ -1 & 3 \end{array} \right| \\
= 4 (-1 - 12) - 0 + 0 = -52
\end{array}
$$.

## సాధించిన ఉదాహరణ

**ఉదాహరణ:** $\Delta = \begin{vmatrix} 0 & \sin \alpha & -\cos \alpha \\ -\sin \alpha & 0 & \sin \beta \\ \cos \alpha & -\sin \beta & 0 \end{vmatrix}$ విలువను కనుక్కోండి.
**పరిష్కారం:** మనం మొదటి అడ్డు వరుస వెంబడి విస్తరిస్తాము.
$$
\Delta = 0 \left| \begin{array}{c c} 0 & \sin \beta \\ -\sin \beta & 0 \end{array} \right| - \sin \alpha \left| \begin{array}{c c} -\sin \alpha & \sin \beta \\ \cos \alpha & 0 \end{array} \right| + (-\cos \alpha) \left| \begin{array}{c c} -\sin \alpha & 0 \\ \cos \alpha & -\sin \beta \end{array} \right|
$$
$$
= - \sin \alpha (0 - \sin \beta \cos \alpha) - \cos \alpha (\sin \alpha \sin \beta - 0)
$$
$$
= \sin \alpha \sin \beta \cos \alpha - \cos \alpha \sin \alpha \sin \beta = 0
$$

## ముఖ్య అంశాలు

*   ఒక $2 \times 2$ మాత్రిక $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}$ యొక్క డిటెర్మినెంట్ $\det (\mathrm{A}) = a_{11} a_{22} - a_{21} a_{12}$.
*   ఒక $3 \times 3$ డిటెర్మినెంట్‌ను ఏదైనా అడ్డు వరుస లేదా నిలువు వరుస వెంబడి విస్తరించవచ్చు, మరియు ఆరు విస్తరణలు ఒకే విలువను ఇస్తాయి.
*   విస్తరణలోని ప్రతి పదం యొక్క గుర్తు $(-1)^{i+j}$ ద్వారా నిర్ణయించబడుతుంది, ఇక్కడ $i$ మరియు $j$ అనేవి మూలకం యొక్క అడ్డు వరుస మరియు నిలువు వరుస సూచికలు (indices).
*   సులభంగా లెక్కించడానికి, అత్యధిక సంఖ్యలో సున్నాలు ఉన్న అడ్డు వరుస లేదా నిలువు వరుస వెంబడి డిటెర్మినెంట్‌ను విస్తరించండి.
*   $\mathrm{A}$ మరియు $\mathrm{B}$ లు $n$ ఆర్డర్ ఉన్న స్క్వేర్ మాత్రికలు అయినప్పుడు $\mathrm{A} = k\mathrm{B}$ అయితే, అప్పుడు $|\mathrm{A}| = k^n |\mathrm{B}|$, ఇక్కడ $n$ అనేది స్క్వేర్ మాత్రికల ఆర్డర్.