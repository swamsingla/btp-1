---
{
  "concept": "Binomial Theorem",
  "slug": "binomial-theorem",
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
    "completion_tokens": 1953,
    "prompt_tokens": 2257,
    "total_tokens": 4210,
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
  "generated_at": "2026-10-18T19:21:11",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter7_011",
      "chapter": "chapter7",
      "section": "7.2.1 Binomial theorem for any positive integer $n$,"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter7_001",
      "chapter": "chapter7",
      "section": "7.1 Introduction"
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
    "words": 848,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "17/17",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 3/5 declared terms are not bracketed with their English word (['binomial theorem', 'binomial expansion', 'mathematical induction'])"
    ]
  },
  "terms": [
    "binomial theorem",
    "binomial coefficients",
    "binomial expansion",
    "mathematical induction",
    "positive integer"
  ]
}
---

# ద్విపద సిద్ధాంతం (Binomial Theorem)

ద్విపద సిద్ధాంతం (Binomial Theorem) అనేది బీజగణితంలో ఒక శక్తివంతమైన సాధనం, ఇది $(a + b)^n$ రూపంలో ఉన్న సమీకరణాలను పదేపదే గుణించకుండానే విస్తరించడానికి (expand) అనుమతిస్తుంది. గత తరగతులలో, మీరు ద్విపదల (binomials) వర్గాలు లేదా ఘనాలను విస్తరించి ఉండవచ్చు, కానీ ఘాతం (power) $n$ పెరిగేకొద్దీ, పదేపదే గుణించడం విసుగు తెప్పిస్తుంది మరియు తప్పులు జరిగే అవకాశం ఉంది. ఈ సిద్ధాంతం ఏదైనా ధన పూర్ణాంకం (positive integer) $n$ కు విస్తరించిన రూపాన్ని కనుగొనడానికి ప్రత్యక్ష సూత్రాన్ని అందిస్తుంది.

## విస్తరణ సూత్రం

ఏదైనా ధన పూర్ణాంకం $n$ కు, $(a + b)^n$ యొక్క విస్తరణ ద్విపద గుణకాలు (binomial coefficients) తో కూడిన పదాల మొత్తంగా ఇవ్వబడుతుందని ద్విపద సిద్ధాంతం చెబుతుంది. సాధారణ విస్తరణ:
$$
(a + b) ^ {n} = {}^{n}\mathrm{C} _ {0} a ^ {n} + {}^{n}\mathrm{C} _ {1} a ^ {n - 1} b + {}^{n}\mathrm{C} _ {2} a ^ {n - 2} b ^ {2} + \dots + {}^{n}\mathrm{C} _ {n - 1} a b ^ {n - 1} + {}^{n}\mathrm{C} _ {n} b ^ {n}
$$

ఇక్కడ, $^{n}C_{r}$ ద్విపద గుణకాలను సూచిస్తుంది, ఇవి సంచయాలు (combinations) ఉపయోగించి లెక్కించబడతాయి. ఈ సిద్ధాంతాన్ని సంకలన సంకేతం (summation notation) ఉపయోగించి $\sum_{k=0}^{n} {}^{n}\mathrm{C} _ {k} a ^ {n - k} b ^ {k}$ గా కూడా రాయవచ్చు.

## విస్తరణలో నమూనాలు

$(a + b)^n$ ను విస్తరించేటప్పుడు, పదాలను త్వరగా గుర్తించడంలో సహాయపడే అనేక నమూనాలు (patterns) కనిపిస్తాయి. విస్తరణలోని మొత్తం పదాల సంఖ్య $(n + 1)$, ఇది ఘాతం $n$ కంటే ఒకటి ఎక్కువ. 

వరుస పదాలలో, $a$ యొక్క ఘాతాంకం (exponent) 1 తగ్గుతుంది, మొదటి పదంలో $n$ నుండి చివరి పదంలో $0$ వరకు. అదే సమయంలో, $b$ యొక్క ఘాతాంకం 1 పెరుగుతుంది, మొదటి పదంలో $0$ నుండి చివరి పదంలో $n$ వరకు. 

ఒక ముఖ్యమైన పరిశీలన ఏమిటంటే, విస్తరణలోని ప్రతి పదంలో, $a$ మరియు $b$ యొక్క ఘాతాంకాల మొత్తం ఎల్లప్పుడూ $n$ కు సమానంగా ఉంటుంది. ఉదాహరణకు, మొదటి పదంలో, $n + 0 = n$; రెండవ పదంలో, $(n - 1) + 1 = n$; మరియు చివరి పదంలో, $0 + n = n$.

## ప్రత్యేక సందర్భాలు

$a$ మరియు $b$ లకు నిర్దిష్ట విలువలను ప్రతిక్షేపించడం ద్వారా వివిధ రకాల ద్విపదాలకు ద్విపద సిద్ధాంతాన్ని అన్వయించవచ్చు.

### సందర్భం 1: $(x - y)^n$
$a = x$ మరియు $b = -y$ తీసుకోవడం ద్వారా, మనం పొందుతాము:
$$
(x - y) ^ {n} = {}^{n}\mathrm{C} _ {0} x ^ {n} - {}^{n}\mathrm{C} _ {1} x ^ {n - 1} y + {}^{n}\mathrm{C} _ {2} x ^ {n - 2} y ^ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n} y ^ {n}
$$

### సందర్భం 2: $(1 + x)^n$
$a = 1$ మరియు $b = x$ తీసుకోవడం ద్వారా, విస్తరణ ఇలా మారుతుంది:
$$
(1 + x) ^ {n} = {}^{n}\mathrm{C} _ {0} + {}^{n}\mathrm{C} _ {1} x + {}^{n}\mathrm{C} _ {2} x ^ {2} + \dots + {}^{n}\mathrm{C} _ {n} x ^ {n}
$$

ముఖ్యంగా, మనం $x = 1$ ప్రతిక్షేపిస్తే, మనకు అన్ని ద్విపద గుణకాలు మొత్తం లభిస్తుంది:
$$
2 ^ {n} = {}^{n}\mathrm{C} _ {0} + {}^{n}\mathrm{C} _ {1} + {}^{n}\mathrm{C} _ {2} + \dots + {}^{n}\mathrm{C} _ {n}
$$

### సందర్భం 3: $(1 - x)^n$
$a = 1$ మరియు $b = -x$ తీసుకోవడం ద్వారా, మనం పొందుతాము:
$$
(1 - x) ^ {n} = {}^{n}\mathrm{C} _ {0} - {}^{n}\mathrm{C} _ {1} x + {}^{n}\mathrm{C} _ {2} x ^ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n} x ^ {n}
$$

$x = 1$ మరియు $n \geq 1$ కు, ఇది ఇలా సరళీకృతం అవుతుంది:
$$
0 = {}^{n}\mathrm{C} _ {0} - {}^{n}\mathrm{C} _ {1} + {}^{n}\mathrm{C} _ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n}
$$

## సాధించిన ఉదాహరణ

ద్విపద సిద్ధాంతం ఉపయోగించి $(x + 2)^6$ ను విస్తరిద్దాం.

విస్తరణ:
$$
\begin{array}{r l}
(x + 2)^6 & = {}^{6}\mathrm{C} _ {0} x ^ {6} + {}^{6}\mathrm{C} _ {1} x ^ {5} \cdot 2 + {}^{6}\mathrm{C} _ {2} x ^ {4} \cdot 2 ^ {2} + {}^{6}\mathrm{C} _ {3} x ^ {3} \cdot 2 ^ {3} + {}^{6}\mathrm{C} _ {4} x ^ {2} \cdot 2 ^ {4} + {}^{6}\mathrm{C} _ {5} x \cdot 2 ^ {5} + {}^{6}\mathrm{C} _ {6} \cdot 2 ^ {6} \\
& = x ^ {6} + 12 x ^ {5} + 60 x ^ {4} + 160 x ^ {3} + 240 x ^ {2} + 192 x + 64
\end{array}
$$

అందువల్ల, $(x + 2)^6 = x^6 + 12x^5 + 60x^4 + 160x^3 + 240x^2 + 192x + 64$.

గుణకాలు ${}^{6}\mathrm{C}_{0} = 1$, ${}^{6}\mathrm{C}_{1} = 6$, ${}^{6}\mathrm{C}_{2} = 15$, ${}^{6}\mathrm{C}_{3} = 20$, ${}^{6}\mathrm{C}_{4} = 15$, ${}^{6}\mathrm{C}_{5} = 6$, ${}^{6}\mathrm{C}_{6} = 1$ లను $2$ యొక్క సంబంధిత ఘాతంతో గుణిస్తే వస్తాయి. ఉదాహరణకు $x^3$ యొక్క గుణకం ${}^{6}\mathrm{C}_{3} \times 2^3 = 20 \times 8 = 160$. పరీక్షగా, $x = 1$ ఉంచితే $3^6 = 729$ వస్తుంది, మరియు గుణకాల మొత్తం $1 + 12 + 60 + 160 + 240 + 192 + 64 = 729$.

## ముఖ్య అంశాలు

*   ద్విపద సిద్ధాంతం $(a + b)^n$ ను $(n + 1)$ పదాలుగా విస్తరిస్తుంది, ఇక్కడ ప్రతి పదంలో $a$ మరియు $b$ యొక్క ఘాతాంకాల మొత్తం $n$ కు సమానం.
*   గుణకాలు $^{n}C_{r}$ ద్విపద గుణకాలు గా పిలువబడతాయి.
*   $a$ మరియు $b$ లకు తగిన విలువలను ప్రతిక్షేపించడం ద్వారా ఈ సిద్ధాంతాన్ని $(x - y)^n$, $(1 + x)^n$, మరియు $(1 - x)^n$ కు అన్వయించవచ్చు.
*   $(1 + x)^n$ కు, $x = 1$ ప్రతిక్షేపించడం ద్వారా ద్విపద గుణకాలు మొత్తం $2^n$ వస్తుంది.
*   $(1 - x)^n$ కు, $x = 1$ ప్రతిక్షేపించడం ద్వారా ద్విపద గుణకాలు యొక్క ప్రత్యామ్నాయ మొత్తం $0$ కు సమానం వస్తుంది.