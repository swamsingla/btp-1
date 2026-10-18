---
{
  "concept": "Projectile Motion",
  "slug": "projectile-motion",
  "grade": 11,
  "language": "hi",
  "subject": "physics",
  "area": "Mechanics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2076,
    "prompt_tokens": 2411,
    "total_tokens": 4487,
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
  "generated_at": "2026-10-18T23:04:48",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter3_033",
      "chapter": "chapter3",
      "section": "3.9 PROJECTILE MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter3_020",
      "chapter": "chapter3",
      "section": "3.7 MOTION IN A PLANE"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part1_chapter3_029",
      "chapter": "chapter3",
      "section": "3.8 MOTION IN A PLANE WITH CONSTANT ACCELERATION"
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
    "words": 1066,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "19/19",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'key points' should read 'मुख्य बिंदु' but that does not appear on the page",
      "brackets: 4/6 declared terms are not bracketed with their English word (['projectile', 'maximum height', 'parabolic path', 'acceleration due to gravity'])"
    ]
  },
  "terms": [
    "projectile",
    "time of flight",
    "maximum height",
    "horizontal range",
    "parabolic path",
    "acceleration due to gravity"
  ]
}
---

# प्रक्षेप्य गति (Projectile Motion)

प्रक्षेप्य गति (Projectile motion) किसी वस्तु की वह गति है जिसे हवा में उछाला या प्रक्षेपित किया गया है और जो गुरुत्वाकर्षण बल के कारण उड़ान में है। क्रिकेट की गेंद, फुटबॉल या बेसबॉल, सभी प्रक्षेप्य गति में वस्तुओं के सामान्य उदाहरण हैं। प्रक्षेप्य की गति दो अलग-अलग, एक साथ होने वाली गतियों के घटकों (components) का परिणाम है। एक घटक बिना किसी त्वरण (acceleration) के क्षैतिज दिशा में होता है, और दूसरा गुरुत्वाकर्षण बल के कारण स्थिर त्वरण के साथ ऊर्ध्वाधर दिशा में होता है। हमारी चर्चा में, हम यह मान लेंगे कि प्रक्षेप्य की गति पर वायु प्रतिरोध (air resistance) का नगण्य प्रभाव पड़ता है।

## गति का विभाजन

जब किसी प्रक्षेप्य को $v_{o}$ वेग से प्रक्षेपित किया जाता है जो x-अक्ष के साथ $\theta_{o}$ कोण बनाता है, तो गति को क्षैतिज और ऊर्ध्वाधर भागों में विभाजित किया जा सकता है। वस्तु को प्रक्षेपित किए जाने के बाद, उस पर लगने वाला त्वरण गुरुत्वाकर्षण के कारण होता है, जो लंबवत रूप से नीचे की ओर निर्देशित होता है। इसका मतलब है कि क्षैतिज त्वरण $a_{x} = 0$ है, और ऊर्ध्वाधर त्वरण $a_{y} = - g$ है। 

प्रारंभिक वेग $\mathbf{v}_{\mathrm{o}}$ के घटक $v_{o x} = v_{o} \cos \theta_{o}$ और $v_{o y} = v_{o} \sin \theta_{o}$ हैं। यदि हम प्रारंभिक स्थिति को मूल बिंदु (origin) मान लें, तो समय $t$ पर प्रक्षेप्य की स्थिति $x = v_{o x} t$ और $y = (v_{o} \sin \theta_{o}) t - (1 / 2) g t ^ {2}$ द्वारा दी जाती है। 

समय $t$ पर वेग के घटक $v_{x} = v_{o} \cos \theta_{o}$ और $v_{y} = v_{o} \sin \theta_{o} - g t$ समीकरणों का उपयोग करके प्राप्त किए जा सकते हैं। ध्यान दें कि प्रक्षेप्य गति के विश्लेषण के लिए परस्पर लंबवत x- और y-दिशाओं के चुनाव ने एक सरलीकरण (simplification) किया है। वेग के घटकों में से एक, यानी x-घटक, पूरी गति के दौरान स्थिर रहता है और केवल y-घटक बदलता है, जैसे कि ऊर्ध्वाधर दिशा में मुक्त पतन (free fall) में कोई वस्तु।

## परवलयाकार पथ

प्रक्षेप्य द्वारा तय किए गए पथ का आकार क्या है? इसे $x$ और $y$ के व्यंजकों के ऊपर दिए गए व्यंजकों में से समय को हटाकर देखा जा सकता है। हमें प्राप्त होता है: $y = \left(\tan \theta_ {\mathrm{o}}\right) x - \frac {g}{2 \left(v _ {\mathrm{o}} \cos \theta_ {\mathrm{o}}\right) ^ {2}} x ^ {2}$। 

अब, चूँकि $g$, $\theta_{\mathrm{o}}$ और $v_{\mathrm{o}}$ स्थिरांक हैं, यह समीकरण $y = ax + bx^2$ के रूप में है, जिसमें $a$ और $b$ स्थिरांक हैं। यह एक परवलय (parabola) का समीकरण है, यानी प्रक्षेप्य का पथ एक परवलय है।

## उड़ान समय और अधिकतम ऊँचाई

प्रक्षेप्य को अधिकतम ऊंचाई तक पहुंचने में कितना समय लगता है? मान लीजिए इस समय को $t_{m}$ से दर्शाया गया है। चूँकि इस बिंदु पर, $v_{y}=0$ है, हमारे पास $v_{y}$ के ऊपर दिए गए व्यंजक से है: $v_{y} = v_{o} \sin \theta_{o} - g t_{m} = 0$, जिससे $t_{m} = v_{o} \sin \theta_{o} / g$ प्राप्त होता है। कुल समय $T_{f}$ जिसके दौरान प्रक्षेप्य उड़ान में रहता है, $y$ के व्यंजक में $y = 0$ रखने पर प्राप्त किया जा सकता है। हमें मिलता है: $T_{f} = 2 \left(v_{o} \sin \theta_{o}\right) / g$। $T_{f}$ को प्रक्षेप्य का उड़ान समय (time of flight) कहा जाता है। हम ध्यान देते हैं कि $T_{f} = 2 t_{m}$, जिसकी अपेक्षा परवलयिक पथ की समरूपता (symmetry) के कारण की जाती है।

प्रक्षेप्य द्वारा प्राप्त की गई अधिकतम ऊंचाई $h_{m}$ की गणना $y$ के व्यंजक में $t = t_{m}$ रखने पर की जा सकती है: $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g}$।

## क्षैतिज परास

किसी प्रक्षेप्य द्वारा अपनी प्रारंभिक स्थिति $(x=y=0)$ से उस स्थिति तक तय की गई क्षैतिज दूरी जहाँ वह गिरने के दौरान $y=0$ को पार करता है, क्षैतिज परास (horizontal range), $R$ कहलाती है। यह उड़ान समय $T_{f}$ के दौरान तय की गई दूरी है। इसलिए, परास $R$ है $R = (v_{o} \cos \theta_{o}) (T_{f}) = (v_{o} \cos \theta_{o}) (2 v_{o} \sin \theta_{o}) / g = \frac {v _ {0} ^ {2} \sin 2 \theta_ {0}}{g}$। 

$R$ का व्यंजक दिखाता है कि दिए गए प्रक्षेपण वेग $v_{o}$ के लिए, $R$ अधिकतम होता है जब $\sin 2\theta_{0}$ अधिकतम होता है, यानी, जब $\theta_{0}=45^{\circ}$ होता है। इसलिए, अधिकतम क्षैतिज परास $R_{m} = \frac {v _ {0} ^ {2}}{g}$ है।

## हल किया गया उदाहरण

एक क्रिकेट की गेंद को क्षैतिज से $30$ डिग्री ऊपर की दिशा में $28\mathrm{ms}^{-1}$ की गति से फेंका जाता है। हम अधिकतम ऊंचाई, गेंद को उसी स्तर पर लौटने में लगने वाले समय, और फेंकने वाले से उस बिंदु तक की दूरी की गणना कर सकते हैं जहाँ गेंद उसी स्तर पर लौटती है। 

(a) अधिकतम ऊंचाई $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g} = \frac {\left(2 8 \sin 3 0 ^ {\circ}\right) ^ {2}}{2 (9 . 8)} \mathrm{m} = \frac {1 4 \times 1 4}{2 \times 9 . 8} = 1 0. 0 \mathrm{m}$ द्वारा दी गई है।

(b) उसी स्तर पर लौटने में लगने वाला समय $T_{f} = (2 v_{\mathrm{o}} \sin \theta_{\mathrm{o}}) / g = (2 \times 28 \sin 30^{\circ}) / 9.8 = 28 / 9.8 \, \mathrm{s} \approx 2.9 \, \mathrm{s}$ है।

(c) फेंकने वाले से उस बिंदु तक की दूरी जहाँ गेंद उसी स्तर पर लौटती है, $R = \frac {\left(v _ {\mathrm{o}} ^ {2} \sin 2 \theta_ {\mathrm{o}}\right)}{g} = \frac {2 8 \times 2 8 \times \sin 6 0 ^ {\circ}}{9 . 8} = 6 9 \mathrm{m}$ है।

## मुख्य बिंदु
- प्रक्षेप्य एक फेंकी गई या प्रक्षेपित वस्तु है जो उड़ान में है, और इसकी गति को दो अलग-अलग, एक साथ होने वाले गतियों के घटकों के रूप में माना जा सकता है।
- वेग का क्षैतिज घटक स्थिर रहता है, जबकि ऊर्ध्वाधर घटक गुरुत्वाकर्षण के कारण स्थिर त्वरण के कारण बदलता है।
- प्रक्षेप्य का पथ एक परवलय है, जिसे समीकरण $y = \left(\tan \theta_ {\mathrm{o}}\right) x - \frac {g}{2 \left(v _ {\mathrm{o}} \cos \theta_ {\mathrm{o}}\right) ^ {2}} x ^ {2}$ द्वारा वर्णित किया जाता है।
- उड़ान समय $T_{f} = 2 \left(v_{o} \sin \theta_{o}\right) / g$ है, और अधिकतम ऊंचाई $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g}$ है।
- क्षैतिज परास $R = \frac {v _ {0} ^ {2} \sin 2 \theta_ {0}}{g}$ है, और यह अधिकतम होता है जब प्रक्षेपण कोण $45^{\circ}$ होता है।