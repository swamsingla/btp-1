---
{
  "concept": "Shortest Distance Between Two Lines",
  "slug": "shortest-distance-two-lines",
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
    "completion_tokens": 3075,
    "prompt_tokens": 3354,
    "total_tokens": 6429,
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
  "generated_at": "2026-10-19T14:26:39",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_018",
      "chapter": "chapter5",
      "section": "11.5 Shortest Distance between Two Lines"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_020",
      "chapter": "chapter5",
      "section": "11.5.1 Distance between two skew lines"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_023",
      "chapter": "chapter5",
      "section": "11.5.2 Distance between parallel lines"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1342,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "39/39",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 10/12 declared terms are not bracketed with their English word (['shortest distance', 'intersecting lines', 'parallel lines', 'perpendicular distance'])"
    ]
  },
  "terms": [
    "shortest distance",
    "intersecting lines",
    "parallel lines",
    "perpendicular distance",
    "skew lines",
    "non coplanar",
    "vector equation",
    "position vector",
    "direction vector",
    "cross product",
    "dot product",
    "cartesian form"
  ]
}
---

# రెండు రేఖల మధ్య అతి తక్కువ దూరం

మీరు మీ గది లేదా భవనం చుట్టూ చూసినప్పుడు, మీకు ప్రతిచోటా రేఖలు కనిపిస్తాయి: టేబుల్ అంచులు, పైకప్పు మూల లేదా కిటికీ ఫ్రేమ్‌లు. త్రిమితీయ రేఖాగణితంలో, ఈ రేఖలలో రెండింటి మధ్య దూరాన్ని కనుక్కోవడం ఒక ప్రాథమిక నైపుణ్యం. ఈ భావన కదిలే వస్తువుల మార్గాలకు, నిర్మాణాల రూపకల్పనకు మరియు రోడ్ల లేఅవుట్‌కు వర్తిస్తుంది. రెండు రేఖల మధ్య అతి తక్కువ దూరం అనేది వాటిని కలిపే అన్ని రేఖాఖండాలలో అతి చిన్నదాని పొడవు. అంతరిక్షంలో రేఖలు ఎలా ఉంచబడ్డాయో దానిపై ఆధారపడి, ఈ దూరం సున్నా, లంబ దూరం లేదా ఒక నిర్దిష్ట లెక్కించిన విలువ కావచ్చు.

## ఖండించుకునే మరియు సమాంతర రేఖలు

త్రిమితీయ అంతరిక్షంలో, రెండు రేఖలు కొన్ని నిర్దిష్ట మార్గాల్లో పరస్పరం చర్య జరపవచ్చు. రెండు రేఖలు ఒక బిందువు వద్ద ఖండించుకుంటే, వాటి మధ్య అతి తక్కువ దూరం సున్నా, ఎందుకంటే అవి ఒక సాధారణ కోఆర్డినేట్‌ను పంచుకుంటాయి. ఇది అత్యంత సూటిగా ఉండే సందర్భం. మరోవైపు, రెండు రేఖలు సమాంతరంగా ఉంటే, అవి ఎప్పటికీ కలవవు కానీ ఒకే తలంలో ఉంటాయి. సమాంతర రేఖలకు, అతి తక్కువ దూరం అనేది లంబ దూరంగా నిర్వచించబడుతుంది, ఇది ఒక రేఖపై ఉన్న బిందువు నుండి మరొక రేఖపై గీసిన లంబం యొక్క పొడవు. 

క్షితిజ సమాంతరంగా విస్తరించి ఉన్న రెండు సమాంతర రైల్వే ట్రాక్‌లను ఊహించుకోండి. వాటి మధ్య అతి తక్కువ దూరం అనేది పట్టాలకు అడ్డంగా ఖచ్చితంగా లంబంగా ఉంచిన నిచ్చెన పొడవు. సదిశలను ఉపయోగించి ఈ దూరాన్ని కనుగొనడానికి, $l_1$ మరియు $l_2$ అనేవి $\vec{r} = \vec{a}_1 + \lambda \vec{b}$ మరియు $\vec{r} = \vec{a}_2 + \mu \vec{b}$ సదిశ సమీకరణాలతో ఉన్న రెండు సమాంతర రేఖలు అనుకుందాం. ఇక్కడ, $\vec{a}_1$ అనేది $l_1$ పై ఉన్న S బిందువు యొక్క స్థాన సదిశ (position vector) మరియు $\vec{a}_2$ అనేది $l_2$ పై ఉన్న T బిందువు యొక్క స్థాన సదిశ. రేఖలు ఒకే తలంలో ఉన్నందున, రేఖల మధ్య దూరం అనేది T నుండి $l_1$ కు గీసిన లంబం యొక్క పొడవు, ఇది $|\mathrm{PT}|$ గా సూచించబడుతుంది. 

$\overrightarrow{\mathrm{ST}}$ సదిశ $\vec{a}_2 - \vec{a}_1$ కు సమానం. $\overrightarrow{\mathrm{ST}}$ మరియు $\vec{b}$ సదిశల మధ్య కోణం $\theta$ అయితే, $\vec{b} \times \overrightarrow{\mathrm{ST}} = (\mid \vec{b} \mid \mid \overrightarrow{\mathrm{ST}} \mid \sin \theta) \hat{n}$. $\mathrm{PT} = \mathrm{ST} \sin \theta$ కాబట్టి, మనకు $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$ వస్తుంది. కాబట్టి, మునుపటి సమీకరణం నుండి, $\vec{b} \times (\vec{a}_2 - \vec{a}_1) = |\vec{b}| \, \mathrm{PT} \, \hat{n}$. రెండు వైపుల పరిమాణాన్ని తీసుకుంటే $\left| \vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1}) \right| = \left| \vec {b} \right| \mathrm{PT}$ వస్తుంది. అందువల్ల, ఇచ్చిన సమాంతర రేఖల మధ్య దూరం $d = \left| \overrightarrow {\mathrm{PT}} \right| = \left| \frac {\vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1})}{\left| \vec {b} \right|} \right|$.

## అసమతల రేఖలు

ఒక అంతరిక్షంలో, ఖండించుకోని లేదా సమాంతరంగా లేని రేఖలు ఉంటాయి. అటువంటి రేఖల జతలు ఒకే తలంలో ఉండవు మరియు వాటిని అసమతల రేఖలు (skew lines) అంటారు. ఉదాహరణకు, x, y, మరియు z-అక్షాల వెంబడి వరుసగా 1, 3, 2 యూనిట్ల పరిమాణంలో ఉన్న గదిని పరిగణించండి. పైకప్పు మీదుగా వికర్ణంగా వెళ్లే GE రేఖ మరియు A కి సరిగ్గా పైన ఉన్న పైకప్పు ఒక మూలలో నుండి వికర్ణంగా గోడ కిందకు వెళ్లే DB రేఖ అసమతల రేఖలు. ఈ రేఖలు సమాంతరంగా లేనందున మరియు ఎప్పటికీ కలవనందున ఇవి అసమతల రేఖలు. 

రెండు రేఖల మధ్య అతి తక్కువ దూరం అంటే, ఒక రేఖలోని ఒక బిందువును మరొక రేఖలోని ఒక బిందువుతో కలపడం, తద్వారా పొందిన రేఖాఖండం యొక్క పొడవు అతి తక్కువగా ఉంటుంది. అసమతల రేఖలకు, అతి తక్కువ దూరం గల రేఖ రెండు రేఖలకు లంబంగా ఉంటుంది. రెండు అసమతల రేఖల మధ్య అతి తక్కువ దూరాన్ని నిర్ణయించడానికి, $l_1$ మరియు $l_2$ అనేవి $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ మరియు $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$ సమీకరణాలతో ఉన్న రెండు అసమతల రేఖలు అనుకుందాం. $\vec{a}_1$ స్థాన సదిశతో $l_1$ పై ఏదైనా S బిందువును మరియు $\vec{a}_2$ స్థాన సదిశతో $l_2$ పై T బిందువును తీసుకోండి. అప్పుడు అతి తక్కువ దూరం సదిశ యొక్క పరిమాణం అతి తక్కువ దూరం గల రేఖ దిశలో ST యొక్క ప్రొజెక్షన్ పరిమాణానికి సమానంగా ఉంటుంది.

$\overrightarrow{\mathrm{PQ}}$ అనేది $l_1$ మరియు $l_2$ మధ్య అతి తక్కువ దూరం సదిశ అయితే, అది $\vec{b}_1$ మరియు $\vec{b}_2$ రెండింటికీ లంబంగా ఉన్నందున, $\overrightarrow{\mathrm{PQ}}$ వెంబడి ఉన్న యూనిట్ సదిశ $\hat{n}$ అనేది $\hat{n} = \frac {\vec {b} _ {1} \times \vec {b} _ {2}}{| \vec {b} _ {1} \times \vec {b} _ {2} |}$ అవుతుంది. అప్పుడు $\overrightarrow {\mathrm{PQ}} = d \hat{n}$, ఇక్కడ $d$ అనేది అతి తక్కువ దూరం సదిశ యొక్క పరిమాణం. $\overrightarrow{\mathrm{ST}}$ మరియు $\overrightarrow{\mathrm{PQ}}$ మధ్య కోణం $\theta$ అనుకుందాం. అప్పుడు $\mathrm{PQ} = \mathrm{ST} | \cos \theta |$. 

$\cos \theta = \left| \frac {\overrightarrow {\mathrm{PQ}} \cdot \overrightarrow {\mathrm{ST}}}{| \overrightarrow {\mathrm{PQ}} | | \overrightarrow {\mathrm{ST}} |} \right|$. విలువలను ప్రతిక్షేపిస్తే, $\cos \theta = \left| \frac {d \hat{n} \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{d \mathrm{ST}} \right|$. $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$ కాబట్టి, ఇది $\left| \frac {(\vec {b} _ {1} \times \vec {b} _ {2}) \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{\mathrm{ST} \left| \vec {b} _ {1} \times \vec {b} _ {2} \right|} \right|$ అవుతుంది. అందువల్ల, అవసరమైన అతి తక్కువ దూరం $d = \left| \frac {\left(\vec {b} _ {1} \times \vec {b} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\left| \vec {b} _ {1} \times \vec {b} _ {2} \right|} \right|$.

కార్టీసియన్ రూపంలో, $l_1: \frac {x - x _ {1}}{a _ {1}} = \frac {y - y _ {1}}{b _ {1}} = \frac {z - z _ {1}}{c _ {1}}$ మరియు $l_2: \frac {x - x _ {2}}{a _ {2}} = \frac {y - y _ {2}}{b _ {2}} = \frac {z - z _ {2}}{c _ {2}}$ రేఖల మధ్య అతి తక్కువ దూరం $\frac {\left| \begin{array}{c c c} x _ {2} - x _ {1} & y _ {2} - y _ {1} & z _ {2} - z _ {1} \\ a _ {1} & b _ {1} & c _ {1} \\ a _ {2} & b _ {2} & c _ {2} \end{array} \right|}{\sqrt {(b _ {1} c _ {2} - b _ {2} c _ {1}) ^ {2} + (c _ {1} a _ {2} - c _ {2} a _ {1}) ^ {2} + (a _ {1} b _ {2} - a _ {2} b _ {1}) ^ {2}}}$.

## సాధించిన ఉదాహరణ

ఒక నిర్దిష్ట సమస్యకు అసమతల రేఖల నియమాన్ని వర్తింపజేద్దాం. $\vec {r} = \hat {i} + \hat {j} + \lambda (2 \hat {i} - \hat {j} + \hat {k})$ మరియు $\vec {r} = 2 \hat {i} + \hat {j} - \hat {k} + \mu (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$ సదిశ సమీకరణాలు ఉన్న $l_1$ మరియు $l_2$ రేఖల మధ్య అతి తక్కువ దూరాన్ని కనుగొనండి. వీటిని $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ మరియు $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$ తో పోల్చి చూస్తే, మనకు $\vec {a} _ {1} = \hat {i} + \hat {j}$, $\vec {b} _ {1} = 2 \hat {i} - \hat {j} + \hat {k}$, $\vec {a} _ {2} = 2 \hat {i} + \hat {j} - \hat {k}$ మరియు $\vec {b} _ {2} = 3 \hat {i} - 5 \hat {j} + 2 \hat {k}$ వస్తాయి. 

కాబట్టి, $\vec {a} _ {2} - \vec {a} _ {1} = \hat {i} - \hat {k}$ మరియు $\vec {b} _ {1} \times \vec {b} _ {2} = (2 \hat {i} - \hat {j} + \hat {k}) \times (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$. క్రాస్ ప్రొడక్ట్ లెక్కిస్తే $\left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 2 & - 1 & 1 \\ 3 & - 5 & 2 \end{array} \right| = 3 \hat {i} - \hat {j} - 7 \hat {k}$ వస్తుంది. కాబట్టి $\left| \vec {b} _ {1} \times \vec {b} _ {2} \right| = \sqrt {9 + 1 + 4 9} = \sqrt {5 9}$. 

అందువల్ల, ఇచ్చిన రేఖల మధ్య అతి తక్కువ దూరం $d = \left| \frac {\left(\vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\mid \vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2} \mid} \right| = \frac {| 3 - 0 + 7 |}{\sqrt {5 9}} = \frac {1 0}{\sqrt {5 9}}$.

## ముఖ్య అంశాలు

* అంతరిక్షంలో రెండు రేఖలు ఒక బిందువు వద్ద ఖండించుకుంటే, వాటి మధ్య అతి తక్కువ దూరం సున్నా.
* అంతరిక్షంలో రెండు రేఖలు సమాంతరంగా ఉంటే, వాటి మధ్య అతి తక్కువ దూరం లంబ దూరం అవుతుంది.
* అసమతల రేఖలు ఒకే తలంలో ఉండవు, అంటే అవి ఖండించుకోవు మరియు సమాంతరంగా ఉండవు.
* అసమతల రేఖలకు, అతి తక్కువ దూరం సదిశ రెండు రేఖలకు లంబంగా ఉంటుంది, మరియు దాని పరిమాణాన్ని దిశా సదిశల క్రాస్ ప్రొడక్ట్ మరియు ప్రతి రేఖపై ఉన్న ఒక బిందువును కలిపే సదిశ యొక్క డాట్ ప్రొడక్ట్ ఉపయోగించి కనుగొంటారు.
* సమాంతర రేఖలకు, దిశా సదిశ మరియు ప్రతి రేఖపై ఉన్న ఒక బిందువును కలిపే సదిశ యొక్క క్రాస్ ప్రొడక్ట్ పరిమాణాన్ని తీసుకుని, దానిని దిశా సదిశ పరిమాణంతో భాగించడం ద్వారా దూరాన్ని కనుగొంటారు.