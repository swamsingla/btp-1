---
{
  "concept": "Recombinant DNA Technology",
  "slug": "recombinant-dna-technology",
  "grade": 12,
  "language": "en",
  "subject": "biology",
  "area": "Biotechnology",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1947,
    "prompt_tokens": 5349,
    "total_tokens": 7296,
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
  "generated_at": "2026-10-19T21:08:15",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_biology_chapter9_006",
      "chapter": "chapter9",
      "section": "9.2 TOOLS OF RECOMBINANT DNA TECHNOLOGY"
    },
    {
      "ref": "S2",
      "passage_id": "g12_biology_chapter9_007",
      "chapter": "chapter9",
      "section": "9.2.1 Restriction Enzymes"
    },
    {
      "ref": "S3",
      "passage_id": "g12_biology_chapter9_010",
      "chapter": "chapter9",
      "section": "9.2.2 Cloning Vectors"
    },
    {
      "ref": "S4",
      "passage_id": "g12_biology_chapter9_014",
      "chapter": "chapter9",
      "section": "9.2.3 Competent Host (For Transformation with Recombinant DNA)"
    },
    {
      "ref": "S5",
      "passage_id": "g12_biology_chapter9_015",
      "chapter": "chapter9",
      "section": "9.3 PROCESSES OF RECOMBINANT DNA TECHNOLOGY"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1482,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "recombinant dna",
    "restriction enzymes",
    "nucleases",
    "endonucleases",
    "exonucleases",
    "recognition sequence",
    "palindromic nucleotide sequence",
    "sticky ends",
    "gel electrophoresis",
    "ethidium bromide",
    "elution",
    "cloning vectors",
    "origin of replication",
    "selectable marker",
    "antibiotic resistance genes",
    "transformation",
    "competent host",
    "divalent cation",
    "heat shock",
    "micro-injection",
    "biolistics",
    "gene gun",
    "disarmed pathogen",
    "t-dna",
    "ti plasmid"
  ]
}
---

# Recombinant DNA Technology

Recombinant DNA technology is the science of cutting and pasting DNA from different sources to create new genetic combinations. It is a powerful tool used in medicine, agriculture, and research to produce specific proteins or traits. For example, scientists can insert a human insulin gene into a bacterium to mass-produce insulin for diabetes patients. To achieve this, they must follow a precise sequence of laboratory steps, using specialized biological tools.

## The Tools of the Trade

Genetic engineering cannot be done without a specific set of biological tools. These include restriction enzymes, polymerases, ligases, vectors, and a host organism. 

Restriction enzymes are specialized proteins that cut DNA. They belong to a larger class of enzymes called nucleases. There are two main types of nucleases: exonucleases, which remove nucleotides from the ends of the DNA, and endonucleases, which make cuts at specific positions within the DNA. 

The first restriction endonuclease, Hind II, was isolated and characterized in 1968. It always cuts DNA molecules at a particular point by recognizing a specific sequence of six base pairs. This specific base sequence is known as the recognition sequence for Hind II. Today, we know more than 900 restriction enzymes that have been isolated from over 230 strains of bacteria, each recognizing different sequences. 

The naming convention for these enzymes follows a strict rule. The first letter comes from the genus, the second two letters come from the species of the prokaryotic cell from which they were isolated, and Roman numerals indicate the order in which the enzymes were isolated from that strain. For example, EcoRI comes from *Escherichia coli* RY 13.

Restriction enzymes function by inspecting the length of a DNA sequence. Once they find their specific recognition sequence, they bind to the DNA and cut each of the two strands of the double helix. Each restriction endonuclease recognizes a specific palindromic nucleotide sequence. A palindrome is a sequence that reads the same on the two strands when the orientation of reading is kept the same. 

For example, the sequence $5'\text{-GAATTC-}3'$ reads the same on the two strands in the $5' \rightarrow 3'$ direction. The complementary strand reads $3'\text{-CTTAAG-}5'$, which is GAATTC again when read in the $5' \rightarrow 3'$ direction.

Restriction enzymes cut the DNA a little away from the center of the palindrome sites, but between the same two bases on the opposite strands. This leaves single-stranded portions at the ends, called sticky ends. These sticky ends form hydrogen bonds with their complementary cut counterparts, facilitating the action of the enzyme DNA ligase.

## Cutting and Amplifying the DNA

The first step in recombinant DNA technology is the isolation of DNA. This involves extracting DNA from the cells of the organism of interest. 

The next step is cutting the DNA. This is done using restriction endonucleases. The cutting of DNA by restriction endonucleases results in fragments of DNA. 

After cutting, the desired DNA fragment must be isolated from the rest. This is done using a technique called gel electrophoresis. Since DNA fragments are negatively charged molecules, they can be separated by forcing them to move towards the anode under an electric field through a medium. The most commonly used matrix is agarose, which is a natural polymer extracted from sea weeds. The DNA fragments separate according to their size. The smaller the fragment size, the farther it moves.

The separated DNA fragments can be visualized only after staining the DNA with a compound known as ethidium bromide followed by exposure to UV radiation. The separated bands of DNA are cut out from the agarose gel and extracted from the gel piece. This step is known as elution.

The next step is amplification of the DNA fragment. This is done using a technique called Polymerase Chain Reaction (PCR). PCR is a method of amplifying a specific DNA sequence, producing millions of copies of a single DNA fragment from a small initial sample. Each cycle has three steps: denaturation, in which heating separates the two strands; annealing, in which two short synthetic primers bind to the complementary ends of the target; and extension, in which a DNA polymerase adds nucleotides to the primers. The polymerase used is Taq polymerase, isolated from the bacterium *Thermus aquaticus*, because it remains active at the high temperature of the denaturation step. Repeating the cycle many times doubles the amount of target DNA each time.

## Ligation and Transformation

The next step is ligation. This is the process of joining the DNA fragment into a vector. A vector is a DNA molecule that can carry foreign DNA into another cell. Vectors used at present are engineered in such a way that they help easy linking of foreign DNA and selection of recombinants from non-recombinants.

For a vector to be effective, it must have certain features. These include an origin of replication (ori), which is a sequence from where replication starts. The vector also requires a selectable marker, which helps in identifying and eliminating non-transformants and selectively permitting the growth of the transformants. 

The vector needs to have very few, preferably single, recognition sites for the commonly used restriction enzymes. Plasmids are commonly used vectors. In the plasmid pBR322, for example, the ligation of alien DNA is carried out at a restriction site present in one of the two antibiotic resistance genes (ampicillin and tetracycline). 

The recombinant DNA is then transferred into a host cell. This is called transformation. Since DNA is a hydrophilic molecule, it cannot pass through cell membranes. To force bacteria to take up the plasmid, the bacterial cells must first be made 'competent' to take up DNA. This is done by treating them with a specific concentration of a divalent cation, such as calcium, which increases the efficiency with which DNA enters the bacterium through pores in its cell wall.

Recombinant DNA can then be forced into such cells by incubating the cells with recombinant DNA on ice, followed by placing them briefly at $42^{\circ}$ C (heat shock), and then putting them back on ice.

There are other methods to introduce alien DNA into host cells. In a method known as micro-injection, recombinant DNA is directly injected into the nucleus of an animal cell. In another method, suitable for plants, cells are bombarded with high velocity micro-particles of gold or tungsten coated with DNA in a method known as biolistics or gene gun. The last method uses 'disarmed pathogen' vectors, which when allowed to infect the cell, transfer the recombinant DNA into the host.

## Worked Example

Let's consider a scenario where we want to produce a specific protein using recombinant DNA technology. 

First, we isolate the DNA from the cells of the organism that produces the protein. 

Next, we cut the DNA using a restriction endonuclease. Let's say we use EcoRI, which recognizes the sequence $5'\text{-GAATTC-}3'$. EcoRI cuts the DNA a little away from the center of the palindrome sites, but between the same two bases on the opposite strands, leaving sticky ends.

We then isolate the desired DNA fragment using gel electrophoresis. We stain the DNA with ethidium bromide and expose it to UV radiation to visualize the separated bands. We cut out the desired band and extract the DNA fragment from the gel piece. This step is known as elution.

Next, we ligate the DNA fragment into a vector. Let's say we use a plasmid vector, pBR322, which has a BamH I site in the tetracycline resistance gene. We ligate the foreign DNA at this site. The recombinant plasmids lose tetracycline resistance because the foreign DNA is inserted into that gene. Both recombinant and non-recombinant transformants still carry ampicillin resistance, so they grow on ampicillin medium. The recombinants are then identified because, unlike the non-recombinants, they fail to grow when transferred to a medium containing tetracycline.

We then transform the recombinant DNA into a host bacterium. We make the bacterial cells competent by treating them with calcium ions. We incubate the cells with recombinant DNA on ice, followed by a brief heat shock at $42^{\circ}$ C, and then put them back on ice.

Finally, we culture the host cells in a medium at large scale and extract the desired product, which is the specific protein.

## Key points

*   Recombinant DNA technology involves several steps, including isolation of DNA, fragmentation of DNA by restriction endonucleases, isolation of a desired DNA fragment, ligation of the DNA fragment into a vector, transferring the recombinant DNA into the host, culturing the host cells in a medium at large scale, and extraction of the desired product.
*   Restriction enzymes are nucleases that cut DNA at specific positions within the DNA.
*   Restriction endonucleases recognize specific palindromic nucleotide sequences in the DNA.
*   Gel electrophoresis is used to separate DNA fragments according to their size.
*   Vectors must have an origin of replication, a selectable marker, and cloning sites.
*   Transformation is the process of transferring recombinant DNA into a host cell.
*   Competent host cells are required for transformation, as DNA cannot pass through cell membranes.