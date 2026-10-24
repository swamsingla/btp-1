---
{
  "concept": "Linear Differential Equations",
  "slug": "linear-differential-equations",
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
    "completion_tokens": 2514,
    "prompt_tokens": 2787,
    "total_tokens": 5301,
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
  "generated_at": "2026-10-19T04:28:29",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter3_030",
      "chapter": "chapter3",
      "section": "9.4.3 Linear differential equations"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1376,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "48/48",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'गुणनखंड' but that does not appear on the page",
      "glossary: 'key points' should read 'मुख्य बिंदु' but that does not appear on the page",
      "brackets: 6/6 declared terms are not bracketed with their English word (['linear differential equation', 'integrating factor', 'standard form', 'general solution'])"
    ]
  },
  "terms": [
    "linear differential equation",
    "integrating factor",
    "standard form",
    "general solution",
    "particular solution",
    "constant of integration"
  ]
}
---

# रैखिक अवकल समीकरण (Linear Differential Equations)

चर पृथक्करण विधि में समीकरण को इस प्रकार व्यवस्थित किया जाता है कि सभी $x$ वाले पद एक ओर और सभी $y$ वाले पद दूसरी ओर आ जाएँ। परंतु हर प्रथम कोटि का अवकल समीकरण इतनी सफ़ाई से अलग नहीं होता। यहीं रैखिक अवकल समीकरण काम आते हैं। ये एक विशेष रैखिक संरचना वाले समीकरणों को हल करने की व्यवस्थित विधि देते हैं, भले ही साधारण पृथक्करण विफल हो जाए।

## मानक रूप

$\frac{dy}{dx} + Py = Q$ के रूप का अवकल समीकरण, जहाँ $P$ और $Q$ केवल $x$ के अचर या फलन हैं, प्रथम कोटि का रैखिक अवकल समीकरण कहलाता है। इसकी विशेषता यह है कि आश्रित चर $y$ और उसका अवकलज $\frac{dy}{dx}$ केवल प्रथम घात में आते हैं और आपस में गुणा नहीं होते। उदाहरण के लिए $\frac{dy}{dx} + y = \sin x$ में $P = 1$ और $Q = \sin x$ है। एक अन्य उदाहरण $\frac{dy}{dx} + \frac{1}{x}\,y = e^x$ है।

हल करने से पहले समीकरण को ठीक इसी मानक रूप में लिखना आवश्यक है। उदाहरण के लिए $x\frac{dy}{dx} + 2y = x^2$ ($x \neq 0$) को मानक रूप में लाने के लिए हर पद को $x$ से भाग देते हैं, जिससे $\frac{dy}{dx} + \frac{2}{x}\,y = x$ मिलता है। यहाँ $P = \frac{2}{x}$ और $Q = x$ है।

## समाकलन गुणक

$\frac{dy}{dx} + Py = Q$ को हल करने के लिए हम दोनों पक्षों को $x$ के किसी फलन $g(x)$ से गुणा करते हैं। $g(x)$ ऐसा चुनते हैं कि बायाँ पक्ष $y \cdot g(x)$ का अवकलज बन जाए।

अर्थात हम चाहते हैं कि बायाँ पक्ष $\frac{d}{dx}[y\cdot g(x)] = g(x)\frac{dy}{dx} + y\,g'(x)$ हो। गुणा किए गए समीकरण का बायाँ पक्ष $g(x)\frac{dy}{dx} + P\,g(x)\,y$ है, इसलिए $y$ के गुणांक समान होने चाहिए: $P\,g(x) = g'(x)$, यानी $P = \frac{g'(x)}{g(x)}$।

दोनों पक्षों का $x$ के सापेक्ष समाकलन करने पर $\int P\,dx = \log|g(x)|$ मिलता है। हम $g(x) > 0$ चुन सकते हैं, इसलिए $g(x) = e^{\int P\,dx}$। इसे दिए गए समीकरण का **समाकलन गुणक** (Integrating Factor, I.F.) कहते हैं।

I.F. मिलने पर मानक रूप के समीकरण को उससे गुणा करने पर बायाँ पक्ष $y\cdot\text{I.F.}$ का अवकलज बन जाता है, और समाकलन आसान हो जाता है। उदाहरण के लिए, यदि $P = -1$ हो, तो I.F. $= e^{\int -1\,dx} = e^{-x}$ है।

## समीकरण को हल करना

I.F. ज्ञात होने के बाद समीकरण का हल
$$ y\cdot(\text{I.F.}) = \int (Q \times \text{I.F.})\,dx + C $$
होता है। यह सामान्य हल है: $Q$ को I.F. से गुणा करें, $x$ के सापेक्ष समाकलन करें और समाकलन अचर $C$ जोड़ें।

**उदाहरण:** $\frac{dy}{dx} - y = \cos x$ का सामान्य हल ज्ञात कीजिए।

यहाँ $P = -1$, $Q = \cos x$ और I.F. $= e^{-x}$ है। I.F. से गुणा करने पर $e^{-x}\frac{dy}{dx} - e^{-x}y = e^{-x}\cos x$, अर्थात $\frac{d}{dx}(y e^{-x}) = e^{-x}\cos x$। समाकलन करने पर
$$ y e^{-x} = \int e^{-x}\cos x\,dx + C $$
मिलता है। $I = \int e^{-x}\cos x\,dx$ के लिए खंडशः समाकलन लगाते हैं:
$$ I = -e^{-x}\cos x - \int e^{-x}\sin x\,dx $$
शेष समाकल पर फिर खंडशः समाकलन करने पर
$$ I = -e^{-x}\cos x - \left[-e^{-x}\sin x + \int e^{-x}\cos x\,dx\right] = -e^{-x}\cos x + e^{-x}\sin x - I $$
मिलता है, क्योंकि अंतिम समाकल फिर $I$ ही है। दोनों पक्षों में $I$ जोड़ने पर $2I = (\sin x - \cos x)e^{-x}$, अतः $I = \frac{(\sin x - \cos x)e^{-x}}{2}$।

इसे रखने पर $y e^{-x} = \frac{\sin x - \cos x}{2}\,e^{-x} + C$ मिलता है। दोनों पक्षों को $e^{x}$ से गुणा करने पर सामान्य हल
$$ y = \frac{\sin x - \cos x}{2} + C e^{x} $$
प्राप्त होता है।

## वैकल्पिक रूप

कभी-कभी रैखिक अवकल समीकरण $\frac{dx}{dy} + P_1 x = Q_1$ के रूप में होता है, जहाँ $P_1$ और $Q_1$ केवल $y$ के अचर या फलन हैं। यह $x$ और $y$ की भूमिकाएँ बदलने से बना मानक रूप है।

विधि वही है, परंतु I.F. $= e^{\int P_1\,dy}$ होता है और हल
$$ x\cdot(\text{I.F.}) = \int (Q_1 \times \text{I.F.})\,dy + C $$
है।

**उदाहरण:** $y\,dx - (x + 2y^2)\,dy = 0$ ($y > 0$) को हल कीजिए।

इसे $\frac{dx}{dy} - \frac{x}{y} = 2y$ के रूप में लिखा जा सकता है। यह $\frac{dx}{dy} + P_1x = Q_1$ प्रकार का है, जहाँ $P_1 = -\frac{1}{y}$ और $Q_1 = 2y$ है। अतः I.F. $= e^{\int -\frac{1}{y}dy} = e^{-\log y} = \frac{1}{y}$। हल:
$$ x\cdot\frac{1}{y} = \int 2y\cdot\frac{1}{y}\,dy + C = 2y + C $$
$y$ से गुणा करने पर सामान्य हल $x = 2y^2 + Cy$ मिलता है।

## मुख्य बिंदु

* प्रथम कोटि के रैखिक अवकल समीकरण का मानक रूप $\frac{dy}{dx} + Py = Q$ है, जहाँ $P$ और $Q$ केवल $x$ के अचर या फलन हैं।
* समाकलन गुणक $\text{I.F.} = e^{\int P\,dx}$ है।
* सामान्य हल $y\cdot(\text{I.F.}) = \int (Q \times \text{I.F.})\,dx + C$ है।
* यदि समीकरण $\frac{dx}{dy} + P_1x = Q_1$ के रूप में हो, तो I.F. $= e^{\int P_1\,dy}$ और हल $x\cdot(\text{I.F.}) = \int (Q_1 \times \text{I.F.})\,dy + C$ है।
* हल का पहला कदम समीकरण को सही मानक रूप में लाना है।
