---
{
  "concept": "Fundamental Theorem of Calculus",
  "slug": "fundamental-theorem-of-calculus",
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
    "completion_tokens": 1137,
    "prompt_tokens": 1529,
    "total_tokens": 2666,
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
  "generated_at": "2026-10-19T04:26:36",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_059",
      "chapter": "chapter1",
      "section": "7.8.2 First fundamental theorem of integral calculus"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_060",
      "chapter": "chapter1",
      "section": "7.8.3 Second fundamental theorem of integral calculus"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_068",
      "chapter": "chapter1",
      "section": "7.10 Some Properties of Definite Integrals"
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
    "words": 671,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 6/6 declared terms are not bracketed with their English word (['antiderivative', 'definite integral', 'continuous function', 'closed interval'])"
    ]
  },
  "terms": [
    "antiderivative",
    "definite integral",
    "continuous function",
    "closed interval",
    "integrand",
    "limit of a sum"
  ]
}
---

# कैलकुलस का मूलभूत प्रमेय

कैलकुलस का मूलभूत प्रमेय वह पुल है जो कैलकुलस की दो मुख्य शाखाओं, अवकलन और समाकलन, को जोड़ता है। इस प्रमेय से पहले किसी वक्र के नीचे का क्षेत्रफल निकालने के लिए योग की सीमाओं की थकाऊ गणनाएँ करनी पड़ती थीं। यह प्रमेय एक शक्तिशाली शॉर्टकट देता है: केवल फलन का प्रतिअवकलज ज्ञात करके क्षेत्रफल का मान निकाला जा सकता है। इससे एक जटिल प्रक्रिया सीधी बीजगणितीय गणना बन जाती है।

## पहला मूलभूत प्रमेय

मान लीजिए $f$ संवृत अंतराल $[a, b]$ पर संतत फलन है। किसी $x \in [a, b]$ के लिए $A(x) = \int_{a}^{x} f(t)\,dt$ को क्षेत्रफल फलन कहते हैं। यह $a$ से $x$ तक वक्र $y = f(x)$ के नीचे का संचित क्षेत्रफल देता है।

पहला मूलभूत प्रमेय कहता है कि $A'(x) = f(x)$ सभी $x \in [a, b]$ के लिए।

इसका विचार इस प्रकार है। $x$ को थोड़ा बढ़ाकर $x + h$ करने पर क्षेत्रफल में लगभग एक पतली पट्टी जुड़ती है, जिसकी ऊँचाई लगभग $f(x)$ और चौड़ाई $h$ है। अतः $A(x+h) - A(x) \approx f(x)\cdot h$, यानी $\frac{A(x+h) - A(x)}{h} \approx f(x)$। $h \to 0$ लेने पर यह $A'(x) = f(x)$ बन जाता है। सरल शब्दों में, संचित क्षेत्रफल के परिवर्तन की दर मूल फलन $f$ के बराबर है, इसलिए अवकलन और समाकलन परस्पर विपरीत संक्रियाएँ हैं।

## दूसरा मूलभूत प्रमेय

पहला प्रमेय अवधारणाओं को जोड़ता है, जबकि दूसरा प्रमेय निश्चित समाकलन निकालने की व्यावहारिक विधि देता है। यदि $f$ संवृत अंतराल $[a, b]$ पर संतत है और $F$, $f$ का कोई प्रतिअवकलज है, तो
$$\int_{a}^{b} f(x)\,dx = F(b) - F(a)$$
होता है। शब्दों में: $f$ के प्रतिअवकलज $F$ का ऊपरी सीमा $b$ पर मान लें और उसमें से निचली सीमा $a$ पर मान घटा दें।

## निश्चित समाकलन का मूल्यांकन

निश्चित समाकलन निकालने में मुख्य काम ऐसा फलन ढूँढ़ना है जिसका अवकलज समाकल्य के बराबर हो, यानी प्रतिअवकलज ज्ञात करना। दूसरे प्रमेय के कारण योग की सीमा निकालने की ज़रूरत नहीं रहती। हम केवल प्रतिअवकलज ज्ञात करते हैं और उसका मान सीमाओं पर निकालते हैं।

प्रतिअवकलज ज्ञात करते समय $+C$ जोड़ना अनावश्यक है। यदि $F(x)$ की जगह $F(x) + C$ लें, तो
$$\int_{a}^{b} f(x)\,dx = \left[F(x) + C\right]_{a}^{b} = \left[F(b) + C\right] - \left[F(a) + C\right] = F(b) - F(a)$$
मिलता है। अर्थात निश्चित समाकलन में स्वेच्छ अचर कट जाता है।

## हल किया गया उदाहरण

$\int_{2}^{3} x^2\,dx$ का मान ज्ञात कीजिए।

हल: $x^2$ का प्रतिअवकलज $F(x) = \frac{x^3}{3}$ है। यहाँ $b = 3$ और $a = 2$ है, इसलिए
$$F(3) - F(2) = \frac{3^3}{3} - \frac{2^3}{3} = \frac{27}{3} - \frac{8}{3} = \frac{19}{3}$$
अतः $\int_{2}^{3} x^2\,dx = \frac{19}{3}$।

## मुख्य बिंदु

*   पहला मूलभूत प्रमेय: यदि $f$, $[a, b]$ पर संतत है और $A(x) = \int_{a}^{x} f(t)\,dt$ है, तो $A'(x) = f(x)$। अतः अवकलन और समाकलन परस्पर विपरीत हैं।
*   दूसरा मूलभूत प्रमेय: $\int_{a}^{b} f(x)\,dx = F(b) - F(a)$, जहाँ $F$, $f$ का एक प्रतिअवकलज है।
*   प्रमेय लगाने के लिए $f$ का $[a, b]$ पर परिभाषित और संतत होना आवश्यक है।
*   निश्चित समाकलन में $+C$ रखने की आवश्यकता नहीं है, क्योंकि वह घटाने पर कट जाता है।
*   इस प्रमेय से योग की सीमा निकाले बिना क्षेत्रफल का मान निकाला जा सकता है।
