---
{
  "concept": "Modulus and Argument of a Complex Number",
  "slug": "modulus-and-argument",
  "grade": 11,
  "language": "te",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1191,
    "prompt_tokens": 1428,
    "total_tokens": 2619,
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
  "generated_at": "2026-10-18T19:20:14",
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
    "words": 447,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": []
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

# సంకీర్ణ సంఖ్య యొక్క మాడ్యులస్ మరియు కోణాంకం

సంకీర్ణ సంఖ్యలు (complex numbers) గణితంలో ఒక శక్తివంతమైన సాధనం. ఇవి పరిమాణం (magnitude) మరియు దిశ (direction) రెండూ ఉన్న రాశులను సూచించడానికి అనుమతిస్తాయి. సాధారణ అంకగణితం కేవలం వాస్తవ సంఖ్యలతో (real numbers) వ్యవహరిస్తుంది, అయితే సంకీర్ణ సంఖ్యలు సమస్య పరిష్కారంలో ఒక కొత్త కోణాన్ని పరిచయం చేస్తాయి. ఉన్నత స్థాయి గణితం మరియు ఇంజనీరింగ్ అనువర్తనాలకు ఈ సంఖ్యల పరిమాణం మరియు దిశను అర్థం చేసుకోవడం చాలా అవసరం.

## మాడ్యులస్

సంకీర్ణ సంఖ్య యొక్క మాడ్యులస్ (modulus) దాని పరిమాణాన్ని లేదా సంపూర్ణ విలువను (absolute value) సూచిస్తుంది. మనకు $z = a + ib$ అనే సంకీర్ణ సంఖ్య ఉంటే, దానిని $|z|$ తో సూచిస్తారు. దీని మాడ్యులస్ అనేది రుణేతర వాస్తవ సంఖ్య $\sqrt{a^2 + b^2}$ గా నిర్వచించబడింది, అంటే $|z| = \sqrt{a^2 + b^2}$. వాస్తవ భాగం $a$ ని భూమిగా మరియు కాల్పనిక భాగం $b$ ని ఎత్తుగా పరిగణించి, పైథాగరస్ సిద్ధాంతం నుండి దీనిని రాబట్టవచ్చు.

ఉదాహరణకు, మనం $3 + i$ అనే సంకీర్ణ సంఖ్యను తీసుకుంటే, దాని మాడ్యులస్ $\left| 3 + i \right| = \sqrt{3^2 + 1^2} = \sqrt{10}$ గా లెక్కించబడుతుంది. అదేవిధంగా, $2 - 5i$ కి, మాడ్యులస్ $\left| 2 - 5i \right| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$.

## కోణాంకం

సంకీర్ణ సంఖ్య $z = a + ib$ యొక్క కోణాంకం (argument), దీనిని $\arg(z)$ గా సూచిస్తారు. ఇది మూలబిందువు (origin) నుండి $(a, b)$ బిందువుకు ఉన్న రేఖ, ధన వాస్తవ అక్షంతో (positive real axis) చేసే కోణం $\theta$. ఈ $\theta$ కి $\cos\theta = \frac{a}{|z|}$ మరియు $\sin\theta = \frac{b}{|z|}$ అవుతాయి, కాబట్టి $\tan\theta = \frac{b}{a}$ ($a \neq 0$ అయినప్పుడు). అయితే $\tan\theta = \frac{b}{a}$ అనే సమీకరణం ఒక్కటే కోణాన్ని పూర్తిగా నిర్ణయించదు, ఎందుకంటే $\tan$ విలువ ఒకే విధంగా ఉండే రెండు దిశలు ఉంటాయి.

కోణాంకం బిందువు ఏ పాదంలో (quadrant) ఉందో దానిపై ఆధారపడుతుంది. $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$ (ఆధార కోణం, $0 < \alpha < \frac{\pi}{2}$) అనుకుంటే: మొదటి పాదంలో ($a > 0$, $b > 0$) $\theta = \alpha$; రెండవ పాదంలో ($a < 0$, $b > 0$) $\theta = \pi - \alpha$; మూడవ పాదంలో ($a < 0$, $b < 0$) $\theta = -(\pi - \alpha)$ (లేదా $\pi + \alpha$); నాల్గవ పాదంలో ($a > 0$, $b < 0$) $\theta = -\alpha$ (లేదా $2\pi - \alpha$). $-\pi < \theta \leq \pi$ అయ్యే విలువను ముఖ్య కోణాంకం (principal argument) అంటారు.

## ధ్రువ రూపం

సంకీర్ణ సంఖ్యలను ధ్రువ రూపం (polar form) లో వ్యక్తపరచవచ్చు. ఇది గుణకారం మరియు భాగాహారానికి చాలా ఉపయోగకరంగా ఉంటుంది. ధ్రువ రూపంలో, ఒక సంకీర్ణ సంఖ్య $z = r(\cos \theta + i \sin \theta)$ గా వ్రాయబడుతుంది, ఇక్కడ $r$ అనేది మాడ్యులస్ మరియు $\theta$ అనేది కోణాంకం.

ఈ ప్రాతినిధ్యం అనేక సంక్లిష్ట గణనలను సులభతరం చేస్తుంది. ఉదాహరణకు $1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$. ఉదాహరణకు, ధ్రువ రూపంలో ఉన్న రెండు కాంప్లెక్స్ సంఖ్యలను గుణించాలంటే, వాటి మాడ్యులస్‌లను గుణించి, వాటి కోణాంకం‌లను కలపాలి.

## సాధించిన ఉదాహరణ

సంకీర్ణ సంఖ్య $2 - 3i$ యొక్క మాడ్యులస్ మరియు కోణాంకం‌ను కనుగొందాం.

ముందుగా, మనం మాడ్యులస్‌ను లెక్కిద్దాం:
$|2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$.

తర్వాత, మనం కోణాంకాన్ని కనుగొందాం. ఆధార కోణం $\alpha = \tan^{-1}\left(\frac{3}{2}\right)$. ఈ సంఖ్య నాల్గవ పాదంలో ఉంది (వాస్తవ భాగం ధనాత్మకం, కాల్పనిక భాగం రుణాత్మకం), కాబట్టి ముఖ్య కోణాంకం $\arg(2 - 3i) = -\tan^{-1}\left(\frac{3}{2}\right)$, దీనిని $2\pi - \tan^{-1}\left(\frac{3}{2}\right)$ గా కూడా రాయవచ్చు.

మరొక ఉదాహరణ: $z = -1 + i$ కి $|z| = \sqrt{1 + 1} = \sqrt{2}$. ఇది రెండవ పాదంలో ఉంది, $\alpha = \tan^{-1}(1) = \frac{\pi}{4}$, కాబట్టి $\arg(z) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.

## సంయుగ్మం మరియు విలోమం

$z = a + ib$ కి సంయుగ్మం $\bar{z} = a - ib$ మరియు $z\bar{z} = a^2 + b^2 = |z|^2$. అందువల్ల $z \neq 0$ అయితే గుణన విలోమం $z^{-1} = \frac{\bar{z}}{|z|^2} = \frac{a - ib}{a^2 + b^2}$. ఉదాహరణకు $z = 3 + 4i$ కి $|z|^2 = 25$, కాబట్టి $z^{-1} = \frac{3 - 4i}{25}$.

## ముఖ్య అంశాలు

* సంకీర్ణ సంఖ్య $z = a + ib$ యొక్క మాడ్యులస్ $|z| = \sqrt{a^2 + b^2}$.
* $z$ యొక్క కోణాంకం $\theta$ కి $\cos\theta = \frac{a}{|z|}$, $\sin\theta = \frac{b}{|z|}$; ఇది బిందువు ఉన్న పాదాన్ని బట్టి ఆధార కోణం $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$ నుండి $\alpha$, $\pi - \alpha$, $-(\pi - \alpha)$ లేదా $-\alpha$ అవుతుంది.
* $z$ యొక్క సంయుగ్మం (conjugate), దీనిని $\bar{z}$ తో సూచిస్తారు, అది $a - ib$.
* సున్నా కాని సంకీర్ణ సంఖ్య $z$ యొక్క గుణన విలోమం (multiplicative inverse) $z^{-1} = \frac{\bar{z}}{|z|^2}$.