---
{
  "concept": "Simple Harmonic Motion",
  "slug": "simple-harmonic-motion",
  "grade": 11,
  "language": "hi",
  "subject": "physics",
  "area": "Oscillations",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2294,
    "prompt_tokens": 2556,
    "total_tokens": 4850,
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
  "generated_at": "2026-10-19T01:05:26",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter6_015",
      "chapter": "chapter6",
      "section": "13.4 SIMPLE HARMONIC MOTION AND UNIFORM CIRCULAR MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter6_018",
      "chapter": "chapter6",
      "section": "13.5 VELOCITY AND ACCELERATION IN SIMPLE HARMONIC MOTION"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter6_010",
      "chapter": "chapter6",
      "section": "13.3 SIMPLE HARMONIC MOTION"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1309,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "4/4",
    "localisation_problems": []
  },
  "terms": [
    "simple harmonic motion",
    "amplitude",
    "angular frequency",
    "phase constant",
    "reference particle",
    "reference circle",
    "displacement",
    "velocity",
    "acceleration",
    "period",
    "uniform circular motion"
  ]
}
---

# सरल आवर्त गति

सरल आवर्त गति (simple harmonic motion) एक विशिष्ट प्रकार का आवधिक दोलन है जिसमें प्रत्यानयन बल (restoring force) संतुलन स्थिति से विस्थापन के सीधे आनुपातिक होता है। यह गति भौतिकी में मूलभूत है, जो स्प्रिंग पर लगे द्रव्यमान से लेकर क्रिस्टल जालक (crystal lattice) में अणुओं के कंपन तक हर चीज़ का वर्णन करती है। सरल आवर्त गति की मुख्य विशेषता यह है कि दोलन करने वाले कण का विस्थापन समय के साथ ज्यावक्रीय (sinusoidally) रूप से बदलता है, जिससे इसका विश्लेषण करना अनुमानित और गणितीय रूप से सुरुचिपूर्ण हो जाता है।

## सरल आवर्त गति की परिभाषा

सरल आवर्त गति को समझने के लिए, एक कण पर विचार करें जो x-अक्ष के मूल (origin) के चारों ओर +A और -A की सीमाओं के बीच आगे-पीछे दोलन कर रहा है। इस दोलन गति को सरल आवर्त कहा जाता है यदि मूल से कण का विस्थापन $x$ समय के साथ इस प्रकार बदलता है:

$$ x (t) = A \cos (\omega t + \phi) $$

जहाँ $A$, $\omega$ और $\phi$ स्थिरांक (constants) हैं। 

सरल आवर्त गति (SHM) कोई भी आवधिक गति नहीं है, बल्कि यह वह गति है जिसमें विस्थापन समय का एक ज्यावक्रीय फलन (sinusoidal function) होता है। $A$, $\omega$ और $\phi$ मात्राएँ जो किसी दी गई SHM की विशेषता बताती हैं, उनके मानक नाम हैं। SHM का आयाम (amplitude) $A$ कण के अधिकतम विस्थापन का परिमाण है। कोणीय आवृत्ति (angular frequency) $\omega$ को गति की अवधि (period) $T$ से इस समीकरण द्वारा संबंधित देखा जा सकता है:

$$ \omega = 2 \pi / T $$

$\omega$ को SHM की कोणीय आवृत्ति कहा जाता है। इसकी S.I. इकाई रेडियन प्रति सेकंड है। चूँकि दोलनों की आवृत्ति केवल $1/T$ होती है, इसलिए $\omega$ दोलन की आवृत्ति का $2\pi$ गुना होता है। गति का कला (phase) समय पर निर्भर मात्रा $(\omega t + \phi)$ द्वारा दिया जाता है। $t = 0$ पर कला का मान $\phi$ होता है और इसे कला स्थिरांक (phase constant) (या कला कोण) कहा जाता है। यदि आयाम ज्ञात हो, तो $\phi$ को $t = 0$ पर विस्थापन से निर्धारित किया जा सकता है।

## एकसमान वृत्तीय गति के प्रक्षेप (Projection) के रूप में SHM

सरल आवर्त गति की कल्पना करने और उसे समझने का एक शक्तिशाली तरीका एकसमान वृत्तीय गति (uniform circular motion) के प्रक्षेप पर विचार करना है। मान लीजिए कि एक कण $P$ कोणीय चाल $\omega$ के साथ त्रिज्या $A$ के एक वृत्त पर एकसमान रूप से गति कर रहा है। घूर्णन की दिशा वामावर्त (anticlockwise) है। कण का प्रारंभिक स्थिति सदिश (position vector), यानी $t = 0$ पर सदिश $\overline{OP}$ x-अक्ष की धनात्मक दिशा के साथ $\phi$ कोण बनाता है। समय $t$ में, यह एक और कोण $\omega t$ कवर करेगा और इसका स्थिति सदिश +ve x-अक्ष के साथ $\omega t + \phi$ कोण बनाएगा। इसके बाद, x-अक्ष पर स्थिति सदिश $\overline{OP}$ के प्रक्षेप पर विचार करें। यह $OP'$ होगा। जैसे-जैसे कण $P$ वृत्त पर चलता है, x-अक्ष पर $P'$ की स्थिति इस प्रकार दी जाती है:

$$ x (t) = A \cos (\omega t + \phi) $$

जो SHM का परिभाषित समीकरण है। यह दर्शाता है कि यदि $P$ एक वृत्त पर एकसमान रूप से चलता है, तो वृत्त के व्यास पर इसका प्रक्षेप $P'$ SHM करता है। कण $P$ और जिस वृत्त पर वह चलता है, उन्हें कभी-कभी क्रमशः संदर्भ कण (reference particle) और संदर्भ वृत्त (reference circle) कहा जाता है। हम $P$ की गति का किसी भी व्यास पर प्रक्षेप ले सकते हैं, मान लीजिए y-अक्ष पर। उस स्थिति में, y-अक्ष पर $P'$ का विस्थापन $y(t)$ इस प्रकार दिया जाता है:

$$ y = A \sin (\omega t + \phi) $$

जो x-अक्ष पर प्रक्षेप के समान आयाम का भी एक SHM है, लेकिन $\pi /2$ के कला (phase) से भिन्न है। 

## SHM में वेग और त्वरण

एकसमान वृत्तीय गति में किसी कण $v$ की गति उसकी कोणीय चाल $\omega$ और वृत्त की त्रिज्या $A$ का गुणनफल होती है।

$$ v = \omega A $$

समय $t$ पर वेग $\overline{\mathbf{v}}$ की दिशा उस बिंदु पर वृत्त की स्पर्शरेखा (tangent) के अनुदिश होती है जहाँ कण उस क्षण स्थित होता है। प्रक्षेप की ज्यामिति से, यह स्पष्ट है कि समय $t$ पर प्रक्षेप कण $P'$ का वेग है:

$$ v (t) = - \omega A \sin (\omega t + \phi) $$

जहाँ ऋणात्मक चिह्न यह दर्शाता है कि $v(t)$ की दिशा x-अक्ष की धनात्मक दिशा के विपरीत है। यह समीकरण SHM करने वाले कण का तात्क्षणिक वेग (instantaneous velocity) देता है, जहाँ विस्थापन $x(t) = A \cos (\omega t + \phi)$ है। हम, निश्चित रूप से, ज्यामितीय तर्क का उपयोग किए बिना, सीधे $t$ के सापेक्ष $x(t)$ का अवकलन (differentiating) करके यह समीकरण प्राप्त कर सकते हैं:

$$ v (t) = \frac {\mathrm{d}}{\mathrm{d} t} x (t) = - \omega A \sin (\omega t + \phi) $$

SHM करने वाले कण का तात्क्षणिक त्वरण प्राप्त करने के लिए संदर्भ वृत्त की विधि का इसी तरह उपयोग किया जा सकता है। हम जानते हैं कि एकसमान वृत्तीय गति में कण $P$ के अभिकेंद्रीय त्वरण (centripetal acceleration) का परिमाण $v^{2}/A$ या $\omega^{2}A$ होता है, और इसकी दिशा केंद्र की ओर होती है, यानी दिशा $PO$ के अनुदिश होती है। प्रक्षेप कण $P'$ का तात्क्षणिक त्वरण तब होता है:

$$ a (t) = - \omega^ {2} A \cos (\omega t + \phi) = - \omega^ {2} x (t) $$

यह समीकरण SHM में एक कण का त्वरण देता है। इसी समीकरण को समय के सापेक्ष वेग $v(t)$ का अवकलन करके सीधे प्राप्त किया जा सकता है:

$$ a (t) = \frac {\mathrm{d}}{\mathrm{d} t} v (t) = - \omega^{2} A \cos (\omega t + \phi) $$

हम इस समीकरण से इस महत्वपूर्ण गुण पर ध्यान देते हैं कि SHM में कण का त्वरण विस्थापन के आनुपातिक होता है। $x(t) > 0$ के लिए, $a(t) < 0$ और $x(t) < 0$ के लिए, $a(t) > 0$। इस प्रकार, $-A$ और $A$ के बीच $x$ का मान जो भी हो, त्वरण $a(t)$ हमेशा केंद्र की ओर निर्देशित होता है।

## हल किया गया उदाहरण

एक पिंड समीकरण $x = 5 \cos [2\pi t + \pi / 4]$ के अनुसार SHM के साथ दोलन करता है। $t = 1.5$ s पर, हम पिंड के विस्थापन, गति और त्वरण की गणना कर सकते हैं। 

पिंड की कोणीय आवृत्ति $\omega$, $2\pi$ s$^{-1}$ है और इसकी आवर्तकाल $T = 1$ s है। 

(a) विस्थापन सीधे समीकरण द्वारा दिया गया है:
$$ x = 5 \cos [2\pi \times 1.5 + \pi / 4] $$
$$ x = 5 \cos [3\pi + \pi / 4] $$
$$ x = 5 \times (-0.707) = -3.535 \text{ m} $$

(b) वेग समीकरण $v(t) = -\omega A \sin (\omega t + \phi)$ का उपयोग करते हुए:
$$ v(t) = -(5.0\text{m})(2\pi \text{s}^{-1})\sin [(2\pi \text{s}^{-1})\times 1.5 \text{s} + \pi /4] $$
$$ v(t) = -(10\pi) \sin [3\pi + \pi / 4] \text{ ms}^{-1} $$
$$ v(t) = -10\pi \times (-0.707) \text{ ms}^{-1} = 22 \text{ ms}^{-1} $$

(c) त्वरण समीकरण $a(t) = -\omega^2 \times \text{displacement}$ का उपयोग करते हुए:
$$ a(t) = - (2 \pi \text{s}^{-1})^2 \times (-3.535 \text{m}) $$
$$ a(t) = - (4\pi^2) \times (-3.535) \text{ ms}^{-2} $$
$$ a(t) = 140 \text{ ms}^{-2} $$

## मुख्य बिंदु

*   सरल आवर्त गति को विस्थापन $x(t) = A \cos (\omega t + \phi)$ द्वारा परिभाषित किया जाता है, जहाँ $A$ आयाम है, $\omega$ कोणीय आवृत्ति है, और $\phi$ कला स्थिरांक है।
*   SHM को एक वृत्त पर एकसमान रूप से गति करने वाले कण के उस वृत्त के व्यास पर प्रक्षेप के रूप में देखा जा सकता है।
*   SHM में कण का वेग $v(t) = -\omega A \sin (\omega t + \phi)$ द्वारा दिया जाता है।
*   SHM में कण का त्वरण $a(t) = -\omega^2 A \cos (\omega t + \phi)$ द्वारा दिया जाता है, और यह हमेशा संतुलन स्थिति की ओर निर्देशित होता है।
*   कोणीय आवृत्ति $\omega$ आवर्तकाल $T$ से $\omega = 2\pi / T$ द्वारा संबंधित है।