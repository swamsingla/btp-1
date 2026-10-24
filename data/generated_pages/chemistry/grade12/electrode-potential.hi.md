---
{
  "concept": "Electrode Potential",
  "slug": "electrode-potential",
  "grade": 12,
  "language": "hi",
  "subject": "chemistry",
  "area": "Electrochemistry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2265,
    "prompt_tokens": 2435,
    "total_tokens": 4700,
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
  "generated_at": "2026-10-19T22:26:59",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_chemistry_part1_chapter2_013",
      "chapter": "chapter2",
      "section": "2.3 Nernst Equation"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 955,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 6,
    "ok": true,
    "tags_vs_english": "0/0",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 10/15 declared terms are not bracketed with their English word (['electrochemical series', 'nernst equation', 'gibbs energy', 'equilibrium constant'])"
    ]
  },
  "terms": [
    "electrode potential",
    "standard electrode potential",
    "electrochemical series",
    "nernst equation",
    "gibbs energy",
    "equilibrium constant",
    "redox couple",
    "reaction quotient",
    "standard hydrogen electrode",
    "faraday constant",
    "gas constant",
    "oxidation",
    "reduction",
    "cell potential",
    "daniell cell"
  ]
}
---

# इलेक्ट्रोड विभव (Electrode Potential)

इलेक्ट्रोड विभव किसी रासायनिक प्रजाति की इलेक्ट्रोड पर इलेक्ट्रॉन प्राप्त करने या खोने की क्षमता का माप है। यह इलेक्ट्रोकेमिस्ट्री के लिए मौलिक है क्योंकि यह स्वतःस्फूर्त रेडॉक्स प्रतिक्रियाओं की दिशा और वोल्टेज निर्धारित करता है, जो बैटरी को शक्ति प्रदान करते हैं और औद्योगिक विद्युत-अपघटन (इलेक्ट्रोलिसिस) को चलाते हैं। उच्च इलेक्ट्रोड विभव अपचयित होने की मजबूत प्रवृत्ति को इंगित करता है, जबकि कम विभव उपचयित (ऑक्सीकृत) होने की मजबूत प्रवृत्ति को इंगित करता है।

## मानक इलेक्ट्रोड विभव (Standard Electrode Potential)

मानक इलेक्ट्रोड विभव, जिसे $E^{\mathrm{o}}$ के रूप में दर्शाया जाता है, मानक स्थितियों के तहत मापा गया इलेक्ट्रोड विभव है, विशेष रूप से जब सभी जलीय प्रजातियों की सांद्रता इकाई होती है, गैसें एक वायुमंडल के दबाव पर होती हैं, और तापमान 298 K होता है। इसे मानक हाइड्रोजन इलेक्ट्रोड के संदर्भ में मापा जाता है, जिसे ठीक $0.00\ \mathrm{V}$ का विभव दिया जाता है। 

$E^{\mathrm{o}}$ का मान हमें $\mathrm{H^{+}/H_{2}}$ युग्म की तुलना में रेडॉक्स युग्म (redox couple) की सापेक्ष शक्ति के बारे में बताता है। धनात्मक $E^{\mathrm{o}}$ का अर्थ है कि रेडॉक्स युग्म $\mathrm{H^{+}/H_{2}}$ युग्म की तुलना में एक कमजोर अपचायक (reducing agent) है। इसके विपरीत, ऋणात्मक $E^{\mathrm{o}}$ का अर्थ है कि रेडॉक्स युग्म $\mathrm{H^{+}/H_{2}}$ युग्म की तुलना में एक मजबूत अपचायक है। उदाहरण के लिए, $\mathrm{Zn^{2+}/Zn}$ युग्म के लिए मानक इलेक्ट्रोड विभव $-0.76\ \mathrm{V}$ है, जो यह दर्शाता है कि जिंक हाइड्रोजन की तुलना में बहुत मजबूत अपचायक है।

## इलेक्ट्रोकेमिकल श्रृंखला (The Electrochemical Series)

इलेक्ट्रोकेमिकल श्रृंखला घटते मानक इलेक्ट्रोड विभव के क्रम में व्यवस्थित रेडॉक्स युग्मों की एक सूची है। यह सेल विभव की गणना किए बिना रेडॉक्स प्रतिक्रियाओं की स्वतःस्फूर्तता की भविष्यवाणी करने के लिए एक शक्तिशाली उपकरण है। यदि आपके पास दो अर्ध-प्रतिक्रियाएं हैं, तो उच्च (अधिक धनात्मक) $E^{\mathrm{o}}$ मान वाली प्रतिक्रिया कैथोड के रूप में कार्य करेगी (अपचयन होता है), और निम्न (अधिक ऋणात्मक) $E^{\mathrm{o}}$ मान वाली प्रतिक्रिया एनोड के रूप में कार्य करेगी (ऑक्सीकरण होता है)। 

मानक सेल विभव, $E^{\mathrm{o}}_{\mathrm{(cell)}}$ ज्ञात करने के लिए, आप कैथोड के विभव में से एनोड के विभव को घटाते हैं। उदाहरण के लिए, एक डैनियल सेल (Daniell cell) में, प्रतिक्रिया $\mathrm{Zn(s)} + \mathrm{Cu^{2+}(aq)} \rightarrow \mathrm{Zn^{2+}(aq)} + \mathrm{Cu(s)}$ है। मानक इलेक्ट्रोड विभव $E^{\mathrm{o}}(\mathrm{Cu^{2+}/Cu}) = +0.34\ \mathrm{V}$ और $E^{\mathrm{o}}(\mathrm{Zn^{2+}/Zn}) = -0.76\ \mathrm{V}$ का उपयोग करते हुए, $E^{\mathrm{o}}_{\mathrm{(cell)}} = 0.34\ \mathrm{V} - (-0.76\ \mathrm{V}) = 1.10\ \mathrm{V}$ है।

## नर्न्स्ट समीकरण (The Nernst Equation)

नर्न्स्ट समीकरण बताता है कि जब अभिकारकों और उत्पादों की सांद्रता मानक स्थितियों में नहीं होती है, तो इलेक्ट्रोड विभव कैसे बदलता है। एक सेल प्रतिक्रिया $\mathrm{aA} + \mathrm{bB} \xrightarrow{ne^-} \mathrm{cC} + \mathrm{dD}$ के लिए नर्न्स्ट समीकरण का सामान्य रूप है:

$$ E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{RT}{nF} \ln Q $$

जहाँ $R$ गैस स्थिरांक है, $T$ केल्विन में तापमान है, $F$ फैराडे स्थिरांक है, $n$ स्थानांतरित इलेक्ट्रॉनों के मोलों की संख्या है, और $Q$ प्रतिक्रिया भागफल (reaction quotient) है। 

$298\ \mathrm{K}$ पर, यह समीकरण सरल होकर यह हो जाता है:

$$ E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{0.059\ \mathrm{V}}{n} \log Q $$

यह समीकरण दर्शाता है कि सेल विभव आयनों की सांद्रता पर निर्भर करता है। उदाहरण के लिए, एक डैनियल सेल में, $\mathrm{Cu^{2+}}$ आयनों की सांद्रता में वृद्धि और $\mathrm{Zn^{2+}}$ आयनों की सांद्रता में कमी के साथ विभव बढ़ता है।

## गिब्स ऊर्जा और साम्य (Gibbs Energy and Equilibrium)

किसी प्रतिक्रिया की मानक गिब्स ऊर्जा, $\Delta_{\mathrm{r}}G^{\mathrm{o}}$, सीधे मानक सेल विभव से संबंधित है। यह संबंध इस प्रकार दिया गया है:

$$ \Delta_{\mathrm{r}}G^{\mathrm{o}} = -nFE_{\text{(cell)}}^{\mathrm{o}} $$

यह समीकरण हमें गैल्वेनिक सेल से प्राप्त होने वाले अधिकतम विद्युत कार्य की गणना करने की अनुमति देता है। उदाहरण के लिए, $E^{\mathrm{o}}_{\mathrm{(cell)}} = 1.1\ \mathrm{V}$ और $n = 2$ वाले डैनियल सेल के लिए, मानक गिब्स ऊर्जा $-2 \times 1.1\ \mathrm{V} \times 96487\ \mathrm{C\ mol^{-1}} = -212.27\ \mathrm{kJ\ mol^{-1}}$ है।

साम्य (equilibrium) पर, सेल विभव $E_{\text{(cell)}}$ शून्य होता है। नर्न्स्ट समीकरण में $E_{\text{(cell)}} = 0$ रखकर, हम मानक सेल विभव और साम्य स्थिरांक $K_c$ के बीच एक संबंध प्राप्त कर सकते हैं:

$$ E_{\text{(cell)}}^{\mathrm{o}} = \frac{0.059\ \mathrm{V}}{n} \log K_c $$

यह हमें उन प्रतिक्रियाओं के लिए साम्य स्थिरांक की गणना करने की अनुमति देता है जिन्हें सीधे मापना मुश्किल है। उदाहरण के लिए, $E^{\mathrm{o}}_{\mathrm{(cell)}} = 0.46\ \mathrm{V}$ वाली प्रतिक्रिया $\mathrm{Cu(s)} + 2\mathrm{Ag^{+}(aq)} \rightarrow \mathrm{Cu^{2+}(aq)} + 2\mathrm{Ag(s)}$ के लिए, साम्य स्थिरांक $3.92 \times 10^{15}$ है।

## हल किया गया उदाहरण (Worked Example)

प्रतिक्रिया $\mathrm{Mg(s)} + 2\mathrm{Ag^{+}(0.0001\ M)} \rightarrow \mathrm{Mg^{2+}(0.130\ M)} + 2\mathrm{Ag(s)}$ पर विचार करें। इस प्रतिक्रिया के लिए मानक सेल विभव $E^{\mathrm{o}}_{\mathrm{(cell)}} = 3.17\ \mathrm{V}$ है। 

हम नर्न्स्ट समीकरण का उपयोग करके इन गैर-मानक सांद्रताओं पर सेल विभव की गणना कर सकते हैं। प्रतिक्रिया भागफल $Q$ $\frac{[\mathrm{Mg^{2+}}]}{[\mathrm{Ag^{+}}]^2} = \frac{0.130}{(0.0001)^2} = 1.3 \times 10^{7}$ है।

$298\ \mathrm{K}$ पर सरलीकृत नर्न्स्ट समीकरण का उपयोग करते हुए:

$$ E_{\text{(cell)}} = 3.17\ \mathrm{V} - \frac{0.059\ \mathrm{V}}{2} \log (1.3 \times 10^{7}) $$

$$ E_{\text{(cell)}} = 3.17\ \mathrm{V} - 0.0295\ \mathrm{V} \times 7.11 \approx 3.17\ \mathrm{V} - 0.21\ \mathrm{V} = 2.96\ \mathrm{V} $$

इस प्रकार, इन स्थितियों में सेल विभव $2.96\ \mathrm{V}$ है।

## मुख्य बिंदु (Key points)
* मानक इलेक्ट्रोड विभव ($E^{\mathrm{o}}$) मानक स्थितियों (1 M सांद्रता, 1 atm दबाव, 298 K) के तहत मानक हाइड्रोजन इलेक्ट्रोड के संदर्भ में मापा जाता है।
* एक धनात्मक $E^{\mathrm{o}}$ $\mathrm{H^{+}/H_{2}}$ युग्म की तुलना में एक कमजोर अपचायक को इंगित करता है, जबकि एक ऋणात्मक $E^{\mathrm{o}}$ एक मजबूत अपचायक को इंगित करता है।
* इलेक्ट्रोकेमिकल श्रृंखला घटते $E^{\mathrm{o}}$ मानों द्वारा रेडॉक्स युग्मों को व्यवस्थित करती है, जिससे स्वतःस्फूर्त प्रतिक्रियाओं की भविष्यवाणी की जा सकती है।
* नर्न्स्ट समीकरण सेल विभव को मानक विभव, तापमान और प्रतिक्रिया भागफल से जोड़ता है: $E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{0.059\ \mathrm{V}}{n} \log Q$।
* मानक गिब्स ऊर्जा की गणना $\Delta_{\mathrm{r}}G^{\mathrm{o}} = -nFE_{\text{(cell)}}^{\mathrm{o}}$ का उपयोग करके मानक सेल विभव से की जाती है।
* साम्य स्थिरांक $K_c$ को $E_{\text{(cell)}}^{\mathrm{o}} = \frac{0.059\ \mathrm{V}}{n} \log K_c$ का उपयोग करके मानक विभव से ज्ञात किया जा सकता है।