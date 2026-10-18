---
{
  "concept": "Modulus and Argument of a Complex Number",
  "slug": "modulus-and-argument",
  "grade": 11,
  "language": "hi",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1130,
    "prompt_tokens": 1438,
    "total_tokens": 2568,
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
  "generated_at": "2026-10-18T18:48:34",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter4_010",
      "chapter": "chapter4",
      "section": "4.4 The Modulus and the Conjugate of a Complex Number"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_018",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter4_005",
      "chapter": "chapter4",
      "section": "4.3 Algebra of Complex Numbers"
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
    "words": 576,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 6/13 declared terms are not bracketed with their English word (['complex number', 'standard equation', 'minor axis', 'eccentricity'])"
    ]
  },
  "terms": [
    "modulus",
    "argument",
    "complex number",
    "conjugate",
    "multiplicative inverse",
    "polar form",
    "ellipse",
    "standard equation",
    "major axis",
    "minor axis",
    "eccentricity",
    "focus",
    "vertex"
  ]
}
---

# सम्मिश्र संख्या का मापांक और कोणांक

सम्मिश्र संख्याएँ (complex numbers) गणित में एक शक्तिशाली उपकरण हैं, जो हमें उन राशियों को दर्शाने की अनुमति देती हैं जिनका परिमाण (magnitude) और दिशा (direction) दोनों होते हैं। जहाँ मानक अंकगणित सरल वास्तविक संख्याओं (real numbers) से संबंधित है, वहीं सम्मिश्र संख्याएँ समस्या-समाधान में एक नया आयाम पेश करती हैं। उच्च-स्तरीय गणित और इंजीनियरिंग अनुप्रयोगों के लिए इन संख्याओं के आकार और दिशा-निर्देशन को समझना आवश्यक है।

## मापांक (Modulus)

सम्मिश्र संख्या का मापांक (modulus) उसके परिमाण या निरपेक्ष मान (absolute value) को दर्शाता है। यदि हमारे पास एक सम्मिश्र संख्या $z = a + ib$ है, तो मापांक, जिसे $|z|$ द्वारा दर्शाया जाता है, गैर-ऋणात्मक वास्तविक संख्या $\sqrt{a^2 + b^2}$ के रूप में परिभाषित किया जाता है, अर्थात, $|z| = \sqrt{a^2 + b^2}$। यह पाइथागोरस प्रमेय से प्राप्त किया गया है, जिसमें वास्तविक भाग $a$ को आधार और काल्पनिक भाग $b$ को ऊंचाई माना जाता है।

उदाहरण के लिए, यदि हम सम्मिश्र संख्या $3 + i$ लेते हैं, तो इसका मापांक $\left| 3 + i \right| = \sqrt{3^2 + 1^2} = \sqrt{10}$ के रूप में गणना की जाती है। इसी तरह, $2 - 5i$ के लिए, मापांक $\left| 2 - 5i \right| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$ है।

## कोणांक (Argument)

सम्मिश्र संख्या का कोणांक (argument), जिसे $\arg(z)$ के रूप में दर्शाया जाता है, उस कोण को दर्शाता है जो मूल (origin) से बिंदु $(a, b)$ तक की रेखा धनात्मक वास्तविक अक्ष (positive real axis) के साथ बनाती है। यह $\tan\theta = \frac{b}{a}$ को संतुष्ट करता है (जब $a \neq 0$), परंतु केवल इस समीकरण से कोण निश्चित नहीं होता, क्योंकि दो विपरीत दिशाओं की स्पर्शज्या समान होती है। उदाहरण के लिए, $1 + i$ और $-1 - i$ दोनों के लिए $\frac{b}{a} = 1$ है, फिर भी वे मूल बिंदु के विपरीत ओर स्थित हैं।

इसलिए कोणांक उस चतुर्थांश (quadrant) पर निर्भर करता है जिसमें सम्मिश्र संख्या स्थित है। मान लीजिए $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$, जो एक न्यून कोण है और संदर्भ कोण (reference angle) कहलाता है। तब $a$ और $b$ के चिह्नों से कोणांक इस प्रकार मिलता है:

* प्रथम चतुर्थांश ($a > 0, b > 0$): $\theta = \alpha$
* द्वितीय चतुर्थांश ($a < 0, b > 0$): $\theta = \pi - \alpha$
* तृतीय चतुर्थांश ($a < 0, b < 0$): $\theta = -(\pi - \alpha)$
* चतुर्थ चतुर्थांश ($a > 0, b < 0$): $\theta = -\alpha$

$-\pi < \theta \leq \pi$ वाले $\theta$ के मान को मुख्य कोणांक (principal argument) कहा जाता है। कोई भी अन्य कोणांक मुख्य कोणांक से $2\pi$ के पूर्णांक गुणज से भिन्न होता है। संख्या $0$ का मापांक $0$ है और उसका कोई कोणांक नहीं है, क्योंकि उसकी दिशा परिभाषित नहीं है।

## संयुग्मी और व्युत्क्रम

$z = a + ib$ का संयुग्मी $\bar{z} = a - ib$ है। गुणा करने पर $z\bar{z} = a^2 + b^2 = |z|^2$ मिलता है। दोनों पक्षों को $|z|^2$ से भाग देने पर, किसी अशून्य $z$ का गुणनात्मक व्युत्क्रम
$$
z^{-1} = \frac{\bar{z}}{|z|^2}
$$
होता है। उदाहरण के लिए, $z = 3 + 4i$ के लिए $|z|^2 = 25$ है, इसलिए $z^{-1} = \frac{3 - 4i}{25}$। जाँच के रूप में, $(3 + 4i) \cdot \frac{3 - 4i}{25} = \frac{9 + 16}{25} = 1$।

## ध्रुवीय रूप (Polar Form)

सम्मिश्र संख्याओं को ध्रुवीय रूप में व्यक्त किया जा सकता है, जो गुणा और भाग के लिए अत्यधिक उपयोगी है। ध्रुवीय रूप में, एक सम्मिश्र संख्या $z = r(\cos \theta + i \sin \theta)$ के रूप में लिखी जाती है, जहाँ $r$ मापांक है और $\theta$ कोणांक है।

यह प्रतिनिधित्व कई जटिल गणनाओं को सरल बनाता है। उदाहरण के लिए, ध्रुवीय रूप में दो सम्मिश्र संख्याओं को गुणा करने में उनके मापांकों को गुणा करना और उनके कोणांकों को जोड़ना शामिल है। अर्थात्, यदि $z_a = r_a(\cos\theta_a + i\sin\theta_a)$ और $z_b = r_b(\cos\theta_b + i\sin\theta_b)$, तो $|z_a z_b| = r_a r_b$ और $z_a z_b$ का एक कोणांक $\theta_a + \theta_b$ है।

आयताकार रूप से ध्रुवीय रूप में बदलने के लिए $r = \sqrt{a^2 + b^2}$ ज्ञात करें और फिर ऊपर दिए चतुर्थांश नियम से $\theta$ ज्ञात करें। वापस बदलने के लिए $a = r\cos\theta$ और $b = r\sin\theta$ का उपयोग करें।

## हल किया गया उदाहरण

आइए सम्मिश्र संख्या $2 - 3i$ का मापांक और कोणांक ज्ञात करें।

सबसे पहले, हम मापांक की गणना करते हैं:
$|2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$।

इसके बाद, हम कोणांक ज्ञात करते हैं। संदर्भ कोण $\alpha = \tan^{-1}\left(\frac{3}{2}\right)$ है, जो लगभग $0.98$ रेडियन है। चूँकि सम्मिश्र संख्या चौथे चतुर्थांश में स्थित है (धनात्मक वास्तविक भाग, ऋणात्मक काल्पनिक भाग), मुख्य कोणांक $\theta = -\tan^{-1}\left(\frac{3}{2}\right)$ है, लगभग $-0.98$ रेडियन। इसी दिशा को धनात्मक कोण $2\pi - \tan^{-1}\left(\frac{3}{2}\right)$ से भी व्यक्त किया जा सकता है।

ध्रुवीय रूप $2 - 3i = \sqrt{13}\left(\cos\theta + i\sin\theta\right)$ है, जहाँ $\theta$ यही मान है।

## हल किया गया उदाहरण: द्वितीय चतुर्थांश की संख्या

आइए $z = -1 + i$ का मापांक और मुख्य कोणांक ज्ञात करें। मापांक $|z| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$ है। वास्तविक भाग ऋणात्मक और काल्पनिक भाग धनात्मक है, इसलिए $z$ द्वितीय चतुर्थांश में है। संदर्भ कोण $\alpha = \tan^{-1}\left|\frac{1}{-1}\right| = \tan^{-1} 1 = \frac{\pi}{4}$ है, इसलिए $\theta = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$। ध्रुवीय रूप $z = \sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$ है। जाँच के रूप में, $\sqrt{2}\cos\frac{3\pi}{4} = \sqrt{2} \times \left(-\frac{\sqrt{2}}{2}\right) = -1$ और $\sqrt{2}\sin\frac{3\pi}{4} = \sqrt{2} \times \frac{\sqrt{2}}{2} = 1$।

## हल किया गया उदाहरण: ध्रुवीय रूप में गुणा

मान लीजिए $z_p = 1 + i$ और $z_q = \sqrt{3} + i$। $z_p$ का मापांक $\sqrt{2}$ और कोणांक $\frac{\pi}{4}$ है। $z_q$ का मापांक $\sqrt{3 + 1} = 2$ और कोणांक $\frac{\pi}{6}$ है, क्योंकि प्रथम चतुर्थांश में $\tan\theta = \frac{1}{\sqrt{3}}$ है। इसलिए गुणनफल का मापांक $\sqrt{2} \times 2 = 2\sqrt{2}$ और कोणांक $\frac{\pi}{4} + \frac{\pi}{6} = \frac{5\pi}{12}$ है।

सीधे गुणा करके मापांक की जाँच की जा सकती है: $(1 + i)(\sqrt{3} + i) = (\sqrt{3} - 1) + i(\sqrt{3} + 1)$। इसके मापांक का वर्ग $(\sqrt{3} - 1)^2 + (\sqrt{3} + 1)^2 = (4 - 2\sqrt{3}) + (4 + 2\sqrt{3}) = 8$ है, इसलिए मापांक $\sqrt{8} = 2\sqrt{2}$ है, जैसा अनुमान था।

## मुख्य बिंदु

* सम्मिश्र संख्या $z = a + ib$ का मापांक $|z| = \sqrt{a^2 + b^2}$ है।
* $z = a + ib$ का कोणांक वह कोण $\theta$ है जो वह धनात्मक वास्तविक अक्ष के साथ बनाती है; यह $\tan\theta = \frac{b}{a}$ को संतुष्ट करता है, परंतु सही कोण चुनने के लिए $z$ का चतुर्थांश देखना आवश्यक है।
* मुख्य कोणांक $-\pi < \theta \leq \pi$ में होता है।
* $z$ का संयुग्मी (conjugate), जिसे $\bar{z}$ द्वारा दर्शाया जाता है, $a - ib$ है, और $z\bar{z} = |z|^2$।
* एक अशून्य सम्मिश्र संख्या $z$ का गुणनात्मक व्युत्क्रम (multiplicative inverse) $z^{-1} = \frac{\bar{z}}{|z|^2}$ है।
* ध्रुवीय रूप $z = r(\cos\theta + i\sin\theta)$ में, दो सम्मिश्र संख्याओं को गुणा करने पर उनके मापांक गुणा होते हैं और कोणांक जुड़ते हैं।