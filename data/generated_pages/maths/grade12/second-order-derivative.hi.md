---
{
  "concept": "Second Order Derivative",
  "slug": "second-order-derivative",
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
    "completion_tokens": 897,
    "prompt_tokens": 1275,
    "total_tokens": 2172,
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
  "generated_at": "2026-10-19T13:39:16",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_054",
      "chapter": "chapter5",
      "section": "5.7 Second Order Derivative"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_049",
      "chapter": "chapter5",
      "section": "5.6 Derivatives of Functions in Parametric Forms"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter5_032",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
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
    "words": 504,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "4/4",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'key points' should read 'मुख्य बिंदु' but that does not appear on the page",
      "glossary: 'worked example' should read 'हल किया गया उदाहरण' but that does not appear on the page",
      "brackets: 3/4 declared terms are not bracketed with their English word (['second order derivative', 'first order derivative', 'concavity'])"
    ]
  },
  "terms": [
    "second order derivative",
    "first order derivative",
    "concavity",
    "acceleration"
  ]
}
---

# द्वितीय कोटि का अवकलज (Second Order Derivative)

द्वितीय कोटि का अवकलज यह मापता है कि किसी फलन के परिवर्तन की दर स्वयं कैसे बदल रही है। प्रथम अवकलज किसी बिंदु पर वक्र की प्रवणता (ढाल) बताता है, जबकि द्वितीय अवकलज बताता है कि वह प्रवणता कैसे बदल रही है, यानी वक्र किस ओर और कितना मुड़ रहा है। भौतिकी में यह त्वरण को समझने के लिए और गणित में वक्र की अवतलता (concavity) तय करने के लिए महत्वपूर्ण है।

## परिभाषा और संकेतन

यदि $y = f(x)$ है, तो प्रथम कोटि का अवकलज $\frac{dy}{dx} = f'(x)$ होता है। यदि $f'(x)$ भी अवकलनीय हो, तो उसे $x$ के सापेक्ष फिर से अवकलित किया जा सकता है। तब $\frac{d}{dx}\left(\frac{dy}{dx}\right)$ को $x$ के सापेक्ष $y$ का **द्वितीय कोटि का अवकलज** कहते हैं और इसे $\frac{d^2y}{dx^2}$ से दर्शाते हैं। $f(x)$ के द्वितीय कोटि के अवकलज को $f''(x)$ से दर्शाते हैं। यदि $y = f(x)$ है, तो इसे $D^2y$, $y''$ या $y_2$ से भी लिखा जाता है।

## भौतिक अर्थ

गति के संदर्भ में द्वितीय अवकलज का सीधा भौतिक अर्थ है। यदि $y$ समय $x$ पर किसी कण का विस्थापन हो, तो $\frac{dy}{dx}$ उसका वेग है और $\frac{d^2y}{dx^2}$ उसका त्वरण है। धनात्मक द्वितीय अवकलज का अर्थ है कि वेग बढ़ रहा है, और ऋणात्मक का अर्थ है कि वेग घट रहा है।

## वक्र की अवतलता

ज्यामिति में द्वितीय अवकलज वक्र की अवतलता बताता है। यदि $\frac{d^2y}{dx^2} > 0$ है, तो वक्र ऊपर की ओर अवतल होता है, यानी कटोरे की तरह ऊपर की ओर खुलता है। यदि $\frac{d^2y}{dx^2} < 0$ है, तो वक्र नीचे की ओर अवतल होता है, यानी उलटे कटोरे की तरह नीचे की ओर खुलता है। इसलिए द्वितीय अवकलज ग्राफ़ का आकार जानने और मोड़ बिंदुओं (turning points) की प्रकृति तय करने का शक्तिशाली साधन है।

## हल किया गया उदाहरण

$\frac{d^2y}{dx^2}$ ज्ञात कीजिए, यदि $y = x^3 + \tan x$।

**हल:** दिया है $y = x^3 + \tan x$। तब
$$
\frac{dy}{dx} = 3x^2 + \sec^2 x
$$
पुनः अवकलित करने पर
$$
\frac{d^2y}{dx^2} = \frac{d}{dx}\left(3x^2 + \sec^2 x\right) = 6x + 2\sec x \cdot \sec x \tan x = 6x + 2\sec^2 x \tan x
$$

## मुख्य बिंदु

* द्वितीय कोटि का अवकलज, प्रथम कोटि के अवकलज का ही अवकलज होता है।
* इसे $\frac{d^2y}{dx^2}$, $f''(x)$, $D^2y$ या $y''$ से दर्शाया जाता है।
* गति में यह त्वरण को दर्शाता है।
* यह वक्र की अवतलता निर्धारित करता है: $f''(x) > 0$ पर ऊपर की ओर अवतल और $f''(x) < 0$ पर नीचे की ओर अवतल।
* उच्च कोटि के अवकलज भी इसी प्रकार परिभाषित किए जाते हैं।
