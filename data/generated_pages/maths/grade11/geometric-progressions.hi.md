---
{
  "concept": "Geometric Progressions",
  "slug": "geometric-progressions",
  "grade": 11,
  "language": "hi",
  "subject": "maths",
  "area": "Sequences",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 871,
    "prompt_tokens": 1284,
    "total_tokens": 2155,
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
  "generated_at": "2026-10-18T20:38:52",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter8_008",
      "chapter": "chapter8",
      "section": "8.4 Geometric Progression (G. P.)"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 489,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 3/6 declared terms are not bracketed with their English word (['first term', 'general term', 'sum to n terms'])"
    ]
  },
  "terms": [
    "geometric progression",
    "common ratio",
    "first term",
    "general term",
    "sum to n terms",
    "geometric mean"
  ]
}
---

# ज्यामितीय श्रेणियाँ

एक ज्यामितीय श्रेणी (geometric progression, G.P.) संख्याओं का एक ऐसा अनुक्रम (sequence) है जहाँ पहली संख्या के बाद की हर संख्या, पिछली संख्या को एक निश्चित, गैर-शून्य (non-zero) संख्या से गुणा करके निकाली जाती है। इस निश्चित संख्या को सार्व अनुपात (common ratio) कहा जाता है। ज्यामितीय श्रेणियों को समझना बहुत ज़रूरी है क्योंकि ये वास्तविक दुनिया में वृद्धि और क्षय (growth and decay) को दर्शाती हैं, जैसे कि ब्याज का चक्रवृद्धि होना, रेडियोधर्मी पदार्थों का क्षय, और पीढ़ियों के साथ परिवार का विस्तार।

## सार्व अनुपात और सामान्य पद को परिभाषित करना

किसी G.P. को समझने के लिए, हमें सबसे पहले यह देखना होगा कि इसमें पद (terms) कैसे बढ़ते हैं। मान लीजिए एक अनुक्रम $a_1, a_2, a_3, \ldots$ है। यदि हम किसी भी पद को उससे ठीक पहले वाले पद से भाग दें, तो हमें एक स्थिर मान (constant value) मिलता है। उदाहरण के लिए, यदि अनुक्रम $2, 4, 8, 16, \ldots$ है, तो $\frac{4}{2} = 2$, $\frac{8}{4} = 2$, और इसी तरह आगे भी। यह स्थिर मान सार्व अनुपात है, जिसे $r$ द्वारा दर्शाया जाता है। 

एक अनुक्रम $a_1, a_2, a_3, \ldots, a_n, \ldots$ को ज्यामितीय श्रेणी तब कहा जाता है जब प्रत्येक पद गैर-शून्य (non-zero) हो और $k \geq 1$ के लिए $\frac{a_{k+1}}{a_k} = r$ (स्थिर) हो। $a_1 = a$ रखने पर, हमें एक ज्यामितीय श्रेणी $a, ar, ar^2, ar^3, \ldots$ मिलती है, जहाँ $a$ पहला पद है और $r$ सार्व अनुपात है। 

किसी G.P. का सामान्य पद, या $n$-वाँ पद, सूत्र $a_n = ar^{n-1}$ द्वारा दिया जाता है। यह सूत्र हमें पिछले सभी पदों की गणना किए बिना अनुक्रम का कोई भी पद खोजने में मदद करता है।

## n पदों तक का योग

किसी G.P. के $n$ पदों तक के योग को $S_n$ द्वारा दर्शाया जाता है। योग का सूत्र सार्व अनुपात $r$ के मान पर निर्भर करता है।

यदि $r = 1$ है, तो योग सीधे $S_n = na$ होता है। 

यदि $r \neq 1$ है, तो योग सूत्र $S_n = \frac{a(r^n - 1)}{r - 1}$ द्वारा दिया जाता है। यह सूत्र इस प्रकार निकलता है। $S_n = a + ar + ar^2 + \dots + ar^{n-1}$ को $r$ से गुणा करने पर $rS_n = ar + ar^2 + \dots + ar^{n}$ मिलता है। दूसरे समीकरण को पहले में से घटाने पर बीच के सभी पद कट जाते हैं और $S_n - rS_n = a - ar^n$ बचता है, अर्थात् $S_n(1 - r) = a(1 - r^n)$। $r \neq 1$ होने पर दोनों पक्षों को $1 - r$ से भाग देने पर $S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1}$ मिलता है।

## ज्यामितीय माध्य

दो धनात्मक संख्याओं $a$ और $b$ का ज्यामितीय माध्य (geometric mean) संख्या $\sqrt{ab}$ होता है। उदाहरण के लिए, 2 और 8 का ज्यामितीय माध्य 4 है। हम देखते हैं कि संख्याएँ 2, 4, 8 एक G.P. के लगातार पद हैं। 

इससे एक सामान्यीकरण (generalisation) की ओर ले जाता है। दी गई किसी भी दो धनात्मक संख्याओं $a$ और $b$ के बीच, हम अपनी पसंद के अनुसार कई संख्याएँ डाल सकते हैं ताकि बनने वाला अनुक्रम एक G.P. बन जाए। मान लीजिए $G_1, G_2, \ldots, G_n$, $a$ और $b$ के बीच की $n$ संख्याएँ हैं, जिससे $a, G_1, G_2, \ldots, G_n, b$ एक G.P. है। इस G.P. में कुल $n + 2$ पद हैं और $b$ इसका $(n + 2)$-वाँ पद है। अतः $b = ar^{n+1}$, जिससे सार्व अनुपात $r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$ मिलता है। तब
$$G_k = ar^k = a\left(\frac{b}{a}\right)^{\frac{k}{n+1}}, \quad k = 1, 2, \ldots, n.$$

## हल किया गया उदाहरण

G.P. $3, 6, 12, \ldots$ में $a = 3$ और $r = \frac{6}{3} = 2$ है। आठवाँ पद $ar^{7} = 3 \times 128 = 384$ है। पहले छह पदों का योग $S_6 = \frac{3(2^6 - 1)}{2 - 1} = 3 \times 63 = 189$ है।

अब $1$ और $16$ के बीच तीन ज्यामितीय माध्य डालें। यहाँ $a = 1$, $b = 16$, $n = 3$, इसलिए $r = 16^{\frac{1}{4}} = 2$ और माध्य $G_1 = 2$, $G_2 = 4$, $G_3 = 8$ हैं। श्रेणी $1, 2, 4, 8, 16$ है।

## मुख्य बिंदु

* G.P. में प्रत्येक पद पिछले पद का एक नियत गैर-शून्य संख्या $r$ (सार्व अनुपात) से गुणा होता है।
* सामान्य पद $a_n = ar^{n-1}$ है।
* $r = 1$ पर $S_n = na$ और $r \neq 1$ पर $S_n = \frac{a(r^n - 1)}{r - 1}$ है।
* $a$ और $b$ का ज्यामितीय माध्य $\sqrt{ab}$ है।
* $a$ और $b$ के बीच $n$ ज्यामितीय माध्य डालने पर $r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$ होता है।