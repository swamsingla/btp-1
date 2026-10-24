---
{
  "concept": "Exponential and Logarithmic Functions",
  "slug": "exponential-and-log-functions",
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
    "completion_tokens": 1557,
    "prompt_tokens": 1753,
    "total_tokens": 3310,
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
  "generated_at": "2026-10-19T04:26:27",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_040",
      "chapter": "chapter5",
      "section": "5.4 Exponential and Logarithmic Functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 861,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 5,
    "ok": true,
    "tags_vs_english": "0/0",
    "localisation_problems": []
  },
  "terms": [
    "exponential function",
    "natural exponential function",
    "logarithm",
    "common logarithm",
    "natural logarithm",
    "domain",
    "range",
    "ever increasing",
    "change of base rule",
    "product rule",
    "quotient rule",
    "derivative",
    "chain rule"
  ]
}
---

# घातांकीय और लघुगणकीय फलन (Exponential and Logarithmic Functions)

बहुपद फलन (polynomial functions) जैसे $x$, $x^2$, और $x^3$ अपनी घात (degree) के आधार पर अलग-अलग दरों से बढ़ते हैं। जैसे-जैसे $x$ की घात बढ़ती है, वक्र (curve) अधिक तीव्र (steeper) हो जाता है, जिसका अर्थ है कि वृद्धि की दर बढ़ जाती है। हालाँकि, सबसे तेज़ी से बढ़ने वाला बहुपद फलन, जैसे $x^{100}$, अंततः एक घातांकीय फलन (exponential function) द्वारा पीछे छोड़ दिया जाता है। उदाहरण के लिए, $x = 10^3$ पर $x^{100} = 10^{300}$ होता है, जबकि $10^x = 10^{1000}$ होता है, यानी $10^x$ पहले ही बहुत आगे निकल चुका है। $x$ के और बड़े होने पर यह अंतर बढ़ता ही जाता है। इसलिए घातांकीय फलन फलनों का एक विशिष्ट और तेज़ी से बढ़ने वाला वर्ग हैं।

## प्राकृतिक घातांकीय फलन (The Natural Exponential Function)

धनात्मक आधार $b > 1$ वाले एक घातांकीय फलन को $y = b^x$ के रूप में परिभाषित किया जाता है। जबकि $10^x$ एक सामान्य घातांकीय फलन है, प्राकृतिक घातांकीय फलन (natural exponential function) विशेष आधार $e$ का उपयोग करता है। संख्या $e$ श्रेणी $1 + \frac{1}{1!} + \frac{1}{2!} + \dots$ का योग है, जो 2 और 3 के बीच की एक संख्या है। प्राकृतिक घातांकीय फलन को $y = e^x$ के रूप में लिखा जाता है।

इस फलन की कई प्रमुख विशेषताएँ हैं। इसका प्रांत (domain) सभी वास्तविक संख्याओं का समुच्चय $\mathbf{R}$ है, और इसका परिसर (range) सभी धनात्मक वास्तविक संख्याओं का समुच्चय है। बिंदु $(0, 1)$ हमेशा ग्राफ पर होता है क्योंकि $e^0 = 1$। यह फलन सदैव वर्धमान (ever increasing) है, जिसका अर्थ है कि जैसे-जैसे हम बाएँ से दाएँ बढ़ते हैं, ग्राफ ऊपर उठता है। $x$ के बहुत बड़े ऋणात्मक मानों के लिए, फलन 0 के बहुत करीब आ जाता है, x-अक्ष के करीब पहुँचता है लेकिन कभी उससे नहीं मिलता।

## लघुगणकीय फलन (The Logarithmic Function)

लघुगणकीय फलन (logarithmic function) घातांकीय फलन का व्युत्क्रम (inverse) है। यदि $b > 1$ एक वास्तविक संख्या है, तो $a$ का आधार $b$ पर लघुगणक (logarithm) $x$ होता है यदि $b^x = a$ है। इसे $\log_b a = x$ के रूप में दर्शाया जाता है। उदाहरण के लिए, चूँकि $2^3 = 8$ है, हम $\log_2 8 = 3$ लिख सकते हैं। यदि आधार $b$ 10 है, तो हमारे पास सामान्य लघुगणक (common logarithms) होते हैं, और यदि $b = e$ है, तो हमारे पास प्राकृतिक लघुगणक (natural logarithms) होते हैं, जिन्हें अक्सर $\ln$ द्वारा दर्शाया जाता है। आगे इस पृष्ठ में $\log x$ से प्राकृतिक लघुगणक $\ln x$ ही समझें।

लघुगणकीय फलन धनात्मक वास्तविक संख्याओं से सभी वास्तविक संख्याओं तक का एक फलन है, जिसे $x \to \log_b x = y$ द्वारा परिभाषित किया जाता है यदि $b^y = x$ है। इसका प्रांत $\mathbf{R}^+$ है, जो सभी धनात्मक वास्तविक संख्याओं का समुच्चय है, और इसका परिसर सभी वास्तविक संख्याएँ हैं। बिंदु $(1, 0)$ हमेशा ग्राफ पर होता है। यह फलन सदैव वर्धमान है, और शून्य के बहुत करीब $x$ के लिए, $\log x$ के मान को किसी भी दी गई वास्तविक संख्या से कम किया जा सकता है, यह y-अक्ष के करीब पहुँचता है लेकिन कभी उससे नहीं मिलता।

## लघुगणकों के गुण (Properties of Logarithms)

लघुगणकों के कई महत्वपूर्ण गुण होते हैं जो उन्हें जटिल गणनाओं को सरल बनाने के लिए उपयोगी बनाते हैं। एक गुण आधार परिवर्तन नियम (change of base rule) है, जो हमें $\log_a p$ को $\log_b p$ के पदों में व्यक्त करने की अनुमति देता है। यह नियम $\log_a p = \frac{\log_b p}{\log_b a}$ है।

एक और प्रमुख गुण यह है कि लघुगणक गुणनफल (product) को कैसे संभालते हैं। किसी भी धनात्मक संख्याओं $p$ और $q$ के लिए, $\log_b(pq) = \log_b p + \log_b q$। इसका अर्थ है कि किसी गुणनफल का लघुगणक उसके अलग-अलग गुणनखंडों (factors) के लघुगणकों का योग होता है। इसका एक सीधा परिणाम यह है कि किसी भी धनात्मक पूर्णांक $n$ के लिए $\log_b p^n = n \log_b p$ होता है। इसी तरह, भागफल (quotient) का लघुगणक लघुगणकों का अंतर होता है: $\log_b \frac{x}{y} = \log_b x - \log_b y$।

## घातांकीय और लघुगणकीय फलनों का अवकलन (Differentiation of Exponential and Logarithmic Functions)

अवकल कलन (differential calculus) में, प्राकृतिक घातांकीय और लघुगणकीय फलनों के अवकलज (derivatives) बहुत सरल होते हैं। $x$ के सापेक्ष $e^x$ का अवकलज स्वयं $e^x$ है। $x$ के सापेक्ष $\log x$ का अवकलज $\frac{1}{x}$ है।

इन नियमों को चेन नियम (chain rule) का उपयोग करके अधिक जटिल फलनों पर लागू किया जा सकता है। उदाहरण के लिए, $e^{-x}$ का अवकलन करने के लिए, हम $-e^{-x}$ प्राप्त करने के लिए चेन नियम लागू करते हैं। $x > 0$ के लिए $\sin(\log x)$ का अवकलन करने पर, हमें $\frac{\cos(\log x)}{x}$ प्राप्त होता है।

## हल किया गया उदाहरण (Worked example)

मान लीजिए फलन $y = \cos^{-1}(e^x)$ है, जो $e^x \le 1$ अर्थात $x \le 0$ के लिए परिभाषित है (अवकलज $x < 0$ पर लिया जाता है)। $x$ के सापेक्ष इसका अवकलन करने के लिए, हम चेन नियम का उपयोग करते हैं। $\cos^{-1}(u)$ का अवकलज $\frac{-1}{\sqrt{1 - u^2}}$ है, और $e^x$ का अवकलज $e^x$ है। चेन नियम लागू करते हुए, हम इन अवकलजों को एक साथ गुणा करते हैं:

$$ \frac{d}{dx} y = \frac{-1}{\sqrt{1 - (e^x)^2}} \cdot e^x = \frac{-e^x}{\sqrt{1 - e^{2x}}} $$

यह दर्शाता है कि किसी मिश्रित फलन (composite function) का अवकलज ज्ञात करने के लिए चेन नियम के साथ $e^x$ के अवकलज का उपयोग कैसे किया जाता है।

## मुख्य बिंदु

* घातांकीय फलन $y = b^x$ ($b > 1$) बहुत तेज़ी से बढ़ता है और बड़े $x$ के लिए किसी भी बहुपद फलन को पीछे छोड़ देता है।
* प्राकृतिक घातांकीय फलन $e^x$ का प्रांत $\mathbf{R}$ और परिसर धनात्मक वास्तविक संख्याएँ हैं; ग्राफ बिंदु $(0, 1)$ से गुजरता है।
* लघुगणकीय फलन $\log_b x$ घातांकीय फलन का व्युत्क्रम है; इसका प्रांत $\mathbf{R}^+$ और परिसर $\mathbf{R}$ है, और ग्राफ बिंदु $(1, 0)$ से गुजरता है।
* $\log_b(pq) = \log_b p + \log_b q$, $\log_b \frac{x}{y} = \log_b x - \log_b y$, $\log_b p^n = n\log_b p$ और $\log_a p = \frac{\log_b p}{\log_b a}$।
* $\frac{d}{dx}e^x = e^x$ और $\frac{d}{dx}\log x = \frac{1}{x}$; जटिल फलनों के लिए श्रृंखला नियम लगाया जाता है।