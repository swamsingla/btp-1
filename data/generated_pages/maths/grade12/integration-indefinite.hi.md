---
{
  "concept": "Integration — Indefinite Integrals",
  "slug": "integration-indefinite",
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
    "completion_tokens": 1500,
    "prompt_tokens": 1684,
    "total_tokens": 3184,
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
  "generated_at": "2026-10-19T04:28:15",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_007",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_060",
      "chapter": "chapter1",
      "section": "7.8.3 Second fundamental theorem of integral calculus"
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
    "words": 861,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'गुणनखंड' but that does not appear on the page"
    ]
  },
  "terms": [
    "indefinite integral",
    "antiderivative",
    "constant of integration",
    "constant multiplier",
    "standard integral",
    "power rule"
  ]
}
---

# समाकलन (Integration) — अनिश्चित समाकल (Indefinite Integrals)

समाकलन, अवकलन (differentiation) की विपरीत प्रक्रिया है। यदि आप यह जानते हैं कि कोई चीज़ किस दर से बदलती है, तो समाकलन आपको मूल मात्रा ज्ञात करने में मदद करता है। हम $\int$ प्रतीक का उपयोग करके एक अनिश्चित समाकल लिखते हैं। किसी फलन $f(x)$ के लिए, अनिश्चित समाकल को $\int f(x) dx$ के रूप में लिखा जाता है। यह हमें फलनों का एक परिवार (family of functions) देता है, जिसे आमतौर पर $F(x) + C$ के रूप में लिखा जाता है, जहाँ $C$ समाकलन का नियतांक (constant of integration) है।

## समाकलन का नियतांक (The Constant of Integration)

जब आप किसी नियतांक, जैसे $5$ या $-100$, का अवकलन करते हैं, तो परिणाम हमेशा शून्य होता है। इसका मतलब है कि यदि आपके पास एक फलन $F(x)$ है और आप इसमें कोई भी नियतांक $C$ जोड़ते हैं, तो अवकलज (derivative) $f(x)$ ही रहता है। इसलिए, $f(x)$ का सामान्य प्रतिअवकलज (antiderivative) $F(x) + C$ है। यह नियतांक इस तथ्य को दर्शाता है कि हम केवल इसके ढाल (slope) को जानकर वक्र (curve) का आकार निर्धारित कर सकते हैं, न कि इसकी सटीक ऊर्ध्वाधर स्थिति।

## अनिश्चित समाकलों के मूल गुण (Basic Properties of Indefinite Integrals)

ऐसे कई मूलभूत नियम हैं जो समाकलन को आसान बनाते हैं। पहला नियम कहता है कि अवकलन और समाकलन विपरीत संक्रियाएँ (inverse operations) हैं। यदि आप किसी फलन का समाकलन करते हैं और फिर परिणाम का अवकलन करते हैं, तो आपको मूल फलन वापस मिल जाता है। इसके विपरीत, यदि आप पहले किसी फलन का अवकलन करते हैं और फिर उसका समाकलन करते हैं, तो आपको मूल फलन के साथ एक नियतांक वापस मिलता है।

एक और महत्वपूर्ण गुण यह है कि योग का समाकल, समाकलों का योग होता है। यदि आपके पास दो फलन, $f(x)$ और $g(x)$ हैं, तो आप उनका अलग-अलग समाकलन कर सकते हैं और फिर परिणामों को जोड़ सकते हैं। इसे $\int [f(x) + g(x)] dx = \int f(x) dx + \int g(x) dx$ के रूप में लिखा जाता है।

इसी तरह, आप समाकल से किसी भी नियतांक गुणक (constant multiplier) को बाहर निकाल सकते हैं। यदि $k$ एक वास्तविक संख्या है, तो $\int k f(x) dx = k \int f(x) dx$। जटिल व्यंजकों को हल करने के लिए इन दोनों गुणों को जोड़ा जा सकता है। उदाहरण के लिए, यदि आपके पास नियतांकों से गुणा किए गए कई पदों का योग है, तो आप सभी पदों पर समाकल को वितरित (distribute) कर सकते हैं।

## मानक समाकल (Standard Integrals)

समाकलों को हल करने के लिए, आपको मानक रूपों को पहचानने की आवश्यकता होती है। उदाहरण के लिए, $\sin x$ का अवकलज $\cos x$ है, इसलिए $\cos x$ का समाकल $\sin x$ है। हालाँकि, आपको हमेशा फलन के अंदर $x$ के गुणांक (coefficient) से भाग देना याद रखना चाहिए। उदाहरण के लिए, $\sin 2x$ का अवकलज $2\cos 2x$ है। $\cos 2x$ का समाकल ज्ञात करने के लिए, आपको $2$ से भाग देना होगा, जिससे $\frac{1}{2}\sin 2x$ प्राप्त होता है।

कुछ अन्य मानक समाकल (हर एक में $+C$ जोड़ें): $\int x^n\,dx = \frac{x^{n+1}}{n+1}$ ($n \neq -1$), $\int \sin x\,dx = -\cos x$, $\int \cos x\,dx = \sin x$, $\int \sec^2 x\,dx = \tan x$, $\int e^x\,dx = e^x$ और $\int \frac{1}{x}\,dx = \log|x|$।

एक और महत्वपूर्ण मानक समाकल फलन $\frac{1}{x}$ के लिए है। $x$ के धनात्मक मानों के लिए $\log x$ का अवकलज $\frac{1}{x}$ होता है। $x$ के ऋणात्मक मानों के लिए, $\log (-x)$ का अवकलज भी $\frac{1}{x}$ होता है। इन्हें मिलाने पर, हमें मानक समाकल $\int \frac{1}{x} dx = \log |x| + C$ मिलता है, जो शून्य को छोड़कर सभी $x$ के लिए मान्य है।

## हल किया गया उदाहरण (Worked example)

आइए $3x^2 + 4x^3$ का प्रतिअवकलज ज्ञात करने के लिए इन नियमों को लागू करें। हम इसे दो अलग-अलग समाकलों में विभाजित कर सकते हैं: $\int 3x^2 dx + \int 4x^3 dx$। नियतांक गुणक नियम का उपयोग करते हुए, हम नियतांकों को बाहर निकाल सकते हैं ताकि $3\int x^2 dx + 4\int x^3 dx$ प्राप्त हो सके।

अब हम समाकलन के लिए घात नियम (power rule) लागू करते हैं, जो कहता है कि $\int x^n dx = \frac{x^{n+1}}{n+1} + C$ (जहाँ $n \neq -1$)। पहले पद के लिए, हम घातांक (exponent) को एक से बढ़ाकर $x^3$ प्राप्त करते हैं, और $3$ से भाग देते हैं। यह हमें $3 \cdot \frac{x^3}{3}$ देता है, जो सरल होकर $x^3$ हो जाता है।

दूसरे पद के लिए, हम घातांक को एक से बढ़ाकर $x^4$ प्राप्त करते हैं, और $4$ से भाग देते हैं। यह हमें $4 \cdot \frac{x^4}{4}$ देता है, जो सरल होकर $x^4$ हो जाता है।

इन परिणामों को मिलाने और समाकलन का नियतांक जोड़ने पर, हमें अंतिम उत्तर मिलता है: $x^3 + x^4 + C$।

## मुख्य बिंदु (Key points)

*   एक अनिश्चित समाकल, जिसे $\int f(x) dx$ के रूप में लिखा जाता है, $f(x)$ के सभी प्रतिअवकलजों के परिवार को दर्शाता है।
*   एक अनिश्चित समाकल के परिणाम में हमेशा एक स्वेच्छ नियतांक (arbitrary constant), $C$ शामिल होता है, जिसे समाकलन का नियतांक कहा जाता है।
*   योग का समाकल समाकलों का योग होता है: $\int [f(x) + g(x)] dx = \int f(x) dx + \int g(x) dx$।
*   एक नियतांक गुणक को समाकल से बाहर निकाला जा सकता है: $\int k f(x) dx = k \int f(x) dx$।
*   मानक समाकलों में $x \neq 0$ के लिए $\int \frac{1}{x} dx = \log |x| + C$ और $\int \cos x dx = \sin x + C$ शामिल हैं।
*   घात नियम $\int x^n dx = \frac{x^{n+1}}{n+1} + C$ केवल $n \neq -1$ के लिए मान्य है।