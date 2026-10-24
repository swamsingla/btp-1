---
{
  "concept": "Integration by Parts",
  "slug": "integration-by-parts",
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
    "completion_tokens": 1752,
    "prompt_tokens": 1922,
    "total_tokens": 3674,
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
  "generated_at": "2026-10-19T14:07:06",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_046",
      "chapter": "chapter1",
      "section": "7.6 Integration by Parts"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_002",
      "chapter": "chapter1",
      "section": "7.1 Introduction"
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
    "words": 751,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "28/28",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 12/16 declared terms are not bracketed with their English word (['product rule', 'liate rule', 'algebraic function', 'trigonometric function'])"
    ]
  },
  "terms": [
    "integration by parts",
    "product rule",
    "liate rule",
    "algebraic function",
    "trigonometric function",
    "exponential function",
    "logarithmic function",
    "inverse trigonometric function",
    "arbitrary constant",
    "anti-derivative",
    "indefinite integral",
    "differential coefficient",
    "primitive",
    "constant of integration",
    "integrand",
    "variable of integration"
  ]
}
---

# ఇంటిగ్రేషన్ బై పార్ట్స్ (Integration by Parts)

$f$ మరియు $g$ లు $x$ యొక్క ప్రమేయాలు (functions) అయిన $\int f(x) g(x) \, dx$ రూపంలో ఉన్న సమాకలనాలను (integrals) కనుగొనడానికి ఉపయోగించే ఒక శక్తివంతమైన పద్ధతి ఇంటిగ్రేషన్ బై పార్ట్స్. సమాకల్యం (integrand) రెండు ప్రమేయాల లబ్ధం అయినప్పుడు మరియు ప్రత్యక్ష ఇంటిగ్రేషన్ అంత సులభం కానప్పుడు ఈ పద్ధతి చాలా ఉపయోగకరంగా ఉంటుంది. ఇంటిగ్రేషన్ బై పార్ట్స్ యొక్క ప్రాథమిక సూత్రం అవకలనం (differentiation) యొక్క ప్రొడక్ట్ రూల్ నుండి ఉద్భవించింది.

## సూత్రాన్ని రాబట్టడం (Deriving the Formula)

ఈ సూత్రం ఎలా పనిచేస్తుందో అర్థం చేసుకోవడానికి, ఒకే చరరాశి $x$ యొక్క రెండు అవకలనం చేయగల ప్రమేయాలు $u$ మరియు $v$ లను పరిగణించండి. అవకలనం యొక్క ప్రొడక్ట్ రూల్ ప్రకారం, వాటి లబ్ధం యొక్క అవకలజం (derivative) $\frac{d}{dx} (u v) = u \frac{d v}{d x} + v \frac{d u}{d x}$ గా ఇవ్వబడుతుంది. రెండు వైపులా $x$ పరంగా సమాకలనం (integrate) చేస్తే, మనకు $u v = \int u \frac{d v}{d x} d x + \int v \frac{d u}{d x} d x$ వస్తుంది. ఈ సమీకరణాన్ని పునర్వ్యవస్థీకరిస్తే మనకు ప్రధాన ఇంటిగ్రేషన్ బై పార్ట్స్ సూత్రం లభిస్తుంది: $\int u \frac{d v}{d x} d x = u v - \int v \frac{d u}{d x} d x$.

దీన్ని మరింత సంక్షిప్తంగా $\int u \, dv = u v - \int v \, du$ గా రాయవచ్చు. ఈ సంజ్ఞామానంలో (notation), $u$ మొదటి ప్రమేయం మరియు $\frac{d v}{d x} = g(x)$ రెండవ ప్రమేయం. మనం ఈ నియమాన్ని $f(x)$ మరియు $g(x)$ ల పరంగా కూడా వ్యక్తపరచవచ్చు. $u = f(x)$ మరియు $\frac{d v}{d x} = g(x)$ అయితే, $\frac{d u}{d x} = f'(x)$ మరియు $v = \int g(x) d x$ అవుతుంది. వీటిని సూత్రంలో ప్రతిక్షేపిస్తే, రెండు ప్రమేయాల లబ్ధం యొక్క సమాకలనం, మొదటి ప్రమేయం గుణించగా వచ్చే రెండవ ప్రమేయం యొక్క సమాకలనం మైనస్, మొదటి ప్రమేయం యొక్క అవకలజం మరియు రెండవ ప్రమేయం యొక్క సమాకలనం యొక్క లబ్ధం యొక్క సమాకలనంగా వస్తుంది.

## LIATE రూల్ (The LIATE Rule)

ఇంటిగ్రేషన్ బై పార్ట్స్ వర్తింపజేయడంలో ఒక ముఖ్యమైన అంశం ఏమిటంటే, ఏ ప్రమేయాన్ని $u$ గా కేటాయించాలో ఎంచుకోవడం. ఒక ప్రామాణిక మార్గదర్శకం LIATE రూల్, ఇది Logarithmic (లఘుగణక), Inverse trigonometric (విలోమ త్రికోణమితి), Algebraic (బీజగణిత), Trigonometric (త్రికోణమితి), మరియు Exponential (ఘాతాంక) ప్రమేయాలను సూచిస్తుంది. ఈ సంక్షిప్తపదం (acronym) లో మొదట కనిపించే వర్గం నుండి మొదటి ప్రమేయం $u$ ని ఎంచుకోవాలని ఈ నియమం సూచిస్తుంది.

దీని అర్థం ఏమిటంటే, సమాకల్యంలో విలోమ త్రికోణమితి లేదా లఘుగణక ప్రమేయం ఉంటే, దానిని మొదటి ప్రమేయం $u$ గా ఎంచుకోవాలి. దీనికి విరుద్ధంగా, సమాకలనంలో బహుపది (polynomial) ఉంటే, అది సాధారణంగా మొదటి ప్రమేయంగా ఎంచుకోబడుతుంది. ఉదాహరణకు, సమాకల్యం $x \cos x$ అయితే, మనం $u = x$ ని ఎంచుకుంటాము ఎందుకంటే ఇది ఒక బీజగణిత ప్రమేయం, మరియు $dv = \cos x \, dx$ ఎందుకంటే ఇది ఒక త్రికోణమితి ప్రమేయం.

## ప్రత్యేక సందర్భం: $\int e^{x}[f(x) + f'(x)]dx$

ఒక ప్రమేయం మరియు దాని అవకలజం యొక్క మొత్తంతో గుణించబడిన ఘాతాంక ప్రమేయం $e^x$ ని కలిగి ఉన్న సమాకలనాలకు ఇంటిగ్రేషన్ బై పార్ట్స్ యొక్క ఒక నిర్దిష్ట మరియు అత్యంత ఉపయోగకరమైన రూపం ఉంది. మనకు $\int e^{x}[f(x) + f'(x)]dx$ రూపంలో ఒక సమాకలనం ఉంటే, ప్రామాణిక ఇంటిగ్రేషన్ బై పార్ట్స్ సూత్రాన్ని రెండుసార్లు వర్తింపజేయకుండానే మనం దానిని నేరుగా పరిష్కరించవచ్చు.

ఇది ఎందుకు పనిచేస్తుందో చూడటానికి, $I = \int e^{x}[f(x) + f'(x)]dx$ అనుకుందాం. దీన్ని రెండు సమాకలనాలుగా విభజించవచ్చు: $I = \int e^{x} f(x) d x + \int e^{x} f'(x) d x$. మొదటి సమాకలనానికి ప్రామాణిక ఇంటిగ్రేషన్ బై పార్ట్స్ సూత్రాన్ని వర్తింపజేస్తే, ఇక్కడ $u = f(x)$ మరియు $dv = e^x \, dx$ అవుతుంది, మనకు $\int e^{x} f(x) d x = f(x)e^x - \int f'(x)e^xdx$ వస్తుంది. దీన్ని తిరిగి $I$ సమీకరణంలో ప్రతిక్షేపిస్తే, మిగిలిన రెండు సమాకలనాలు ఒకదానికొకటి రద్దు చేసుకుంటాయి, అప్పుడు $I = e^x f(x) + C$ మిగులుతుంది.

## సాధించిన ఉదాహరణ (Worked Example)

$\int \log x \, dx$ సమాకలనాన్ని కనుగొందాం. $\log x$ అవకలజం అయ్యే ప్రమేయాన్ని మనం నేరుగా ఊహించలేము, కాబట్టి మనం ఇంటిగ్రేషన్ బై పార్ట్స్ ఉపయోగించాలి. LIATE రూల్ ప్రకారం, లఘుగణక ప్రమేయం $\log x$ ని మొదటి ప్రమేయం $u$ గా ఎంచుకోవాలి, మరియు స్థిర ప్రమేయం $1$ ని రెండవ ప్రమేయంగా ఎంచుకోవాలి.

రెండవ ప్రమేయం $1$ యొక్క సమాకలనం కేవలం $x$ అవుతుంది. సూత్రాన్ని వర్తింపజేస్తే, మనకు $\int (\log x \cdot 1) \, dx = \log x \int 1 \, dx - \int \left[ \frac{d}{d x} (\log x) \int 1 \, dx \right] d x$ వస్తుంది. ఇది $(\log x) \cdot x - \int \frac{1}{x} x \, dx$ గా సరళీకృతం అవుతుంది. మిగిలిన సమాకలనాన్ని లెక్కిస్తే $x \log x - \int 1 \, dx = x \log x - x + C$ వస్తుంది.

## ముఖ్య అంశాలు (Key points)

- ప్రమేయాల లబ్ధాలను సమాకలనం చేయడానికి ఇంటిగ్రేషన్ బై పార్ట్స్ ఉపయోగించబడుతుంది, ప్రత్యేకించి $\int u \, dv = uv - \int v \, du$ అయినప్పుడు.
- LIATE రూల్ మొదటి ప్రమేయం $u$ ని నిర్ణయించడంలో సహాయపడుతుంది: ముందుగా లఘుగణక, ఆపై విలోమ త్రికోణమితి, ఆపై బీజగణిత, ఆపై త్రికోణమితి, ఆపై ఘాతాంక ప్రమేయాలను ఎంచుకోండి.
- సూత్రంలో, రెండవ ప్రమేయం యొక్క సమాకలనం స్థిరాంకం (constant of integration) కలపకుండా కనుగొనబడుతుంది, ఎందుకంటే ఇది తుది ఫలితానికి అనవసరం.
- ప్రత్యేక సందర్భం $\int e^{x}[f(x) + f'(x)]dx$ నేరుగా $e^x f(x) + C$ గా లెక్కించబడుతుంది.
- ఐచ్ఛిక స్థిరాంకం (arbitrary constant) $C$ అనేది ఇచ్చిన ప్రమేయం యొక్క సాధ్యమయ్యే అన్ని యాంటీ-డెరివేటివ్‌ల కుటుంబాన్ని సూచిస్తుంది.