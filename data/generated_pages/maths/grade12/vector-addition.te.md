---
{
  "concept": "Addition of Vectors",
  "slug": "vector-addition",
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
    "completion_tokens": 2085,
    "prompt_tokens": 2061,
    "total_tokens": 4146,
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
  "generated_at": "2026-10-19T14:29:11",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_009",
      "chapter": "chapter4",
      "section": "10.4 Addition of Vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter3_022",
      "chapter": "chapter3",
      "section": "3.4.3 Properties of matrix addition"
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
    "words": 887,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "19/19",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 5/12 declared terms are not bracketed with their English word (['vector', 'displacement', 'triangle law', 'parallelogram law'])"
    ]
  },
  "terms": [
    "vector",
    "displacement",
    "magnitude",
    "direction",
    "triangle law",
    "parallelogram law",
    "resultant",
    "commutative property",
    "associative property",
    "additive identity",
    "additive inverse",
    "zero vector"
  ]
}
---

# సదిశల కూడిక

సదిశలు (Vectors) పరిమాణం (magnitude) మరియు దిశ (direction) రెండూ కలిగిన రాశులను వివరించే గణిత వస్తువులు. ఈ రాశులను ఎలా కలపాలో అర్థం చేసుకోవడం చాలా ప్రాథమికం. ఒక అమ్మాయి బిందువు A నుండి బిందువు B కి, ఆపై బిందువు B నుండి బిందువు C కి కదులుతున్నప్పుడు, ఆ అమ్మాయి బిందువు A నుండి బిందువు C కి చేసిన నికర స్థానభ్రంశం (net displacement) సదిశ $\overrightarrow{AC}$ ద్వారా సూచించబడుతుంది, దీనిని $\overrightarrow {\mathrm{AC}} = \overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}}$ గా వ్యక్తపరుస్తారు. స్థానభ్రంశాలను కలపడం అనే ఈ భావన సదిశ కూడికకు పునాది. నదిలో పడవ యొక్క ఫలిత వేగాన్ని (resultant velocity) నిర్ణయించడం వంటి భౌతిక శాస్త్రంలోని సమస్యలను పరిష్కరించడానికి ఇది చాలా కీలకం.

## సదిశ కూడిక యొక్క త్రిభుజ నియమం (Triangle Law of Vector Addition)

మన వద్ద $\vec{a}$ మరియు $\vec{b}$ అనే రెండు సదిశలు ఉంటే, ఒకదాని ప్రారంభ బిందువు మరొకదాని ముగింపు బిందువుతో కలిసేలా వాటిని ఉంచుతాము అని సదిశ కూడిక యొక్క త్రిభుజ నియమం చెబుతుంది. ఉదాహరణకు, ABC అనే త్రిభుజంలో, $\overrightarrow {\mathrm{AB}} = \vec{a}$ మరియు $\overrightarrow {\mathrm{BC}} = \vec{b}$ అయితే, $\vec{a} + \vec{b}$ మొత్తం మూడవ భుజం AC ద్వారా సూచించబడుతుంది. ఇది మనకు $\overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}} = \overrightarrow {\mathrm{AC}}$ అనే సమీకరణాన్ని ఇస్తుంది. 

వరుసగా జరిగే స్థానభ్రంశాలను లెక్కించేటప్పుడు ఈ నియమం ప్రత్యేకంగా ఉపయోగపడుతుంది. ఉదాహరణకు, మీరు 5 కి.మీ తూర్పుకు, ఆపై 3 కి.మీ ఉత్తరానికి నడిస్తే, మొత్తం స్థానభ్రంశం కేవలం 8 కి.మీ కాదు, అది ఈశాన్యం వైపు చూపే ఒక సదిశ. ఈ ఫలిత సదిశ (resultant vector) యొక్క పరిమాణం మరియు దిశను త్రిభుజ నియమాన్ని ఉపయోగించి లెక్కించవచ్చు, అయితే ఖచ్చితమైన సంఖ్యా విలువలు సదిశల మధ్య ఉన్న నిర్దిష్ట కోణాలపై ఆధారపడి ఉంటాయి.

## సదిశ కూడిక యొక్క సమాంతర చతుర్భుజ నియమం (Parallelogram Law of Vector Addition)

సదిశ కూడిక యొక్క సమాంతర చతుర్భుజ నియమం రెండు సదిశల మొత్తాన్ని కనుగొనడానికి మరొక మార్గాన్ని అందిస్తుంది. రెండు సదిశలు $\vec{a}$ మరియు $\vec{b}$ లను పరిమాణం మరియు దిశలో సమాంతర చతుర్భుజం యొక్క రెండు పక్క భుజాల ద్వారా సూచిస్తే, వాటి మొత్తం $\vec{a} + \vec{b}$ వాటి ఉమ్మడి బిందువు గుండా వెళ్లే సమాంతర చతుర్భుజం యొక్క కర్ణం (diagonal) ద్వారా పరిమాణం మరియు దిశలో సూచించబడుతుంది. 

ఈ నియమం నిజ జీవిత పరిస్థితులలో ప్రత్యేకంగా సహాయపడుతుంది. నదిలో ఒక పడవ ప్రవాహానికి లంబంగా ఒక ఒడ్డు నుండి మరొక ఒడ్డుకు వెళ్లడాన్ని ఊహించుకోండి. పడవపై రెండు వేగ సదిశలు (velocity vectors) పనిచేస్తాయి: దాని ఇంజిన్ ద్వారా వచ్చే వేగం మరియు నది నీటి వేగం. ఈ రెండు సదిశల ఏకకాల ప్రభావం కింద పడవ వేరే వేగంతో ప్రయాణిస్తుంది. ఈ ప్రభావవంతమైన వేగం మరియు దిశను నిర్ణయించడంలో సమాంతర చతుర్భుజ నియమం సహాయపడుతుంది, దీనిని ఫలిత వేగం (resultant velocity) అని పిలుస్తారు. 

## సదిశ కూడిక యొక్క ధర్మాలు (Properties of Vector Addition)

సదిశ కూడిక నిర్దిష్ట గణిత నియమాలను అనుసరిస్తుంది, వీటిని ధర్మాలు (properties) అంటారు, ఇవి లెక్కలను ఊహించదగినవిగా మరియు స్థిరంగా ఉంచుతాయి.

### వినిమయ ధర్మం (Commutative Property)

సదిశ కూడిక యొక్క వినిమయ ధర్మం ప్రకారం, ఏవైనా రెండు సదిశలు $\vec{a}$ మరియు $\vec{b}$ లకు, కూడిక క్రమం ముఖ్యం కాదు: $\vec {a} + \vec {b} = \vec {b} + \vec {a}$. దీని అర్థం మీరు సదిశ $\vec{a}$ ని, ఆపై సదిశ $\vec{b}$ ని కలిపితే, $\vec{b}$ ని ముందుగా, ఆపై $\vec{a}$ ని కలపడం ద్వారా వచ్చే ఫలితమే వస్తుంది. 

### సహచర ధర్మం (Associative Property)

మూడు లేదా అంతకంటే ఎక్కువ సదిశలను కలిపేటప్పుడు సదిశలను ఏ క్రమంలోనైనా సమూహపరచడానికి సహచర ధర్మం అనుమతిస్తుంది. ఏవైనా మూడు సదిశలు $a, b$ మరియు $c$ లకు, $(\vec {a} + \vec {b}) + \vec {c} = \vec {a} + (\vec {b} + \vec {c})$ అనే సమీకరణం వర్తిస్తుంది. ఈ ధర్మం ఉపయోగకరంగా ఉంటుంది ఎందుకంటే ఇది మూడు సదిశలు $\vec{a}, \vec{b}, \vec{c}$ ల మొత్తాన్ని బ్రాకెట్లను ఉపయోగించకుండా $\vec{a} + \vec{b} + \vec{c}$ గా రాయడానికి వీలు కల్పిస్తుంది.

### సంకలన తటస్థ మూలకం (Additive Identity)

ప్రతి సదిశ‌కు ఒక సంకలన తటస్థ మూలకం (additive identity) ఉంటుంది, అదే శూన్య సదిశ (zero vector), దీనిని $\vec{0}$ తో సూచిస్తారు. ఏదైనా సదిశ $a$ కి, శూన్య సదిశ‌ను కలపడం వల్ల అసలు సదిశ మారదు: $\vec {a} + \vec {0} = \vec {0} + \vec {a} = \vec {a}$. శూన్య సదిశ సున్నా పరిమాణం మరియు నిర్దిష్ట దిశ లేని స్థానభ్రంశాన్ని సూచిస్తుంది.

### సంకలన విలోమం (Additive Inverse)

సదిశ యొక్క సంకలన విలోమం (additive inverse) అంటే అసలు సదిశ‌కు కలిపినప్పుడు, శూన్య సదిశ వచ్చేలా చేసే సదిశ. ఏదైనా సదిశ $\vec{a}$ కి, దాని సంకలన విలోమం $-\vec{a}$. ఈ భావన మాత్రిక కూడిక (matrix addition) లోని సంకలన విలోమానికి సమానంగా ఉంటుంది, ఇక్కడ $-\mathrm{A}$ అనేది $\mathrm{A} + (-\mathrm{A}) = \mathrm{O}$ అయ్యేలా మాత్రిక $\mathrm{A}$ యొక్క నెగటివ్ అవుతుంది.

## సాధించిన ఉదాహరణ (Worked Example)

సదిశ కూడిక యొక్క త్రిభుజ నియమాన్ని ఒక ఆచరణాత్మక పరిస్థితికి వర్తింపజేద్దాం. ఒక అమ్మాయి బిందువు A నుండి బిందువు B కి, ఆపై బిందువు B నుండి బిందువు C కి కదులుతుందనుకుందాం. A నుండి B కి ఉన్న స్థానభ్రంశం సదిశ $\overrightarrow{\mathrm{AB}}$ ద్వారా సూచించబడితే మరియు B నుండి C కి ఉన్న స్థానభ్రంశం సదిశ $\overrightarrow{\mathrm{BC}}$ ద్వారా సూచించబడితే, A నుండి C కి నికర స్థానభ్రంశం $\overrightarrow{\mathrm{AC}}$ అవుతుంది. 

త్రిభుజ నియమాన్ని ఉపయోగించి, మనం దీనిని $\overrightarrow {\mathrm{AC}} = \overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}}$ గా వ్యక్తపరచవచ్చు. $\overrightarrow{\mathrm{AB}}$ మరియు $\overrightarrow{\mathrm{BC}}$ ల పరిమాణాలు మరియు దిశలు మనకు తెలిస్తే, మనం $\overrightarrow{\mathrm{AC}}$ యొక్క పరిమాణం మరియు దిశను నిర్ణయించవచ్చు. ఇది త్రిభుజ నియమం యొక్క ప్రత్యక్ష అనువర్తనం, ఇక్కడ రెండు సదిశల మొత్తం త్రిభుజాన్ని పూర్తి చేసే మూడవ సదిశ‌గా మారుతుంది.

## ముఖ్య అంశాలు (Key points)

*   ఒక సదిశ $\overrightarrow{AB}$ బిందువు A నుండి బిందువు B కి ఉన్న స్థానభ్రంశాన్ని సూచిస్తుంది, మరియు కూడిక సమయంలో దాని పరిమాణం మరియు దిశ మారవు.
*   సదిశ కూడిక యొక్క త్రిభుజ నియమం ప్రకారం, ఒక సదిశ యొక్క ప్రారంభ బిందువు మరొకదాని ముగింపు బిందువుతో కలిస్తే, మొదటి దాని ప్రారంభ బిందువును రెండవ దాని ముగింపు బిందువుతో కలిపే సదిశ వాటి మొత్తం అవుతుంది.
*   సదిశ కూడిక యొక్క సమాంతర చతుర్భుజ నియమం ప్రకారం, రెండు సదిశల మొత్తం ఆ రెండు సదిశల ద్వారా ఏర్పడిన సమాంతర చతుర్భుజం యొక్క కర్ణం ద్వారా సూచించబడుతుంది.
*   సదిశ కూడిక వినిమయ ధర్మాన్ని (commutative) పాటిస్తుంది, అంటే $\vec {a} + \vec {b} = \vec {b} + \vec {a}$.
*   సదిశ కూడిక సహచర ధర్మాన్ని (associative) పాటిస్తుంది, అంటే $(\vec {a} + \vec {b}) + \vec {c} = \vec {a} + (\vec {b} + \vec {c})$.
*   శూన్య సదిశ $\vec{0}$ అనేది సంకలన తటస్థ మూలకం (additive identity), కాబట్టి $\vec {a} + \vec {0} = \vec {a}$.
*   సదిశ $\vec{a}$ యొక్క సంకలన విలోమం (additive inverse) $-\vec{a}$, కాబట్టి $\vec{a} + (-\vec{a}) = \vec{0}$.