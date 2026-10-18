---
{
  "concept": "Derivatives — First Principles",
  "slug": "derivatives-first-principles",
  "grade": 11,
  "language": "hi",
  "subject": "maths",
  "area": "Calculus",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1478,
    "prompt_tokens": 1801,
    "total_tokens": 3279,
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
  "generated_at": "2026-10-18T20:33:02",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_037",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 807,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "16/16",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'even' should read 'सम' but that does not appear on the page",
      "brackets: 4/8 declared terms are not bracketed with their English word (['derivative', 'first principle', 'tangent', 'leibniz rule'])"
    ]
  },
  "terms": [
    "derivative",
    "first principle",
    "limit",
    "difference quotient",
    "tangent",
    "slope",
    "leibniz notation",
    "leibniz rule"
  ]
}
---

# अवकलज — प्रथम सिद्धांत (Derivatives — First Principles)

किसी बिंदु पर किसी फलन (function) का अवकलज यह मापता है कि फलन का मान अपने चर के संबंध में किस दर से बदल रहा है। यह अवधारणा वास्तविक दुनिया की स्थितियों में बहुत महत्वपूर्ण है, जैसे कि पानी की गहराई के आधार पर यह अनुमान लगाना कि कोई जलाशय कब उफन जाएगा या किसी उपग्रह का सटीक वेग निर्धारित करना। किसी बिंदु पर अवकलज उस विशिष्ट बिंदु पर फलन में होने वाले परिवर्तन को मापता है।

## प्रथम सिद्धांत की परिभाषा (The First Principle Definition)

अवकलज का प्रथम सिद्धांत किसी भी दिए गए बिंदु पर फलन के परिवर्तन की दर ज्ञात करने के लिए औपचारिक गणितीय परिभाषा प्रदान करता है। परिभाषा के अनुसार, यदि $f$ एक वास्तविक-मूल्य फलन (real-valued function) है और $a$ इसके प्रांत (domain) में एक बिंदु है, तो $a$ पर $f$ का अवकलज अंतर भागफल (difference quotient) की सीमा (limit) द्वारा परिभाषित किया जाता है जब $h$ शून्य की ओर अग्रसर होता है:

$$
\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}
$$

बशर्ते यह सीमा मौजूद हो। $a$ पर $f(x)$ के अवकलज को $f'(a)$ द्वारा दर्शाया जाता है। जब हम इसे किसी भी बिंदु $x$ पर अवकलज ज्ञात करने के लिए सामान्यीकृत करते हैं, तो परिभाषा यह हो जाती है:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

इस परिभाषा को अवकलज का प्रथम सिद्धांत भी कहा जाता है।

## ज्यामितीय व्याख्या (Geometric Interpretation)

ज्यामितीय रूप से, किसी बिंदु पर फलन का अवकलज उस बिंदु पर वक्र (curve) की स्पर्श रेखा (tangent line) के ढलान (slope) के बराबर होता है। एक फलन $y = f(x)$ और ग्राफ पर दो बिंदुओं $P = (a, f(a))$ और $Q = (a + h, f(a + h))$ पर विचार करें। अनुपात $\frac{f(a+h)-f(a)}{h}$, $P$ और $Q$ को जोड़ने वाली जीवा (chord) के ढलान को दर्शाता है। जैसे-जैसे $h$ शून्य की ओर अग्रसर होता है, बिंदु $Q$, $P$ के अनंत रूप से करीब आ जाता है, और जीवा PQ, $P$ पर स्पर्श रेखा की ओर अग्रसर होती है। इसलिए, $h \to 0$ होने पर जीवा के ढलान की सीमा बिंदु $P$ पर स्पर्श रेखा का ढलान देती है, जो कि ठीक $f'(a)$ है।

## संकेतन और शब्दावली (Notation and Terminology)

किसी फलन के अवकलज को दर्शाने के लिए कई मानक संकेतन (notations) का उपयोग किया जाता है। $f(x)$ के अवकलज को अक्सर $f'(x)$ द्वारा दर्शाया जाता है, या लीबनिज के संकेतन (leibniz notation) का उपयोग करके $\frac{d}{dx}\big(f(x)\big)$ के रूप में दर्शाया जाता है। यदि $y = f(x)$ है, तो अवकलज को $\frac{dy}{dx}$ द्वारा दर्शाया जाता है। यह संकेतन $x$ के संबंध में $f(x)$ या $y$ के अवकलज को दर्शाता है। इसके अतिरिक्त, $x = a$ पर $f$ के अवकलज को $\frac{d}{dx}f(x)\bigg|_a$, $\frac{df}{dx}\bigg|_a$, या यहाँ तक कि $\left(\frac{df}{dx}\right)_{x=a}$ द्वारा दर्शाया जा सकता है।

## हल किया गया उदाहरण (Worked Example)

आइए प्रथम सिद्धांत का उपयोग करके फलन $f(x) = x^2$ का अवकलज ज्ञात करें। हम अवकलज की परिभाषा में $f(x) = x^2$ प्रतिस्थापित करके शुरू करते हैं:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

फलन को प्रतिस्थापित करने पर प्राप्त होता है:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {(x + h) ^ {2} - (x) ^ {2}}{h}
$$

अंश (numerator) $(x + h)^2 - x^2 = 2xh + h^2$ का विस्तार करने पर, हमें प्राप्त होता है:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {2 x h + h ^ {2}}{h}
$$

चूँकि $h$ केवल शून्य की ओर अग्रसर है, शून्य के बराबर नहीं है ($h \neq 0$), हम अंश से $h$ को गुणनखंड के रूप में निकालकर हर के $h$ से काट सकते हैं:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} (2 x + h)
$$

$h$ के शून्य की ओर अग्रसर होने पर सीमा लेने पर, $h$ पद शून्य हो जाता है, जिससे हमारे पास बचता है:

$$
f ^ {\prime} (x) = 2 x
$$

इस प्रकार, $f(x) = x^2$ का अवकलज $2x$ है। विशेष रूप से $x = 3$ पर अवकलज $2 \times 3 = 6$ है, अर्थात् $y = x^2$ पर बिंदु $(3, 9)$ पर स्पर्श रेखा का ढलान $6$ है।

## मुख्य बिंदु (Key points)

- किसी बिंदु $a$ पर किसी फलन का अवकलज $\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}$ के रूप में परिभाषित किया जाता है, बशर्ते यह सीमा मौजूद हो।
- अवकलज $f'(a)$, $x$ के संबंध में $a$ पर $f(x)$ में होने वाले परिवर्तन को मापता है।
- अवकलज का प्रथम सिद्धांत परिभाषा $f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$ है।
- किसी फलन के अवकलज को $f'(x)$, $\frac{d}{dx}\big(f(x)\big)$, या $\frac{dy}{dx}$ द्वारा दर्शाया जा सकता है यदि $y = f(x)$ हो।
- अवकलज $f'(x)$ का प्रांत वे सभी $x$ हैं जहाँ सीमा $\lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$ मौजूद होती है।