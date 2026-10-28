---
{
  "concept": "Implicit Differentiation",
  "slug": "implicit-differentiation",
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
    "completion_tokens": 1955,
    "prompt_tokens": 2183,
    "total_tokens": 4138,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    900,
    1450
  ],
  "generated_at": "2026-10-19T14:05:41",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_031",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter3_001",
      "chapter": "chapter3",
      "section": "9.1 Introduction"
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
    "words": 715,
    "target_words": [
      900,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "20/20",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'కారణాంకం' but that does not appear on the page",
      "brackets: 12/12 declared terms are not bracketed with their English word (['implicit differentiation', 'explicit function', 'chain rule', 'product rule'])"
    ]
  },
  "terms": [
    "implicit differentiation",
    "explicit function",
    "chain rule",
    "product rule",
    "derivative",
    "constant function",
    "differential equation",
    "continuous",
    "differentiable",
    "inverse trigonometric functions",
    "exponential functions",
    "logarithmic functions"
  ]
}
---

# అవ్యక్త అవకలనం

ఇప్పటివరకు మీ చదువుల్లో, మీరు ఎక్కువగా $y = f(x)$ రూపంలో రాసిన ప్రమేయాలను అవకలనం చేశారు. అయితే, ప్రమేయాలు ఎప్పుడూ ఈ రూపంలోనే ఉండాలని నియమం లేదు. $x$ మరియు $y$ మధ్య $y$ ని విడదీయడానికి సులభంగా సాధించలేని సంబంధాలు చాలా ఉన్నాయి. ఉదాహరణకు, $x + \sin(xy) - y = 0$ సమీకరణాన్ని పరిగణించండి. ఈ సందర్భంలో, $y$ విలువను సాధించడానికి సులభమైన మార్గం ఉన్నట్లు అనిపించదు. అయినప్పటికీ, ఈ రెండు సందర్భాల్లోనూ $x$ పై $y$ ఆధారపడటంలో ఎలాంటి సందేహం లేదు. $x$ మరియు $y$ మధ్య సంబంధాన్ని $y$ ని సులభంగా సాధించి $y = f(x)$ గా రాయగలిగే విధంగా వ్యక్తపరిచినప్పుడు, $y$ అనేది $x$ యొక్క వ్యక్త ప్రమేయంగా (explicit function) ఇవ్వబడిందని మనం చెబుతాము. రెండవ సందర్భంలో, $y$ అనేది $x$ యొక్క ప్రమేయం అని అవ్యక్తంగా (implicitly) ఉంటుంది, కాబట్టి ఆ సంబంధం ప్రమేయాన్ని అవ్యక్తంగా ఇస్తుందని మనం చెబుతాము.

## ప్రాథమిక ఆలోచన

$x$ మరియు $y$ మధ్య సంబంధం అవ్యక్తంగా ఇచ్చినప్పుడు $\frac{dy}{dx}$ ని కనుగొనడానికి ఉపయోగించే పద్ధతినే అవ్యక్త అవకలనం అంటారు. ముందుగా $y$ ని సాధించడానికి బదులుగా, మీరు మొత్తం సంబంధాన్ని నేరుగా $x$ పరంగా అవకలనం చేస్తారు. 

$y$ లేదా $\sin(y)$ వంటి $y$ ఉన్న పదాన్ని మీరు అవకలనం చేసినప్పుడు, మీరు శృంఖల నియమాన్ని వర్తింపజేయాలి. $y$ అనేది $x$ యొక్క ప్రమేయం కాబట్టి, $x$ పరంగా $y$ యొక్క అవకలజం $\frac{dy}{dx}$ అవుతుంది. కాబట్టి, $y$ ఉన్న ఏ పదం యొక్క అవకలజం అయినా $\frac{dy}{dx}$ తో గుణించబడుతుంది. 

ఉదాహరణకు, మీరు $y$ ని అవకలనం చేస్తే, మీకు $\frac{dy}{dx}$ వస్తుంది. మీరు $\sin(y)$ ని అవకలనం చేస్తే, మీకు $\cos(y) \cdot \frac{dy}{dx}$ వస్తుంది. ఎందుకంటే బయటి ప్రమేయం సైన్ మరియు లోపలి ప్రమేయం $y$, మరియు లోపలి ప్రమేయం $y$ యొక్క అవకలజం $\frac{dy}{dx}$.

## స్థిరాంకాల అవకలనం

మీరు $x$ పరంగా ఒక సంబంధాన్ని అవ్యక్తంగా అవకలనం చేసినప్పుడు, మీరు ప్రతి పదాన్ని $x$ యొక్క ప్రమేయంగా పరిగణిస్తారు. 

స్థిరాంకం (constant) అనేది ప్రతిచోటా ఒకే స్థిరమైన విలువను తీసుకునే ప్రమేయం. ఉదాహరణకు, మీకు $\pi$ అనే పదం ఉంటే, అది $x$ పరంగా ప్రతిచోటా $\pi$ విలువను తీసుకునే స్థిర ప్రమేయం. ఏదైనా స్థిరాంకం యొక్క అవకలజం సున్నా అవుతుంది. 

కాబట్టి, మీకు $x - y = \pi$ సమీకరణం ఉంటే, మరియు మీరు రెండు వైపులా $x$ పరంగా అవకలనం చేస్తే, మీకు ఇది వస్తుంది:
$$ \frac{d}{dx}(x - y) = \frac{d\pi}{dx} $$
దీని అర్థం:
$$ \frac{d}{dx}(x) - \frac{d}{dx}(y) = 0 $$
ఇది మరింతగా ఇలా సూచిస్తుంది:
$$ \frac{dy}{dx} = \frac{dx}{dx} = 1 $$
కాబట్టి, $\frac{dy}{dx} = 1$.

## శృంఖల నియమాన్ని వర్తింపజేయడం

అవ్యక్త అవకలనానికి శృంఖల నియమం చాలా అవసరం. మీరు ఒక సంయుక్త ప్రమేయాన్ని అవకలనం చేసినప్పుడు, బయటి ప్రమేయం యొక్క అవకలజాన్ని లోపలి ప్రమేయం యొక్క అవకలజంతో గుణిస్తారు.

$y + \sin(y) = \cos(x)$ సమీకరణాన్ని పరిగణించండి. $\frac{dy}{dx}$ ని కనుగొనడానికి, మనం సంబంధాన్ని నేరుగా $x$ పరంగా అవకలనం చేస్తాము. 

ఎడమ వైపును అవకలనం చేస్తే, మనకు ఇది వస్తుంది:
$$ \frac{d}{dx}(y) + \frac{d}{dx}(\sin(y)) $$
రెండవ పదానికి శృంఖల నియమాన్ని ఉపయోగిస్తే, మనకు ఇది వస్తుంది:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} $$
కుడి వైపును అవకలనం చేస్తే, మనకు ఇది వస్తుంది:
$$ \frac{d}{dx}(\cos(x)) = -\sin(x) $$
కాబట్టి, సమీకరణం ఇలా మారుతుంది:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} = -\sin(x) $$
$\frac{dy}{dx}$ ని బయటకు తీస్తే, మనకు ఇది వస్తుంది:
$$ \frac{dy}{dx} (1 + \cos(y)) = -\sin(x) $$
$\frac{dy}{dx}$ ని సాధిస్తే, మనకు ఇది వస్తుంది:
$$ \frac{dy}{dx} = -\frac{\sin(x)}{1 + \cos(y)} $$
ఇది $y \neq (2n + 1)\pi$ అయిన చోట వర్తిస్తుంది.

## సాధించిన ఉదాహరణ

$x^2 + xy + y^2 = 1$ సమీకరణానికి $\frac{dy}{dx}$ ని కనుగొందాం. 

ముందుగా, మనం రెండు వైపులా $x$ పరంగా అవకలనం చేస్తాము. 

$x^2$ ని అవకలనం చేస్తే, మనకు $2x$ వస్తుంది. 

$xy$ ని అవకలనం చేయడానికి, మనం లబ్ధ నియమాన్ని ఉపయోగిస్తాము. $uv$ యొక్క అవకలజం $u'v + uv'$ అని లబ్ధ నియమం చెబుతుంది, ఇక్కడ $u$ మరియు $v$ లు $x$ యొక్క ప్రమేయాలు. ఇక్కడ, $u = x$ మరియు $v = y$. కాబట్టి, $xy$ యొక్క అవకలజం:
$$ \frac{d}{dx}(x) \cdot y + x \cdot \frac{d}{dx}(y) = 1 \cdot y + x \cdot \frac{dy}{dx} = y + x\frac{dy}{dx} $$
$y$ అనేది $x$ యొక్క ప్రమేయం కాబట్టి, $y$ యొక్క అవకలజం $\frac{dy}{dx}$. 

$y^2$ ని అవకలనం చేయడానికి, మనం శృంఖల నియమాన్ని ఉపయోగిస్తాము. $y^2$ యొక్క అవకలజం $2y \cdot \frac{dy}{dx}$. 

స్థిరాంకం $1$ ని అవకలనం చేస్తే, మనకు $0$ వస్తుంది. 

అన్నీ కలిపితే, మనకు ఇది వస్తుంది:
$$ 2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 $$
ఇప్పుడు, మనం $\frac{dy}{dx}$ ని సాధిస్తాము. $\frac{dy}{dx}$ ఉన్న పదాలను ఒక వైపుకు చేర్చితే:
$$ x\frac{dy}{dx} + 2y\frac{dy}{dx} = -2x - y $$
$\frac{dy}{dx}$ ని బయటకు తీస్తే:
$$ \frac{dy}{dx}(x + 2y) = -2x - y $$
చివరగా, $\frac{dy}{dx}$ ని సాధిస్తే:
$$ \frac{dy}{dx} = \frac{-2x - y}{x + 2y} $$

## ముఖ్య అంశాలు

*   $x$ మరియు $y$ మధ్య సంబంధం $y$ ని సాధించని రూపంలో ఇచ్చినప్పుడు అవ్యక్త అవకలనం ఉపయోగించబడుతుంది.
*   మీరు $y$ ని $x$ యొక్క ప్రమేయంగా పరిగణిస్తూ, మొత్తం సంబంధాన్ని నేరుగా $x$ పరంగా అవకలనం చేస్తారు.
*   శృంఖల నియమం కారణంగా $y$ ఉన్న ఏ పదం యొక్క అవకలజం అయినా $\frac{dy}{dx}$ తో గుణించబడుతుంది.
*   స్థిరాంకం యొక్క అవకలజం సున్నా అవుతుంది.
*   $x$ మరియు $y$ ల లబ్ధాన్ని అవకలనం చేసేటప్పుడు, $y$ యొక్క అవకలజం $\frac{dy}{dx}$ అని గుర్తుంచుకుంటూ, మీరు లబ్ధ నియమాన్ని ఉపయోగించాలి.