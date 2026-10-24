---
{
  "concept": "Area of Triangle Using Determinants",
  "slug": "area-using-determinants",
  "grade": 12,
  "language": "te",
  "subject": "maths",
  "area": "Linear Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1520,
    "prompt_tokens": 1849,
    "total_tokens": 3369,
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
  "generated_at": "2026-10-19T14:23:55",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter4_015",
      "chapter": "chapter4",
      "section": "4.3 Area of a Triangle"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter2_004",
      "chapter": "chapter2",
      "section": "8.2 Area under Simple Curves"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter4_004",
      "chapter": "chapter4",
      "section": "4.2.2 Determinant of a matrix of order two"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 582,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "tags_vs_english": "15/15",
    "localisation_problems": []
  },
  "terms": [
    "determinant",
    "matrix",
    "absolute value",
    "collinear",
    "coordinates"
  ]
}
---

# డిటర్మినెంట్స్ ఉపయోగించి త్రిభుజ వైశాల్యం

ఒక త్రిభుజం యొక్క శీర్షాల (vertices) నిరూపకాలను (coordinates) ఉపయోగించి దాని వైశాల్యాన్ని లెక్కించవచ్చు. $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, మరియు $(x_{3}, y_{3})$ శీర్షాలుగా ఉన్న త్రిభుజం వైశాల్యం $\frac{1}{2}[x_{1}(y_{2}-y_{3}) + x_{2}(y_{3}-y_{1}) + x_{3}(y_{1}-y_{2})]$ అనే సమీకరణం ద్వారా ఇవ్వబడుతుంది. ఈ సమీకరణాన్ని డిటర్మినెంట్ (determinant) రూపంలో $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x _ {1} & y _ {1} & 1 \\ x _ {2} & y _ {2} & 1 \\ x _ {3} & y _ {3} & 1 \end{array} \right|$ గా రాయవచ్చు. ఈ పద్ధతి కోఆర్డినేట్ జామెట్రీలో (coordinate geometry) ఒక శక్తివంతమైన సాధనం, ఇది వైశాల్యాన్ని సంక్షిప్తంగా, క్రమపద్ధతిలో లెక్కించడానికి వీలు కల్పిస్తుంది.

## డిటర్మినెంట్ ఫార్ములా

డిటర్మినెంట్ అనేది ఒక చతురస్రాకార మాత్రిక (square matrix) నుండి లెక్కించగల ఒక ప్రత్యేక సంఖ్య. $2 \times 2$ మాత్రిక $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$ కు, డిటర్మినెంట్ $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$ గా నిర్వచించబడింది. త్రిభుజం వైశాల్యాన్ని కనుగొనడానికి, మనం $3 \times 3$ మాత్రికను ఉపయోగిస్తాము, ఇక్కడ మొదటి నిలువు వరుసలో $x$-నిరూపకాలు, రెండవ నిలువు వరుసలో $y$-నిరూపకాలు, మరియు మూడవ నిలువు వరుసలో ప్రతి శీర్షానికి స్థిర సంఖ్య $1$ ఉంటాయి.

త్రిభుజ వైశాల్యం ఫార్ములా $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$. వైశాల్యం అనేది ఒక ధనాత్మక పరిమాణం కాబట్టి అబ్సల్యూట్ వాల్యూ (absolute value) తీసుకోబడుతుంది. వైశాల్యం ఇవ్వబడితే, లెక్కింపు కోసం డిటర్మినెంట్ యొక్క ధనాత్మక మరియు రుణాత్మక విలువల రెండింటినీ మనం ఉపయోగించవచ్చు.

## డిటర్మినెంట్‌ను లెక్కించడం

వైశాల్యాన్ని లెక్కించడానికి, మనం మొదటి అడ్డు వరుస (first row) వెంబడి $3 \times 3$ డిటర్మినెంట్‌ను విస్తరిస్తాము. ఫార్ములా $\frac {1}{2} [ x_{1} (y_{2} \cdot 1 - 1 \cdot y_{3}) - y_{1} (x_{2} \cdot 1 - 1 \cdot x_{3}) + 1 (x_{2} y_{3} - y_{2} x_{3}) ]$. ఇది $\frac {1}{2} [ x_{1} (y_{2} - y_{3}) - y_{1} (x_{2} - x_{3}) + (x_{2} y_{3} - x_{3} y_{2}) ]$ గా సరళీకృతం అవుతుంది.

మూడు కొలీనియర్ (collinear) బిందువులచే ఏర్పడిన త్రిభుజం వైశాల్యం సున్నా. ఎందుకంటే ఆ బిందువులు ఒకే సరళ రేఖపై ఉంటాయి, కాబట్టి అవి సున్నా కాని వైశాల్యం గల త్రిభుజాన్ని ఏర్పరచవు.

## సాధించిన ఉదాహరణ

(3, 8), (-4, 2) మరియు (5, 1) శీర్షాలుగా ఉన్న త్రిభుజం వైశాల్యాన్ని కనుగొనండి.

పరిష్కారం:
త్రిభుజం వైశాల్యం ఈ విధంగా ఇవ్వబడింది
$$
\Delta = \frac {1}{2} \left| \begin{array}{c c c} 3 & 8 & 1 \\ - 4 & 2 & 1 \\ 5 & 1 & 1 \end{array} \right|
$$

మొదటి అడ్డు వరుస వెంబడి డిటర్మినెంట్‌ను విస్తరించడం:
$$
\begin{array}{l}
= \frac {1}{2} [ 3 (2 \cdot 1 - 1 \cdot 1) - 8 ((-4) \cdot 1 - 1 \cdot 5) + 1 ((-4) \cdot 1 - 2 \cdot 5) ] \\
= \frac {1}{2} [ 3 (2 - 1) - 8 (-4 - 5) + 1 (-4 - 10) ] \\
= \frac {1}{2} [ 3(1) - 8(-9) + 1(-14) ] \\
= \frac {1}{2} [ 3 + 72 - 14 ] \\
= \frac {1}{2} [ 61 ] \\
= \frac {61}{2}
\end{array}
$$

## ముఖ్య అంశాలు
- $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, మరియు $(x_{3}, y_{3})$ శీర్షాలుగా ఉన్న త్రిభుజం వైశాల్యం $\Delta = \frac {1}{2} \left| \begin{array}{c c c} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{array} \right|$ ద్వారా ఇవ్వబడుతుంది.
- వైశాల్యం అనేది ఒక ధనాత్మక పరిమాణం కాబట్టి అబ్సల్యూట్ వాల్యూ తీసుకోబడుతుంది.
- వైశాల్యం ఇవ్వబడితే, లెక్కింపు కోసం డిటర్మినెంట్ యొక్క ధనాత్మక మరియు రుణాత్మక విలువల రెండింటినీ ఉపయోగించండి.
- మూడు కొలీనియర్ బిందువులచే ఏర్పడిన త్రిభుజం వైశాల్యం సున్నా.
- ఫార్ములాను ఏ అడ్డు వరుస లేదా నిలువు వరుస వెంబడి అయినా విస్తరించవచ్చు.