---
{
  "concept": "Theorem of Total Probability",
  "slug": "total-probability-theorem",
  "grade": 12,
  "language": "od",
  "subject": "maths",
  "area": "Probability",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1577,
    "prompt_tokens": 2051,
    "total_tokens": 3628,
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
  "generated_at": "2026-10-19T18:49:30",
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
    "words": 776,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "9/9",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 7/7 declared terms are not bracketed with their English word (['theorem of total probability', 'partition', 'sample space', 'mutually exclusive'])"
    ]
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

# ସମୁଦାୟ ସମ୍ଭାବନା ଉପପାଦ୍ୟ

ଗୁଣନ ନିୟମ ବ୍ୟବହାର କରି ଦୁଇଟି ଘଟଣା ଏକାଠି ଘଟିବାର ସମ୍ଭାବନା ହିସାବ କରାଯାଏ। କିନ୍ତୁ ଯଦି ଗୋଟିଏ ଘଟଣା ଅନେକ ଭିନ୍ନ ଉପାୟରେ ଘଟିପାରେ, ଏବଂ ଆପଣ ମୋଟ ସମ୍ଭାବନା ଖୋଜିବାକୁ ଚାହାଁନ୍ତି ତେବେ କ'ଣ ହେବ? ଏହି ଉପପାଦ୍ୟ ଆପଣଙ୍କୁ ଠିକ୍ ଏହି କାମ କରିବା ପାଇଁ ଏକ ବ୍ୟବସ୍ଥିତ ଉପାୟ ପ୍ରଦାନ କରେ। ଏହା ଏକ ଶକ୍ତିଶାଳୀ ଉପକରଣ ଯାହା ଆପଣଙ୍କୁ ଏକ ଜଟିଳ ସମ୍ଭାବନାକୁ ସରଳ, ସର୍ତ୍ତମୂଳକ ସମ୍ଭାବନାର ସମଷ୍ଟିରେ ବିଭକ୍ତ କରିବାକୁ ଅନୁମତି ଦିଏ।

## ନିୟମ

କଳ୍ପନା କରନ୍ତୁ ଯେ ଆପଣଙ୍କ ପାଖରେ ଏକ ନମୁନା ସ୍ଥାନ $S$ ଅଛି, ଯାହା ଏକ ପରୀକ୍ଷଣର ସମସ୍ତ ସମ୍ଭାବ୍ୟ ଫଳାଫଳର ସେଟ୍ ଅଟେ। ବର୍ତ୍ତମାନ, ଧରିନିଅନ୍ତୁ ଯେ ଆପଣ ଏହି ନମୁନା ସ୍ଥାନକୁ $n$ ଛୋଟ ଘଟଣାରେ ବିଭକ୍ତ କରନ୍ତି, $E_1, E_2, \dots, E_n$। ଏହି ଛୋଟ ଘଟଣାଗୁଡ଼ିକ ନିଶ୍ଚିତ ଭାବରେ ଏକ ବିଭାଜନ ଗଠନ କରିବା ଉଚିତ୍। ଏହାର ଅର୍ଥ ହେଉଛି ନମୁନା ସ୍ଥାନରେ ଥିବା ପ୍ରତ୍ୟେକ ଫଳାଫଳ ଏହି ଘଟଣାଗୁଡ଼ିକ ମଧ୍ୟରୁ କେବଳ ଗୋଟିଏର ଅନ୍ତର୍ଭୁକ୍ତ, ଏବଂ କୌଣସି ଘଟଣା ପରସ୍ପର ଉପରେ ଅତିବ୍ୟାପ୍ତ ହୁଏ ନାହିଁ। ଗାଣିତିକ ଭାଷାରେ, ନମୁନା ସ୍ଥାନ $S$ ହେଉଛି ଏହି ସମସ୍ତ ଘଟଣାର ସଂଘ, ଏବଂ ଯେକୌଣସି ଦୁଇଟି ଭିନ୍ନ ଘଟଣାର ଛେଦ ହେଉଛି ଶୂନ୍ୟ ସେଟ୍: $\mathrm{S} = \mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}$ ଏବଂ $\mathrm{E} _ {i} \cap \mathrm{E} _ {j} = \phi , i \neq j$।

ଧରାଯାଉ $A$ ହେଉଛି $S$ ସହିତ ଜଡିତ ଅନ୍ୟ କୌଣସି ଘଟଣା। ଏହି ଉପପାଦ୍ୟ ଦର୍ଶାଏ ଯେ $A$ ର ସମ୍ଭାବନା ହେଉଛି ପ୍ରତ୍ୟେକ ବିଭାଜନ ମଧ୍ୟରେ $A$ ଘଟିବାର ସମ୍ଭାବନାର ସମଷ୍ଟି, ଯାହା ସେହି ବିଭାଜନ ଘଟିବାର ସମ୍ଭାବନା ଦ୍ୱାରା ଭାରିତ। ସୂତ୍ରଟି ହେଉଛି:

$$
\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}
$$

ଏହାକୁ $\mathrm{P(A)} = \mathrm {P(E_ {1}) P(A| E _ {1}) + P(E_ {2}) P(A| E_ {2}) + ...+ P(E_ {n}) P(A| E_ {n})}$ ଭାବରେ ମଧ୍ୟ ଲେଖାଯାଇପାରିବ।

## ଏହା କିପରି କାମ କରେ

ଏହା କାହିଁକି ଠିକ୍ ତାହା ଦେଖିବା ପାଇଁ, ଘଟଣା $A$ କୁ ବିଚାର କରନ୍ତୁ। ଯେହେତୁ $A$ ନମୁନା ସ୍ଥାନ $S$ ର ଏକ ଅଂଶ, ଆମେ $A$ କୁ $A \cap S$ ଭାବରେ ଲେଖିପାରିବା। କାରଣ ଘଟଣାଗୁଡ଼ିକ $E_1, E_2, \dots, E_n$ ନମୁନା ସ୍ଥାନକୁ ବିଭାଜିତ କରନ୍ତି, ଆମେ $S$ କୁ ସେମାନଙ୍କର ସଂଘ ସହିତ ବଦଳାଇ ପାରିବା:

$$
\mathrm{A} = \mathrm{A} \cap (\mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}) = (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n})
$$

କାରଣ ଘଟଣାଗୁଡ଼ିକ $E_i$ ପରସ୍ପର ବର୍ଜିତ, ଘଟଣା $A \cap E_i$ ଏବଂ $A \cap E_j$ ମଧ୍ୟ $i \neq j$ ପାଇଁ ପରସ୍ପର ବର୍ଜିତ ଅଟନ୍ତି। ଏହାର ଅର୍ଥ ହେଉଛି ଆମେ ଏହି ଛୋଟ ଛେଦଗୁଡ଼ିକର ସମ୍ଭାବନାକୁ ଯୋଗ କରି $A$ ର ମୋଟ ସମ୍ଭାବନା ଖୋଜିପାରିବା:

$$
\mathrm{P(A)} = \mathrm{P} \left[ (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n}) \right] = \sum_ {j = 1} ^ {n} \mathrm {P(A \cap E_ {j})}
$$

ଶେଷରେ, ସମ୍ଭାବନାର ଗୁଣନ ନିୟମ ବ୍ୟବହାର କରି, ଆମେ ଜାଣୁ ଯେ $\mathrm{P} (\mathrm{A} \cap \mathrm{E} _ {i}) = \mathrm{P} (\mathrm{E} _ {i}) \mathrm{P} (\mathrm{A} | \mathrm{E} _ {i})$, ସର୍ତ୍ତ ହେଉଛି ଯେ $\mathrm{P} (\mathrm{E} _ {i}) \neq 0$। ଏହାକୁ ଆମର ସମଷ୍ଟିରେ ପ୍ରତିସ୍ଥାପିତ କଲେ ଆମକୁ ସମୁଦାୟ ସମ୍ଭାବନା ଉପପାଦ୍ୟ ପାଇଁ ଚୂଡ଼ାନ୍ତ ସୂତ୍ର ମିଳିଥାଏ।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଜଣେ ବ୍ୟକ୍ତି ଏକ ନିର୍ମାଣ କାର୍ଯ୍ୟ ଗ୍ରହଣ କରିଛନ୍ତି। ଧର୍ମଘଟ ହେବାର ସମ୍ଭାବନା ହେଉଛି $0.65$। ଯଦି କୌଣସି ଧର୍ମଘଟ ନହୁଏ, ତେବେ ନିର୍ମାଣ କାର୍ଯ୍ୟ ଠିକ୍ ସମୟରେ ଶେଷ ହେବାର ସମ୍ଭାବନା ହେଉଛି $0.80$। ତଥାପି, ଯଦି ଧର୍ମଘଟ ହୁଏ, ତେବେ କାର୍ଯ୍ୟ ଠିକ୍ ସମୟରେ ଶେଷ ହେବାର ସମ୍ଭାବନା କମିଯାଇ $0.32$ ହୋଇଯାଏ। ନିର୍ମାଣ କାର୍ଯ୍ୟ ଠିକ୍ ସମୟରେ ଶେଷ ହେବାର ସମ୍ଭାବନା କେତେ?

**ସମାଧାନ:** ଧରାଯାଉ $A$ ହେଉଛି ସେହି ଘଟଣା ଯେଉଁଥିରେ ନିର୍ମାଣ କାର୍ଯ୍ୟ ଠିକ୍ ସମୟରେ ଶେଷ ହେବ, ଏବଂ $B$ ହେଉଛି ସେହି ଘଟଣା ଯେଉଁଥିରେ ଧର୍ମଘଟ ହେବ। ଆମେ $\mathrm{P(A)}$ ଖୋଜିବାକୁ ଚାହୁଁଛୁ।

ପ୍ରଥମେ, ଆମକୁ $B$ ର ପୂରକର ସମ୍ଭାବନା ଦରକାର, ଯାହା ହେଉଛି କୌଣସି ଧର୍ମଘଟ ନହେବାର ସମ୍ଭାବନା:
$$
\mathrm {P(B^{\prime}) = 1 - P(B) = 1-0.65 = 0.35}
$$

ଯେହେତୁ $B$ ଏବଂ $B^{\prime}$ ନମୁନା ସ୍ଥାନର ଏକ ବିଭାଜନ ଗଠନ କରନ୍ତି, ଆମେ ସମୁଦାୟ ସମ୍ଭାବନା ଉପପାଦ୍ୟ ପ୍ରୟୋଗ କରିପାରିବା:
$$
\begin{array}{r l} \mathrm{P(A)} & = \mathrm{P(B)} \mathrm {P(A|B) + P(B^ {\prime}) P(A| B ^ {\prime})} \\ & = 0. 6 5 \times 0. 3 2 + 0. 3 5 \times 0. 8 \\ & = 0. 2 0 8 + 0. 2 8 = 0. 4 8 8 \end{array}
$$

ତେଣୁ, ନିର୍ମାଣ କାର୍ଯ୍ୟ ଠିକ୍ ସମୟରେ ଶେଷ ହେବାର ସମ୍ଭାବନା ହେଉଛି $0.488$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

- ସମୁଦାୟ ସମ୍ଭାବନା ଉପପାଦ୍ୟ କେବଳ ସେତେବେଳେ ଲାଗୁ ହୁଏ ଯେତେବେଳେ ଘଟଣାଗୁଡ଼ିକ $E_1, E_2, \dots, E_n$ ନମୁନା ସ୍ଥାନର ଏକ ବିଭାଜନ ଗଠନ କରନ୍ତି, ଅର୍ଥାତ୍ ସେଗୁଡ଼ିକ ପରସ୍ପର ବର୍ଜିତ ଏବଂ ସମ୍ପୂର୍ଣ୍ଣ ଅଟନ୍ତି।
- ସୂତ୍ରଟି ହେଉଛି $\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}$।
- ସୂତ୍ରଟି ବୈଧ ହେବା ପାଇଁ ପ୍ରତ୍ୟେକ ଘଟଣା $E_j$ ଘଟିବାର ସମ୍ଭାବନା ଶୂନ୍ୟ ନହେବା ଉଚିତ୍।
- ଏହି ଉପପାଦ୍ୟ ପ୍ରାୟତଃ ବାୟେସ୍ ଉପପାଦ୍ୟ ବାହାର କରିବା ପାଇଁ ଏକ ପାହାଚ ଭାବରେ ବ୍ୟବହୃତ ହୁଏ, ଯାହା ଅଧିକ ପ୍ରମାଣ ଉପଲବ୍ଧ ହେବା ସହିତ ଏକ ଅନୁମାନର ସମ୍ଭାବନାକୁ ସଂଶୋଧନ କରିବାକୁ ଅନୁମତି ଦିଏ।
- ବ୍ୟବହାରିକ ସମସ୍ୟାଗୁଡ଼ିକରେ, ସୂତ୍ର ପ୍ରୟୋଗ କରିବା ପୂର୍ବରୁ ସଠିକ୍ ବିଭାଜନ ଚିହ୍ନଟ କରିବା ସବୁଠାରୁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପଦକ୍ଷେପ ଅଟେ।