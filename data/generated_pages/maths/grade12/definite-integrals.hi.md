---
{
  "concept": "Definite Integrals",
  "slug": "definite-integrals",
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
    "completion_tokens": 2075,
    "prompt_tokens": 2301,
    "total_tokens": 4376,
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
  "generated_at": "2026-10-19T04:25:12",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_074",
      "chapter": "chapter1",
      "section": "7.10 Some Properties of Definite Integrals"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_065",
      "chapter": "chapter1",
      "section": "7.9 Evaluation of Definite Integrals by Substitution"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_057",
      "chapter": "chapter1",
      "section": "7.7 Definite Integral"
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
    "words": 1084,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "20/20",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 5/10 declared terms are not bracketed with their English word (['definite integral', 'antiderivative', 'limits of integration', 'lower limit'])"
    ]
  },
  "terms": [
    "definite integral",
    "antiderivative",
    "limits of integration",
    "lower limit",
    "upper limit",
    "limit of a sum",
    "substitution",
    "even function",
    "odd function",
    "dummy variable"
  ]
}
---

# निश्चित समाकलन (Definite Integrals)

निश्चित समाकलन एक संख्या है, जो $x$-अक्ष पर दो बिंदुओं के बीच वक्र के नीचे के चिह्नित क्षेत्रफल को दर्शाती है। अनिश्चित समाकलन से अलग, जो फलनों का पूरा परिवार देता है, निश्चित समाकलन का एक अद्वितीय मान होता है। यह अवधारणा हमें अनगिनत छोटे टुकड़ों को जोड़कर तय की गई कुल दूरी या कुल लाभ जैसी राशियाँ ठीक-ठीक निकालने देती है। संकेतन $\int_{a}^{b}f(x)dx$ का अर्थ है निचली सीमा $a$ से ऊपरी सीमा $b$ तक $f(x)$ का समाकलन।

## योग की सीमा के रूप में परिभाषा

निश्चित समाकलन को औपचारिक रूप से योग की सीमा के रूप में परिभाषित किया जाता है। अंतराल $[a, b]$ को $n$ बराबर उप-अंतरालों में बाँटें, प्रत्येक की चौड़ाई $h = \frac{b-a}{n}$ है। प्रत्येक उप-अंतराल के बाएँ सिरे पर फलन का मान लेकर आयत बनाएँ। तब
$$\int_{a}^{b}f(x)dx = \lim_{h \to 0} h\left[f(a) + f(a+h) + f(a+2h) + \cdots + f(a+(n-1)h)\right]$$
होता है, जहाँ $nh = b - a$ है। जैसे-जैसे आयतों की संख्या अनंत की ओर बढ़ती है, आयतों के क्षेत्रफलों का योग वक्र के नीचे के ठीक क्षेत्रफल के पास पहुँचता जाता है। यही सीमा निश्चित समाकलन है।

## कलन का मूलभूत प्रमेय

यदि $F(x)$ अंतराल $[a, b]$ पर $f(x)$ का प्रतिअवकलज है, तो योग की सीमा सीधे निकाले बिना निश्चित समाकलन का मान
$$\int_{a}^{b}f(x)dx = F(b) - F(a)$$
से मिल जाता है। यह निश्चित समाकलन निकालने की सबसे सामान्य विधि है और समाकलन को अवकलन से जोड़ती है।

## निश्चित समाकलनों के गुण

इन गुणों से समाकलन निकालना सरल हो जाता है।

**गुण 1.** समाकलन का चर डमी चर है: $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(t)dt$। $x$ को किसी अन्य अक्षर से बदलने पर मान नहीं बदलता।

**गुण 2.** सीमाएँ उलटने पर चिह्न बदल जाता है: $\int_{a}^{b}f(x)dx = -\int_{b}^{a}f(x)dx$। इसी से $\int_{a}^{a}f(x)dx = 0$ मिलता है।

**गुण 3.** $a$ और $b$ के बीच किसी भी बिंदु $c$ पर अंतराल बाँटा जा सकता है: $\int_{a}^{b}f(x)dx = \int_{a}^{c}f(x)dx + \int_{c}^{b}f(x)dx$।

**गुण 4.** $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(a + b - x)dx$।

**गुण 5.** गुण 4 का विशेष रूप, जब निचली सीमा $0$ हो: $\int_{0}^{a}f(x)dx = \int_{0}^{a}f(a - x)dx$।

**गुण 6.** $-a$ से $a$ तक के समाकलन के लिए:
- यदि $f$ सम फलन है, अर्थात $f(-x) = f(x)$, तो $\int_{-a}^{a}f(x)dx = 2\int_{0}^{a}f(x)dx$।
- यदि $f$ विषम फलन है, अर्थात $f(-x) = -f(x)$, तो $\int_{-a}^{a}f(x)dx = 0$।

## प्रतिस्थापन द्वारा मूल्यांकन

समाकल्य के किसी जटिल भाग को नए चर से बदलकर निश्चित समाकलन निकाला जा सकता है। सीमाओं को सँभालने के दो तरीके हैं।

पहला तरीका: नए चर में प्रतिअवकलज निकालें, फिर उसे मूल चर में लौटाकर मूल सीमाएँ रखें। उदाहरण के लिए, $\int_{-1}^{1}5x^4\sqrt{x^5 + 1}\,dx$ में $t = x^5 + 1$ रखने पर $dt = 5x^4dx$ मिलता है और प्रतिअवकलज $\frac{2}{3}t^{3/2} = \frac{2}{3}(x^5+1)^{3/2}$ होता है। अब $x = 1$ और $x = -1$ रखने पर $\frac{2}{3}\left(2^{3/2} - 0\right) = \frac{4\sqrt{2}}{3}$ मिलता है।

दूसरा, प्रायः तेज़ तरीका: सीमाएँ ही नए चर के अनुसार बदल दें। इसी उदाहरण में $x = -1$ पर $t = 0$ और $x = 1$ पर $t = 2$ है, इसलिए
$$\int_{0}^{2}\sqrt{t}\,dt = \left[\frac{2}{3}t^{3/2}\right]_0^2 = \frac{2}{3}\cdot 2\sqrt{2} = \frac{4\sqrt{2}}{3}$$
दोनों तरीकों का उत्तर समान है।

## हल किया गया उदाहरण

$I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x}{\sin^4 x + \cos^4 x}\,dx$ का मान ज्ञात कीजिए।

हल: गुण 5 के अनुसार $x$ के स्थान पर $\frac{\pi}{2} - x$ रखने पर, और $\sin\left(\frac{\pi}{2} - x\right) = \cos x$, $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ होने से
$$I = \int_{0}^{\frac{\pi}{2}}\frac{\cos^4 x}{\cos^4 x + \sin^4 x}\,dx$$
मिलता है। दोनों व्यंजकों को जोड़ने पर
$$2I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x + \cos^4 x}{\sin^4 x + \cos^4 x}\,dx = \int_{0}^{\frac{\pi}{2}} 1\,dx = \frac{\pi}{2}$$
अतः $I = \frac{\pi}{4}$।

## मुख्य बिंदु

*   निश्चित समाकलन $\int_{a}^{b}f(x)dx$ का एक अद्वितीय मान होता है, जो $a$ से $b$ तक वक्र के नीचे के चिह्नित क्षेत्रफल को दर्शाता है।
*   यह योग की सीमा है: $\lim_{h \to 0} h\left[f(a) + f(a+h) + \cdots + f(a+(n-1)h)\right]$, जहाँ $nh = b - a$।
*   कलन के मूलभूत प्रमेय से $\int_{a}^{b}f(x)dx = F(b) - F(a)$, जहाँ $F$ प्रतिअवकलज है।
*   समाकलन का चर डमी चर है, और सीमाएँ उलटने पर चिह्न बदल जाता है।
*   अंतराल को किसी भी बिंदु $c$ पर बाँटा जा सकता है: $\int_{a}^{b}f = \int_{a}^{c}f + \int_{c}^{b}f$।
*   $[-a, a]$ पर सम फलन का समाकलन $2\int_{0}^{a}f(x)dx$ होता है, जबकि विषम फलन का $0$।
*   प्रतिस्थापन में या तो मूल सीमाएँ वापस रखी जाती हैं, या सीमाएँ नए चर के अनुसार बदली जाती हैं।
