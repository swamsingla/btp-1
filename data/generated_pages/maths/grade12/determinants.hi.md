---
{
  "concept": "Determinants",
  "slug": "determinants",
  "grade": 12,
  "language": "hi",
  "subject": "maths",
  "area": "Linear Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 3320,
    "prompt_tokens": 3658,
    "total_tokens": 6978,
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
  "generated_at": "2026-10-19T04:25:28",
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
    "words": 1356,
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

# सारणिक

रैखिक समीकरणों की प्रणाली (system of linear equations) को मैट्रिक्स के रूप में व्यक्त किया जा सकता है, जैसे कि $\begin{bmatrix} a_1 & b_1 \\ a_2 & b_2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} c_1 \\ c_2 \end{bmatrix}$। ऐसी प्रणाली का एक अद्वितीय हल (unique solution) है या नहीं, यह मैट्रिक्स से जुड़ी एक विशिष्ट संख्या द्वारा निर्धारित होता है। इस संख्या को सारणिक (determinant) कहा जाता है। एक $2 \times 2$ मैट्रिक्स $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ के लिए, सारणिक को $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = a_{11} a_{22} - a_{21} a_{12}$ के रूप में परिभाषित किया गया है। सारणिकों का इंजीनियरिंग, विज्ञान, अर्थशास्त्र, सामाजिक विज्ञान आदि में व्यापक उपयोग है।

## $2 \times 2$ मैट्रिक्स का सारणिक

$2 \times 2$ कोटि (order) के मैट्रिक्स का सारणिक, मुख्य विकर्ण (main diagonal) के अवयवों का गुणनफल लेकर और गौण विकर्ण (off-diagonal) के अवयवों के गुणनफल को घटाकर निकाला जाता है। यदि आपके पास एक मैट्रिक्स $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ है, तो $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$।

**उदाहरण:** $\begin{vmatrix} 2 & 4 \\ -1 & 2 \end{vmatrix}$ का मान निकालें।
**हल:** हमारे पास $\begin{vmatrix}2 & 4 \\ -1 & 2\end{vmatrix} = 2(2) - 4(-1) = 4 + 4 = 8$ है।

**उदाहरण:** $\begin{vmatrix} x & x + 1 \\ x - 1 & x \end{vmatrix}$ का मान निकालें।
**हल:** हमारे पास $\left| \begin{array}{c c} x & x + 1 \\ x - 1 & x \end{array} \right| = x(x) - (x + 1)(x - 1) = x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1$ है।

## $3 \times 3$ मैट्रिक्स का सारणिक

एक $3 \times 3$ मैट्रिक्स के लिए, सारणिक को द्वितीय-कोटि (second-order) सारणिकों के पदों में व्यक्त करके निर्धारित किया जाता है। इस प्रक्रिया को एक पंक्ति (या एक स्तंभ) के अनुदिश सारणिक का विस्तार (expansion) कहा जाता है। कोटि 3 के सारणिक का विस्तार करने के छह तरीके हैं, जो तीन पंक्तियों ($R_1$, $R_2$, और $R_3$) और तीन स्तंभों ($C_1$, $C_2$, और $C_3$) में से प्रत्येक के अनुरूप हैं, और वे सभी समान मान देते हैं।

एक वर्ग मैट्रिक्स (square matrix) $\mathrm{A} = [a_{ij}]_{3 \times 3}$ के सारणिक पर विचार करें, अर्थात,
$$
\mid \mathrm{A} \mid = \left| \begin{array}{c c c} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right|
$$।

### पहली पंक्ति के अनुदिश विस्तार

पहली पंक्ति के अनुदिश विस्तार निम्नलिखित चार चरणों द्वारा किया जाता है।

**चरण 1:** $R_1$ के पहले अवयव $a_{11}$ को $(-1)^{1+1}$ से और $R_1$ और $C_1$ के अवयवों को हटाकर प्राप्त द्वितीय-कोटि सारणिक से गुणा करें।
$$
(-1)^{1+1} a_{11} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right|
$$

**चरण 2:** $R_1$ के दूसरे अवयव $a_{12}$ को $(-1)^{1+2}$ से और $R_1$ और $C_2$ के अवयवों को हटाकर प्राप्त द्वितीय-कोटि सारणिक से गुणा करें।
$$
(-1)^{1+2} a_{12} \left| \begin{array}{c c} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right|
$$

**चरण 3:** $R_1$ के तीसरे अवयव $a_{13}$ को $(-1)^{1+3}$ से और $R_1$ और $C_3$ के अवयवों को हटाकर प्राप्त द्वितीय-कोटि सारणिक से गुणा करें।
$$
(-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$

**चरण 4:** $\det \mathrm{A}$ का विस्तार चरणों 1, 2, और 3 में प्राप्त तीनों पदों का योग है।
$$
\det \mathrm{A} = | \mathrm{A} | = (-1)^{1+1} a_{11} \left| \begin{array}{l l} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{1+2} a_{12} \left| \begin{array}{l l} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$
या
$$
\begin{array}{r l}
\mid \mathrm{A} \mid & = a_{11} (a_{22} a_{33} - a_{32} a_{23}) - a_{12} (a_{21} a_{33} - a_{31} a_{23}) \\
& + a_{13} (a_{21} a_{32} - a_{31} a_{22})
\end{array}
$$।

### दूसरी पंक्ति के अनुदिश विस्तार

$R_2$ के अनुदिश विस्तार करने पर, हमें मिलता है
$$
\begin{array}{l}
\mid \mathrm{A} \mid = (-1)^{2+1} a_{21} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{2+2} a_{22} \left| \begin{array}{c c} a_{11} & a_{13} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{2+3} a_{23} \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{31} & a_{32} \end{array} \right| \\
= - a_{21} (a_{12} a_{33} - a_{32} a_{13}) + a_{22} (a_{11} a_{33} - a_{31} a_{13}) - a_{23} (a_{11} a_{32} - a_{31} a_{12})
\end{array}
$$।

### पहले स्तंभ के अनुदिश विस्तार

$C_1$ के अनुदिश विस्तार करने पर, हमें मिलता है
$$
\begin{array}{r l}
\mid \mathrm{A} \mid = & a_{11} (-1)^{1+1} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + a_{21} (-1)^{2+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + a_{31} (-1)^{3+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{22} & a_{23} \end{array} \right| \\
= & a_{11} (a_{22} a_{33} - a_{23} a_{32}) - a_{21} (a_{12} a_{33} - a_{13} a_{32}) + a_{31} (a_{12} a_{23} - a_{13} a_{22})
\end{array}
$$।

स्पष्ट रूप से, किसी भी पंक्ति या स्तंभ के अनुदिश विस्तार करने पर $|\mathrm{A}|$ का मान समान आता है।

## सारस का नियम

$3 \times 3$ सारणिक का मान निकालने का एक और तरीका सारस का नियम (Sarrus' rule) है। सारणिक के दाईं ओर उसके पहले दो स्तंभ दोबारा लिखें। फिर ऊपर-बाएँ से नीचे-दाएँ जाने वाले तीन विकर्णों के गुणनफलों का योग लें और उसमें से ऊपर-दाएँ से नीचे-बाएँ जाने वाले तीन विकर्णों के गुणनफलों का योग घटा दें।

**उदाहरण:** सारणिक $\Delta = \begin{vmatrix} 1 & 2 & 4 \\ -1 & 3 & 0 \\ 4 & 1 & 0 \end{vmatrix}$ का मान निकालें।

**हल (सारस के नियम से):** पहले दो स्तंभ दोबारा लिखने पर पहले तीन विकर्ण-गुणनफल हैं $1\cdot 3\cdot 0 = 0$, $2\cdot 0\cdot 4 = 0$ और $4\cdot(-1)\cdot 1 = -4$, जिनका योग $-4$ है। दूसरे तीन विकर्ण-गुणनफल हैं $4\cdot 3\cdot 4 = 48$, $1\cdot 0\cdot 1 = 0$ और $2\cdot(-1)\cdot 0 = 0$, जिनका योग $48$ है। अतः $\Delta = -4 - 48 = -52$।

**जाँच (विस्तार से):** ध्यान दें कि तीसरे स्तंभ में दो प्रविष्टियाँ शून्य हैं। इसलिए तीसरे स्तंभ ($C_3$) के अनुदिश विस्तार करने पर, हमें मिलता है
$$
\begin{array}{r l}
\Delta = 4 \left| \begin{array}{c c} -1 & 3 \\ 4 & 1 \end{array} \right| - 0 \left| \begin{array}{c c} 1 & 2 \\ 4 & 1 \end{array} \right| + 0 \left| \begin{array}{c c} 1 & 2 \\ -1 & 3 \end{array} \right| \\
= 4 (-1 - 12) - 0 + 0 = -52
\end{array}
$$।

## हल किया गया उदाहरण

**उदाहरण:** $\Delta = \begin{vmatrix} 0 & \sin \alpha & -\cos \alpha \\ -\sin \alpha & 0 & \sin \beta \\ \cos \alpha & -\sin \beta & 0 \end{vmatrix}$ का मान निकालें।
**हल:** हम पहली पंक्ति के अनुदिश विस्तार करते हैं।
$$
\Delta = 0 \left| \begin{array}{c c} 0 & \sin \beta \\ -\sin \beta & 0 \end{array} \right| - \sin \alpha \left| \begin{array}{c c} -\sin \alpha & \sin \beta \\ \cos \alpha & 0 \end{array} \right| + (-\cos \alpha) \left| \begin{array}{c c} -\sin \alpha & 0 \\ \cos \alpha & -\sin \beta \end{array} \right|
$$
$$
= - \sin \alpha (0 - \sin \beta \cos \alpha) - \cos \alpha (\sin \alpha \sin \beta - 0)
$$
$$
= \sin \alpha \sin \beta \cos \alpha - \cos \alpha \sin \alpha \sin \beta = 0
$$

## मुख्य बिंदु

*   एक $2 \times 2$ मैट्रिक्स $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}$ का सारणिक $\det (\mathrm{A}) = a_{11} a_{22} - a_{21} a_{12}$ है।
*   एक $3 \times 3$ सारणिक का विस्तार किसी भी पंक्ति या स्तंभ के अनुदिश किया जा सकता है, और सभी छह विस्तार समान मान देते हैं।
*   विस्तार में प्रत्येक पद का चिह्न $(-1)^{i+j}$ द्वारा निर्धारित होता है, जहाँ $i$ और $j$ अवयव के पंक्ति और स्तंभ सूचकांक (indices) हैं।
*   आसान गणना के लिए, उस पंक्ति या स्तंभ के अनुदिश सारणिक का विस्तार करें जिसमें शून्य की अधिकतम संख्या हो।
*   यदि $\mathrm{A} = k\mathrm{B}$ जहाँ $\mathrm{A}$ और $\mathrm{B}$ कोटि $n$ के वर्ग मैट्रिक्स हैं, तो $|\mathrm{A}| = k^n |\mathrm{B}|$, जहाँ $n$ वर्ग मैट्रिक्स की कोटि है।