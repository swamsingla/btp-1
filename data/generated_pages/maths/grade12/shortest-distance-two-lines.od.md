---
{
  "concept": "Shortest Distance Between Two Lines",
  "slug": "shortest-distance-two-lines",
  "grade": 12,
  "language": "od",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 3181,
    "prompt_tokens": 3359,
    "total_tokens": 6540,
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
  "generated_at": "2026-10-19T18:49:20",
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
    "words": 1412,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "tags_vs_english": "41/39",
    "localisation_problems": [],
    "not_harvestable": [
      "brackets: 8/12 declared terms are not bracketed with their English word (['shortest distance', 'intersecting lines', 'parallel lines', 'perpendicular distance'])"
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

# ଦୁଇଟି ରେଖା ମଧ୍ୟରେ ସର୍ବନିମ୍ନ ଦୂରତା

ଯେତେବେଳେ ଆପଣ ନିଜ ଘର କିମ୍ବା କୋଠା ଚାରିପାଖେ ଦେଖନ୍ତି, ଆପଣ ସବୁଆଡେ ରେଖା ଦେଖିବାକୁ ପାଆନ୍ତି: ଟେବୁଲର କଡ଼, ଛାତର କୋଣ, କିମ୍ବା ଝରକାର ଫ୍ରେମ୍। ତ୍ରି-ମାତ୍ରିକ ଜ୍ୟାମିତିରେ, ଏହି ରେଖାଗୁଡ଼ିକ ମଧ୍ୟରୁ ଦୁଇଟି ମଧ୍ୟରେ ଦୂରତା ଖୋଜିବା ଏକ ମୌଳିକ କୌଶଳ। ଏହି ଧାରଣା ଗତିଶୀଳ ବସ୍ତୁର ପଥ, ସଂରଚନାର ଡିଜାଇନ୍ ଏବଂ ରାସ୍ତାର ଲେଆଉଟ୍ କ୍ଷେତ୍ରରେ ପ୍ରଯୁଜ୍ୟ। ଦୁଇଟି ରେଖା ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି ସେମାନଙ୍କୁ ଯୋଡ଼ୁଥିବା ସବୁଠାରୁ ଛୋଟ ରେଖାଖଣ୍ଡର ଲମ୍ବ। ସ୍ଥାନରେ ରେଖାଗୁଡ଼ିକ କିପରି ଅବସ୍ଥିତ ତାହା ଉପରେ ନିର୍ଭର କରି, ଏହି ଦୂରତା ଶୂନ କିମ୍ବା ଏକ ଧନାତ୍ମକ ମୂଲ୍ୟ ହୋଇପାରେ।

## ପରସ୍ପରକୁ ଛେଦ କରୁଥିବା ଏବଂ ସମାନ୍ତରାଳ ରେଖା

ତ୍ରି-ମାତ୍ରିକ ସ୍ଥାନରେ, ଦୁଇଟି ରେଖା କିଛି ନିର୍ଦ୍ଦିଷ୍ଟ ଉପାୟରେ ପରସ୍ପର ସହିତ କାର୍ଯ୍ୟ କରିପାରନ୍ତି। ଯଦି ଦୁଇଟି ରେଖା ଏକ ବିନ୍ଦୁରେ ପରସ୍ପରକୁ ଛେଦ କରନ୍ତି, ତେବେ ସେମାନଙ୍କ ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ଶୂନ ଅଟେ, କାରଣ ସେମାନେ ଏକ ସାଧାରଣ ସ୍ଥାନାଙ୍କ ବାଣ୍ଟନ୍ତି। ଏହା ହେଉଛି ସବୁଠାରୁ ସରଳ କ୍ଷେତ୍ର। ଅନ୍ୟପକ୍ଷରେ, ଯଦି ଦୁଇଟି ରେଖା ସମାନ୍ତରାଳ ହୁଅନ୍ତି, ତେବେ ସେମାନେ କେବେବି ମିଶନ୍ତି ନାହିଁ କିନ୍ତୁ ଗୋଟିଏ ସମତଳରେ ରହନ୍ତି। ସମାନ୍ତରାଳ ରେଖାଗୁଡ଼ିକ ପାଇଁ, ସର୍ବନିମ୍ନ ଦୂରତାକୁ ଲମ୍ବ ଦୂରତା ଭାବରେ ବ୍ୟାଖ୍ୟା କରାଯାଏ, ଯାହା ହେଉଛି ଗୋଟିଏ ରେଖାରେ ଥିବା ଏକ ବିନ୍ଦୁରୁ ଅନ୍ୟ ରେଖା ଉପରେ ଟଣାଯାଇଥିବା ଲମ୍ବର ଲମ୍ବ। 

କଳ୍ପନା କରନ୍ତୁ ଯେ ଦୁଇଟି ସମାନ୍ତରାଳ ରେଳ ଲାଇନ୍ ଦିଗ୍ବଳୟ ପର୍ଯ୍ୟନ୍ତ ଲମ୍ବିଛି। ସେମାନଙ୍କ ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି ରେଖା ଉପରେ ସମ୍ପୂର୍ଣ୍ଣ ଲମ୍ବ ଭାବରେ ରଖାଯାଇଥିବା ଏକ ସିଡ଼ିର ଲମ୍ବ। ଭେକ୍ଟର ବ୍ୟବହାର କରି ଏହି ଦୂରତା ଖୋଜିବା ପାଇଁ, ଧରାଯାଉ $l_1$ ଏବଂ $l_2$ ହେଉଛି ଦୁଇଟି ସମାନ୍ତରାଳ ରେଖା ଯାହାର ଭେକ୍ଟର ସମୀକରଣ $\vec{r} = \vec{a}_1 + \lambda \vec{b}$ ଏବଂ $\vec{r} = \vec{a}_2 + \mu \vec{b}$। ଏଠାରେ, $\vec{a}_1$ ହେଉଛି $l_1$ ଉପରେ ଥିବା ଏକ ବିନ୍ଦୁ S ର ସ୍ଥାନ ଭେକ୍ଟର ଏବଂ $\vec{a}_2$ ହେଉଛି $l_2$ ଉପରେ ଥିବା ଏକ ବିନ୍ଦୁ T ର ସ୍ଥାନ ଭେକ୍ଟର। ଯେହେତୁ ରେଖାଗୁଡ଼ିକ ସମତଳୀୟ, ରେଖାଗୁଡ଼ିକ ମଧ୍ୟରେ ଥିବା ଦୂରତା ହେଉଛି T ରୁ $l_1$ କୁ ଟଣାଯାଇଥିବା ଲମ୍ବର ଲମ୍ବ, ଯାହାକୁ $|\mathrm{PT}|$ ଭାବରେ ଦର୍ଶାଯାଏ। 

ଭେକ୍ଟର $\overrightarrow{\mathrm{ST}}$ ହେଉଛି $\vec{a}_2 - \vec{a}_1$ ସହିତ ସମାନ। ଯଦି $\theta$ ହେଉଛି ଭେକ୍ଟର $\overrightarrow{\mathrm{ST}}$ ଏବଂ $\vec{b}$ ମଧ୍ୟରେ ଥିବା କୋଣ, ତେବେ $\vec{b} \times \overrightarrow{\mathrm{ST}} = (\mid \vec{b} \mid \mid \overrightarrow{\mathrm{ST}} \mid \sin \theta) \hat{n}$। ଯେହେତୁ $\mathrm{PT} = \mathrm{ST} \sin \theta$, ଆମେ ପାଇବା $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$। ତେଣୁ, ପୂର୍ବ ସମୀକରଣରୁ, $\vec{b} \times (\vec{a}_2 - \vec{a}_1) = |\vec{b}| \mathrm{PT} \hat{n}$। ଉଭୟ ପାର୍ଶ୍ୱର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ ନେଲେ ମିଳେ $\left| \vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1}) \right| = \left| \vec {b} \right| \mathrm{PT}$। ତେଣୁ, ଦିଆଯାଇଥିବା ସମାନ୍ତରାଳ ରେଖାଗୁଡ଼ିକ ମଧ୍ୟରେ ଦୂରତା ହେଉଛି $d = \left| \overrightarrow {\mathrm{PT}} \right| = \left| \frac {\vec {b} \times (\vec {a} _ {2} - \vec {a} _ {1})}{\left| \vec {b} \right|} \right|$।

## ଅସମତଳୀୟ ରେଖା

ଏକ ସ୍ଥାନରେ, ଏପରି ରେଖା ଅଛି ଯାହା ପରସ୍ପରକୁ ଛେଦ କରନ୍ତି ନାହିଁ କିମ୍ବା ସମାନ୍ତରାଳ ନୁହଁନ୍ତି। ଏପରି ଯୋଡ଼ା ରେଖାଗୁଡ଼ିକ ସମତଳୀୟ ନୁହଁନ୍ତି ଏବଂ ସେଗୁଡ଼ିକୁ ଅସମତଳୀୟ ରେଖା କୁହାଯାଏ। ଉଦାହରଣ ସ୍ୱରୂପ, ଏକ କୋଠରୀର ଛାତ ଉପରେ କର୍ଣ୍ଣ ଭାବରେ ଥିବା ଏକ ରେଖା ଏବଂ ସେହି କୋଠରୀର କାନ୍ଥ ଉପରେ କର୍ଣ୍ଣ ଭାବରେ ଥିବା ଅନ୍ୟ ଏକ ରେଖା ଅସମତଳୀୟ ହୋଇପାରେ। ଏହି ରେଖାଗୁଡ଼ିକ ଅସମତଳୀୟ କାରଣ ସେଗୁଡ଼ିକ ସମାନ୍ତରାଳ ନୁହଁନ୍ତି ଏବଂ କେବେବି ମିଶନ୍ତି ନାହିଁ। 

ଦୁଇଟି ରେଖା ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା କହିଲେ, ଆମେ ଗୋଟିଏ ରେଖାରେ ଥିବା ଏକ ବିନ୍ଦୁକୁ ଅନ୍ୟ ରେଖାରେ ଥିବା ଏକ ବିନ୍ଦୁ ସହିତ ଯୋଡ଼ିବାକୁ ବୁଝାଉ, ଯାହାଦ୍ୱାରା ପ୍ରାପ୍ତ ରେଖାଖଣ୍ଡର ଲମ୍ବ ସବୁଠାରୁ କମ୍ ହେବ। ଅସମତଳୀୟ ରେଖାଗୁଡ଼ିକ ପାଇଁ, ସର୍ବନିମ୍ନ ଦୂରତାର ରେଖା ଉଭୟ ରେଖା ପ୍ରତି ଲମ୍ବ ହେବ। ଦୁଇଟି ଅସମତଳୀୟ ରେଖା ମଧ୍ୟରେ ସର୍ବନିମ୍ନ ଦୂରତା ନିର୍ଦ୍ଧାରଣ କରିବା ପାଇଁ, ଧରାଯାଉ $l_1$ ଏବଂ $l_2$ ହେଉଛି ଦୁଇଟି ଅସମତଳୀୟ ରେଖା ଯାହାର ସମୀକରଣ $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ ଏବଂ $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$। $l_1$ ଉପରେ ସ୍ଥାନ ଭେକ୍ଟର $\vec{a}_1$ ସହିତ ଯେକୌଣସି ବିନ୍ଦୁ S ଏବଂ $l_2$ ଉପରେ ସ୍ଥାନ ଭେକ୍ଟର $\vec{a}_2$ ସହିତ T ନିଅନ୍ତୁ। ତେବେ ସର୍ବନିମ୍ନ ଦୂରତା ଭେକ୍ଟରର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ ସର୍ବନିମ୍ନ ଦୂରତା ରେଖାର ଦିଗରେ ST ର ପ୍ରୋଜେକ୍ସନ୍ ସହିତ ସମାନ ହେବ।

ଯଦି $\overrightarrow{\mathrm{PQ}}$ ହେଉଛି $l_1$ ଏବଂ $l_2$ ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ଭେକ୍ଟର, ତେବେ ଏହା ଉଭୟ $\vec{b}_1$ ଏବଂ $\vec{b}_2$ ପ୍ରତି ଲମ୍ବ ହୋଇଥିବାରୁ, $\overrightarrow{\mathrm{PQ}}$ ଦିଗରେ ଥିବା ୟୁନିଟ୍ ଭେକ୍ଟର $\hat{n}$ ହେବ $\hat{n} = \frac {\vec {b} _ {1} \times \vec {b} _ {2}}{| \vec {b} _ {1} \times \vec {b} _ {2} |}$। ତେବେ $\overrightarrow {\mathrm{PQ}} = d \hat{n}$, ଯେଉଁଠାରେ $d$ ହେଉଛି ସର୍ବନିମ୍ନ ଦୂରତା ଭେକ୍ଟରର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍। ଧରାଯାଉ $\theta$ ହେଉଛି $\overrightarrow{\mathrm{ST}}$ ଏବଂ $\overrightarrow{\mathrm{PQ}}$ ମଧ୍ୟରେ ଥିବା କୋଣ। ତେବେ $\mathrm{PQ} = \mathrm{ST} | \cos \theta |$। 

$\cos \theta = \left| \frac {\overrightarrow {\mathrm{PQ}} \cdot \overrightarrow {\mathrm{ST}}}{| \overrightarrow {\mathrm{PQ}} | | \overrightarrow {\mathrm{ST}} |} \right|$। ମୂଲ୍ୟଗୁଡ଼ିକୁ ବଦଳାଇଲେ, $\cos \theta = \left| \frac {d \hat{n} \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{d \mathrm{ST}} \right|$। ଯେହେତୁ $\overrightarrow{\mathrm{ST}} = \vec{a}_2 - \vec{a}_1$, ଏହା ହୋଇଯାଏ $\left| \frac {(\vec {b} _ {1} \times \vec {b} _ {2}) \cdot (\vec {a} _ {2} - \vec {a} _ {1})}{\mathrm{ST} \left| \vec {b} _ {1} \times \vec {b} _ {2} \right|} \right|$। ତେଣୁ, ଆବଶ୍ୟକ ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି $d = \left| \frac {\left(\vec {b} _ {1} \times \vec {b} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\left| \vec {b} _ {1} \times \vec {b} _ {2} \right|}$।

କାର୍ଟେସିଆନ୍ ଆକାରରେ, ରେଖାଗୁଡ଼ିକ $l_1: \frac {x - x _ {1}}{a _ {1}} = \frac {y - y _ {1}}{b _ {1}} = \frac {z - z _ {1}}{c _ {1}}$ ଏବଂ $l_2: \frac {x - x _ {2}}{a _ {2}} = \frac {y - y _ {2}}{b _ {2}} = \frac {z - z _ {2}}{c _ {2}}$ ମଧ୍ୟରେ ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି $\frac {\left| \begin{array}{c c c} x _ {2} - x _ {1} & y _ {2} - y _ {1} & z _ {2} - z _ {1} \\ a _ {1} & b _ {1} & c _ {1} \\ a _ {2} & b _ {2} & c _ {2} \end{array} \right|}{\sqrt {(b _ {1} c _ {2} - b _ {2} c _ {1}) ^ {2} + (c _ {1} a _ {2} - c _ {2} a _ {1}) ^ {2} + (a _ {1} b _ {2} - a _ {2} b _ {1}) ^ {2}}}$।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ସମସ୍ୟାରେ ଅସମତଳୀୟ ରେଖା ପାଇଁ ନିୟମ ପ୍ରୟୋଗ କରିବା। ରେଖା $l_1$ ଏବଂ $l_2$ ମଧ୍ୟରେ ସର୍ବନିମ୍ନ ଦୂରତା ଖୋଜନ୍ତୁ ଯାହାର ଭେକ୍ଟର ସମୀକରଣ ହେଉଛି $\vec {r} = \hat {i} + \hat {j} + \lambda (2 \hat {i} - \hat {j} + \hat {k})$ ଏବଂ $\vec {r} = 2 \hat {i} + \hat {j} - \hat {k} + \mu (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$। ଏଗୁଡ଼ିକୁ $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ ଏବଂ $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$ ସହିତ ତୁଳନା କଲେ, ଆମେ ପାଇବା $\vec {a} _ {1} = \hat {i} + \hat {j}$, $\vec {b} _ {1} = 2 \hat {i} - \hat {j} + \hat {k}$, $\vec {a} _ {2} = 2 \hat {i} + \hat {j} - \hat {k}$ ଏବଂ $\vec {b} _ {2} = 3 \hat {i} - 5 \hat {j} + 2 \hat {k}$। 

ତେଣୁ, $\vec {a} _ {2} - \vec {a} _ {1} = \hat {i} - \hat {k}$ ଏବଂ $\vec {b} _ {1} \times \vec {b} _ {2} = (2 \hat {i} - \hat {j} + \hat {k}) \times (3 \hat {i} - 5 \hat {j} + 2 \hat {k})$। କ୍ରସ୍ ପ୍ରଡକ୍ଟ ହିସାବ କଲେ ମିଳେ $\left| \begin{array}{c c c} \hat {i} & \hat {j} & \hat {k} \\ 2 & - 1 & 1 \\ 3 & - 5 & 2 \end{array} \right| = 3 \hat {i} - \hat {j} - 7 \hat {k}$। ତେଣୁ $\left| \vec {b} _ {1} \times \vec {b} _ {2} \right| = \sqrt {9 + 1 + 4 9} = \sqrt {5 9}$। 

ତେଣୁ, ଦିଆଯାଇଥିବା ରେଖାଗୁଡ଼ିକ ମଧ୍ୟରେ ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି $d = \left| \frac {\left(\vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2}\right) \cdot \left(\vec {a} _ {2} - \vec {a} _ {1}\right)}{\mid \vec {\mathrm{b}} _ {1} \times \vec {\mathrm{b}} _ {2} \mid} \right| = \frac {| 3 - 0 + 7 |}{\sqrt {5 9}} = \frac {1 0}{\sqrt {5 9}}$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

* ଯଦି ସ୍ଥାନରେ ଦୁଇଟି ରେଖା ଏକ ବିନ୍ଦୁରେ ପରସ୍ପରକୁ ଛେଦ କରନ୍ତି, ତେବେ ସେମାନଙ୍କ ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ଶୂନ ଅଟେ।
* ଯଦି ସ୍ଥାନରେ ଦୁଇଟି ରେଖା ସମାନ୍ତରାଳ ହୁଅନ୍ତି, ତେବେ ସେମାନଙ୍କ ମଧ୍ୟରେ ଥିବା ସର୍ବନିମ୍ନ ଦୂରତା ହେଉଛି ଲମ୍ବ ଦୂରତା।
* ଅସମତଳୀୟ ରେଖାଗୁଡ଼ିକ ସମତଳୀୟ ନୁହଁନ୍ତି, ଅର୍ଥାତ୍ ସେଗୁଡ଼ିକ ପରସ୍ପରକୁ ଛେଦ କରନ୍ତି ନାହିଁ କିମ୍ବା ସମାନ୍ତରାଳ ନୁହଁନ୍ତି।
* ଅସମତଳୀୟ ରେଖାଗୁଡ଼ିକ ପାଇଁ, ସର୍ବନିମ୍ନ ଦୂରତା ଭେକ୍ଟର ଉଭୟ ରେଖା ପ୍ରତି ଲମ୍ବ ଅଟେ, ଏବଂ ଏହାର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ ଦିଗ ଭେକ୍ଟରଗୁଡ଼ିକର କ୍ରସ୍ ପ୍ରଡକ୍ଟ ଏବଂ ପ୍ରତ୍ୟେକ ରେଖାରେ ଥିବା ଏକ ବିନ୍ଦୁକୁ ସଂଯୋଗ କରୁଥିବା ଭେକ୍ଟରର ଡଟ୍ ପ୍ରଡକ୍ଟ ବ୍ୟବହାର କରି ମିଳିଥାଏ।
* ସମାନ୍ତରାଳ ରେଖାଗୁଡ଼ିକ ପାଇଁ, ଦିଗ ଭେକ୍ଟର ଏବଂ ପ୍ରତ୍ୟେକ ରେଖାରେ ଥିବା ଏକ ବିନ୍ଦୁକୁ ସଂଯୋଗ କରୁଥିବା ଭେକ୍ଟରର କ୍ରସ୍ ପ୍ରଡକ୍ଟର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ ନେଇ, ଦିଗ ଭେକ୍ଟରର ମ୍ୟାଗ୍ନିଚ୍ୟୁଡ୍ ଦ୍ୱାରା ଭାଗ କଲେ ଦୂରତା ମିଳିଥାଏ।