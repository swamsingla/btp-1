---
{
  "concept": "Derivatives — First Principles",
  "slug": "derivatives-first-principles",
  "grade": 11,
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
    "completion_tokens": 1510,
    "prompt_tokens": 1789,
    "total_tokens": 3299,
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
  "generated_at": "2026-10-18T20:54:59",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_037",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 610,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "16/16",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'కారణాంకం' but that does not appear on the page",
      "brackets: 8/8 declared terms are not bracketed with their English word (['derivative', 'first principle', 'limit', 'difference quotient'])"
    ]
  },
  "terms": [
    "derivative",
    "first principle",
    "limit",
    "difference quotient",
    "tangent",
    "slope",
    "leibniz notation",
    "leibniz rule"
  ]
}
---

# అవకలజం — ప్రథమ సూత్రాల నుండి

ఒక బిందువు వద్ద ప్రమేయం (function) యొక్క అవకలజం, ఇన్‌పుట్ మారినప్పుడు ఆ ప్రమేయం యొక్క అవుట్‌పుట్ ఎంత వేగంగా మారుతుందో కొలుస్తుంది. నీటి లోతును బట్టి రిజర్వాయర్ ఎప్పుడు పొంగుతుందో అంచనా వేయడం, లేదా ఉపగ్రహం యొక్క ఖచ్చితమైన వేగాన్ని కనుగొనడం వంటి వాస్తవ పరిస్థితులలో ఈ భావన చాలా ముఖ్యం.

## ప్రథమ సూత్ర నిర్వచనం

అవకలజం యొక్క ప్రథమ సూత్రం, ఏ బిందువు వద్దనైనా ప్రమేయం యొక్క మార్పు రేటును కనుగొనడానికి గణిత నిర్వచనాన్ని ఇస్తుంది. $f$ ఒక వాస్తవ-విలువ ప్రమేయం అనుకుందాం, $a$ దాని ప్రదేశం (domain)లోని ఒక బిందువు అనుకుందాం. $a$ వద్ద $f$ యొక్క అవకలజం అంటే, $h$ సున్నాకు చేరువవుతున్నప్పుడు భేద భాగఫలం (difference quotient) యొక్క అవధి (limit):

$$
\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

ఈ అవధి ఉనికిలో ఉంటే మాత్రమే అవకలజం ఉంటుంది. దీనిని $f'(a)$ తో సూచిస్తారు. ఏ బిందువు $x$ వద్దనైనా అవకలజాన్ని కనుగొనడానికి దీనిని సామాన్యీకరిస్తే:

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
$$

ఈ నిర్వచనాన్నే అవకలజం యొక్క ప్రథమ సూత్రం అని కూడా అంటారు.

## రేఖాగణిత వివరణ

రేఖాగణితంగా, ఒక బిందువు వద్ద ప్రమేయం యొక్క అవకలజం ఆ బిందువు వద్ద వక్రరేఖకు గీసిన స్పర్శరేఖ యొక్క వాలుకు (slope) సమానం. $y = f(x)$ గ్రాఫ్‌పై $P = (a, f(a))$ మరియు $Q = (a + h, f(a + h))$ అనే రెండు బిందువులను తీసుకోండి. $\frac{f(a+h)-f(a)}{h}$ అనేది $P$, $Q$ లను కలిపే ఛేదనరేఖ (secant) యొక్క వాలు. $h$ సున్నాకు చేరువవుతున్నప్పుడు $Q$ బిందువు $P$ కి దగ్గరవుతుంది, ఛేదనరేఖ $PQ$ బిందువు $P$ వద్ద స్పర్శరేఖకు చేరువవుతుంది. కాబట్టి ఛేదనరేఖ వాలు యొక్క అవధి $P$ వద్ద స్పర్శరేఖ వాలు అవుతుంది, అదే $f'(a)$.

## సంకేతాలు

అవకలజాన్ని సూచించడానికి అనేక ప్రామాణిక సంకేతాలు ఉన్నాయి. $f(x)$ యొక్క అవకలజాన్ని $f'(x)$ గా, లేదా లైబ్నిజ్ సంకేతంలో $\frac{d}{dx}\big(f(x)\big)$ గా రాస్తారు. $y = f(x)$ అయితే అవకలజాన్ని $\frac{dy}{dx}$ అని కూడా రాస్తారు. ఇది $x$ దృష్ట్యా $y$ యొక్క అవకలజాన్ని సూచిస్తుంది. $x = a$ వద్ద అవకలజాన్ని $\frac{df}{dx}\bigg|_a$ లేదా $\left(\frac{df}{dx}\right)_{x=a}$ అని కూడా రాయవచ్చు.

## సాధించిన ఉదాహరణ

ప్రథమ సూత్రం ఉపయోగించి $f(x) = x^2$ యొక్క అవకలజాన్ని కనుగొందాం. నిర్వచనంలో $f(x) = x^2$ ను ప్రతిక్షేపిస్తే:

$$
f'(x) = \lim_{h \to 0} \frac{(x + h)^{2} - x^{2}}{h}
$$

లవాన్ని విస్తరిస్తే $(x + h)^2 - x^2 = 2xh + h^2$ వస్తుంది:

$$
f'(x) = \lim_{h \to 0} \frac{2xh + h^{2}}{h}
$$

లవంలో $h$ ను ఉమ్మడి కారణాంకంగా తీసుకుంటే $2xh + h^2 = h(2x + h)$. అవధి తీసుకునేటప్పుడు $h$ సున్నాకు చేరువవుతుంది కానీ సున్నా కాదు, అందువల్ల లవం, హరం రెండింటినుండి $h$ ను కొట్టివేయవచ్చు:

$$
f'(x) = \lim_{h \to 0} (2x + h)
$$

ఇప్పుడు $h \to 0$ అయినప్పుడు $h$ పదం సున్నాకు చేరుతుంది, కాబట్టి

$$
f'(x) = 2x
$$

అందువల్ల $f(x) = x^2$ యొక్క అవకలజం $2x$. ఉదాహరణకు $x = 3$ వద్ద $f'(3) = 6$. అంటే వక్రరేఖ $y = x^2$ కు బిందువు $(3, 9)$ వద్ద స్పర్శరేఖ వాలు $6$.

## ముఖ్య అంశాలు

* ఈ అవధి ఉనికిలో ఉంటే, $a$ వద్ద ప్రమేయం యొక్క అవకలజం $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ గా నిర్వచించబడుతుంది.
* అవకలజం $f'(a)$, $x$ దృష్ట్యా $a$ వద్ద $f(x)$ లో మార్పు రేటును కొలుస్తుంది.
* ప్రథమ సూత్రం అంటే $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$ అనే నిర్వచనం.
* $y = f(x)$ అయితే అవకలజాన్ని $f'(x)$, $\frac{d}{dx}\big(f(x)\big)$ లేదా $\frac{dy}{dx}$ అని రాయవచ్చు.
* $f'(x)$ యొక్క ప్రదేశం, ఈ అవధి ఉనికిలో ఉన్న అన్ని $x$ విలువల సమితి.
