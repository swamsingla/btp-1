---
{
  "concept": "DNA Structure and Replication",
  "slug": "dna-structure-replication",
  "grade": 12,
  "language": "en",
  "subject": "biology",
  "area": "Genetics and Evolution",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1224,
    "prompt_tokens": 6035,
    "total_tokens": 7259,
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
  "generated_at": "2026-10-19T19:30:12",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_biology_chapter5_015",
      "chapter": "chapter5",
      "section": "5.4 REPLICATION"
    },
    {
      "ref": "S2",
      "passage_id": "g12_biology_chapter5_004",
      "chapter": "chapter5",
      "section": "5.1.1 Structure of Polynucleotide Chain"
    },
    {
      "ref": "S3",
      "passage_id": "g12_biology_chapter5_025",
      "chapter": "chapter5",
      "section": "5.6 GENETIC CODE"
    },
    {
      "ref": "S4",
      "passage_id": "g12_biology_chapter5_019",
      "chapter": "chapter5",
      "section": "5.5 TRANSCRIPTION"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "4"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 834,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 834 words, under 1050"
    ]
  },
  "terms": [
    "double helix",
    "polynucleotide chain",
    "nitrogenous base",
    "purine",
    "pyrimidine",
    "hydrogen bond",
    "semiconservative replication",
    "meselson-stahl experiment",
    "cesium chloride density gradient",
    "genetic code",
    "codon",
    "triplet",
    "degeneracy",
    "universal code",
    "initiator codon",
    "stop codon"
  ]
}
---

# DNA Structure and Replication

The genetic material of every living cell is DNA, a molecule that stores the instructions for building and maintaining an organism. Because these instructions must be passed on to the next generation, DNA must be copied with extraordinary accuracy before a cell divides. This process of copying, known as replication, is made possible by the elegant double-helical structure of DNA, which Watson and Crick proposed in 1953.

## The Double Helix

DNA is made of two polynucleotide chains that twist around each other to form a double helix. The backbone of each chain is formed by alternating sugar and phosphate groups. The nitrogenous bases—adenine, guanine, cytosine, and thymine—project inward from the backbone. The two chains run in opposite directions; if one chain has the polarity $5'\rightarrow3'$, the other has $3'\rightarrow5'$.

The bases pair up across the two strands. Adenine always pairs with thymine, and guanine always pairs with cytosine. Adenine and thymine are joined by two hydrogen bonds, while guanine and cytosine are joined by three hydrogen bonds. Because a purine (a two-ring base) always pairs with a pyrimidine (a one-ring base), the distance between the two strands remains almost constant.

The double helix is right-handed and has a pitch of 3.4 nm. There are roughly 10 base pairs in each turn of the helix, so the distance between one base pair and the next is approximately 0.34 nm.

## Semiconservative Replication

Watson and Crick realized that the specific pairing of bases suggested a copying mechanism. They proposed that the two strands would separate, and each would act as a template for the synthesis of a new complementary strand. After replication is complete, each new DNA molecule has one parental strand and one newly synthesized strand. This scheme is called semiconservative replication.

Because the strands are complementary, if you know the sequence of bases in one strand, you can predict the sequence in the other. If each strand acts as a template, the two resulting double-stranded DNA molecules are identical to the original parental DNA.

## The Machinery of Replication

Replication begins at a specific site on the DNA called the origin of replication. The enzyme helicase unwinds the double helix there, opening a Y-shaped replication fork. The enzyme DNA polymerase then builds each new strand against a parental template strand. The raw materials are deoxyribonucleoside triphosphates, which act both as the substrate and as the source of the energy needed for building the chain.

DNA polymerase can add nucleotides only in the $5' \rightarrow 3'$ direction. Because the two parental strands run in opposite directions, the new strands are made differently. On the template read in the $3' \rightarrow 5'$ direction, the new strand is made continuously (the leading strand). On the other template, the new strand is made in short pieces called Okazaki fragments, which are joined together by the enzyme DNA ligase (the lagging strand).

## The Meselson-Stahl Experiment

The semiconservative model was proven by Matthew Meselson and Franklin Stahl in 1958. They grew *Escherichia coli* in a medium containing ${}^{15}NH_{4}Cl$ for many generations. The ${}^{15}N$ isotope is heavy and was incorporated into the newly synthesized DNA. This heavy DNA could be separated from normal DNA by centrifugation in a cesium chloride (CsCl) density gradient.

Next, they transferred the cells to a medium with normal ${}^{14}NH_{4}Cl$ and took samples at various time intervals. They found that after one generation, the DNA had an intermediate density. After two generations, the DNA was composed of equal amounts of hybrid DNA and light DNA. These results showed that each new DNA molecule contains one old strand and one new strand, confirming semiconservative replication.

## The Genetic Code

The structure of DNA also led to the idea of a genetic code. George Gamow, a physicist, argued that because there are only 4 bases but 20 amino acids, the code must be a combination of bases. He suggested that a triplet code—three nucleotides—would generate $4^{3} = 64$ possible codons, enough to code for all 20 amino acids.

The code is read in mRNA in a contiguous fashion. There are no punctuations. The code is nearly universal, meaning the same codon codes for the same amino acid in most organisms. For example, UUU codes for phenylalanine in bacteria and humans. The codon AUG codes for methionine and also acts as the initiator codon. UAA, UAG, and UGA are stop codons that do not code for any amino acid.

## Worked Example

Consider the mRNA sequence: AUG UUU UUC UUC UUU UUU UUC.

Using the genetic code, we can determine the amino acid sequence. AUG codes for methionine (Met). UUU codes for phenylalanine (Phe). UUC also codes for phenylalanine. Therefore, the sequence of amino acids is Met-Phe-Phe-Phe-Phe-Phe-Phe.

Now consider the amino acid sequence: Met-Phe-Phe-Phe-Phe-Phe-Phe.

To find the nucleotide sequence, we work backward. Met is coded by AUG. Phe is coded by UUU or UUC. Each Phe may use either codon, so more than one RNA sequence is possible. One is AUG UUU UUC UUC UUU UUU UUC, the sequence we started with, and another is AUG UUU UUU UUU UUU UUU UUU. Both give the same protein sequence. This demonstrates the degeneracy of the code, where some amino acids are coded by more than one codon.

## Key points

- DNA is a double helix made of two anti-parallel polynucleotide chains.
- The bases pair specifically: adenine with thymine, and guanine with cytosine.
- Replication is semiconservative: each new DNA molecule has one old and one new strand.
- The Meselson-Stahl experiment in 1958 proved semiconservative replication using ${}^{15}N$ and ${}^{14}N$.
- Replication starts at an origin, with helicase opening the fork and DNA polymerase building the new strands in the $5' \rightarrow 3'$ direction; the lagging strand is made as Okazaki fragments joined by DNA ligase.
- The genetic code is a triplet code, nearly universal, and degenerate.