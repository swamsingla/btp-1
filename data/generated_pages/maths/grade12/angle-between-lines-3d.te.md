---
{
  "concept": "Angle Between Two Lines in 3D",
  "slug": "angle-between-lines-3d",
  "grade": 12,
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
    "completion_tokens": 1955,
    "prompt_tokens": 2096,
    "total_tokens": 4051,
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
  "generated_at": "2026-10-19T14:23:42",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_015",
      "chapter": "chapter5",
      "section": "11.4 Angle between Two Lines"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_005",
      "chapter": "chapter5",
      "section": "11.2.1 Direction cosines of a line passing through two points"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_001",
      "chapter": "chapter5",
      "section": "11.1 Introduction"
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
    "words": 919,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "13/13",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 4/7 declared terms are not bracketed with their English word (['direction ratios', 'direction cosines', 'direction vectors', 'dot product'])"
    ]
  },
  "terms": [
    "direction ratios",
    "direction cosines",
    "direction vectors",
    "dot product",
    "acute angle",
    "proportional",
    "vector form"
  ]
}
---

# 3D లో రెండు రేఖల మధ్య కోణం

త్రిమితీయ ప్రదేశంలో (three-dimensional space), రేఖలు ఎల్లప్పుడూ ఒకే తలంలో (plane) ఉండవు, అవి అనంతమైన దిశలలో ఉండవచ్చు. 3D లో రెండు రేఖల మధ్య కోణాన్ని కనుక్కోవడం సదిశ జ్యామితిలో (vector geometry) ఒక ప్రాథమిక నైపుణ్యం. ఒక రేఖ యొక్క దిశను వివరించడానికి మనం direction ratios (దిశ నిష్పత్తులు) లేదా direction cosines (దిశ కొసైన్‌లు) ఉపయోగిస్తాము, ఇది dot product (బిందు లబ్ధం) ఉపయోగించి వాటి మధ్య ఖచ్చితమైన కోణాన్ని లెక్కించడానికి అనుమతిస్తుంది.

## దిశ నిష్పత్తులు

Direction ratios (దిశ నిష్పత్తులు) అనేవి ఒక రేఖ యొక్క direction cosines (దిశ కొసైన్‌లు) కు అనులోమానుపాతంలో (proportional) ఉండే మూడు సంఖ్యలు. ఒక రేఖకు direction ratios $a_1, b_1, c_1$ ఉండి, మరొక రేఖకు $a_2, b_2, c_2$ ఉంటే, ఈ రేఖల వెంబడి చూపే సదిశల (vectors) భాగాలుగా (components) మనం వీటిని పరిగణించవచ్చు. మూలబిందువు (origin) గుండా వెళ్లే రెండు రేఖల మధ్య అల్పకోణాన్ని (acute angle) $\theta$ కనుక్కోవడానికి, మనం dot product సూత్రాన్ని ఉపయోగిస్తాము. ఆ కోణం యొక్క కొసైన్, సంబంధిత direction ratios (దిశ నిష్పత్తుల) లబ్దాల మొత్తాన్ని సదిశల పరిమాణాల (magnitudes) లబ్దంతో భాగించగా వచ్చే సంపూర్ణ విలువ (absolute value) ద్వారా ఇవ్వబడుతుంది.

$$
\cos \theta = \left| \frac {a _ {1} a _ {2} + b _ {1} b _ {2} + c _ {1} c _ {2}}{\sqrt {a _ {1} ^ {2} + b _ {1} ^ {2} + c _ {1} ^ {2}} \sqrt {a _ {2} ^ {2} + b _ {2} ^ {2} + c _ {2} ^ {2}}} \right|
$$

అదేవిధంగా, $\sin \theta = \sqrt {1 - \cos^ {2} \theta}$ సంబంధాన్ని ఉపయోగించి కోణం యొక్క సైన్ (sine) ను కనుక్కోవచ్చు. direction ratios (దిశ నిష్పత్తుల) మధ్య వ్యత్యాసాల వర్గాలను కలిగి ఉన్న సూత్రాన్ని ఇవ్వడానికి దీనిని విస్తరించవచ్చు.

$$
\sin \theta = \frac {\sqrt {(a _ {1} b _ {2} - a _ {2} b _ {1}) ^ {2} + (b _ {1} c _ {2} - b _ {2} c _ {1}) ^ {2} + (c _ {1} a _ {2} - c _ {2} a _ {1}) ^ {2}}}{\sqrt {a _ {1} ^ {2} + b _ {1} ^ {2} + c _ {1} ^ {2}} \sqrt {a _ {2} ^ {2} + b _ {2} ^ {2} + c _ {2} ^ {2}}}
$$

## దిశ కొసైన్‌లు

Direction cosines (దిశ కొసైన్‌లు) అనేవి ఒక రేఖ ధనాత్మక $x, y$, మరియు $z$-అక్షాలతో చేసే కోణాల కొసైన్‌లు. వీటిని $l, m, n$ ద్వారా సూచిస్తారు. ఒక రేఖ యొక్క direction cosines (దిశ కొసైన్‌ల) వర్గాల మొత్తం ఎల్లప్పుడూ 1 కాబట్టి, direction ratios (దిశ నిష్పత్తుల) కంటే direction cosines (దిశ కొసైన్‌లు) ఉపయోగించినప్పుడు రెండు రేఖల మధ్య కోణానికి సంబంధించిన సూత్రాలు సరళంగా మారుతాయి.

రెండు రేఖల direction cosines (దిశ కొసైన్‌లు) $l_1, m_1, n_1$ మరియు $l_2, m_2, n_2$ అయితే, వాటి మధ్య కోణం యొక్క కొసైన్ కేవలం సంబంధిత direction cosines (దిశ కొసైన్‌ల) లబ్దాల మొత్తాన్ని తీసుకుని దాని సంపూర్ణ విలువ (absolute value) తీసుకోవడమే.

$$
\cos \theta = | l _ {1} l _ {2} + m _ {1} m _ {2} + n _ {1} n _ {2} |
$$

direction cosines (దిశ కొసైన్‌ల) పరంగా కోణం యొక్క సైన్ కూడా ఒక నిర్దిష్ట సూత్రం ద్వారా ఇవ్వబడుతుంది.

$$
\sin \theta = \sqrt {\left(l _ {1} m _ {2} - l _ {2} m _ {1}\right) ^ {2} + (m _ {1} n _ {2} - m _ {2} n _ {1}) ^ {2} + (n _ {1} l _ {2} - n _ {2} l _ {1}) ^ {2}}
$$

## సమాంతర మరియు లంబ రేఖల షరతులు

రెండు రేఖల మధ్య కోణం యొక్క కొసైన్ సూత్రాన్ని ఉపయోగించి, రెండు రేఖలు సమాంతరంగా (parallel) లేదా లంబంగా (perpendicular) ఉన్నాయో లేదో మనం సులభంగా నిర్ణయించవచ్చు. రేఖల మధ్య కోణం $\theta$ $90^{\circ}$ అయితే, రేఖలు లంబంగా ఉంటాయి. కొసైన్ సూత్రం యొక్క లవం (numerator) సున్నా అయినప్పుడు ఇది జరుగుతుంది, అంటే direction ratios (దిశ నిష్పత్తుల) లబ్దాల మొత్తం సున్నా అవుతుంది.

$$
a _ {1} a _ {2} + b _ {1} b _ {2} + c _ {1} c _ {2} = 0
$$

కోణం $\theta$ $0$ అయితే, రేఖలు సమాంతరంగా ఉంటాయి. రెండు రేఖల direction ratios (దిశ నిష్పత్తులు) ఒకదానికొకటి అనులోమానుపాతంలో (proportional) ఉన్నప్పుడు ఇది జరుగుతుంది.

$$
\frac {a _ {1}}{a _ {2}} = \frac {b _ {1}}{b _ {2}} = \frac {c _ {1}}{c _ {2}}
$$

## సాధించిన ఉదాహరణ

మనకు సదిశ రూపంలో (vector form) ఇచ్చిన రెండు రేఖలు ఉన్నాయని అనుకుందాం:
$$ \vec {r} = 3 \hat {i} + 2 \hat {j} - 4 \hat {k} + \lambda (\hat {i} + 2 \hat {j} + 2 \hat {k}) $$
మరియు
$$ \frac {x + 1}{1} = \frac {y - 4}{1} = \frac {z - 5}{2} $$
మొదటి రేఖ యొక్క direction ratios (దిశ నిష్పత్తులు) 1, 2, మరియు 2. రెండవ రేఖ యొక్క direction ratios (దిశ నిష్పత్తులు) 1, 1, మరియు 2. వాటి మధ్య కోణం $\theta$ ను కనుక్కోవడానికి, మనం ఈ విలువలను కొసైన్ సూత్రంలో ప్రతిక్షేపిస్తాము.

$$
\cos \theta = \left| \frac {1 \cdot 1 + 2 \cdot 1 + 2 \cdot 2}{\sqrt {1 ^ {2} + 2 ^ {2} + 2 ^ {2}} \sqrt {1 ^ {2} + 1 ^ {2} + 2 ^ {2}}} \right| = \frac {1 + 2 + 4}{\sqrt {9} \sqrt {6}} = \frac {7}{3 \sqrt {6}}
$$
కాబట్టి, కావలసిన కోణం $\cos^{-1}\left(\frac{7}{3 \sqrt {6}}\right)$.

## ముఖ్య అంశాలు

*   3D లో రెండు రేఖల మధ్య కోణాన్ని వాటి direction vectors (దిశ సదిశల) dot product (బిందు లబ్ధం) ఉపయోగించి కనుక్కుంటారు, ఇవి వాటి direction ratios (దిశ నిష్పత్తులు) లేదా direction cosines (దిశ కొసైన్‌లు) ద్వారా నిర్వచించబడతాయి.
*   direction ratios (దిశ నిష్పత్తులు) direction cosines (దిశ కొసైన్‌లు) కు అనులోమానుపాతంలో ఉంటాయి మరియు రెండు రేఖల మధ్య కోణానికి సంబంధించిన సాధారణ సూత్రంలో ఉపయోగించబడతాయి.
*   direction cosines (దిశ కొసైన్‌లు) అనేవి ఒక రేఖ కోఆర్డినేట్ అక్షాలతో చేసే కోణాల కొసైన్‌లు, మరియు అవి $l^2 + m^2 + n^2 = 1$ షరతును సంతృప్తి పరుస్తాయి.
*   రెండు రేఖల direction ratios (దిశ నిష్పత్తుల) లబ్దాల మొత్తం సున్నా అయితే ఆ రెండు రేఖలు లంబంగా ఉంటాయి.
*   రెండు రేఖల సంబంధిత direction ratios (దిశ నిష్పత్తులు) అనులోమానుపాతంలో (proportional) ఉంటే ఆ రెండు రేఖలు సమాంతరంగా ఉంటాయి.