---
{
  "concept": "Conditional Probability",
  "slug": "conditional-probability",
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
    "completion_tokens": 1636,
    "prompt_tokens": 1913,
    "total_tokens": 3549,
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
  "generated_at": "2026-10-19T04:24:48",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_009",
      "chapter": "chapter7",
      "section": "13.2.1 Properties of conditional probability"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter7_004",
      "chapter": "chapter7",
      "section": "13.2 Conditional Probability"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter7_001",
      "chapter": "chapter7",
      "section": "13.1 Introduction"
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
    "words": 987,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "6/6",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 8/8 declared terms are not bracketed with their English word (['conditional probability', 'sample space', 'event', 'complement'])"
    ]
  },
  "terms": [
    "conditional probability",
    "sample space",
    "event",
    "complement",
    "disjoint events",
    "intersection",
    "union",
    "equally likely"
  ]
}
---

# सप्रतिबंध प्रायिकता (Conditional Probability)

प्रायिकता यादृच्छिक प्रयोग में घटनाओं के घटित होने की संभावना को मापती है। रोज़मर्रा की ज़िंदगी में अक्सर हमारे पास अतिरिक्त जानकारी होती है, जो किसी परिणाम की संभावना बदल देती है। सप्रतिबंध प्रायिकता यह बताती है कि जब हमें पता हो कि कोई दूसरी घटना पहले ही घट चुकी है, तो किसी घटना की प्रायिकता कैसे बदलती है। इससे हम नई जानकारी के आधार पर अपने अनुमान को सुधार सकते हैं।

## परिभाषा और सूत्र

किसी घटना की प्रायिकता निकालते समय हम सभी संभावित परिणामों के पूरे नमूना समष्टि पर विचार करते हैं। परंतु यदि बताया जाए कि कोई घटना $F$ पहले ही घट चुकी है, तो हम उन सभी परिणामों को छोड़ सकते हैं जो $F$ में नहीं हैं। इस प्रकार हमारा नमूना समष्टि घटकर केवल $F$ के परिणामों तक रह जाता है। इस छोटे नमूना समष्टि में दूसरी घटना $E$ की प्रायिकता निकालने के लिए हम उन परिणामों को देखते हैं जो $E$ और $F$ दोनों में हैं।

$F$ के दिए जाने पर $E$ की सप्रतिबंध प्रायिकता, जिसे $P(E|F)$ से दर्शाते हैं, $E$ और $F$ के एक साथ घटने की प्रायिकता तथा $F$ की प्रायिकता का अनुपात है:
$$ P(E|F) = \frac{P(E \cap F)}{P(F)} $$
यह सूत्र तभी मान्य है जब $P(F) \neq 0$ हो, अर्थात घटना $F$ की प्रायिकता शून्य न हो।

## सप्रतिबंध प्रायिकता के गुण

सप्रतिबंध प्रायिकता कुछ महत्वपूर्ण नियमों का पालन करती है, जो प्रायिकताओं के बीजगणितीय हल में सहायक हैं।

**गुण 1.** यदि $S$ नमूना समष्टि है और $P(F) \neq 0$ है, तो $P(S|F) = 1$। साथ ही $P(F|F) = 1$ भी होता है, क्योंकि $F$ के दिए जाने पर $F$ का घटना निश्चित है।

**गुण 2.** यदि $A$ और $B$ दो घटनाएँ हैं और $P(F) \neq 0$ है, तो
$$ P((A \cup B)|F) = P(A|F) + P(B|F) - P((A \cap B)|F) $$
यदि $A$ और $B$ परस्पर अपवर्जी घटनाएँ हैं (वे एक साथ नहीं घट सकतीं), तो उनका प्रतिच्छेदन रिक्त होता है और $P((A \cap B)|F) = 0$ हो जाता है। तब $P((A \cup B)|F) = P(A|F) + P(B|F)$ होता है।

**गुण 3.** घटना $E$ की पूरक घटना $E'$ के लिए $P(E'|F) = 1 - P(E|F)$ होता है, क्योंकि $E$ और $E'$ परस्पर अपवर्जी हैं और मिलकर पूरा नमूना समष्टि $S$ बनाती हैं।

## हल किया गया उदाहरण

एक निष्पक्ष पासा तीन बार फेंका जाता है। घटना $A$: तीसरी बार में 4 आना। घटना $B$: पहली बार में 6 और दूसरी बार में 5 आना। $B$ के घट चुकने पर $A$ की प्रायिकता ज्ञात कीजिए।

हल: तीन बार पासा फेंकने पर कुल परिणाम $6 \times 6 \times 6 = 216$ हैं। घटना $B$ में पहले दो फेंकों के परिणाम 6 और 5 तय हैं, जबकि तीसरा फेंक छह में से कोई भी हो सकता है। अतः $B$ में 6 परिणाम हैं: $(6,5,1), (6,5,2), \dots, (6,5,6)$, और $P(B) = \frac{6}{216}$।

$A \cap B$ में केवल वह परिणाम है जिसमें तीसरा फेंक 4 हो, यानी $(6,5,4)$। इसलिए $P(A \cap B) = \frac{1}{216}$।

सूत्र से
$$ P(A|B) = \frac{P(A \cap B)}{P(B)} = \frac{1/216}{6/216} = \frac{1}{6} $$
यह परिणाम स्वाभाविक है: पहले दो फेंकों का परिणाम जान लेने पर भी तीसरे फेंक में 4 आने की प्रायिकता वही $\frac{1}{6}$ रहती है, क्योंकि फेंक एक-दूसरे पर निर्भर नहीं हैं।

## मुख्य बिंदु

- सप्रतिबंध प्रायिकता $P(E|F)$ उस स्थिति में $E$ के घटने की प्रायिकता है जब $F$ पहले ही घट चुकी हो।
- इसका सूत्र $P(E|F) = \frac{P(E \cap F)}{P(F)}$ है, बशर्ते $P(F) \neq 0$ हो।
- किसी भी घटना $F$ के लिए $P(S|F) = 1$ और $P(F|F) = 1$ होता है।
- $P((A \cup B)|F) = P(A|F) + P(B|F) - P((A \cap B)|F)$।
- यदि $A$ और $B$ परस्पर अपवर्जी हैं, तो $P((A \cup B)|F) = P(A|F) + P(B|F)$।
- पूरक घटना के लिए $P(E'|F) = 1 - P(E|F)$।
- यह परिभाषा तब भी लागू होती है जब नमूना समष्टि के परिणाम समप्रायिक न हों, बशर्ते $P(F) \neq 0$ हो।
