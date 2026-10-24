---
{
  "concept": "Cross (Vector) Product",
  "slug": "cross-product",
  "grade": 12,
  "language": "hi",
  "subject": "maths",
  "area": "Vectors",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2220,
    "prompt_tokens": 2503,
    "total_tokens": 4723,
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
  "generated_at": "2026-10-19T13:37:58",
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
    "words": 1002,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'unit' should read 'इकाई' but that does not appear on the page",
      "brackets: 3/6 declared terms are not bracketed with their English word (['vector product', 'right-handed coordinate system', 'unit vector'])"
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

# क्रॉस (वेक्टर) गुणनफल

क्रॉस गुणनफल (cross product) त्रि-आयामी (three-dimensional) स्थान में दो वेक्टर्स को गुणा करने का एक तरीका है। डॉट गुणनफल (dot product) के विपरीत, जो एक अदिश (scalar) परिणाम देता है, क्रॉस गुणनफल एक नया वेक्टर देता है। यह वेक्टर दो मूल वेक्टर्स द्वारा बनाए गए तल (plane) के लंबवत (perpendicular) होता है। क्रॉस गुणनफल भौतिकी और इंजीनियरिंग में टॉर्क, कोणीय संवेग (angular momentum), और समानांतर चतुर्भुज और त्रिभुज जैसे ज्यामितीय आकारों के क्षेत्रफल की गणना करने के लिए बहुत उपयोगी है।

## दक्षिणावर्त (राइट-हैंडेड) निर्देशांक पद्धति

क्रॉस गुणनफल को परिभाषित करने से पहले, हमें दक्षिणावर्त (राइट-हैंडेड) आयताकार निर्देशांक पद्धति को समझना होगा। इस पद्धति में, जब धनात्मक $x$-अक्ष को वामावर्त (counterclockwise) दिशा में धनात्मक $y$-अक्ष की ओर घुमाया जाता है, तो एक राइट-हैंडेड (मानक) पेंच धनात्मक $z$-अक्ष की दिशा में आगे बढ़ेगा।

आप इसे अपने दाहिने हाथ का उपयोग करके भी याद रख सकते हैं। अपने अंगूठे को धनात्मक $z$-अक्ष की दिशा में रखें। अपनी उंगलियों को धनात्मक $x$-अक्ष से दूर धनात्मक $y$-अक्ष की दिशा में मोड़ें।

## वेक्टर गुणनफल की परिभाषा

दो गैर-शून्य (nonzero) वेक्टर्स $\vec{a}$ और $\vec{b}$ के वेक्टर गुणनफल को $\vec{a} \times \vec{b}$ द्वारा दर्शाया जाता है और इसे इस प्रकार परिभाषित किया गया है:

$$
\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n},
$$

जहाँ:
*   $\theta$, $\vec{a}$ और $\vec{b}$ के बीच का कोण है, जहाँ $0 \leq \theta \leq \pi$।
*   $\hat{n}$ एक यूनिट वेक्टर है जो $\vec{a}$ और $\vec{b}$ दोनों के लंबवत है।
*   वेक्टर्स $\vec{a}$, $\vec{b}$, और $\hat{n}$ को एक राइट-हैंडेड सिस्टम बनाना चाहिए। इसका मतलब है कि $\vec{a}$ से $\vec{b}$ की ओर घुमाया गया सिस्टम $\hat{n}$ की दिशा में आगे बढ़ता है।

यदि या तो $\vec{a} = \vec{0}$ या $\vec{b} = \vec{0}$ है, तो हम $\vec{a} \times \vec{b} = \vec{0}$ परिभाषित करते हैं।

## वेक्टर गुणनफल के गुण

क्रॉस गुणनफल के कई महत्वपूर्ण गुण और अवलोकन हैं।

1.  $\vec{a} \times \vec{b}$ एक वेक्टर है।
2.  यदि $\vec{a}$ और $\vec{b}$ समानांतर (या संरेखीय/collinear) हैं, तो $\vec{a} \times \vec{b} = \vec{0}$। ऐसा इसलिए होता है क्योंकि $\theta = 0$ या $\pi$, जिससे $\sin \theta = 0$ हो जाता है।
3.  यदि $\theta = \frac{\pi}{2}$ है, तो $|\vec{a} \times \vec{b}| = |\vec{a}| |\vec{b}|$।
4.  परस्पर लंबवत मात्रक (यूनिट) वेक्टर्स $\hat{i}, \hat{j}, \hat{k}$ के लिए, हमारे पास है:
    $$ \begin{array}{l} \hat {i} \times \hat {i} = \hat {j} \times \hat {j} = \hat {k} \times \hat {k} = \vec {0} \\ \hat {i} \times \hat {j} = \hat {k}, \quad \hat {j} \times \hat {k} = \hat {i}, \quad \hat {k} \times \hat {i} = \hat {j} \end{array} $$
5.  दो वेक्टर्स $\vec{a}$ और $\vec{b}$ के बीच का कोण इस प्रकार ज्ञात किया जा सकता है:
    $$ \sin \theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}|\,|\vec{b}|} $$
6.  वेक्टर गुणनफल विनिमेय (commutative) नहीं है। हमारे पास हमेशा $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$ होता है।
7.  अविनिमेयता के गुण से, हमें मिलता है:
    $$ \hat {j} \times \hat {i} = - \hat {k}, \quad \hat {k} \times \hat {j} = - \hat {i}, \quad \hat {i} \times \hat {k} = - \hat {j}. $$
8.  यदि $\vec{a}$ और $\vec{b}$ किसी त्रिभुज की दो सन्निकट (adjacent) भुजाओं को दर्शाते हैं, तो इसका क्षेत्रफल $\frac {1}{2} | \vec {a} \times \vec {b} |$ होगा।
9.  यदि $\vec{a}$ और $\vec{b}$ किसी समानांतर चतुर्भुज की दो सन्निकट भुजाओं को दर्शाते हैं, तो इसका क्षेत्रफल $|\vec{a} \times \vec{b} |$ होगा।

## वितरणशीलता और घटक रूप

वेक्टर गुणनफल जोड़ (addition) पर वितरणात्मक (distributive) होता है। यदि $\vec{a}, \vec{b}, \vec{c}$ वेक्टर्स हैं और $\lambda$ एक अदिश है, तो:
*   $\vec{a} \times (\vec{b} +\vec{c}) = \vec{a} \times \vec{b} +\vec{a} \times \vec{c}$
*   $\lambda (\vec{a}\times \vec{b}) = (\lambda \vec{a})\times \vec{b} = \vec{a}\times (\lambda \vec{b})$

यदि $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ और $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ है, तो उनका क्रॉस गुणनफल होगा:
$$ \vec {a} \times \vec {b} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ a _ {1} & a _ {2} & a _ {3} \\ b _ {1} & b _ {2} & b _ {3} \end{array} \right| $$

## हल किया गया उदाहरण

आइए एक ऐसे त्रिभुज का क्षेत्रफल ज्ञात करें जिसके शीर्ष (vertices) A(1, 1, 1), B(1, 2, 3), और C(2, 3, 1) हैं।

सबसे पहले, हम त्रिभुज की दो भुजाओं को दर्शाने वाले वेक्टर्स ज्ञात करते हैं:
$\overrightarrow{\mathrm{AB}} = \hat{j} + 2\hat{k}$
$\overrightarrow{\mathrm{AC}} = \hat{i} + 2\hat{j}$

त्रिभुज का क्षेत्रफल $\frac{1}{2} |\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}}|$ है।

अब, हम क्रॉस गुणनफल की गणना करते हैं:
$$
\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 0 & 1 & 2 \\ 1 & 2 & 0 \end{array} \right| = - 4 \hat {i} + 2 \hat {j} - \hat {k}
$$

इसके बाद, हम इस परिणामी वेक्टर का परिमाण (magnitude) ज्ञात करते हैं:
$$
\left| \overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}} \right| = \sqrt{16 + 4 + 1} = \sqrt{21}
$$

अंत में, हम त्रिभुज का क्षेत्रफल ज्ञात करते हैं:
$$
\text{क्षेत्रफल} = \frac{1}{2} \left| \overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}} \right| = \frac{\sqrt{21}}{2} \text{ वर्ग इकाई}
$$

## मुख्य बिंदु

*   दो वेक्टर्स $\vec{a}$ और $\vec{b}$ का क्रॉस गुणनफल दोनों के लंबवत एक वेक्टर होता है, जिसे $\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n}$ द्वारा दर्शाया जाता है।
*   दिशा राइट-हैंडेड निर्देशांक पद्धति से तय होती है। क्रम बदलने पर चिह्न बदल जाता है: $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$, इसलिए क्रॉस गुणनफल विनिमेय नहीं है।
*   यदि $\vec{a}$ और $\vec{b}$ समानांतर हों तो $\vec{a} \times \vec{b} = \vec{0}$, और $\theta = \frac{\pi}{2}$ होने पर $|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|$।
*   दो सन्निकट वेक्टर्स द्वारा बनाए गए त्रिभुज का क्षेत्रफल उनके क्रॉस गुणनफल के परिमाण का आधा होता है।
*   दो सन्निकट वेक्टर्स द्वारा बनाए गए समानांतर चतुर्भुज का क्षेत्रफल उनके क्रॉस गुणनफल का परिमाण होता है।
*   क्रॉस गुणनफल की गणना $\hat{i}, \hat{j}, \hat{k}$ के साथ 3x3 मैट्रिक्स के सारणिक (determinant) का उपयोग करके की जा सकती है।