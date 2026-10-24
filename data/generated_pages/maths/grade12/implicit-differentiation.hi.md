---
{
  "concept": "Implicit Differentiation",
  "slug": "implicit-differentiation",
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
    "completion_tokens": 1837,
    "prompt_tokens": 2189,
    "total_tokens": 4026,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    900,
    1450
  ],
  "generated_at": "2026-10-19T04:26:47",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_031",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter3_001",
      "chapter": "chapter3",
      "section": "9.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 999,
    "target_words": [
      900,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "20/20",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'key points' should read 'मुख्य बिंदु' but that does not appear on the page",
      "brackets: 12/12 declared terms are not bracketed with their English word (['implicit differentiation', 'explicit function', 'chain rule', 'product rule'])"
    ]
  },
  "terms": [
    "implicit differentiation",
    "explicit function",
    "chain rule",
    "product rule",
    "derivative",
    "constant function",
    "differential equation",
    "continuous",
    "differentiable",
    "inverse trigonometric functions",
    "exponential functions",
    "logarithmic functions"
  ]
}
---

# अप्रत्यक्ष अवकलन (Implicit Differentiation)

अब तक आपने मुख्य रूप से उन फलनों का अवकलन किया है जो $y = f(x)$ के रूप में लिखे गए हों। परंतु फलन हमेशा इसी रूप में नहीं मिलते। $x$ और $y$ के बीच कई ऐसे संबंध होते हैं जिन्हें हल करके $y$ को अलग करना आसान नहीं होता। उदाहरण के लिए, समीकरण $x + \sin(xy) - y = 0$ में $y$ के लिए हल करने का कोई सरल तरीका नहीं दिखता। फिर भी इसमें $y$ की $x$ पर निर्भरता स्पष्ट है।

जब संबंध ऐसे रूप में हो कि $y$ के लिए हल करके $y = f(x)$ लिखना आसान हो, तो हम कहते हैं कि $y$ को $x$ के **व्यक्त** फलन के रूप में दिया गया है। दूसरी स्थिति में $y$ का $x$ का फलन होना संबंध में **निहित** है, और हम कहते हैं कि संबंध फलन को अप्रत्यक्ष रूप से देता है।

## मूल विचार

अप्रत्यक्ष अवकलन वह तकनीक है जिससे $\frac{dy}{dx}$ ज्ञात किया जाता है जब $x$ और $y$ का संबंध अप्रत्यक्ष रूप में दिया हो। पहले $y$ के लिए हल करने के बजाय पूरे संबंध का सीधे $x$ के सापेक्ष अवकलन किया जाता है।

जब $y$ वाले किसी पद का अवकलन करते हैं, जैसे $y$ या $\sin y$, तो श्रृंखला नियम लगाना पड़ता है। चूँकि $y$, $x$ का फलन है, इसलिए $x$ के सापेक्ष $y$ का अवकलज $\frac{dy}{dx}$ है। अतः $y$ वाले हर पद के अवकलज में $\frac{dy}{dx}$ का गुणा आता है।

उदाहरण के लिए, $y$ का अवकलन करने पर $\frac{dy}{dx}$ मिलता है। $\sin y$ का अवकलन करने पर $\cos y \cdot \frac{dy}{dx}$ मिलता है, क्योंकि बाहरी फलन $\sin$ है, आंतरिक फलन $y$ है और आंतरिक फलन का अवकलज $\frac{dy}{dx}$ है।

## अचरों का अवकलन

किसी संबंध का $x$ के सापेक्ष अप्रत्यक्ष अवकलन करते समय हर पद को $x$ का फलन माना जाता है।

अचर वह फलन है जो हर जगह एक ही मान लेता है। उदाहरण के लिए $\pi$ एक अचर है, और किसी भी अचर का अवकलज शून्य होता है।

अतः समीकरण $x - y = \pi$ के दोनों पक्षों का $x$ के सापेक्ष अवकलन करने पर
$$ \frac{d}{dx}(x) - \frac{d}{dx}(y) = 0 \quad \Rightarrow \quad 1 - \frac{dy}{dx} = 0 $$
मिलता है, यानी $\frac{dy}{dx} = 1$।

## श्रृंखला नियम का प्रयोग

अप्रत्यक्ष अवकलन में श्रृंखला नियम आवश्यक है: संयुक्त फलन का अवकलन करते समय बाहरी फलन के अवकलज को आंतरिक फलन के अवकलज से गुणा किया जाता है।

समीकरण $y + \sin y = \cos x$ पर विचार करें। दोनों पक्षों का $x$ के सापेक्ष अवकलन करने पर बाईं ओर
$$ \frac{dy}{dx} + \cos y \cdot \frac{dy}{dx} $$
मिलता है, जिसमें दूसरे पद के लिए श्रृंखला नियम लगाया गया है। दाईं ओर $\frac{d}{dx}(\cos x) = -\sin x$ है। अतः
$$ \frac{dy}{dx} + \cos y \cdot \frac{dy}{dx} = -\sin x $$
$\frac{dy}{dx}$ उभयनिष्ठ लेने पर
$$ \frac{dy}{dx}(1 + \cos y) = -\sin x \quad \Rightarrow \quad \frac{dy}{dx} = -\frac{\sin x}{1 + \cos y} $$
यह वहाँ मान्य है जहाँ $1 + \cos y \neq 0$, अर्थात $y \neq (2n+1)\pi$।

## हल किया गया उदाहरण

समीकरण $x^2 + xy + y^2 = 1$ के लिए $\frac{dy}{dx}$ ज्ञात कीजिए।

सबसे पहले दोनों पक्षों का $x$ के सापेक्ष अवकलन करते हैं।

$x^2$ का अवकलज $2x$ है।

$xy$ पर गुणन नियम लगाते हैं: $uv$ का अवकलज $u'v + uv'$ होता है। यहाँ $u = x$ और $v = y$ है, इसलिए
$$ \frac{d}{dx}(xy) = 1 \cdot y + x \cdot \frac{dy}{dx} = y + x\frac{dy}{dx} $$

$y^2$ पर श्रृंखला नियम लगाने से अवकलज $2y\frac{dy}{dx}$ मिलता है।

अचर $1$ का अवकलज $0$ है।

इन्हें जोड़ने पर
$$ 2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 $$
मिलता है। $\frac{dy}{dx}$ वाले पदों को एक ओर रखने पर
$$ \frac{dy}{dx}(x + 2y) = -2x - y $$
और अंत में
$$ \frac{dy}{dx} = \frac{-2x - y}{x + 2y}, \quad x + 2y \neq 0 $$
प्राप्त होता है।

## मुख्य बिंदु

*   अप्रत्यक्ष अवकलन तब प्रयोग होता है जब $x$ और $y$ का संबंध ऐसे रूप में दिया हो कि $y$ के लिए हल न किया गया हो।
*   पूरे संबंध का सीधे $x$ के सापेक्ष अवकलन किया जाता है और $y$ को $x$ का फलन माना जाता है।
*   श्रृंखला नियम के कारण $y$ वाले हर पद के अवकलज में $\frac{dy}{dx}$ का गुणा आता है।
*   किसी अचर का अवकलज शून्य होता है।
*   $x$ और $y$ के गुणनफल का अवकलन करते समय गुणन नियम लगाएँ और याद रखें कि $y$ का अवकलज $\frac{dy}{dx}$ है।
