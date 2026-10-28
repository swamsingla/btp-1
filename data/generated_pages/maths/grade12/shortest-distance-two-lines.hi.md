---
{
  "concept": "Shortest Distance Between Two Lines",
  "slug": "shortest-distance-two-lines",
  "grade": 12,
  "language": "hi",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 3015,
    "prompt_tokens": 3369,
    "total_tokens": 6384,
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
  "generated_at": "2026-10-19T13:39:33",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_018",
      "chapter": "chapter5",
      "section": "11.5 Shortest Distance between Two Lines"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_020",
      "chapter": "chapter5",
      "section": "11.5.1 Distance between two skew lines"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_023",
      "chapter": "chapter5",
      "section": "11.5.2 Distance between parallel lines"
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
    "words": 1595,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "39/39",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 11/12 declared terms are not bracketed with their English word (['shortest distance', 'intersecting lines', 'parallel lines', 'perpendicular distance'])"
    ]
  },
  "terms": [
    "shortest distance",
    "intersecting lines",
    "parallel lines",
    "perpendicular distance",
    "skew lines",
    "non coplanar",
    "vector equation",
    "position vector",
    "direction vector",
    "cross product",
    "dot product",
    "cartesian form"
  ]
}
---

# दो रेखाओं के बीच की न्यूनतम दूरी

जब आप अपने कमरे या किसी इमारत में चारों ओर देखते हैं, तो आपको हर जगह रेखाएँ दिखाई देती हैं: मेज के किनारे, छत का कोना, या खिड़की की चौखट। त्रि-आयामी ज्यामिति में, इन रेखाओं में से किन्हीं दो के बीच की दूरी ज्ञात करना एक मूलभूत कौशल है। यह अवधारणा चलती हुई वस्तुओं के रास्तों, संरचनाओं के डिज़ाइन और सड़कों की रूपरेखा पर लागू होती है। दो रेखाओं के बीच की न्यूनतम दूरी उस सबसे छोटे रेखाखंड की लंबाई है जो एक रेखा के किसी बिंदु को दूसरी रेखा के किसी बिंदु से जोड़ता है। अंतरिक्ष में रेखाओं की स्थिति के आधार पर, यह दूरी शून्य हो सकती है, एक लंब की लंबाई हो सकती है, या सूत्र से निकाला गया कोई अन्य मान हो सकती है।

## प्रतिच्छेदक और समानांतर रेखाएँ

त्रि-आयामी अंतरिक्ष में, दो रेखाएँ कुछ विशिष्ट तरीकों से परस्पर क्रिया कर सकती हैं। यदि दो रेखाएँ एक बिंदु पर प्रतिच्छेद करती हैं, तो उनके बीच की न्यूनतम दूरी शून्य होती है, क्योंकि उनका एक उभयनिष्ठ बिंदु होता है। यह सबसे सीधा मामला है। दूसरी ओर, यदि दो रेखाएँ समानांतर हैं, तो वे कभी नहीं मिलतीं बल्कि एक ही तल में स्थित होती हैं। समानांतर रेखाओं के लिए, न्यूनतम दूरी को लंबवत दूरी के रूप में परिभाषित किया जाता है, जो एक रेखा पर एक बिंदु से दूसरी रेखा पर खींचे गए लंब की लंबाई है। 

कल्पना करें कि दो समानांतर रेलवे पटरियाँ क्षितिज तक फैली हुई हैं। उनके बीच की न्यूनतम दूरी पटरियों के आर-पार पूरी तरह से लंबवत रखी गई एक सीढ़ी की लंबाई है। सदिशों का उपयोग करके इस दूरी को ज्ञात करने के लिए, मान लें कि $l_1$ और $l_2$ दो समानांतर रेखाएँ हैं जिनके सदिश समीकरण $\vec{r} = \vec{a}_1 + \lambda \vec{b}$ और $\vec{r} = \vec{a}_2 + \mu \vec{b}$ हैं। यहाँ, $\vec{a}_1$, $l_1$ पर एक बिंदु S का स्थिति सदिश है और $\vec{a}_2$, $l_2$ पर एक बिंदु T का स्थिति सदिश है। चूँकि रेखाएँ सह-समतलीय हैं, रेखाओं के बीच की दूरी T से $l_1$ पर गिराए गए लंब की लंबाई है। यदि लंब का पाद P है, तो यह दूरी $|\mathrm{PT}|$ है। 

सदिश $\overrightarrow{\mathrm{ST}}$, $\vec{a}_2 - \vec{a}_1$ के बराबर है। यदि $\theta$ सदिशों $\overrightarrow{\mathrm{ST}}$ और $\vec{b}$ के बीच का कोण है, तो $\vec{b} \times \overrightarrow{\mathrm{ST}} = (\mid \vec{b} \mid \mid \overrightarrow{\mathrm{ST}} \mid \sin \theta) \hat{n}$। चूँकि $\mathrm{PT} = \mathrm{ST} \sin \theta$ है, पिछले समीकरण में $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$ रखने पर $\vec{b} \times (\vec{a}_2 - \vec{a}_1) = |\vec{b}|\, \mathrm{PT}\, \hat{n}$ मिलता है। दोनों पक्षों का परिमाण लेने पर $\left| \vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1}) \right| = \left| \vec {b} \right| \mathrm{PT}$ प्राप्त होता है। अतः, दी गई समानांतर रेखाओं के बीच की दूरी $d = \left| \overrightarrow {\mathrm{PT}} \right| = \left| \frac {\vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1})}{\left| \vec {b} \right|} \right|$ है।

## विषमतलीय रेखाएँ

अंतरिक्ष में ऐसी रेखाएँ होती हैं जो न तो प्रतिच्छेद करती हैं और न ही समानांतर होती हैं। रेखाओं के ऐसे जोड़े सह-समतलीय (एक ही तल में) नहीं होते और विषमतलीय रेखाएँ (skew lines) कहलाते हैं। उदाहरण के लिए, कमरे की छत पर तिरछी जाती कोई रेखा और फ़र्श पर किसी दूसरी दिशा में जाती कोई रेखा आपस में न मिलती हैं, न समानांतर होती हैं, इसलिए वे विषमतलीय हैं। 

दो रेखाओं के बीच की न्यूनतम दूरी से हमारा तात्पर्य एक रेखा के एक बिंदु को दूसरी रेखा के एक बिंदु से इस प्रकार जोड़ना है कि इस प्रकार प्राप्त रेखाखंड की लंबाई सबसे छोटी हो। विषमतलीय रेखाओं के लिए, न्यूनतम दूरी की रेखा दोनों रेखाओं के लंबवत होगी। दो विषमतलीय रेखाओं के बीच की न्यूनतम दूरी निर्धारित करने के लिए, मान लें कि $l_1$ और $l_2$ समीकरणों $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ और $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$ वाली दो विषमतलीय रेखाएँ हैं। $l_1$ पर कोई भी बिंदु S लें जिसका स्थिति सदिश $\vec{a}_1$ है और $l_2$ पर T लें, जिसका स्थिति सदिश $\vec{a}_2$ है। तब न्यूनतम दूरी सदिश का परिमाण न्यूनतम दूरी की रेखा की दिशा में ST के प्रक्षेप के परिमाण के बराबर होगा।

यदि $\overrightarrow{\mathrm{PQ}}$ रेखाओं $l_1$ और $l_2$ के बीच का न्यूनतम दूरी सदिश है, तो यह $\vec{b}_1$ और $\vec{b}_2$ दोनों के लंबवत होने के कारण, $\overrightarrow{\mathrm{PQ}}$ के अनुदिश मात्रक सदिश $\hat{n}$, $\hat{n} = \frac {\vec {b} _ {1} \times \vec {b} _ {2}}{| \vec {b} _ {1} \times \vec {b} _ {2} |}$ होगा। तब $\overrightarrow {\mathrm{PQ}} = d \hat{n}$, जहाँ $d$ न्यूनतम दूरी सदिश का परिमाण है। मान लें कि $\theta$, $\overrightarrow{\mathrm{ST}}$ और $\overrightarrow{\mathrm{PQ}}$ के बीच का कोण है। तब $\mathrm{PQ} = \mathrm{ST} | \cos \theta |$। 

$\cos \theta = \left| \frac {\overrightarrow {\mathrm{PQ}} \cdot \overrightarrow {\mathrm{ST}}}{| \overrightarrow {\mathrm{PQ}} | | \overrightarrow {\mathrm{ST}} |} \right|$। मान रखने पर, $\cos \theta = \left| \frac {d \hat{n} \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{d \mathrm{ST}} \right|$। चूँकि $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$, यह $\left| \frac {(\vec {b} _ {1} \times \vec {b} _ {2}) \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{\mathrm{ST} \left| \vec {b} _ {1} \times \vec {b} _ {2} \right|} \right|$ बन जाता है। अतः, आवश्यक न्यूनतम दूरी $d = \left| \frac {\left(\vec {b} _ {1} \times \vec {b} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\left| \vec {b} _ {1} \times \vec {b} _ {2} \right|} \right|$ है।

कार्तीय रूप में, रेखाओं $l_1: \frac {x - x _ {1}}{a _ {1}} = \frac {y - y _ {1}}{b _ {1}} = \frac {z - z _ {1}}{c _ {1}}$ और $l_2: \frac {x - x _ {2}}{a _ {2}} = \frac {y - y _ {2}}{b _ {2}} = \frac {z - z _ {2}}{c _ {2}}$ के बीच की न्यूनतम दूरी $\frac {\left| \begin{array}{c c c} x _ {2} - x _ {1} & y _ {2} - y _ {1} & z _ {2} - z _ {1} \\ a _ {1} & b _ {1} & c _ {1} \\ a _ {2} & b _ {2} & c _ {2} \end{array} \right|}{\sqrt {(b _ {1} c _ {2} - b _ {2} c _ {1}) ^ {2} + (c _ {1} a _ {2} - c _ {2} a _ {1}) ^ {2} + (a _ {1} b _ {2} - a _ {2} b _ {1}) ^ {2}}}$ है।

## हल किया गया उदाहरण

आइए विषमतलीय रेखाओं के नियम को एक विशिष्ट समस्या पर लागू करें। रेखाओं $l_1$ और $l_2$ के बीच की न्यूनतम दूरी ज्ञात करें जिनके सदिश समीकरण $\vec {r} = \hat {i} + \hat {j} + \lambda (2 \hat {i} - \hat {j} + \hat {k})$ और $\vec {r} = 2 \hat {i} + \hat {j} - \hat {k} + \mu (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$ हैं। इनकी तुलना $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ और $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$ से करने पर, हमें $\vec {a} _ {1} = \hat {i} + \hat {j}$, $\vec {b} _ {1} = 2 \hat {i} - \hat {j} + \hat {k}$, $\vec {a} _ {2} = 2 \hat {i} + \hat {j} - \hat {k}$ और $\vec {b} _ {2} = 3 \hat {i} - 5 \hat {j} + 2 \hat {k}$ प्राप्त होता है। 

इसलिए, $\vec {a} _ {2} - \vec {a} _ {1} = \hat {i} - \hat {k}$ और $\vec {b} _ {1} \times \vec {b} _ {2} = (2 \hat {i} - \hat {j} + \hat {k}) \times (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$। क्रॉस गुणनफल की गणना करने पर $\left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 2 & - 1 & 1 \\ 3 & - 5 & 2 \end{array} \right| = 3 \hat {i} - \hat {j} - 7 \hat {k}$ प्राप्त होता है। तो $\left| \vec {b} _ {1} \times \vec {b} _ {2} \right| = \sqrt {9 + 1 + 4 9} = \sqrt {5 9}$ है। 

अतः, दी गई रेखाओं के बीच की न्यूनतम दूरी $d = \left| \frac {\left(\vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\mid \vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2} \mid} \right| = \frac {| 3 - 0 + 7 |}{\sqrt {5 9}} = \frac {1 0}{\sqrt {5 9}}$ है।

## मुख्य बिंदु

* यदि अंतरिक्ष में दो रेखाएँ एक बिंदु पर प्रतिच्छेद करती हैं, तो उनके बीच की न्यूनतम दूरी शून्य होती है।
* यदि अंतरिक्ष में दो रेखाएँ समानांतर हैं, तो उनके बीच की न्यूनतम दूरी लंबवत दूरी होती है।
* विषमतलीय रेखाएँ सह-समतलीय नहीं होती हैं, जिसका अर्थ है कि वे न तो प्रतिच्छेद करती हैं और न ही समानांतर होती हैं।
* विषमतलीय रेखाओं के लिए, न्यूनतम दूरी सदिश दोनों रेखाओं के लंबवत होता है, और इसका परिमाण दिशा सदिशों के क्रॉस गुणनफल और प्रत्येक रेखा पर एक बिंदु को जोड़ने वाले सदिश के डॉट गुणनफल का उपयोग करके ज्ञात किया जाता है।
* समानांतर रेखाओं के लिए, दूरी दिशा सदिश और प्रत्येक रेखा पर एक बिंदु को जोड़ने वाले सदिश के क्रॉस गुणनफल का परिमाण लेकर, दिशा सदिश के परिमाण से विभाजित करके ज्ञात की जाती है।