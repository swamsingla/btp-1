---
{
  "concept": "Ionic Equilibrium",
  "slug": "ionic-equilibrium",
  "grade": 11,
  "language": "hi",
  "subject": "chemistry",
  "area": "Solutions",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2292,
    "prompt_tokens": 2299,
    "total_tokens": 4591,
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
  "generated_at": "2026-10-18T23:06:27",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_chemistry_part1_chapter6_112",
      "chapter": "chapter6",
      "section": "6.13.2 Common Ion Effect on Solubility of Ionic Salts"
    },
    {
      "ref": "S2",
      "passage_id": "g11_chemistry_part1_chapter6_071",
      "chapter": "chapter6",
      "section": "6.11.1 The Ionization Constant of Water and its Ionic Product"
    },
    {
      "ref": "S3",
      "passage_id": "g11_chemistry_part1_chapter6_101",
      "chapter": "chapter6",
      "section": "6.12.1 Designing Buffer Solution"
    },
    {
      "ref": "S4",
      "passage_id": "g11_chemistry_part1_chapter6_103",
      "chapter": "chapter6",
      "section": "6.13 SOLUBILITY EQUILIBRIA OF SPARINGLY SOLUBLE SALTS"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1145,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "33/33",
    "localisation_problems": []
  },
  "terms": [
    "ionic equilibrium",
    "solubility product",
    "common ion effect",
    "ionic product of water",
    "henderson-hasselbalch equation",
    "buffer solution",
    "sparingly soluble salts"
  ]
}
---

# आयनिक संतुलन (Ionic Equilibrium)

आयनिक संतुलन किसी विलयन (solution) की वह अवस्था है जहाँ एक उत्क्रमणीय आयनिक अभिक्रिया (reversible ionic reaction) की अग्रगामी और पश्चगामी दरें बिल्कुल समान होती हैं, जिसका अर्थ है कि आयनों की सांद्रता समय के साथ स्थिर रहती है। यह अवधारणा इस बात को समझने का आधार है कि लवण पानी में कैसे घुलते हैं, जैविक और औद्योगिक प्रणालियों में अम्ल-क्षार अभिक्रियाएं कैसे व्यवहार करती हैं, और हम पदार्थों की विलेयता (solubility) को कैसे नियंत्रित कर सकते हैं। यह इसलिए महत्वपूर्ण है क्योंकि रसायन विज्ञान में कई प्रक्रियाएं, शुद्ध नमक बनाने से लेकर जीवन रक्षक दवाएं डिजाइन करने तक, एक विशिष्ट परिणाम प्राप्त करने के लिए इन नाजुक संतुलनों को बदलने पर निर्भर करती हैं।

## विलेयता गुणनफल स्थिरांक (The Solubility Product Constant)

जब किसी आयनिक ठोस, जैसे कि सिल्वर क्लोराइड, को पानी में रखा जाता है, तो वह एक गतिशील संतुलन (dynamic equilibrium) तक पहुँच जाता है जहाँ वह लगातार घुलता और फिर से अवक्षेपित (re-precipitates) होता है। इस विशिष्ट प्रक्रिया के लिए संतुलन स्थिरांक को विलेयता गुणनफल (solubility product) कहा जाता है, जिसे $K_{\mathrm{sp}}$ के रूप में दर्शाया जाता है। विलेयता गुणनफल स्थिरांक, $K_{\mathrm{sp}}$, एक अल्प विलेय आयनिक यौगिक के घटक आयनों की मोलर सांद्रता का गुणनफल है, जहाँ प्रत्येक को विघटन समीकरण (dissolution equation) में उसके स्टोइकियोमेट्रिक गुणांक (stoichiometric coefficient) की घात (power) तक बढ़ाया जाता है। एक सामान्य लवण $M_nX_m$ के लिए, विघटन अभिक्रिया $\mathrm{M}_n\mathrm{X}_m(s) \rightleftharpoons n \mathrm{M}^{m+}(aq) + m \mathrm{X}^{n-}(aq)$ होती है, और संतुलन व्यंजक $K_{\mathrm{sp}} = [\mathrm{M}^{m+}]^n [\mathrm{X}^{n-}]^m$ होता है। किसी दिए गए तापमान पर $K_{\mathrm{sp}}$ का मान एक निश्चित स्थिरांक होता है, जिसका अर्थ है कि जब तक तापमान समान रहता है, यह नहीं बदलता।

## सामान्य आयन प्रभाव (Common Ion Effect)

सामान्य आयन प्रभाव विलेयता संतुलन पर ले शातेलीयर के सिद्धांत (Le Chatelier's principle) का एक सीधा अनुप्रयोग है। यदि किसी संतृप्त विलयन (saturated solution) में किसी एक आयन की सांद्रता को बाहरी स्रोत जोड़कर बढ़ाया जाता है, तो संतुलन बाईं ओर खिसक जाएगा, जिससे कुछ नमक विलयन से तब तक अवक्षेपित (precipitate) होगा जब तक कि आयनिक गुणनफल ($Q_{\mathrm{sp}}$) फिर से विलेयता गुणनफल ($K_{\mathrm{sp}}$) के बराबर न हो जाए। इसके विपरीत, यदि किसी आयन की सांद्रता कम हो जाती है, तो संतुलन बहाल करने के लिए अधिक नमक घुल जाएगा। उदाहरण के लिए, सिल्वर क्लोराइड शुद्ध पानी की तुलना में सोडियम क्लोराइड के विलयन में कम घुलता है, क्योंकि सोडियम क्लोराइड से आने वाला क्लोराइड आयन एक उभयनिष्ठ (सामान्य) आयन है।

## दुर्बल अम्लों के लवणों की विलेयता (Solubility of Salts of Weak Acids)

कुछ लवणों की विलेयता विलयन के pH पर बहुत अधिक निर्भर करती है। विशेष रूप से, फॉस्फेट जैसे दुर्बल अम्लों के लवणों की विलेयता कम pH मानों पर बढ़ जाती है। ऐसा इसलिए होता है क्योंकि कम pH पर, प्रोटोनीकरण (protonation) के कारण ऋणायन (anion) की सांद्रता कम हो जाती है। जैसे-जैसे ऋणायन विलयन से हटता है, संतुलन दाईं ओर खिसक जाता है, जिससे अधिक नमक तब तक घुलता है जब तक कि $K_{\mathrm{sp}} = Q_{\mathrm{sp}}$ फिर से स्थापित न हो जाए। इसकी गणना करने के लिए, हमें दो एक साथ होने वाले संतुलनों को संतुष्ट करना होगा: विलेयता गुणनफल और अम्ल वियोजन स्थिरांक (acid dissociation constant)।

## बफर विलयन का डिजाइन (Designing Buffer Solutions)

बफर विलयन एक दुर्बल अम्ल और उसके संयुग्मी क्षार (conjugate base), या एक दुर्बल क्षार और उसके संयुग्मी अम्ल का मिश्रण है, जो अम्ल या क्षार की थोड़ी मात्रा जोड़ने पर pH में होने वाले बदलावों का विरोध करता है। किसी विशिष्ट pH का बफर तैयार करने के लिए, हम हेंडरसन-हैसलबाल्च समीकरण (Henderson-Hasselbalch equation) का उपयोग करते हैं, जो pH, अम्ल वियोजन स्थिरांक ($K_a$), और संयुग्मी क्षार और दुर्बल अम्ल की सांद्रता के अनुपात से संबंधित है। हेंडरसन-हैसलबाल्च समीकरण अम्ल वियोजन स्थिरांक व्यंजक से प्राप्त किया गया है: $\mathrm{pH} = \mathrm{p}K_a + \log \frac{[\mathrm{A}^-]}{[\mathrm{HA}]}$। यदि अम्ल और उसके नमक की मोलर सांद्रता समान है, तो बफर विलयन का pH अम्ल के $\mathrm{p}K_a$ के बराबर होगा।

## जल का आयनिक गुणनफल (Ionic Product of Water)

पानी एक अद्वितीय पदार्थ है क्योंकि यह अम्ल और क्षार दोनों के रूप में कार्य कर सकता है। शुद्ध पानी में, एक पानी का अणु दूसरे को एक प्रोटॉन दान करता है, जो एक अम्ल के रूप में कार्य करता है, जबकि दूसरा अणु प्रोटॉन को स्वीकार करता है, जो एक क्षार के रूप में कार्य करता है। इस स्व-आयनीकरण संतुलन को $\mathrm{H}_2\mathrm{O}(l) + \mathrm{H}_2\mathrm{O}(l) \rightleftharpoons \mathrm{H}_3\mathrm{O}^+(aq) + \mathrm{OH}^-(aq)$ के रूप में दर्शाया जाता है। इस अभिक्रिया के लिए संतुलन स्थिरांक $K = \frac{[\mathrm{H}_3\mathrm{O}^+][\mathrm{OH}^-]}{[\mathrm{H}_2\mathrm{O}]^2}$ है। चूँकि पानी एक शुद्ध तरल है, इसकी सांद्रता स्थिर है और इसे संतुलन स्थिरांक में शामिल करके जल का आयनिक गुणनफल, $K_{\mathrm{w}} = [\mathrm{H}^+][\mathrm{OH}^-]$ प्राप्त किया जाता है। 298 K पर, शुद्ध पानी में $\mathrm{H}^+$ और $\mathrm{OH}^-$ आयनों की सांद्रता $1.0 \times 10^{-7}$ M होती है, जिससे $K_{\mathrm{w}}$ का मान $1 \times 10^{-14} \mathrm{M}^2$ के बराबर हो जाता है।

## हल किया गया उदाहरण (Worked example)

एक ऐसे विलयन में अल्प विलेय नमक, $\mathrm{Ni(OH)}_2$, के विघटन पर विचार करें जिसमें पहले से ही 0.10 M NaOH मौजूद है। $\mathrm{Ni(OH)}_2$ का विलेयता गुणनफल $K_{\mathrm{sp}} = 2.0 \times 10^{-15}$ दिया गया है। मान लेते हैं कि $\mathrm{Ni(OH)}_2$ की विलेयता $S$ के बराबर है। $\mathrm{Ni(OH)}_2$ के $S$ mol/L के विघटन से $S$ mol/L $\mathrm{Ni}^{2+}$ और $2S$ mol/L $\mathrm{OH}^-$ प्राप्त होते हैं। हालाँकि, $\mathrm{OH}^-$ की कुल सांद्रता $(0.10 + 2S)$ mol/L है क्योंकि विलयन में NaOH से पहले से ही 0.10 mol/L $\mathrm{OH}^-$ मौजूद है। विलेयता गुणनफल व्यंजक $K_{\mathrm{sp}} = 2.0 \times 10^{-15} = [\mathrm{Ni}^{2+}][\mathrm{OH}^-]^2 = (S)(0.10 + 2S)^2$ है। क्योंकि $K_{\mathrm{sp}}$ बहुत छोटा है, कुल $\mathrm{OH}^-$ सांद्रता में $2S$ का योगदान 0.10 की तुलना में नगण्य है, इसलिए हम $(0.10 + 2S) \approx 0.10$ का अनुमान लगा सकते हैं। इसे समीकरण में रखने पर $2.0 \times 10^{-15} = S(0.10)^2$ प्राप्त होता है। $S$ के लिए हल करने पर $S = 2.0 \times 10^{-13}$ M प्राप्त होता है। इसलिए, 0.10 M NaOH में $\mathrm{Ni(OH)}_2$ की मोलर विलेयता $2.0 \times 10^{-13}$ M है।

## मुख्य बिंदु (Key points)

*   विलेयता गुणनफल स्थिरांक ($K_{\mathrm{sp}}$) एक अल्प विलेय आयनिक यौगिक के विघटन के लिए संतुलन स्थिरांक है।
*   सामान्य आयन प्रभाव बताता है कि संतृप्त विलयन में किसी आयन की सांद्रता बढ़ाने से नमक की विलेयता कम हो जाएगी।
*   दुर्बल अम्लों के लवण कम pH पर अधिक घुलनशील हो जाते हैं क्योंकि ऋणायन प्रोटोनीकृत हो जाता है, जिससे संतुलन खिसक जाता है।
*   हेंडरसन-हैसलबाल्च समीकरण, $\mathrm{pH} = \mathrm{p}K_a + \log \frac{[\mathrm{A}^-]}{[\mathrm{HA}]}$, का उपयोग बफर विलयन के pH की गणना करने के लिए किया जाता है।
*   298 K पर जल का आयनिक गुणनफल ($K_{\mathrm{w}}$) $1 \times 10^{-14} \mathrm{M}^2$ है, और यह तापमान पर निर्भर करता है।