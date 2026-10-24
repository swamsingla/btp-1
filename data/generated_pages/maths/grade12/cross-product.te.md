---
{
  "concept": "Cross (Vector) Product",
  "slug": "cross-product",
  "grade": 12,
  "language": "te",
  "subject": "maths",
  "area": "Vectors",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2283,
    "prompt_tokens": 2488,
    "total_tokens": 4771,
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
  "generated_at": "2026-10-19T14:24:45",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_042",
      "chapter": "chapter4",
      "section": "10.6.3 Vector (or cross) product of two vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter4_026",
      "chapter": "chapter4",
      "section": "10.6 Product of Two Vectors"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 825,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": true,
    "tags_vs_english": "11/11",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 6/6 declared terms are not bracketed with their English word (['cross product', 'vector product', 'right-handed coordinate system', 'unit vector'])"
    ]
  },
  "terms": [
    "cross product",
    "vector product",
    "right-handed coordinate system",
    "unit vector",
    "magnitude",
    "determinant"
  ]
}
---

# క్రాస్ (సదిశ) ప్రొడక్ట్

క్రాస్ ప్రొడక్ట్ అనేది త్రిమితీయ ప్రదేశంలో రెండు సదిశలను గుణించే ఒక పద్ధతి. డాట్ ప్రొడక్ట్ స్కేలార్ ఫలితాన్ని ఇస్తుంది, కానీ క్రాస్ ప్రొడక్ట్ ఒక కొత్త సదిశ‌ను ఇస్తుంది. ఈ సదిశ రెండు అసలు సదిశలచే ఏర్పడిన తలానికి లంబంగా ఉంటుంది. టార్క్, కోణీయ ద్రవ్యవేగం, మరియు సమాంతర చతుర్భుజాలు, త్రిభుజాల వంటి రేఖాగణిత ఆకృతుల వైశాల్యాలను లెక్కించడానికి భౌతిక శాస్త్రం, ఇంజనీరింగ్‌లో క్రాస్ ప్రొడక్ట్ చాలా ఉపయోగపడుతుంది.

## రైట్-హ్యాండెడ్ కోఆర్డినేట్ సిస్టమ్

మనం క్రాస్ ప్రొడక్ట్‌ను నిర్వచించే ముందు, రైట్-హ్యాండెడ్ దీర్ఘచతురస్రాకార కోఆర్డినేట్ సిస్టమ్‌ను అర్థం చేసుకోవాలి. ఈ సిస్టమ్‌లో, ధనాత్మక $x$-అక్షాన్ని అపసవ్య దిశలో ధనాత్మక $y$-అక్షం వైపుకు తిప్పినప్పుడు, ఒక రైట్-హ్యాండెడ్ (ప్రామాణిక) స్క్రూ ధనాత్మక $z$-అక్షం దిశలో ముందుకు వెళుతుంది.

మీరు మీ కుడి చేతిని ఉపయోగించి కూడా దీన్ని గుర్తుంచుకోవచ్చు. మీ బొటనవేలును ధనాత్మక $z$-అక్షం దిశలో ఉంచండి. మీ వేళ్లను ధనాత్మక $x$-అక్షం నుండి దూరంగా ధనాత్మక $y$-అక్షం వైపుకు వంచండి.

## సదిశ ప్రొడక్ట్ యొక్క నిర్వచనం

రెండు శూన్యేతర సదిశలు $\vec{a}$, $\vec{b}$ ల సదిశ ప్రొడక్ట్‌ను $\vec{a} \times \vec{b}$ తో సూచిస్తారు మరియు దీనిని ఇలా నిర్వచిస్తారు:

$$
\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n},
$$

ఇక్కడ:
*   $\theta$ అనేది $\vec{a}$, $\vec{b}$ ల మధ్య కోణం, ఇక్కడ $0 \leq \theta \leq \pi$.
*   $\hat{n}$ అనేది $\vec{a}$, $\vec{b}$ రెండింటికీ లంబంగా ఉండే యూనిట్ సదిశ.
*   $\vec{a}$, $\vec{b}$, $\hat{n}$ సదిశలు రైట్-హ్యాండెడ్ సిస్టమ్‌ను ఏర్పరచాలి. అంటే $\vec{a}$ నుండి $\vec{b}$ కి తిప్పబడిన సిస్టమ్ $\hat{n}$ దిశలో కదులుతుంది.

ఒకవేళ $\vec{a} = \vec{0}$ లేదా $\vec{b} = \vec{0}$ అయితే, మనం $\vec{a} \times \vec{b} = \vec{0}$ అని నిర్వచిస్తాము.

## సదిశ ప్రొడక్ట్ యొక్క ధర్మాలు

క్రాస్ ప్రొడక్ట్‌కు అనేక ముఖ్యమైన ధర్మాలు, పరిశీలనలు ఉన్నాయి.

1.  $\vec{a} \times \vec{b}$ అనేది ఒక సదిశ.
2.  $\vec{a}$, $\vec{b}$ లు సమాంతరంగా (లేదా కొలీనియర్‌గా) ఉంటే, అప్పుడు $\vec{a} \times \vec{b} = \vec{0}$. ఇది $\theta = 0$ లేదా $\pi$ కావడం వల్ల జరుగుతుంది, దీనివల్ల $\sin \theta = 0$ అవుతుంది.
3.  $\theta = \frac{\pi}{2}$ అయితే, అప్పుడు $\vec{a} \times \vec{b} = |\vec{a}| |\vec{b}| \hat{n}$, అంటే దాని పరిమాణం $|\vec{a}| |\vec{b}|$.
4.  పరస్పర లంబ యూనిట్ సదిశలు $\hat{i}, \hat{j}, \hat{k}$ లకు, మనకు ఇలా ఉంటుంది:
    $$ \begin{array}{l} \hat {i} \times \hat {i} = \hat {j} \times \hat {j} = \hat {k} \times \hat {k} = \vec {0} \\ \hat {i} \times \hat {j} = \hat {k}, \quad \hat {j} \times \hat {k} = \hat {i}, \quad \hat {k} \times \hat {i} = \hat {j} \end{array} $$
5.  రెండు సదిశలు $\vec{a}$, $\vec{b}$ ల మధ్య కోణాన్ని దీని ద్వారా కనుగొనవచ్చు:
    $$ \sin \theta = \frac {\left| \vec {a} \times \vec {b} \right|}{\left| \vec {a} \right| \left| \vec {b} \right|} $$
6.  సదిశ ప్రొడక్ట్ వినిమయ ధర్మం (commutative) పాటించదు. మనకు ఎల్లప్పుడూ $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$ ఉంటుంది.
7.  వినిమయ ధర్మం లేని లక్షణం నుండి, మనకు ఇలా వస్తుంది:
    $$ \hat {j} \times \hat {i} = - \hat {k}, \quad \hat {k} \times \hat {j} = - \hat {i}, \quad \hat {i} \times \hat {k} = - \hat {j}. $$
8.  $\vec{a}$, $\vec{b}$ లు ఒక త్రిభుజం యొక్క ఆసన్న భుజాలను సూచిస్తే, దాని వైశాల్యం $\frac {1}{2} | \vec {a} \times \vec {b} |$ అవుతుంది.
9.  $\vec{a}$, $\vec{b}$ లు ఒక సమాంతర చతుర్భుజం యొక్క ఆసన్న భుజాలను సూచిస్తే, దాని వైశాల్యం $|\vec{a} \times \vec{b} |$ అవుతుంది.

## డిస్ట్రిబ్యూటివిటీ మరియు కాంపోనెంట్ ఫామ్

సదిశ ప్రొడక్ట్ కూడికపై డిస్ట్రిబ్యూటివ్ (విభాజ్య) ధర్మాన్ని పాటిస్తుంది. $\vec{a}, \vec{b}, \vec{c}$ లు సదిశలు, $\lambda$ అనేది స్కేలార్ అయితే, అప్పుడు:
*   $\vec{a} \times (\vec{b} +\vec{c}) = \vec{a} \times \vec{b} +\vec{a} \times \vec{c}$
*   $\lambda (\vec{a}\times \vec{b}) = (\lambda \vec{a})\times \vec{b} = \vec{a}\times (\lambda \vec{b})$

ఒకవేళ $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ మరియు $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ అయితే, వాటి క్రాస్ ప్రొడక్ట్:
$$ \vec {a} \times \vec {b} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ a _ {1} & a _ {2} & a _ {3} \\ b _ {1} & b _ {2} & b _ {3} \end{array} \right| $$

## సాధించిన ఉదాహరణ

A(1, 1, 1), B(1, 2, 3), C(2, 3, 1) బిందువులను శీర్షాలుగా కలిగిన త్రిభుజం వైశాల్యాన్ని కనుగొందాం.

ముందుగా, త్రిభుజం యొక్క రెండు భుజాలను సూచించే సదిశలను కనుగొంటాము:
$\overrightarrow{\mathrm{AB}} = \hat{j} + 2\hat{k}$
$\overrightarrow{\mathrm{AC}} = \hat{i} + 2\hat{j}$

త్రిభుజం వైశాల్యం $\frac{1}{2} |\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}}|$.

ఇప్పుడు, మనం క్రాస్ ప్రొడక్ట్‌ను లెక్కిస్తాము:
$$
\overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} = \left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 0 & 1 & 2 \\ 1 & 2 & 0 \end{array} \right| = - 4 \hat {i} + 2 \hat {j} - \hat {k}
$$

తరువాత, ఈ ఫలితంగా వచ్చిన సదిశ యొక్క మాగ్నిట్యూడ్ (పరిమాణం) ను కనుగొంటాము:
$$
\mid \overrightarrow {{\mathrm{AB}}} \times \overrightarrow {{\mathrm{AC}}} \mid = \sqrt {1 6 + 4 + 1} = \sqrt {2 1}
$$

చివరగా, మనం త్రిభుజం వైశాల్యాన్ని కనుగొంటాము:
$$
\Delta = \frac{1}{2} \mid \overrightarrow {\mathrm{AB}} \times \overrightarrow {\mathrm{AC}} \mid = \frac{1}{2}\sqrt{21}
$$

## ముఖ్య అంశాలు

*   రెండు సదిశలు $\vec{a}$, $\vec{b}$ ల క్రాస్ ప్రొడక్ట్ ఆ రెండింటికీ లంబంగా ఉండే ఒక సదిశ, దీనిని $\vec {a} \times \vec {b} = | \vec {a} | | \vec {b} | \sin \theta \hat {n}$ ద్వారా ఇవ్వబడుతుంది.
*   క్రాస్ ప్రొడక్ట్ దిశ రైట్-హ్యాండెడ్ నియమంతో నిర్ణయమవుతుంది; ఇది వినిమయ ధర్మాన్ని పాటించదు, అంటే $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$.
*   రెండు ఆసన్న సదిశలచే ఏర్పడిన త్రిభుజం వైశాల్యం వాటి క్రాస్ ప్రొడక్ట్ మాగ్నిట్యూడ్‌లో సగం ఉంటుంది.
*   రెండు ఆసన్న సదిశలచే ఏర్పడిన సమాంతర చతుర్భుజం వైశాల్యం వాటి క్రాస్ ప్రొడక్ట్ మాగ్నిట్యూడ్ అవుతుంది.
*   $\hat{i}, \hat{j}, \hat{k}$ లతో కూడిన 3x3 మాత్రిక డిటర్మినెంట్‌ను ఉపయోగించి క్రాస్ ప్రొడక్ట్‌ను లెక్కించవచ్చు.