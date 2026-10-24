---
{
  "concept": "Integration by Substitution",
  "slug": "integration-by-substitution",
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
    "completion_tokens": 1614,
    "prompt_tokens": 1811,
    "total_tokens": 3425,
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
  "generated_at": "2026-10-19T04:28:06",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_016",
      "chapter": "chapter1",
      "section": "7.3.1 Integration by substitution"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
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
    "words": 912,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'गुणनखंड' but that does not appear on the page",
      "glossary: 'multiple' should read 'गुणज' but that does not appear on the page"
    ]
  },
  "terms": [
    "integration by substitution",
    "change of variable formula",
    "independent variable",
    "integrand",
    "standard integral",
    "arbitrary constant",
    "trigonometric functions",
    "inverse process of differentiation",
    "anti derivative",
    "chain rule"
  ]
}
---

# प्रतिस्थापन द्वारा समाकलन (Integration by Substitution)

प्रतिस्थापन विधि एक शक्तिशाली तकनीक है, जिससे जटिल समाकल को सरल रूप में बदला जाता है। किसी जटिल फलन का सीधा समाकलन करने के बजाय हम स्वतंत्र चर को बदल देते हैं, ताकि समाकल्य सरल हो जाए। यह विधि तब विशेष रूप से उपयोगी है जब समाकल्य में कोई फलन और उसका अवकलज दोनों मौजूद हों। सावधानी से प्रतिस्थापन चुनने पर समस्या एक मानक समाकल में बदल जाती है, जिसे सीधे हल किया जा सकता है।

## चर परिवर्तन का सूत्र

प्रतिस्थापन विधि का मूल विचार चर परिवर्तन का सूत्र है। समाकल $\int f(x)\,dx$ पर विचार करें। $x = g(t)$ रखकर स्वतंत्र चर $x$ को $t$ में बदला जा सकता है।

$x = g(t)$ से $\frac{dx}{dt} = g'(t)$ मिलता है, यानी $dx = g'(t)\,dt$। इन्हें मूल समाकल में रखने पर
$$\int f(x)\,dx = \int f(g(t))\,g'(t)\,dt$$
प्राप्त होता है। यही चर परिवर्तन का सूत्र है।

## सही प्रतिस्थापन चुनना

सामान्यतः हम उस फलन को नया चर बनाते हैं जिसका अवकलज भी समाकल्य में उपस्थित हो। यही प्रतिस्थापन के कारगर होने की कुंजी है। समाकल्य में ऐसा फलन $g(x)$ पहचानने का प्रयास करना चाहिए जिसका अवकलज $g'(x)$ भी, संभवतः किसी गुणक के साथ, मौजूद हो।

उदाहरण के लिए $\int \sin(mx)\,dx$ में $mx$ का अवकलज $m$ है। हम $mx = t$ रखते हैं, तो $m\,dx = dt$ होता है, यानी $dx = \frac{dt}{m}$। तब
$$\int \sin(mx)\,dx = \frac{1}{m}\int \sin t\,dt = -\frac{1}{m}\cos t + C = -\frac{1}{m}\cos(mx) + C$$
मिलता है।

## हल किया गया उदाहरण

$\int 2x\sin(x^2 + 1)\,dx$ ज्ञात कीजिए।

हल: समाकल्य में $x^2 + 1$ अच्छा विकल्प है, क्योंकि इसका अवकलज $2x$ भी समाकल्य में मौजूद है। $x^2 + 1 = t$ रखने पर $2x\,dx = dt$ होता है। तब
$$\int 2x\sin(x^2 + 1)\,dx = \int \sin t\,dt = -\cos t + C$$
$t$ का मान वापस रखने पर $-\cos(x^2 + 1) + C$ प्राप्त होता है।

## एक से अधिक प्रतिस्थापन

कभी-कभी एक से अधिक प्रतिस्थापन की आवश्यकता पड़ती है, जब समाकल्य में कई फलन एक-दूसरे के भीतर हों। तब हम प्रतिस्थापन बार-बार तब तक लगाते हैं जब तक समाकल मानक रूप में न आ जाए।

$\int \frac{\tan^4\sqrt{x}\,\sec^2\sqrt{x}}{\sqrt{x}}\,dx$ पर विचार करें। $\sqrt{x}$ का अवकलज $\frac{1}{2\sqrt{x}}$ है। $\sqrt{x} = t$ रखने पर $\frac{1}{2\sqrt{x}}\,dx = dt$ होता है, जिससे $dx = 2t\,dt$ मिलता है। तब
$$\int \frac{2t\tan^4 t\sec^2 t\,dt}{t} = 2\int \tan^4 t\sec^2 t\,dt$$
इसमें अब भी एक फलन और उसका अवकलज है। $\tan t = u$ रखने पर $\sec^2 t\,dt = du$ होता है, इसलिए
$$2\int u^4\,du = \frac{2u^5}{5} + C$$
$u$ और $t$ के मान वापस रखने पर उत्तर $\frac{2}{5}\tan^5\sqrt{x} + C$ मिलता है।

## महत्वपूर्ण मानक समाकल

त्रिकोणमितीय फलनों के कुछ महत्वपूर्ण मानक समाकल भी प्रतिस्थापन से प्राप्त होते हैं। उदाहरण के लिए, $\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx$ में $\cos x = t$ रखने पर $\sin x\,dx = -dt$ होता है, अतः
$$\int \tan x\,dx = -\int \frac{dt}{t} = -\log|\cos x| + C$$
जिसे $\log|\sec x| + C$ भी लिखा जा सकता है। इसी प्रकार $\cot x$, $\sec x$ और $\csc x$ के समाकल भी प्रतिस्थापन से प्राप्त किए जा सकते हैं।

## मुख्य बिंदु

* प्रतिस्थापन विधि स्वतंत्र चर को बदलकर जटिल समाकल को सरल समाकल में बदल देती है।
* चर परिवर्तन का सूत्र $\int f(x)\,dx = \int f(g(t))\,g'(t)\,dt$ है।
* सामान्यतः उस फलन को नया चर बनाया जाता है जिसका अवकलज भी समाकल्य में उपस्थित हो।
* कुछ समाकलों को मानक रूप तक लाने के लिए एक से अधिक प्रतिस्थापन की आवश्यकता हो सकती है।
* $\int \sin(mx)\,dx = -\frac{1}{m}\cos(mx) + C$ और $\int \tan x\,dx = -\log|\cos x| + C$ प्रतिस्थापन से मिलने वाले परिणाम हैं।
