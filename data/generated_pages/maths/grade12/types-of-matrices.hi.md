---
{
  "concept": "Types of Matrices",
  "slug": "types-of-matrices",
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
    "completion_tokens": 1975,
    "prompt_tokens": 2295,
    "total_tokens": 4270,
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
  "generated_at": "2026-10-19T13:40:43",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter3_010",
      "chapter": "chapter3",
      "section": "3.3 Types of Matrices"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter3_035",
      "chapter": "chapter3",
      "section": "3.4.5 Multiplication of matrices"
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
    "words": 1102,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "38/38",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'multiple' should read 'गुणज' but that does not appear on the page"
    ]
  },
  "terms": [
    "row matrix",
    "column matrix",
    "square matrix",
    "diagonal",
    "diagonal matrix",
    "scalar matrix",
    "identity matrix",
    "zero matrix",
    "null matrix"
  ]
}
---

# मैट्रिक्स के प्रकार

मैट्रिक्स (Matrices) संख्याओं, प्रतीकों या व्यंजकों की आयताकार सारणियाँ होती हैं जिन्हें पंक्तियों (rows) और स्तंभों (columns) में व्यवस्थित किया जाता है। इनका उपयोग रैखिक समीकरणों (linear equations) के निकाय को दर्शाने और हल करने, ज्यामिति में रूपांतरण (transformations) करने और वास्तविक दुनिया के डेटा को मॉडल करने के लिए किया जाता है। मैट्रिक्स के विभिन्न प्रकारों को समझना बहुत महत्वपूर्ण है क्योंकि किसी मैट्रिक्स की विशिष्ट संरचना यह निर्धारित करती है कि उस पर कौन-सी गणितीय संक्रियाएँ (mathematical operations) की जा सकती हैं। इस खंड में, हम उनके आयामों (dimensions) और उनके अवयवों (elements) के मानों के आधार पर मैट्रिक्स के विभिन्न वर्गीकरणों का अध्ययन करेंगे।

## पंक्ति और स्तंभ मैट्रिक्स (Row and Column Matrices)

पंक्ति मैट्रिक्स (row matrix) एक ऐसी मैट्रिक्स है जिसमें केवल एक ही पंक्ति होती है। इसका मतलब है कि इसमें एक पंक्ति और कई स्तंभ होते हैं, जिससे इसका क्रम (order) $1 \times n$ होता है। उदाहरण के लिए, $B=\left[-\frac{1}{2},\ \sqrt{5},\ 2,\ 3\right]_{1\times4}$ एक पंक्ति मैट्रिक्स है। सामान्य तौर पर, $B = [b_{ij}]_{1 \times n}$ क्रम $1 \times n$ की एक पंक्ति मैट्रिक्स है।

दूसरी ओर, स्तंभ मैट्रिक्स (column matrix) एक ऐसी मैट्रिक्स है जिसमें केवल एक ही स्तंभ होता है। इसका मतलब है कि इसमें कई पंक्तियाँ और एक स्तंभ होता है, जिससे इसका क्रम $m \times 1$ होता है। उदाहरण के लिए, $\mathbf{A} = \begin{bmatrix} 0 \\ \sqrt{3} \\ -1 \\ 1/2 \end{bmatrix}$ क्रम $4 \times 1$ की एक स्तंभ मैट्रिक्स है। सामान्य तौर पर, $\mathrm{A} = [a_{ij}]_{m\times 1}$ क्रम $m\times 1$ की एक स्तंभ मैट्रिक्स है।

## वर्ग और विकर्ण मैट्रिक्स (Square and Diagonal Matrices)

वर्ग मैट्रिक्स (square matrix) एक ऐसी मैट्रिक्स है जिसमें पंक्तियों की संख्या स्तंभों की संख्या के बराबर होती है। इस प्रकार एक $m \times n$ मैट्रिक्स को वर्ग मैट्रिक्स कहा जाता है यदि $m = n$ हो और इसे 'n' क्रम का वर्ग मैट्रिक्स कहा जाता है। उदाहरण के लिए $A=\begin{bmatrix}3&-1&0\\ \frac{3}{2}&3\sqrt{2}&1\\ 4&3&-1\end{bmatrix}$ क्रम 3 की एक वर्ग मैट्रिक्स है। सामान्य तौर पर, $\mathrm{A} = [a_{ij}]_{m\times m}$ क्रम $m$ की एक वर्ग मैट्रिक्स है।

यदि $\mathrm{A} = [a_{ij}]$ क्रम $n$ की एक वर्ग मैट्रिक्स है, तो अवयवों (entries) $a_{11}, a_{22}, \ldots, a_{nn}$ को मैट्रिक्स A का विकर्ण (diagonal) कहा जाता है। उदाहरण के लिए, यदि $\mathrm{A} = \begin{bmatrix} 1 & -3 & 1 \\ 2 & 4 & -1 \\ 3 & 5 & 6 \end{bmatrix}$ है, तो A के विकर्ण के अवयव 1, 4, 6 हैं।

विकर्ण मैट्रिक्स (diagonal matrix) एक विशेष प्रकार की वर्ग मैट्रिक्स है जहाँ सभी गैर-विकर्ण (non-diagonal) अवयव शून्य होते हैं। औपचारिक रूप से, एक वर्ग मैट्रिक्स $\mathrm{B} = [b_{ij}]_{m\times m}$ को विकर्ण मैट्रिक्स कहा जाता है यदि $b_{ij} = 0$ हो, जब $i\neq j$ हो। उदाहरण के लिए, $B = \begin{bmatrix} -1 & 0 \\ 0 & 2 \end{bmatrix}$ और $C = \begin{bmatrix} -1.1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$ क्रमशः 2 और 3 क्रम की विकर्ण मैट्रिक्स हैं।

## अदिश और इकाई मैट्रिक्स (Scalar and Identity Matrices)

अदिश मैट्रिक्स (scalar matrix) एक विकर्ण मैट्रिक्स है जिसमें सभी विकर्ण अवयव एक ही स्थिरांक (constant) मान $k$ के बराबर होते हैं। दूसरे शब्दों में, एक वर्ग मैट्रिक्स $\mathrm{B} = [b_{ij}]_{n \times n}$ को अदिश मैट्रिक्स कहा जाता है यदि $b_{ij} = 0$ हो, जब $i\neq j$ हो और $i = j$ होने पर $b_{ij} = k$ हो, जहाँ $k$ कोई अचर है। उदाहरण के लिए, $\mathrm{A} = [ 3 ], \quad \mathrm{B} = \left[ \begin{array}{c c} - 1 & 0 \\ 0 & - 1 \end{array} \right], \quad \mathrm{C} = \left[ \begin{array}{c c c} \sqrt {3} & 0 & 0 \\ 0 & \sqrt {3} & 0 \\ 0 & 0 & \sqrt {3} \end{array} \right]$ क्रमशः 1, 2 और 3 क्रम की अदिश मैट्रिक्स हैं।

इकाई मैट्रिक्स (identity matrix) एक विशेष प्रकार की अदिश मैट्रिक्स है जहाँ सभी विकर्ण अवयव 1 होते हैं और बाकी सभी शून्य होते हैं। दूसरे शब्दों में, वर्ग मैट्रिक्स $\mathrm{A} = [a_{ij}]_{n \times n}$ एक इकाई मैट्रिक्स है, यदि $i = j$ होने पर $a_{ij} = 1$ और $i \neq j$ होने पर $a_{ij} = 0$ हो। हम $n$ क्रम की इकाई मैट्रिक्स को $\mathrm{I}_n$ से दर्शाते हैं। उदाहरण के लिए, $\begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix}$ और $\begin{bmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{bmatrix}$ क्रमशः 2 और 3 क्रम की इकाई मैट्रिक्स हैं। ध्यान दें कि एक अदिश मैट्रिक्स तब इकाई मैट्रिक्स होती है जब $k = 1$ हो।

## शून्य मैट्रिक्स (Zero Matrix)

शून्य मैट्रिक्स (zero matrix), जिसे शून्यक मैट्रिक्स (null matrix) भी कहा जाता है, एक ऐसी मैट्रिक्स है जिसमें सभी अवयव शून्य होते हैं। उदाहरण के लिए, $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, और $[0, 0]$ सभी शून्य मैट्रिक्स हैं। हम शून्य मैट्रिक्स को $\mathrm{O}$ से दर्शाते हैं।

## हल किया गया उदाहरण (Worked example)

आइए एक वर्ग मैट्रिक्स $\mathrm{A} = \begin{bmatrix} 5 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 5 \end{bmatrix}$ पर विचार करें। यह निर्धारित करने के लिए कि क्या यह एक अदिश मैट्रिक्स है, हम जाँच करते हैं कि क्या यह एक विकर्ण मैट्रिक्स है और क्या इसके विकर्ण अवयव बराबर हैं। गैर-विकर्ण अवयव सभी शून्य हैं, इसलिए यह एक विकर्ण मैट्रिक्स है। विकर्ण अवयव 5, 5, और 5 हैं, जो सभी स्थिरांक $k = 5$ के बराबर हैं। इसलिए, यह मैट्रिक्स क्रम 3 की एक अदिश मैट्रिक्स है।

## मुख्य बिंदु (Key points)

*   एक पंक्ति मैट्रिक्स में केवल एक पंक्ति होती है, जिससे इसका क्रम $1 \times n$ होता है।
*   एक स्तंभ मैट्रिक्स में केवल एक स्तंभ होता है, जिससे इसका क्रम $m \times 1$ होता है।
*   एक वर्ग मैट्रिक्स में पंक्तियों और स्तंभों की संख्या बराबर होती है, जिससे इसका क्रम $n \times n$ होता है।
*   एक वर्ग मैट्रिक्स के विकर्ण में ऊपर-बाएँ से नीचे-दाएँ तक के अवयव शामिल होते हैं।
*   एक विकर्ण मैट्रिक्स में गैर-विकर्ण अवयव शून्य के बराबर होते हैं।
*   एक अदिश मैट्रिक्स एक ऐसी विकर्ण मैट्रिक्स है जिसमें सभी विकर्ण अवयव एक ही स्थिरांक $k$ के बराबर होते हैं।
*   एक इकाई मैट्रिक्स एक अदिश मैट्रिक्स है जहाँ स्थिरांक $k$ 1 के बराबर होता है।
*   एक शून्य मैट्रिक्स के सभी अवयव शून्य के बराबर होते हैं।