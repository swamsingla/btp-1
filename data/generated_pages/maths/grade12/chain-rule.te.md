---
{
  "concept": "Chain Rule",
  "slug": "chain-rule",
  "grade": 12,
  "language": "te",
  "subject": "maths",
  "area": "Calculus",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1544,
    "prompt_tokens": 1775,
    "total_tokens": 3319,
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
  "generated_at": "2026-10-19T14:02:20",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_029",
      "chapter": "chapter5",
      "section": "5.3.1 Derivatives of composite functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_008",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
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
    "words": 579,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "12/12",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 3/7 declared terms are not bracketed with their English word (['indefinite integral', 'trigonometric functions', 'power rule'])"
    ]
  },
  "terms": [
    "composite functions",
    "derivative",
    "chain rule",
    "indefinite integral",
    "differentiation",
    "trigonometric functions",
    "power rule"
  ]
}
---

# శృంఖల నియమం

ఒక ప్రమేయం యొక్క ప్రమేయాన్ని మీరు అవకలనం (differentiate) చేసినప్పుడు, లోపలి ప్రమేయంతో పోలిస్తే బయటి ప్రమేయం యొక్క మార్పు రేటును (rate of change) మీరు కనుగొంటారు. శృంఖల నియమం యొక్క సారాంశం ఇదే. సంయుక్త ప్రమేయాల (composite functions) అవకలజాన్ని (derivative) కనుగొనడానికి కలనంలో ఇది ఒక ప్రాథమిక సాధనం. ఇది సంక్లిష్టమైన ప్రమేయాలను సరళమైన భాగాలుగా విడగొట్టడానికి అనుమతిస్తుంది, తద్వారా అవకలనం (differentiation) సులభంగా మారుతుంది.

## ప్రాథమిక నియమం

ఒక ప్రమేయం $f$ అనేది $u$ మరియు $v$ అనే రెండు ప్రమేయాల సంయుక్తం అయితే; అంటే, $f = v \circ u$ అయితే. $t = u(x)$ అని, మరియు $\frac{dt}{dx}$ మరియు $\frac{dv}{dt}$ రెండూ ఉంటే, అప్పుడు $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ అవుతుంది. ఈ నియమాన్ని మూడు ప్రమేయాలకు కూడా విస్తరించవచ్చు, ఇక్కడ $f$ అనేది $u, v$ మరియు $w$ ల సంయుక్తం అయితే; అంటే, $f = (w \circ u) \circ v$. $t = v(x)$ మరియు $s = u(t)$ అయితే, ఈ అవకలజాలన్నీ ఉంటే $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$ అవుతుంది.

## సంయుక్త ప్రమేయాల ఘాత నియమం

శృంఖల నియమం యొక్క సాధారణ ఉపయోగం రేఖీయ ప్రమేయాల ఘాతాలను అవకలనం చేయడం. $f(x) = (2x + 1)^3$ అనే ప్రమేయాన్ని పరిగణించండి. ద్విపద సిద్ధాంతాన్ని ఉపయోగించి $(2x + 1)^3$ ను విస్తరించి, అవకలజాన్ని బహుపదిగా కనుగొనడం ఒక పద్ధతి. అయితే, శృంఖల నియమం ఈ లెక్కింపును సులభతరం చేస్తుంది. మనం $f(x) = (h \circ g)(x)$ అని రాయవచ్చు, ఇక్కడ $g(x) = 2x + 1$ మరియు $h(x) = x^3$. $t = g(x) = 2x + 1$ అని పెట్టండి. అప్పుడు $f(x) = h(t) = t^3$. అవకలజం $\frac{df}{dx} = 6(2x + 1)^2 = 3(2x + 1)^2 \cdot 2 = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx}$ అవుతుంది. ఇలాంటి పరిశీలన వల్ల కలిగే ప్రయోజనం ఏమిటంటే, $(2x + 1)^{100}$ వంటి వాటి అవకలజాన్ని కనుగొనడంలో లెక్కింపు సులభతరం అవుతుంది.

## త్రికోణమితీయ ప్రమేయాలపై శృంఖల నియమం

శృంఖల నియమం త్రికోణమితీయ ప్రమేయాలకు కూడా వర్తిస్తుంది. ఉదాహరణకు, $f(x) = \sin(x^2)$ యొక్క అవకలజాన్ని కనుగొందాం. ఇచ్చిన ప్రమేయం రెండు ప్రమేయాల సంయుక్తం అని గమనించండి. నిజానికి, $t = u(x) = x^2$ మరియు $v(t) = \sin t$ అయితే, అప్పుడు $f(x) = (v \circ u)(x) = v(u(x)) = v(x^2) = \sin x^2$ అవుతుంది. $t = u(x) = x^2$ అని పెట్టండి. $\frac{dv}{dt} = \cos t$ మరియు $\frac{dt}{dx} = 2x$ ఉన్నాయని గమనించండి. కాబట్టి, శృంఖల నియమం ద్వారా $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$ అవుతుంది. తుది ఫలితాన్ని కేవలం $x$ పరంగా మాత్రమే వ్యక్తపరచడం సాధారణ పద్ధతి. కాబట్టి $\frac{df}{dx} = \cos t \cdot 2x = 2x \cos x^2$ అవుతుంది.

## సమాకలనంతో విలోమ సంబంధం

అవకలనం అనిశ్చిత సమాకలనాలతో (indefinite integrals) కూడా సంబంధం కలిగి ఉంటుంది. కింది ఫలితాల ప్రకారం అవకలనం మరియు సమాకలనం ప్రక్రియలు ఒకదానికొకటి విలోమాలు (inverses). $\frac{d}{dx} \int f(x) dx = f(x)$ మరియు $\int f'(x)dx = f(x) + C$, ఇక్కడ $C$ అనేది ఏదైనా స్వేచ్ఛా స్థిరాంకం (arbitrary constant). దీని అర్థం ఏమిటంటే, మీరు ఒక సమాకలనాన్ని అవకలనం చేస్తే, మీకు అసలు ప్రమేయం తిరిగి వస్తుంది.

## సాధించిన ఉదాహరణ

సంయుక్త ప్రమేయానికి శృంఖల నియమాన్ని వర్తింపజేద్దాం. $f(x) = (x^2 + 1)^3$ అనుకుందాం. మనం దీనిని $f(x) = u(g(x))$ గా రాయవచ్చు, ఇక్కడ $t = g(x) = x^2 + 1$ మరియు $u(t) = t^3$. అవకలజాన్ని కనుగొనడానికి శృంఖల నియమాన్ని ఉపయోగిస్తాము. మొదట, $\frac{du}{dt} = 3t^2$. రెండవది, $\frac{dt}{dx} = 2x$. కాబట్టి, $\frac{df}{dx} = \frac{du}{dt} \cdot \frac{dt}{dx} = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$.

## ముఖ్య అంశాలు

* సంయుక్త ప్రమేయాల అవకలజాన్ని కనుగొనడానికి శృంఖల నియమం ఉపయోగించబడుతుంది.
* రెండు ప్రమేయాలకు ప్రాథమిక నియమం $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$.
* శృంఖల నియమాన్ని మూడు లేదా అంతకంటే ఎక్కువ ప్రమేయాలకు విస్తరించవచ్చు.
* శృంఖల నియమ ఫలితం సాధారణంగా అసలు చరరాశి $x$ పరంగా వ్యక్తపరచబడుతుంది.
* అవకలనం మరియు సమాకలనం ఒకదానికొకటి విలోమ ప్రక్రియలు.