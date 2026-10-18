---
{
  "concept": "Slope of a Line",
  "slug": "slope-of-a-line",
  "grade": 11,
  "language": "te",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2228,
    "prompt_tokens": 2443,
    "total_tokens": 4671,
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
  "generated_at": "2026-10-18T20:57:21",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter9_008",
      "chapter": "chapter9",
      "section": "9.2 Slope of a Line"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter9_021",
      "chapter": "chapter9",
      "section": "9.4 Distance of a Point From a Line"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter9_022",
      "chapter": "chapter9",
      "section": "9.4.1 Distance between two"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 902,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 7,
    "ok": true,
    "tags_vs_english": "0/0",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 5/9 declared terms are not bracketed with their English word (['slope', 'angle', 'x-axis', 'y-axis'])"
    ]
  },
  "terms": [
    "slope",
    "gradient",
    "inclination",
    "angle",
    "x-axis",
    "y-axis",
    "tangent",
    "non-vertical line",
    "coordinate plane"
  ]
}
---

# రేఖ వాలు

మీరు ఒక కొండ అడుగున నిలబడి ఉన్నారనుకోండి. ముందుకు నడిచేకొద్దీ మీ ఎత్తు ఎంత వేగంగా మారుతుందో కొండ ఏటవాలు (steepness) చెబుతుంది. నిరూపక జ్యామితిలో ఈ భావనను రేఖ వాలు (slope of a line) అంటారు. నిరూపక తలంలో ఒక రేఖ పైకి లేస్తుందా, కిందికి దిగుతుందా, ఎంత ఏటవాలుగా ఉందో ఇది తెలియజేస్తుంది. రేఖలు సమాంతరమా, లంబమా, లేదా ఏ కోణంలో ఖండించుకుంటాయో అర్థం చేసుకోవడానికి వాలు అవసరం.

## రేఖ యొక్క వాలు కోణం (Inclination)

వాలును అర్థం చేసుకోవడానికి ముందు రేఖ యొక్క వాలు కోణాన్ని (inclination) చూద్దాం. తలంలో ఒక రేఖ $l$ ను గీస్తే, అది $x$-అక్షంతో రెండు కోణాలు చేస్తుంది, అవి సంపూరకాలు (supplementary). $x$-అక్షం యొక్క ధన దిశ నుండి రేఖ $l$ వరకు అపసవ్య దిశలో కొలిచిన కోణాన్ని $\theta$ అనుకుందాం; దీనిని రేఖ యొక్క వాలు కోణం అంటారు. స్పష్టంగా $0^{\circ} \leq \theta \leq 180^{\circ}$.

$x$-అక్షానికి సమాంతరంగా ఉన్న లేదా $x$-అక్షంతో ఏకీభవించే రేఖల వాలు కోణం $0^{\circ}$. $y$-అక్షానికి సమాంతరంగా ఉన్న లేదా దానితో ఏకీభవించే నిలువు రేఖ వాలు కోణం $90^{\circ}$.

## వాలు నిర్వచనం

రేఖ $l$ యొక్క వాలు కోణం $\theta$ అయితే, $\tan \theta$ ను ఆ రేఖ యొక్క వాలు (slope) లేదా గ్రేడియంట్ అంటారు. వాలును $m$ తో సూచిస్తారు. కాబట్టి $\theta \neq 90^{\circ}$ అయితే $m = \tan \theta$.

$x$-అక్షం వాలు సున్నా. వాలు కోణం $90^{\circ}$ ఉన్న రేఖలకు, $y$-అక్షంతో సహా, వాలు నిర్వచించబడదు.

## రెండు బిందువుల నుండి వాలు

ఒక రేఖపై రెండు బిందువులు ఇస్తే ఆ రేఖ పూర్తిగా నిర్ణయమవుతుంది. కాబట్టి ఆ రెండు బిందువుల నిరూపకాల నుండి వాలును కనుగొందాం.

వాలు కోణం $\theta$ ఉన్న, నిలువు కాని రేఖ $l$ పై రెండు బిందువులు $P(x_{1}, y_{1})$ మరియు $Q(x_{2}, y_{2})$ అనుకుందాం. రేఖ నిలువు కాదు కాబట్టి $x_{1} \neq x_{2}$. $M$ బిందువును $(x_{2}, y_{1})$ గా తీసుకుందాం; అప్పుడు $PM$ అడ్డంగా, $MQ$ నిలువుగా ఉంటాయి.

సందర్భం I: $\theta$ అల్పకోణం (acute) అయినప్పుడు. అప్పుడు $\angle MPQ = \theta$, $PM = x_2 - x_1$, $MQ = y_2 - y_1$, కాబట్టి $m = \tan \theta = \frac{MQ}{PM} = \frac{y_2 - y_1}{x_2 - x_1}$.

సందర్భం II: $\theta$ అధిక కోణం (obtuse) అయినప్పుడు. అప్పుడు $\angle MPQ = 180^{\circ} - \theta$, $PM = x_1 - x_2$, $MQ = y_2 - y_1$. కాబట్టి
$$m = \tan \theta = -\tan \angle MPQ = -\frac{y_2 - y_1}{x_1 - x_2} = \frac{y_2 - y_1}{x_2 - x_1}.$$

కాబట్టి రెండు సందర్భాలలోనూ $(x_{1}, y_{1})$, $(x_{2}, y_{2})$ గుండా వెళ్లే రేఖ వాలు
$$m = \frac{y_{2} - y_{1}}{x_{2} - x_{1}}.$$

## సమాంతర మరియు లంబ రేఖలు

నిలువు కాని రేఖలు $l_{1}$, $l_{2}$ ల వాలులు వరుసగా $m_{1}$, $m_{2}$ అనుకుందాం.

రెండు రేఖలు సమాంతరం అయితే, మరియు అయితే మాత్రమే, వాటి వాలులు సమానం:
$$m_{1} = m_{2}.$$

రెండు రేఖలు లంబం అయితే, మరియు అయితే మాత్రమే, వాటి వాలులు ఒకదానికొకటి ఋణాత్మక విలోమాలు:
$$m_{2} = -\frac{1}{m_{1}} \quad \text{అంటే} \quad m_{1} m_{2} = -1.$$

## రెండు రేఖల మధ్య కోణం

$L_{1}$, $L_{2}$ నిలువు కాని రేఖలు, వాటి వాలులు $m_{1}$, $m_{2}$, వాలు కోణాలు $\alpha_{1}$, $\alpha_{2}$ అనుకుందాం. అప్పుడు $m_{1} = \tan \alpha_{1}$, $m_{2} = \tan \alpha_{2}$. ఈ రేఖల మధ్య అల్పకోణం $\theta$ అయితే
$$\tan \theta = \left| \frac{m_{2} - m_{1}}{1 + m_{1} m_{2}} \right|, \quad 1 + m_{1} m_{2} \neq 0.$$
అధిక కోణాన్ని $\phi = 180^{\circ} - \theta$ నుండి కనుగొనవచ్చు.

## సాధించిన ఉదాహరణ

$(-2, 6)$ మరియు $(4, 8)$ గుండా వెళ్లే రేఖకు, $(8, 12)$ మరియు $(x, 24)$ గుండా వెళ్లే రేఖ లంబంగా ఉండేలా $x$ విలువ కనుగొనండి.

మొదటి రేఖ వాలు:
$$m_{1} = \frac{8 - 6}{4 - (-2)} = \frac{2}{6} = \frac{1}{3}.$$

రెండవ రేఖ వాలు:
$$m_{2} = \frac{24 - 12}{x - 8} = \frac{12}{x - 8}.$$

రేఖలు లంబం కాబట్టి $m_{1} m_{2} = -1$:
$$\frac{1}{3} \times \frac{12}{x - 8} = -1, \quad \frac{4}{x - 8} = -1, \quad x - 8 = -4, \quad x = 4.$$

పరిశీలన: $x = 4$ అయితే $m_{2} = \frac{12}{4 - 8} = -3$, మరియు $\frac{1}{3} \times (-3) = -1$. కాబట్టి $x = 4$.

మరొక ఉదాహరణ: వాలులు $1$ మరియు $\frac{1}{3}$ ఉన్న రెండు రేఖల మధ్య అల్పకోణం $\theta$ అయితే $\tan \theta = \left| \frac{\frac{1}{3} - 1}{1 + \frac{1}{3}} \right| = \left| \frac{-\frac{2}{3}}{\frac{4}{3}} \right| = \frac{1}{2}$.

## ముఖ్య అంశాలు

* రేఖ యొక్క వాలు కోణం $\theta$ అనేది ధన $x$-అక్షం నుండి అపసవ్య దిశలో కొలిచిన కోణం, $0^{\circ} \leq \theta \leq 180^{\circ}$.
* $\theta \neq 90^{\circ}$ అయినప్పుడు వాలు $m = \tan \theta$.
* $(x_{1}, y_{1})$, $(x_{2}, y_{2})$ గుండా వెళ్లే రేఖ వాలు $m = \frac{y_{2} - y_{1}}{x_{2} - x_{1}}$.
* నిలువు కాని రెండు రేఖలు సమాంతరం అయితే, మరియు అయితే మాత్రమే, $m_{1} = m_{2}$.
* నిలువు కాని రెండు రేఖలు లంబం అయితే, మరియు అయితే మాత్రమే, $m_{1} m_{2} = -1$.
* వాలులు $m_{1}$, $m_{2}$ ఉన్న రేఖల మధ్య అల్పకోణం $\theta$ కు $\tan \theta = \left| \frac{m_{2} - m_{1}}{1 + m_{1} m_{2}} \right|$, $1 + m_{1} m_{2} \neq 0$.
* $x$-అక్షం వాలు సున్నా; నిలువు రేఖ వాలు నిర్వచించబడదు.
