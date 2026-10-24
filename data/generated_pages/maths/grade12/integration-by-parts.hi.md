---
{
  "concept": "Integration by Parts",
  "slug": "integration-by-parts",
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
    "completion_tokens": 1709,
    "prompt_tokens": 1929,
    "total_tokens": 3638,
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
  "generated_at": "2026-10-19T04:27:55",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_046",
      "chapter": "chapter1",
      "section": "7.6 Integration by Parts"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_002",
      "chapter": "chapter1",
      "section": "7.1 Introduction"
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
    "words": 990,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "28/28",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 8/16 declared terms are not bracketed with their English word (['exponential function', 'logarithmic function', 'inverse trigonometric function', 'anti-derivative'])"
    ]
  },
  "terms": [
    "integration by parts",
    "product rule",
    "liate rule",
    "algebraic function",
    "trigonometric function",
    "exponential function",
    "logarithmic function",
    "inverse trigonometric function",
    "arbitrary constant",
    "anti-derivative",
    "indefinite integral",
    "differential coefficient",
    "primitive",
    "constant of integration",
    "integrand",
    "variable of integration"
  ]
}
---

# खंडशः समाकलन (Integration by Parts)

खंडशः समाकलन एक शक्तिशाली तकनीक है, जिससे $\int f(x) g(x)\,dx$ जैसे समाकलों का मान निकाला जाता है, जहाँ $f$ और $g$, $x$ के फलन हैं। यह विधि तब विशेष रूप से उपयोगी है जब समाकल्य दो फलनों का गुणनफल हो और सीधा समाकलन आसान न हो। इसका मूल सूत्र अवकलन के गुणन नियम से प्राप्त होता है।

## सूत्र की व्युत्पत्ति

$x$ के दो अवकलनीय फलनों $u$ और $v$ पर विचार करें। गुणन नियम के अनुसार
$$\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}$$
है। दोनों पक्षों का $x$ के सापेक्ष समाकलन करने पर
$$uv = \int u\frac{dv}{dx}\,dx + \int v\frac{du}{dx}\,dx$$
मिलता है। इसे पुनर्व्यवस्थित करने पर खंडशः समाकलन का सूत्र प्राप्त होता है:
$$\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx$$

इसे संक्षेप में $\int u\,dv = uv - \int v\,du$ भी लिखा जाता है। यदि $u = f(x)$ और $\frac{dv}{dx} = g(x)$ है, तो $\frac{du}{dx} = f'(x)$ और $v = \int g(x)\,dx$ होता है। अतः

दो फलनों के गुणनफल का समाकल = (पहला फलन) × (दूसरे फलन का समाकल) − $\int$ [(पहले फलन का अवकलज) × (दूसरे फलन का समाकल)] $dx$।

## लाइट (LIATE) नियम

खंडशः समाकलन में यह चुनना महत्वपूर्ण है कि किस फलन को $u$ लिया जाए। एक मानक दिशानिर्देश LIATE नियम है। इसका अर्थ है: L (लघुगणकीय), I (व्युत्क्रम त्रिकोणमितीय), A (बीजीय), T (त्रिकोणमितीय), E (घातांकीय)। पहला फलन $u$ उस श्रेणी से चुना जाता है जो इस क्रम में सबसे पहले आती है।

अर्थात यदि समाकल्य में लघुगणकीय या व्युत्क्रम त्रिकोणमितीय फलन हो, तो उसे $u$ लिया जाता है; यदि बहुपद हो, तो वह प्रायः त्रिकोणमितीय या घातांकीय फलन से पहले $u$ बनता है। उदाहरण के लिए, $x\cos x$ में हम $u = x$ (बीजीय) और $dv = \cos x\,dx$ (त्रिकोणमितीय) लेते हैं।

## विशेष स्थिति: $\int e^{x}[f(x) + f'(x)]\,dx$

जब समाकल्य $e^x$ और किसी फलन तथा उसके अवकलज के योग का गुणनफल हो, तो इसे सीधे हल किया जा सकता है। मान लें $I = \int e^{x}[f(x) + f'(x)]\,dx = \int e^{x}f(x)\,dx + \int e^{x}f'(x)\,dx$। पहले समाकल पर $u = f(x)$, $dv = e^x\,dx$ लेकर खंडशः समाकलन करने पर
$$\int e^{x}f(x)\,dx = f(x)e^x - \int f'(x)e^x\,dx$$
मिलता है। इसे $I$ में रखने पर शेष दो समाकल एक-दूसरे को काट देते हैं, और $I = e^x f(x) + C$ प्राप्त होता है।

## हल किए गए उदाहरण

**उदाहरण 1:** $\int \log x\,dx$ ज्ञात कीजिए।

हल: ऐसा फलन सीधे नहीं सूझता जिसका अवकलज $\log x$ हो, इसलिए खंडशः समाकलन लगाते हैं। LIATE के अनुसार $u = \log x$ और दूसरा फलन $1$ लेते हैं। $1$ का समाकल $x$ है, इसलिए
$$\int \log x \cdot 1\,dx = (\log x)\,x - \int \frac{1}{x}\cdot x\,dx = x\log x - \int 1\,dx = x\log x - x + C$$

**उदाहरण 2:** $\int x\cos x\,dx$ ज्ञात कीजिए।

हल: $u = x$ और $dv = \cos x\,dx$ लेने पर $du = dx$ और $v = \sin x$ है। अतः $\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + C$।

**उदाहरण 3:** $\int e^{x}(\sin x + \cos x)\,dx$ ज्ञात कीजिए।

हल: यहाँ $f(x) = \sin x$ है, इसलिए $f'(x) = \cos x$। विशेष स्थिति के अनुसार समाकल $e^x\sin x + C$ है।

## मुख्य बिंदु

- खंडशः समाकलन दो फलनों के गुणनफल के समाकलन में काम आता है: $\int u\,dv = uv - \int v\,du$।
- LIATE नियम पहला फलन $u$ चुनने में सहायक है: पहले लघुगणकीय, फिर व्युत्क्रम त्रिकोणमितीय, फिर बीजीय, फिर त्रिकोणमितीय, और अंत में घातांकीय।
- दूसरे फलन का समाकल निकालते समय समाकलन अचर जोड़ना आवश्यक नहीं है, उसे अंतिम उत्तर के अंत में एक बार जोड़ा जाता है।
- विशेष स्थिति में $\int e^{x}[f(x) + f'(x)]\,dx = e^x f(x) + C$।
- $\int \log x\,dx = x\log x - x + C$ और $\int x\cos x\,dx = x\sin x + \cos x + C$।
