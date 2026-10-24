---
{
  "concept": "Theorem of Total Probability",
  "slug": "total-probability-theorem",
  "grade": 12,
  "language": "te",
  "subject": "maths",
  "area": "Probability",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1756,
    "prompt_tokens": 2046,
    "total_tokens": 3802,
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
  "generated_at": "2026-10-19T14:26:51",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_030",
      "chapter": "chapter7",
      "section": "13.5.2 Theorem of total probability"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 702,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": []
  },
  "terms": [
    "theorem of total probability",
    "partition",
    "sample space",
    "mutually exclusive",
    "exhaustive",
    "conditional probability",
    "multiplication rule"
  ]
}
---

# మొత్తం సంభావ్యత సిద్ధాంతం (Theorem of Total Probability)

గుణకార నియమాన్ని ఉపయోగించి రెండు సంఘటనలు కలిసి జరిగే సంభావ్యతను లెక్కించవచ్చు. కానీ ఒక సంఘటన అనేక విభిన్న మార్గాల్లో జరగగలిగితే, మరియు మీరు మొత్తం సంభావ్యతను కనుగొనాలనుకుంటే ఏమి చేయాలి? మొత్తం సంభావ్యత సిద్ధాంతం (Theorem of Total Probability) సరిగ్గా ఇదే చేయడానికి మీకు ఒక క్రమబద్ధమైన మార్గాన్ని ఇస్తుంది. ఇది ఒక సంక్లిష్టమైన సంభావ్యతను సరళమైన, షరతులతో కూడిన సంభావ్యతల మొత్తంగా విభజించడానికి మిమ్మల్ని అనుమతించే ఒక శక్తివంతమైన సాధనం.

## నియమం (The Rule)

ఒక ప్రయోగం యొక్క సాధ్యమయ్యే అన్ని ఫలితాల సమితి అయిన $S$ అనే నమూనా స్థలం (sample space) మీ వద్ద ఉందని ఊహించుకోండి. ఇప్పుడు, మీరు ఈ నమూనా స్థలాన్ని $n$ చిన్న సంఘటనలుగా, $E_1, E_2, \dots, E_n$ గా విభజించారని అనుకుందాం. ఈ చిన్న సంఘటనలు ఒక విభజన (partition) ను ఏర్పరచాలి. దీని అర్థం నమూనా స్థలంలోని ప్రతి ఫలితం ఈ సంఘటనలలో కచ్చితంగా ఒకదానికి చెందుతుంది, మరియు ఏ సంఘటనలు ఒకదానితో ఒకటి అతివ్యాప్తి (overlap) చెందవు. గణిత పరిభాషలో, నమూనా స్థలం $S$ అనేది ఈ అన్ని సంఘటనల సమ్మేళనం (union), మరియు ఏవైనా రెండు విభిన్న సంఘటనల ఖండన (intersection) శూన్య సమితి (empty set): $\mathrm{S} = \mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}$ మరియు $\mathrm{E} _ {i} \cap \mathrm{E} _ {j} = \phi , i \neq j$.

$S$ తో సంబంధం ఉన్న ఏదైనా ఇతర సంఘటన $A$ అనుకుందాం. $A$ యొక్క సంభావ్యత అనేది ప్రతి విభజనలో $A$ జరిగే సంభావ్యతల మొత్తం అని, ఆ విభజన సంభవించే సంభావ్యతతో గుణించబడుతుందని ఈ సిద్ధాంతం చెబుతుంది. సూత్రం:

$$
\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}
$$

దీనిని $\mathrm{P(A)} = \mathrm {P(E_ {1}) P(A| E _ {1}) + P(E_ {2}) P(A| E_ {2}) + ...+ P(E_ {n}) P(A| E_ {n})}$ గా కూడా వ్రాయవచ్చు.

## ఇది ఎలా పనిచేస్తుంది

ఇది ఎందుకు సమంజసమో చూడటానికి, $A$ సంఘటనను పరిగణించండి. $A$ అనేది నమూనా స్థలం $S$ లో భాగం కాబట్టి, మనం $A$ ని $A \cap S$ గా వ్రాయవచ్చు. $E_1, E_2, \dots, E_n$ సంఘటనలు నమూనా స్థలాన్ని విభజించినందున, మనం $S$ స్థానంలో వాటి సమ్మేళనాన్ని ప్రతిక్షేపించవచ్చు:

$$
\mathrm{A} = \mathrm{A} \cap (\mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}) = (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n})
$$

$E_i$ సంఘటనలు వియుక్తంగా (disjoint) ఉన్నందున, $i \neq j$ కి $A \cap E_i$ మరియు $A \cap E_j$ ఉపసమితులు కూడా వియుక్తంగా ఉంటాయి. దీని అర్థం ఈ చిన్న ఖండనల సంభావ్యతలను కలపడం ద్వారా మనం $A$ యొక్క మొత్తం సంభావ్యతను కనుగొనవచ్చు:

$$
\mathrm{P(A)} = \mathrm{P} \left[ (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n}) \right] = \sum_ {j = 1} ^ {n} \mathrm {P(A \cap E_ {j})}
$$

చివరగా, సంభావ్యత యొక్క గుణకార నియమాన్ని ఉపయోగించి, $\mathrm{P} (\mathrm{E} _ {i}) \neq 0$ అయితే, $\mathrm{P} (\mathrm{A} \cap \mathrm{E} _ {i}) = \mathrm{P} (\mathrm{E} _ {i}) \mathrm{P} (\mathrm{A} | \mathrm{E} _ {i})$ అని మనకు తెలుసు. దీనిని తిరిగి మన మొత్తంలో ప్రతిక్షేపించడం మొత్తం సంభావ్యత సిద్ధాంతానికి తుది సూత్రాన్ని ఇస్తుంది.

## సాధించిన ఉదాహరణ (Worked example)

ఒక వ్యక్తి నిర్మాణ పనిని చేపట్టిన పరిస్థితిని పరిగణించండి. సమ్మె జరిగే సంభావ్యత $0.65$. సమ్మె లేకపోతే, నిర్మాణ పని సమయానికి పూర్తయ్యే సంభావ్యత $0.80$. అయితే, సమ్మె ఉంటే, పని సమయానికి పూర్తయ్యే సంభావ్యత $0.32$ కి పడిపోతుంది.

నిర్మాణ పని సమయానికి పూర్తయ్యే సంఘటన $A$ అనుకుందాం, మరియు సమ్మె జరిగే సంఘటన $B$ అనుకుందాం. మనం $\mathrm{P(A)}$ ని కనుగొనాలి.

మొదట, మనకు $B$ యొక్క పరిపూరకం (complement) యొక్క సంభావ్యత అవసరం, ఇది సమ్మె లేకపోవడం యొక్క సంభావ్యత:
$$
\mathrm{P}(B^{\prime}) = 1 - \mathrm{P}(B) = 1-0.65 = 0.35
$$

$B$ మరియు $B^{\prime}$ నమూనా స్థలం యొక్క విభజనను ఏర్పరుస్తాయి కాబట్టి, మనం మొత్తం సంభావ్యత సిద్ధాంతాన్ని వర్తింపజేయవచ్చు:
$$
\begin{array}{r l} \mathrm{P(A)} & = \mathrm{P(B)} \mathrm {P(A|B) + P(B^ {\prime}) P(A| B ^ {\prime})} \\ & = 0. 6 5 \times 0. 3 2 + 0. 3 5 \times 0. 8 \\ & = 0. 2 0 8 + 0. 2 8 = 0. 4 8 8 \end{array}
$$

కాబట్టి, నిర్మాణ పని సమయానికి పూర్తయ్యే సంభావ్యత $0.488$.

## ముఖ్య అంశాలు (Key points)

- $E_1, E_2, \dots, E_n$ సంఘటనలు నమూనా స్థలం యొక్క విభజనను ఏర్పరచినప్పుడు మాత్రమే మొత్తం సంభావ్యత సిద్ధాంతం వర్తిస్తుంది, అంటే అవి పరస్పర విరుద్ధమైనవి (mutually exclusive) మరియు సమగ్రమైనవి (exhaustive).
- సూత్రం $\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}$.
- సూత్రం చెల్లుబాటు కావడానికి ప్రతి సంఘటన $E_j$ సంభవించే సంభావ్యత సున్నా కాకుండా ఉండాలి.
- బేయస్ సిద్ధాంతాన్ని (Bayes' theorem) ఉత్పాదించడానికి ఈ సిద్ధాంతం తరచుగా ఒక మెట్టుగా ఉపయోగించబడుతుంది, ఇది మరింత ఆధారాలు అందుబాటులోకి వచ్చినప్పుడు పరికల్పన యొక్క సంభావ్యతను నవీకరించడానికి మిమ్మల్ని అనుమతిస్తుంది.
- ఆచరణాత్మక సమస్యలలో, సూత్రాన్ని వర్తింపజేయడానికి ముందు సరైన విభజనను గుర్తించడం అత్యంత కీలకమైన దశ.