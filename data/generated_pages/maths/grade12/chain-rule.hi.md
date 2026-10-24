---
{
  "concept": "Chain Rule",
  "slug": "chain-rule",
  "grade": 12,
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
    "completion_tokens": 1408,
    "prompt_tokens": 1773,
    "total_tokens": 3181,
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
  "generated_at": "2026-10-19T04:24:37",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_029",
      "chapter": "chapter5",
      "section": "5.3.1 Derivatives of composite functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_008",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 712,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "12/12",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 5/7 declared terms are not bracketed with their English word (['derivative', 'chain rule', 'indefinite integral', 'trigonometric functions'])"
    ]
  },
  "terms": [
    "composite functions",
    "derivative",
    "chain rule",
    "indefinite integral",
    "differentiation",
    "trigonometric functions",
    "power rule"
  ]
}
---

# श्रृंखला नियम (चेन रूल)

जब आप किसी फलन के फलन को अवकलित करते हैं, तो आप एक आंतरिक फलन के सापेक्ष बाहरी फलन के परिवर्तन की दर ज्ञात कर रहे होते हैं। श्रृंखला नियम का सार यही है। यह संयुक्त फलनों के अवकलज ज्ञात करने का मूलभूत उपकरण है और जटिल फलनों को सरल भागों में तोड़कर अवकलन को आसान बना देता है।

## मूल नियम

मान लीजिए $f$ दो फलनों $u$ और $v$ का संयुक्त फलन है, अर्थात $f = v \circ u$। यदि $t = u(x)$ है और $\frac{dt}{dx}$ तथा $\frac{dv}{dt}$ दोनों विद्यमान हैं, तो
$$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$$
होता है। अर्थात बाहरी फलन का अवकलज (आंतरिक फलन को एक चर $t$ मानकर) लिया जाता है और उसे आंतरिक फलन के अवकलज से गुणा कर दिया जाता है।

इस नियम को तीन फलनों तक बढ़ाया जा सकता है। यदि $f = (w \circ u) \circ v$ है, $t = v(x)$ और $s = u(t)$ है, तो बशर्ते सभी अवकलज विद्यमान हों,
$$\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$$
होगा।

## संयुक्त फलनों की घात का अवकलन

फलन $f(x) = (2x + 1)^3$ पर विचार करें। एक तरीका यह है कि द्विपद प्रमेय से $(2x+1)^3$ का प्रसार करके बहुपद का अवकलज निकाला जाए। श्रृंखला नियम गणना को सरल बना देता है। हम $f(x) = (h \circ g)(x)$ लिख सकते हैं, जहाँ $g(x) = 2x + 1$ और $h(x) = x^3$ है। $t = 2x + 1$ लेने पर $f = t^3$ होता है, इसलिए
$$\frac{df}{dx} = \frac{dh}{dt} \cdot \frac{dt}{dx} = 3t^2 \cdot 2 = 6(2x + 1)^2$$
प्राप्त होता है। इस विधि का लाभ तब दिखता है जब घात बड़ी हो। उदाहरण के लिए, $(2x+1)^{100}$ का प्रसार करना बहुत कठिन है, परंतु श्रृंखला नियम से $\frac{d}{dx}(2x+1)^{100} = 100(2x+1)^{99} \cdot 2 = 200(2x+1)^{99}$ तुरंत मिल जाता है।

## त्रिकोणमितीय फलनों पर श्रृंखला नियम

श्रृंखला नियम त्रिकोणमितीय फलनों पर भी लागू होता है। $f(x) = \sin(x^2)$ का अवकलज ज्ञात करने के लिए ध्यान दें कि यह दो फलनों का संयुक्त फलन है। यदि $t = u(x) = x^2$ और $v(t) = \sin t$ है, तो $f(x) = v(u(x)) = \sin x^2$ होता है। यहाँ $\frac{dv}{dt} = \cos t$ और $\frac{dt}{dx} = 2x$ दोनों विद्यमान हैं। अतः
$$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$$
है। अंतिम उत्तर को केवल $x$ के पदों में लिखना सामान्य है, इसलिए $\frac{df}{dx} = 2x \cos x^2$ होता है।

## हल किया गया उदाहरण

**उदाहरण 1 (दो फलन):** $f(x) = (x^2 + 1)^3$ का अवकलज ज्ञात कीजिए।

हल: $t = x^2 + 1$ लेने पर $f = t^3$ होता है। $\frac{df}{dt} = 3t^2$ और $\frac{dt}{dx} = 2x$ है। इसलिए $\frac{df}{dx} = 3t^2 \cdot 2x = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$।

**उदाहरण 2 (तीन फलन):** $f(x) = \sin^3(x^2)$ का अवकलज ज्ञात कीजिए।

हल: यहाँ तीन फलन जुड़े हैं। $t = x^2$, $s = \sin t$ और $f = s^3$ लें। तब $\frac{df}{ds} = 3s^2$, $\frac{ds}{dt} = \cos t$ और $\frac{dt}{dx} = 2x$ है। तीन फलनों के नियम से
$$\frac{df}{dx} = 3s^2 \cdot \cos t \cdot 2x = 3\sin^2(x^2)\cos(x^2) \cdot 2x = 6x \sin^2(x^2)\cos(x^2)$$
प्राप्त होता है।

## मुख्य बिंदु

* संयुक्त फलनों का अवकलज ज्ञात करने के लिए श्रृंखला नियम का उपयोग किया जाता है।
* दो फलनों के लिए मूल नियम $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ है, जहाँ $t = u(x)$ है।
* श्रृंखला नियम को तीन या अधिक फलनों तक बढ़ाया जा सकता है: $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$।
* परिणाम को आमतौर पर मूल चर $x$ के पदों में व्यक्त किया जाता है।
* बड़ी घात वाले फलनों के अवकलन में यह नियम प्रसार की तुलना में कहीं आसान है, जैसे $\frac{d}{dx}(2x+1)^{100} = 200(2x+1)^{99}$।
