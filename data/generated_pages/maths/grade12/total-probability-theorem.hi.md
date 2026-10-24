---
{
  "concept": "Theorem of Total Probability",
  "slug": "total-probability-theorem",
  "grade": 12,
  "language": "hi",
  "subject": "maths",
  "area": "Probability",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1652,
    "prompt_tokens": 2056,
    "total_tokens": 3708,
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
  "generated_at": "2026-10-19T13:39:43",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_030",
      "chapter": "chapter7",
      "section": "13.5.2 Theorem of total probability"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 911,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'key points' should read 'मुख्य बिंदु' but that does not appear on the page",
      "glossary: 'worked example' should read 'हल किया गया उदाहरण' but that does not appear on the page",
      "brackets: 7/7 declared terms are not bracketed with their English word (['theorem of total probability', 'partition', 'sample space', 'mutually exclusive'])"
    ]
  },
  "terms": [
    "theorem of total probability",
    "partition",
    "sample space",
    "mutually exclusive",
    "exhaustive",
    "conditional probability",
    "multiplication rule"
  ]
}
---

# कुल प्रायिकता प्रमेय (Theorem of Total Probability)

गुणन नियम की सहायता से दो घटनाओं के एक साथ घटित होने की प्रायिकता निकाली जाती है। लेकिन यदि कोई घटना कई अलग-अलग तरीक़ों से घट सकती हो और हमें उसकी कुल प्रायिकता चाहिए, तो क्या करें? कुल प्रायिकता प्रमेय इसका व्यवस्थित तरीक़ा देता है। यह एक जटिल प्रायिकता को सरल सप्रतिबंध प्रायिकताओं के योग में तोड़ने देता है।

## प्रमेय का कथन

मान लें $S$ किसी प्रयोग का नमूना समष्टि (sample space) है, यानी सभी संभावित परिणामों का समुच्चय। मान लें इसे $n$ घटनाओं $E_1, E_2, \dots, E_n$ में बाँटा गया है। ये घटनाएँ $S$ का **विभाजन** (partition) बनाती हैं, यदि
- हर परिणाम इनमें से ठीक एक घटना में आता है, अर्थात ये परस्पर अपवर्जी हैं और इनका संघ पूरा $S$ है,
- प्रत्येक की प्रायिकता शून्य से अधिक है।

गणितीय रूप में: $S = E_1 \cup E_2 \cup \dots \cup E_n$ और $E_i \cap E_j = \phi$ जब $i \neq j$।

मान लें $A$ नमूना समष्टि $S$ की कोई अन्य घटना है। प्रमेय कहता है कि $A$ की प्रायिकता, प्रत्येक $E_j$ के घटित होने की प्रायिकता को $E_j$ दिए होने पर $A$ की प्रायिकता से गुणा करके सबका योग करने पर मिलती है:
$$
P(A) = \sum_{j=1}^{n} P(E_j)\,P(A \mid E_j)
$$
इसे विस्तार से यों लिखा जाता है: $P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + \dots + P(E_n)P(A \mid E_n)$।

## यह सूत्र सही क्यों है

घटना $A$ नमूना समष्टि का भाग है, इसलिए $A = A \cap S$। चूँकि $E_1, \dots, E_n$ विभाजन बनाती हैं, $S$ के स्थान पर उनका संघ रख सकते हैं:
$$
A = A \cap (E_1 \cup E_2 \cup \dots \cup E_n) = (A \cap E_1) \cup (A \cap E_2) \cup \dots \cup (A \cap E_n)
$$
घटनाएँ $E_i$ परस्पर अपवर्जी हैं, इसलिए $i \neq j$ के लिए $A \cap E_i$ और $A \cap E_j$ भी परस्पर अपवर्जी हैं। अतः $A$ की प्रायिकता इन टुकड़ों की प्रायिकताओं का योग है:
$$
P(A) = P(A \cap E_1) + P(A \cap E_2) + \dots + P(A \cap E_n) = \sum_{j=1}^{n} P(A \cap E_j)
$$
अंत में गुणन नियम से $P(A \cap E_j) = P(E_j)\,P(A \mid E_j)$, बशर्ते $P(E_j) \neq 0$। इसे योग में रखने पर कुल प्रायिकता प्रमेय का सूत्र मिल जाता है।

## हल किया गया उदाहरण

एक व्यक्ति ने निर्माण कार्य लिया है। हड़ताल होने की प्रायिकता $0.65$ है। यदि हड़ताल नहीं होती, तो काम समय पर पूरा होने की प्रायिकता $0.80$ है। यदि हड़ताल होती है, तो यह प्रायिकता घटकर $0.32$ रह जाती है। काम समय पर पूरा होने की प्रायिकता ज्ञात कीजिए।

मान लें $A$ = काम समय पर पूरा होता है और $B$ = हड़ताल होती है। तब $P(B) = 0.65$, $P(A \mid B) = 0.32$ और $P(A \mid B') = 0.80$। हड़ताल न होने की प्रायिकता
$$
P(B') = 1 - P(B) = 1 - 0.65 = 0.35
$$
$B$ और $B'$ नमूना समष्टि का विभाजन बनाते हैं, इसलिए कुल प्रायिकता प्रमेय से
$$
P(A) = P(B)\,P(A \mid B) + P(B')\,P(A \mid B') = 0.65 \times 0.32 + 0.35 \times 0.80 = 0.208 + 0.28 = 0.488
$$
अतः काम समय पर पूरा होने की प्रायिकता $0.488$ है।

## मुख्य बिंदु

- कुल प्रायिकता प्रमेय तभी लगता है जब $E_1, E_2, \dots, E_n$ नमूना समष्टि का विभाजन बनाती हों, अर्थात वे परस्पर अपवर्जी हों और उनका संघ $S$ हो।
- सूत्र $P(A) = \sum_{j=1}^{n} P(E_j)\,P(A \mid E_j)$ है।
- प्रत्येक $E_j$ की प्रायिकता शून्येतर होनी चाहिए।
- यह प्रमेय बेयस प्रमेय का आधार है, जो नया प्रमाण मिलने पर किसी कारण की प्रायिकता को संशोधित करता है।
- व्यावहारिक समस्याओं में सूत्र लगाने से पहले सही विभाजन पहचानना सबसे महत्वपूर्ण कदम है।
