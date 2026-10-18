---
{
  "concept": "Simple Harmonic Motion",
  "slug": "simple-harmonic-motion",
  "grade": 11,
  "language": "te",
  "subject": "physics",
  "area": "Oscillations",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2398,
    "prompt_tokens": 2554,
    "total_tokens": 4952,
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
  "generated_at": "2026-10-19T02:08:29",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter6_015",
      "chapter": "chapter6",
      "section": "13.4 SIMPLE HARMONIC MOTION AND UNIFORM CIRCULAR MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter6_018",
      "chapter": "chapter6",
      "section": "13.5 VELOCITY AND ACCELERATION IN SIMPLE HARMONIC MOTION"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter6_010",
      "chapter": "chapter6",
      "section": "13.3 SIMPLE HARMONIC MOTION"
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
    "words": 1062,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "4/4",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'key points' should read 'ముఖ్య అంశాలు' but that does not appear on the page",
      "glossary: 'worked example' should read 'సాధించిన ఉదాహరణ' but that does not appear on the page",
      "brackets: 9/11 declared terms are not bracketed with their English word (['simple harmonic motion', 'amplitude', 'phase constant', 'reference particle'])"
    ]
  },
  "terms": [
    "simple harmonic motion",
    "amplitude",
    "angular frequency",
    "phase constant",
    "reference particle",
    "reference circle",
    "displacement",
    "velocity",
    "acceleration",
    "period",
    "uniform circular motion"
  ]
}
---

# సరళ హార్మోనిక్ చలనం (Simple Harmonic Motion)

సరళ హార్మోనిక్ చలనం (simple harmonic motion, SHM) అనేది ఒక ప్రత్యేక రకమైన ఆవర్తన డోలనం (periodic oscillation). ఇందులో పునరుద్ధరణ బలం (restoring force) సమతాస్థితి స్థానం (equilibrium position) నుండి స్థానభ్రంశానికి (displacement) నేరుగా అనులోమానుపాతంలో ఉంటుంది. ఈ చలనం భౌతిక శాస్త్రంలో ప్రాథమికమైనది; స్ప్రింగ్‌కు కట్టిన ద్రవ్యరాశి నుండి స్ఫటిక జాలకంలో (crystal lattice) అణువుల కంపనం వరకు ఎన్నింటినో ఇది వివరిస్తుంది. SHM ప్రధాన లక్షణం ఏమిటంటే, డోలనం చేసే కణం యొక్క స్థానభ్రంశం సమయంతో పాటు సైన్ లేదా కొసైన్ వక్రం (sinusoidal) ప్రకారం మారుతుంది. అందువల్ల ఈ చలనాన్ని ముందుగా చెప్పగలం, గణితపరంగా విశ్లేషించడమూ సులభం.

## సరళ హార్మోనిక్ చలనం నిర్వచనం

SHM ను అర్థం చేసుకోవడానికి, x-అక్షం మూలబిందువుకు (origin) రెండు వైపులా $+A$ మరియు $-A$ హద్దుల మధ్య ముందుకు వెనుకకు డోలనం చేసే ఒక కణాన్ని పరిగణించండి. మూలబిందువు నుండి కణం స్థానభ్రంశం $x$ సమయంతో ఈ విధంగా మారితే, ఆ డోలన చలనాన్ని సరళ హార్మోనిక్ చలనం అంటారు:

$$ x (t) = A \cos (\omega t + \phi) $$

ఇక్కడ $A$, $\omega$ మరియు $\phi$ స్థిరాంకాలు.

SHM అంటే ఏదో ఒక ఆవర్తన చలనం కాదు; స్థానభ్రంశం సమయానికి సైన్ లేదా కొసైన్ ప్రమేయంగా ఉండే చలనం మాత్రమే. ఇచ్చిన SHM ను వర్ణించే $A$, $\omega$, $\phi$ లకు ప్రామాణిక పేర్లు ఉన్నాయి. $A$ ను కంపన పరిమితి (amplitude) అంటారు; ఇది కణం గరిష్ట స్థానభ్రంశం యొక్క పరిమాణం. కోణీయ పౌనఃపున్యం (angular frequency) $\omega$ కు, చలనం యొక్క ఆవర్తన కాలం (period) $T$ కు ఈ సంబంధం ఉంది:

$$ \omega = 2 \pi / T $$

$\omega$ యొక్క SI ప్రమాణం రేడియన్/సెకను. డోలనాల పౌనఃపున్యం (frequency) $1/T$ కాబట్టి, $\omega$ అనేది పౌనఃపున్యం కంటే $2\pi$ రెట్లు ఎక్కువ. చలనం యొక్క దశ (phase) అనేది సమయంపై ఆధారపడే రాశి $(\omega t + \phi)$. $t = 0$ వద్ద దశ విలువ $\phi$; దీనిని దశా స్థిరాంకం (phase constant, లేదా phase angle) అంటారు. కంపన పరిమితి తెలిస్తే, $t = 0$ వద్ద స్థానభ్రంశం నుండి $\phi$ ను నిర్ణయించవచ్చు.

## ఏకరీతి వృత్తాకార చలనం యొక్క లంబ ప్రక్షేపంగా SHM

SHM ను చిత్రించుకోవడానికి, అర్థం చేసుకోవడానికి ఒక శక్తివంతమైన మార్గం ఏకరీతి వృత్తాకార చలనం (uniform circular motion) యొక్క ప్రక్షేపాన్ని (projection) పరిగణించడం. ఒక కణం $P$ కోణీయ వేగం $\omega$ తో, $A$ వ్యాసార్థం గల వృత్తంపై ఏకరీతిగా కదులుతోందనుకుందాం. భ్రమణం అపసవ్య దిశలో (anticlockwise) ఉంటుంది. $t = 0$ వద్ద కణం యొక్క స్థాన సదిశ (position vector) $\overline{OP}$ x-అక్షం ధన దిశతో $\phi$ కోణం చేస్తుంది. $t$ సమయంలో అది అదనంగా $\omega t$ కోణం తిరుగుతుంది, కాబట్టి దాని స్థాన సదిశ ధన x-అక్షంతో $\omega t + \phi$ కోణం చేస్తుంది. ఇప్పుడు స్థాన సదిశ $\overline{OP}$ ను x-అక్షంపై ప్రక్షేపిస్తే $OP'$ వస్తుంది. కణం $P$ వృత్తంపై కదులుతున్నప్పుడు, x-అక్షంపై $P'$ స్థానం:

$$ x (t) = A \cos (\omega t + \phi) $$

ఇదే SHM ను నిర్వచించే సమీకరణం. అంటే $P$ వృత్తంపై ఏకరీతిగా కదులుతుంటే, వృత్తం వ్యాసంపై దాని ప్రక్షేపం $P'$ SHM చేస్తుందని దీని అర్థం. కణం $P$ ను, అది కదిలే వృత్తాన్ని వరుసగా నిర్దేశ కణం (reference particle), నిర్దేశ వృత్తం (reference circle) అంటారు. $P$ చలనాన్ని ఏ వ్యాసంపైనైనా, ఉదాహరణకు y-అక్షంపై, ప్రక్షేపించవచ్చు. అప్పుడు y-అక్షంపై $P'$ స్థానభ్రంశం $y(t)$:

$$ y = A \sin (\omega t + \phi) $$

ఇది కూడా అదే కంపన పరిమితి గల SHM; x-అక్షంపై ప్రక్షేపంతో పోలిస్తే దీని దశలో $\pi /2$ తేడా ఉంటుంది.

## SHM లో వేగం మరియు త్వరణం

ఏకరీతి వృత్తాకార చలనంలో కణం వేగం $v$ అనేది దాని కోణీయ వేగం $\omega$ మరియు వృత్త వ్యాసార్థం $A$ ల లబ్ధం:

$$ v = \omega A $$

సమయం $t$ వద్ద వేగ సదిశ దిశ, ఆ క్షణంలో కణం ఉన్న బిందువు వద్ద వృత్తానికి గీసిన స్పర్శరేఖ (tangent) వెంబడి ఉంటుంది. ప్రక్షేపం యొక్క రేఖాగణితం నుండి, సమయం $t$ వద్ద ప్రక్షేప కణం $P'$ వేగం:

$$ v (t) = - \omega A \sin (\omega t + \phi) $$

ఇక్కడ రుణ గుర్తు, $v(t)$ x-అక్షం ధన దిశకు వ్యతిరేకంగా ఉందని సూచిస్తుంది. ఈ సమీకరణం SHM చేసే కణం తక్షణ వేగాన్ని (instantaneous velocity) ఇస్తుంది. రేఖాగణిత వాదన లేకుండా, $x(t) = A\cos(\omega t + \phi)$ ను $t$ దృష్ట్యా అవకలనం చేసినా ఇదే వస్తుంది:

$$ v (t) = \frac {\mathrm{d}}{\mathrm{d} t} x (t) = - \omega A \sin (\omega t + \phi) $$

SHM లోని కణం తక్షణ త్వరణాన్ని (instantaneous acceleration) పొందడానికి కూడా నిర్దేశ వృత్త పద్ధతిని ఉపయోగించవచ్చు. ఏకరీతి వృత్తాకార చలనంలో కణం $P$ యొక్క అభికేంద్ర త్వరణం (centripetal acceleration) పరిమాణం $v^{2}/A$ లేదా $\omega^{2}A$ అని మనకు తెలుసు; అది కేంద్రం వైపు, అంటే $PO$ దిశలో ఉంటుంది. అప్పుడు ప్రక్షేప కణం $P'$ తక్షణ త్వరణం:

$$ a (t) = - \omega^ {2} A \cos (\omega t + \phi) = - \omega^ {2} x (t) $$

వేగం $v(t)$ ను సమయం దృష్ట్యా అవకలనం చేసినా అదే ఫలితం వస్తుంది:

$$ a (t) = \frac {\mathrm{d}}{\mathrm{d} t} v (t) = - \omega^ {2} A \cos (\omega t + \phi) $$

SHM లో కణం త్వరణం స్థానభ్రంశానికి అనులోమానుపాతంలో ఉంటుందని, కానీ దానికి వ్యతిరేక దిశలో ఉంటుందని ఈ సమీకరణం నుండి గమనించవచ్చు. $x(t) > 0$ అయితే $a(t) < 0$, $x(t) < 0$ అయితే $a(t) > 0$. కాబట్టి $-A$ మరియు $A$ మధ్య $x$ విలువ ఏదైనా, త్వరణం $a(t)$ ఎల్లప్పుడూ కేంద్రం వైపే ఉంటుంది.

## సాధించిన ఉదాహరణ

ఒక వస్తువు $x = 5 \cos [2\pi t + \pi / 4]$ సమీకరణం ప్రకారం SHM చేస్తోంది (ఇక్కడ $x$ మీటర్లలో, $t$ సెకన్లలో). $t = 1.5$ s వద్ద వస్తువు స్థానభ్రంశం, వేగం, త్వరణాన్ని లెక్కిద్దాం.

ఈ వస్తువు కోణీయ పౌనఃపున్యం $\omega = 2\pi$ s$^{-1}$, కంపన పరిమితి $A = 5$ m, ఆవర్తన కాలం $T = 1$ s.

(a) స్థానభ్రంశం సమీకరణం నుండి నేరుగా వస్తుంది:
$$ x = 5 \cos [2\pi \times 1.5 + \pi / 4] $$
$$ x = 5 \cos [3\pi + \pi / 4] $$
$$ x = 5 \times (-0.707) = -3.535 \text{ m} $$

(b) వేగ సమీకరణం $v(t) = -\omega A \sin (\omega t + \phi)$ ఉపయోగిస్తే:
$$ v(t) = -(5.0\text{ m})(2\pi \text{ s}^{-1})\sin [(2\pi \text{ s}^{-1})\times 1.5 \text{ s} + \pi /4] $$
$$ v(t) = -(10\pi) \sin [3\pi + \pi / 4] \text{ m s}^{-1} $$
$$ v(t) = -10\pi \times (-0.707) \text{ m s}^{-1} \approx 22 \text{ m s}^{-1} $$

(c) త్వరణ సమీకరణం $a(t) = -\omega^2 x(t)$ ఉపయోగిస్తే:
$$ a(t) = - (2 \pi \text{ s}^{-1})^2 \times (-3.535 \text{ m}) $$
$$ a(t) = (4\pi^2) \times 3.535 \text{ m s}^{-2} \approx 140 \text{ m s}^{-2} $$

## ముఖ్య అంశాలు

- సరళ హార్మోనిక్ చలనం స్థానభ్రంశం $x(t) = A \cos (\omega t + \phi)$ తో నిర్వచించబడుతుంది; ఇక్కడ $A$ కంపన పరిమితి, $\omega$ కోణీయ పౌనఃపున్యం, $\phi$ దశా స్థిరాంకం.
- వృత్తంపై ఏకరీతిగా కదిలే కణం యొక్క ప్రక్షేపాన్ని ఆ వృత్త వ్యాసంపై తీసుకుంటే అది SHM అవుతుంది.
- SHM లో కణం వేగం $v(t) = -\omega A \sin (\omega t + \phi)$.
- SHM లో కణం త్వరణం $a(t) = -\omega^2 A \cos (\omega t + \phi) = -\omega^2 x(t)$; అది ఎల్లప్పుడూ సమతాస్థితి వైపు ఉంటుంది.
- కోణీయ పౌనఃపున్యం $\omega$ కు, ఆవర్తన కాలం $T$ కు $\omega = 2\pi / T$ సంబంధం ఉంది.
