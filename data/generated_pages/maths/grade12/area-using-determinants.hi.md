---
{
  "concept": "Area of Triangle Using Determinants",
  "slug": "area-using-determinants",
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
    "completion_tokens": 1432,
    "prompt_tokens": 1859,
    "total_tokens": 3291,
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
  "generated_at": "2026-10-19T13:37:29",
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
    "words": 709,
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

# सारणिक का उपयोग करके त्रिभुज का क्षेत्रफल

किसी त्रिभुज का क्षेत्रफल उसके शीर्षों (vertices) के निर्देशांकों (coordinates) का उपयोग करके ज्ञात किया जा सकता है। जिस त्रिभुज के शीर्ष $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, और $(x_{3}, y_{3})$ हैं, उसका क्षेत्रफल व्यंजक $\frac{1}{2}[x_{1}(y_{2}-y_{3}) + x_{2}(y_{3}-y_{1}) + x_{3}(y_{1}-y_{2})]$ है। इस व्यंजक को सारणिक (determinant) के रूप में $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x _ {1} & y _ {1} & 1 \\ x _ {2} & y _ {2} & 1 \\ x _ {3} & y _ {3} & 1 \end{array} \right|$ के रूप में लिखा जा सकता है। यह विधि निर्देशांक ज्यामिति में एक शक्तिशाली उपकरण है, जो क्षेत्रफल की संक्षिप्त और व्यवस्थित गणना की अनुमति देती है।

## सारणिक सूत्र

सारणिक एक विशेष संख्या है जिसकी गणना एक वर्ग मैट्रिक्स (square matrix) से की जा सकती है। एक $2 \times 2$ मैट्रिक्स $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ के लिए, सारणिक को $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$ के रूप में परिभाषित किया गया है। त्रिभुज का क्षेत्रफल ज्ञात करने के लिए, हम एक $3 \times 3$ मैट्रिक्स का उपयोग करते हैं जहाँ पहले स्तंभ में $x$-निर्देशांक, दूसरे स्तंभ में $y$-निर्देशांक, और तीसरे स्तंभ में प्रत्येक शीर्ष के लिए स्थिरांक $1$ होता है।

त्रिभुज के क्षेत्रफल का सूत्र $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$ है। निरपेक्ष मान (absolute value) लिया जाता है क्योंकि क्षेत्रफल एक धनात्मक राशि है। यदि क्षेत्रफल दिया गया है, तो हम गणना के लिए सारणिक के धनात्मक और ऋणात्मक दोनों मानों का उपयोग कर सकते हैं।

## सारणिक की गणना

क्षेत्रफल की गणना करने के लिए, हम पहली पंक्ति (row) के अनुदिश $3 \times 3$ सारणिक का विस्तार करते हैं। सूत्र $\frac {1}{2} [ x_{1} (y_{2} \cdot 1 - 1 \cdot y_{3}) - y_{1} (x_{2} \cdot 1 - 1 \cdot x_{3}) + 1 (x_{2} y_{3} - y_{2} x_{3}) ]$ है। इसे सरल करने पर $\frac {1}{2} [ x_{1} (y_{2} - y_{3}) - y_{1} (x_{2} - x_{3}) + (x_{2} y_{3} - x_{3} y_{2}) ]$ प्राप्त होता है।

तीन संरेख बिंदुओं (collinear points) द्वारा बनाए गए त्रिभुज का क्षेत्रफल शून्य होता है। ऐसा इसलिए है क्योंकि बिंदु एक सीधी रेखा पर स्थित होते हैं, इसलिए वे गैर-शून्य क्षेत्रफल वाला त्रिभुज नहीं बनाते हैं।

## हल किया गया उदाहरण

उस त्रिभुज का क्षेत्रफल ज्ञात करें जिसके शीर्ष (3, 8), (-4, 2) और (5, 1) हैं।

समाधान:
त्रिभुज का क्षेत्रफल इस प्रकार दिया गया है
$$
\Delta = \frac {1}{2} \left| \begin{array}{c c c} 3 & 8 & 1 \\ - 4 & 2 & 1 \\ 5 & 1 & 1 \end{array} \right|
$$

पहली पंक्ति के अनुदिश सारणिक का विस्तार करते हुए:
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

## मुख्य बिंदु
- $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, और $(x_{3}, y_{3})$ शीर्षों वाले त्रिभुज का क्षेत्रफल $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$ द्वारा दिया जाता है।
- निरपेक्ष मान लिया जाता है क्योंकि क्षेत्रफल एक धनात्मक राशि है।
- यदि क्षेत्रफल दिया गया है, तो गणना के लिए सारणिक के धनात्मक और ऋणात्मक दोनों मानों का उपयोग करें।
- तीन संरेख बिंदुओं द्वारा बनाए गए त्रिभुज का क्षेत्रफल शून्य होता है।
- सूत्र का विस्तार किसी भी पंक्ति या स्तंभ के अनुदिश किया जा सकता है।