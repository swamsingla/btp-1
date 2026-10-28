---
{
  "concept": "Cube Numbers",
  "slug": "cube-numbers",
  "grade": 8,
  "language": "od",
  "hand_edited": "2026-10-13: line-by-line hand audit against the English page, edited directly (tagged copy; published body rebuilt from it): English headings translated, transliterated cube/exponent/prime-factor terms replaced with real Odia terms",
  "subject": "maths",
  "area": "Number Theory",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1504,
    "prompt_tokens": 1740,
    "total_tokens": 3244,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    950,
    1300
  ],
  "generated_at": "2026-10-13T01:19:02",
  "source_grade": 8,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g8_maths_part1_chapter1_014",
      "chapter": "chapter1",
      "section": "1.2 Cubic Numbers"
    },
    {
      "ref": "S2",
      "passage_id": "g8_maths_part2_chapter2_019",
      "chapter": "chapter2",
      "section": "2.6 A Long-Standing Open Problem"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 677,
    "target_words": [
      950,
      1300
    ],
    "untraceable_sections": 3,
    "ok": true,
    "tags_vs_english": "0/0",
    "localisation_problems": [],
    "not_harvestable": [
      "glossary: 'factor' should read 'ଗୁଣନୀୟକ' but that does not appear on the page",
      "glossary: 'key points' should read 'ମୁଖ୍ୟ ବିନ୍ଦୁ' but that does not appear on the page",
      "glossary: 'worked example' should read 'ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ' but that does not appear on the page"
    ]
  },
  "terms": [
    "perfect cube",
    "cube root",
    "prime factorisation",
    "taxicab number",
    "exponent"
  ]
}
---

# ଘନ ସଂଖ୍ୟା

ଘନ ସଂଖ୍ୟା (cube number) ହେଉଛି ଏକ ସଂଖ୍ୟାକୁ ତିନିଥର ନିଜ ସହିତ ଗୁଣିବାର ଫଳ। ଉଦାହରଣ ସ୍ୱରୂପ, $2 \times 2 \times 2 = 8$। ଆମେ ଏହାକୁ $2^3$ ଭାବରେ ଲେଖୁ, ଯେଉଁଠାରେ 2 ହେଉଛି ଆଧାର (base) ଏବଂ 3 ହେଉଛି ଘାତାଙ୍କ (exponent)। ଏଗୁଡ଼ିକୁ ପୂର୍ଣ୍ଣ ଘନ (perfect cubes) କୁହାଯାଏ। ଆପଣ ଏକ ତ୍ରିମାତ୍ରିକ ବସ୍ତୁ, ଯେପରିକି ଏକ ବାକ୍ସ କିମ୍ବା ଏକ କୋଠରୀର ଆୟତନ (volume) ହିସାବ କରିବା ସମୟରେ ଘନ ସଂଖ୍ୟା ବୁଝିବା ଉପଯୋଗୀ ହୁଏ।

## ପୂର୍ଣ୍ଣ ଘନ କ'ଣ?

ପୂର୍ଣ୍ଣ ଘନ (perfect cube) ହେଉଛି ଏକ ଏପରି ସଂଖ୍ୟା ଯାହାକୁ କୌଣସି ସ୍ୱାଭାବିକ ସଂଖ୍ୟା (natural number) $n$ ପାଇଁ $n \times n \times n$, ଅର୍ଥାତ୍ $n^3$ ଭାବରେ ଲେଖାଯାଇପାରେ। 1, 8, 27, 64 ଏବଂ 125 ପୂର୍ଣ୍ଣ ଘନ, କାରଣ ସେଗୁଡ଼ିକ ଯଥାକ୍ରମେ $1^3$, $2^3$, $3^3$, $4^3$ ଏବଂ $5^3$ ର ଫଳ। 8 ଏବଂ 27 ମଧ୍ୟରେ ଏକ ପୂର୍ଣ୍ଣ ଘନ ସଂଖ୍ୟା ଖୋଜିବାକୁ ଚେଷ୍ଟା କଲେ ଆପଣ ପାଇବେ ନାହିଁ। କାରଣ $2^3 = 8$ ଏବଂ $3^3 = 27$, ତେଣୁ ମଝିରେ ଏକ ସଂଖ୍ୟା ସୃଷ୍ଟି କରିବା ପାଇଁ କୌଣସି ସ୍ୱାଭାବିକ ସଂଖ୍ୟା $n$ ନାହିଁ।

ଘନ ସଂଖ୍ୟାଗୁଡ଼ିକ ବରାବର ଅଯୁଗ୍ମ ସଂଖ୍ୟାର (consecutive odd numbers) ଯୋଗରୁ ମଧ୍ୟ ମିଳେ: $1 = 1^3$, $3 + 5 = 8 = 2^3$, $7 + 9 + 11 = 27 = 3^3$, ଏବଂ $13 + 15 + 17 + 19 = 64 = 4^3$।

## ଘନମୂଳ

ଏକ ସଂଖ୍ୟାର ଘନମୂଳ (cube root) ହେଉଛି ସେହି ମୂଲ୍ୟ ଯାହାକୁ ତିନିଥର ନିଜ ସହିତ ଗୁଣିଲେ ମୂଳ ସଂଖ୍ୟା ମିଳେ। ଯଦି $y = x^3$, ତେବେ $x$ ହେଉଛି $y$ ର ଘନମୂଳ। ଆମେ ଏହାକୁ $x = \sqrt[3]{y}$ ଦ୍ୱାରା ଲେଖୁ। ଉଦାହରଣ ସ୍ୱରୂପ, ଯେହେତୁ $8 = 2^3$, 8 ର ଘନମୂଳ ହେଉଛି 2। ଅର୍ଥାତ୍ $\sqrt[3]{8} = 2$। ସେହିପରି $\sqrt[3]{27} = 3$ ଏବଂ $\sqrt[3]{1000} = 10$, ଏବଂ ସାଧାରଣତଃ $\sqrt[3]{n^3} = n$।

## ଘନର ମୌଳିକ ଗୁଣନୀୟକୀକରଣ

ଏକ ସଂଖ୍ୟାର ମୌଳିକ ଗୁଣନୀୟକ (prime factors) ଦେଖି ଆପଣ ଜାଣିପାରିବେ ଏହା ପୂର୍ଣ୍ଣ ଘନ କି ନୁହେଁ। ଏକ ସଂଖ୍ୟାର ସମସ୍ତ ମୌଳିକ ଗୁଣନୀୟକକୁ ତିନୋଟି ସମାନ ସଂଖ୍ୟାର ଗୋଷ୍ଠୀରେ ସଜାଇ ହେଲେ, ସେହି ସଂଖ୍ୟା ଏକ ପୂର୍ଣ୍ଣ ଘନ। ଉଦାହରଣ ସ୍ୱରୂପ, 3375 ସଂଖ୍ୟାକୁ ବିଚାର କରନ୍ତୁ। ଏହାର ମୌଳିକ ଗୁଣନୀୟକୀକରଣ (prime factorisation) ହେଉଛି $3 \times 3 \times 3 \times 5 \times 5 \times 5$। ଯେହେତୁ ଗୁଣନୀୟକଗୁଡ଼ିକୁ $(3 \times 5)$ ର ତିନୋଟି ଗୋଷ୍ଠୀରେ ବିଭକ୍ତ କରାଯାଇପାରେ, ଆମେ ଜାଣୁ ଯେ 3375 ଏକ ପୂର୍ଣ୍ଣ ଘନ। ଏହାକୁ $(3 \times 5)^3 = 15^3$ ଭାବରେ ଲେଖାଯାଇପାରେ। ତ୍ରୟୀ (triplets) ଭାବରେ ସଜାଇଲେ, $3375 = (3 \times 3 \times 3) \times (5 \times 5 \times 5) = 3^3 \times 5^3$, ତେଣୁ 3375 ର ଘନମୂଳ ହେଉଛି $3 \times 5 = 15$।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ ମୌଳିକ ଗୁଣନୀୟକୀକରଣ ବ୍ୟବହାର କରି 500 ଏକ ପୂର୍ଣ୍ଣ ଘନ କି ନୁହେଁ ଯାଞ୍ଚ କରିବା। ପ୍ରଥମେ, ଆମେ 500 ର ମୌଳିକ ଗୁଣନୀୟକ ବାହାର କରିବା। ସେଗୁଡ଼ିକ ହେଉଛି $2 \times 2 \times 5 \times 5 \times 5$। ଏକ ପୂର୍ଣ୍ଣ ଘନ ହେବାକୁ ହେଲେ, ଗୁଣନୀୟକଗୁଡ଼ିକୁ ତିନୋଟି ସମାନ ଗୋଷ୍ଠୀରେ ବିଭକ୍ତ କରାଯାଇପାରିବା ଆବଶ୍ୟକ। ଏଠାରେ ଆମ ପାଖରେ ଦୁଇଟି 2 ଏବଂ ତିନୋଟି 5 ଅଛି। ଗୁଣନୀୟକଗୁଡ଼ିକୁ ତିନୋଟି ସମାନ ଗୋଷ୍ଠୀରେ ବିଭକ୍ତ କରାଯାଇପାରୁ ନଥିବାରୁ, 500 ଏକ ପୂର୍ଣ୍ଣ ଘନ ନୁହେଁ।

## ଟ୍ୟାକ୍ସିକ୍ୟାବ୍ ସଂଖ୍ୟା

ଟ୍ୟାକ୍ସିକ୍ୟାବ୍ ସଂଖ୍ୟା (taxicab number) ହେଉଛି ଏକ ବିଶେଷ ସଂଖ୍ୟା ଯାହାକୁ ଦୁଇଟି ଭିନ୍ନ ଉପାୟରେ ଦୁଇଟି ପୂର୍ଣ୍ଣ ଘନର ଯୋଗଫଳ ଭାବରେ ପ୍ରକାଶ କରାଯାଇପାରେ। ସବୁଠାରୁ ଛୋଟ ଟ୍ୟାକ୍ସିକ୍ୟାବ୍ ସଂଖ୍ୟା ହେଉଛି 1729। ଗଣିତଜ୍ଞ ଶ୍ରୀନିବାସ ରାମାନୁଜନ୍ ଏବଂ ଜି. ଏଚ୍. ହାର୍ଡିଙ୍କ ସହିତ ଜଡିତ ଏକ କାହାଣୀ ଯୋଗୁଁ ଏହି ସଂଖ୍ୟାଟି ପ୍ରସିଦ୍ଧ। ହାର୍ଡି 1729 ନମ୍ବର ଥିବା ଏକ ଟ୍ୟାକ୍ସିରେ ଯାତ୍ରା କରିଥିଲେ ଏବଂ କହିଥିଲେ ଯେ ଏହା ଏକ ନୀରସ ସଂଖ୍ୟା। ରାମାନୁଜନ୍ ତୁରନ୍ତ ଉତ୍ତର ଦେଇଥିଲେ ଯେ ଏହା ବହୁତ ମଜାଦାର, କାରଣ ଏହା ହେଉଛି ସବୁଠାରୁ ଛୋଟ ସଂଖ୍ୟା ଯାହାକୁ ଦୁଇଟି ଭିନ୍ନ ଉପାୟରେ ଦୁଇଟି ଘନର ଯୋଗଫଳ ଭାବରେ ଲେଖାଯାଇପାରେ।

1729 କୁ ଦୁଇଟି ଘନର ଯୋଗଫଳ ଭାବରେ ପ୍ରକାଶ କରିବାର ଦୁଇଟି ଉପାୟ ହେଉଛି:
$$1729 = 1^3 + 12^3$$
$$1729 = 9^3 + 10^3$$

ଏହି କାହାଣୀ ଯୋଗୁଁ, 1729 କୁ ସେବେଠାରୁ ହାର୍ଡି-ରାମାନୁଜନ୍ ସଂଖ୍ୟା (Hardy-Ramanujan Number) ଭାବରେ ଜଣାଯାଏ। 1729 ପରେ ପରବର୍ତ୍ତୀ ଦୁଇଟି ଟ୍ୟାକ୍ସିକ୍ୟାବ୍ ସଂଖ୍ୟା ହେଉଛି 4104 ଏବଂ 13832।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   ଏକ ସ୍ୱାଭାବିକ ସଂଖ୍ୟାକୁ ତିନିଥର ନିଜ ସହିତ ଗୁଣିଲେ ଏକ ଘନ ସଂଖ୍ୟା ମିଳେ: $n^3 = n \times n \times n$। ଏହି ସଂଖ୍ୟାଗୁଡ଼ିକୁ ପୂର୍ଣ୍ଣ ଘନ କୁହାଯାଏ।
*   ଯଦି $y = x^3$, ତେବେ $x$ ହେଉଛି $y$ ର ଘନମୂଳ, ଯାହାକୁ $x = \sqrt[3]{y}$ ଲେଖାଯାଏ।
*   ଏକ ସଂଖ୍ୟାର ମୌଳିକ ଗୁଣନୀୟକଗୁଡ଼ିକୁ ସମାନ ଗୁଣନୀୟକର ତ୍ରୟୀରେ ସଜାଇ ହେଲେ ସେହି ସଂଖ୍ୟା ଏକ ପୂର୍ଣ୍ଣ ଘନ। ଘନମୂଳ ହେଉଛି ପ୍ରତ୍ୟେକ ତ୍ରୟୀରୁ ଗୋଟିଏ ଗୁଣନୀୟକର ଗୁଣଫଳ।
*   1729 ହେଉଛି ସବୁଠାରୁ ଛୋଟ ସଂଖ୍ୟା ଯାହା ଦୁଇଟି ଭିନ୍ନ ଉପାୟରେ ଦୁଇଟି ଘନର ଯୋଗଫଳ ଅଟେ: $1^3 + 12^3 = 9^3 + 10^3$।
