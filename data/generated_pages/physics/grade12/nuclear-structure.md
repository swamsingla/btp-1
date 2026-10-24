---
{
  "concept": "Nuclear Structure",
  "slug": "nuclear-structure",
  "grade": 12,
  "language": "en",
  "subject": "physics",
  "area": "Modern Physics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1332,
    "prompt_tokens": 5592,
    "total_tokens": 6924,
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
  "generated_at": "2026-10-19T21:07:17",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part2_chapter5_010",
      "chapter": "chapter5",
      "section": "13.4.2 Nuclear binding energy"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part2_chapter5_008",
      "chapter": "chapter5",
      "section": "13.3 SIZE OF THE NUCLEUS"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part2_chapter5_000",
      "chapter": "chapter5",
      "section": "13.1 INTRODUCTION"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 860,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 860 words, under 1050"
    ]
  },
  "terms": [
    "nucleus",
    "protons",
    "neutrons",
    "nucleons",
    "atomic number",
    "mass number",
    "isotopes",
    "mass defect",
    "binding energy",
    "binding energy per nucleon",
    "nuclear radius"
  ]
}
---

# Nuclear Structure

The nucleus is the tiny, dense centre of an atom where almost all of its mass is concentrated. Understanding its structure is crucial because it explains the stability of matter, the source of stellar energy, and the processes of nuclear fission and fusion. This page explores the fundamental components of the nucleus, the concepts of atomic and mass numbers, and the different types of atoms that share the same atomic number but possess different mass numbers.

## Constituents of the Nucleus

The nucleus is composed of two types of subatomic particles: protons and neutrons. Protons carry a positive electric charge, while neutrons carry no electric charge. Together, these particles are collectively known as nucleons. The vast majority of the atom's mass is contained within these nucleons, while the electrons orbit at a distance, leaving the atom mostly empty space. 

Nuclear masses are expressed in the atomic mass unit (u), defined as 1/12 of the mass of a carbon-12 atom, so that $1\,\mathrm{u} = 1.66 \times 10^{-27}\,\mathrm{kg}$. A neutron is slightly heavier than a proton, and both are about 1 u. The mass of a nucleus is not simply the sum of the masses of its individual protons and neutrons. When nucleons bind together to form a nucleus, the resulting nuclear mass is found to be less than the total mass of the unbound particles. This difference in mass, denoted as $\Delta M$, is called the mass defect. The relationship between the mass defect and the energy required to separate the nucleus into its constituent particles is given by Einstein's equation $E_b = \Delta M c^2$. The energy required to separate a nucleus into its individual nucleons is called the nuclear binding energy, $E_b$. A more useful measure of nuclear stability is the binding energy per nucleon, $E_{bn}$, which is calculated by dividing the total binding energy by the total number of nucleons, $A$. The energy equivalent of 1 u is 931.5 MeV. The binding energy per nucleon is nearly constant, about 8 MeV, for nuclei in the middle of the periodic table. It rises to a maximum of about 8.75 MeV at $A = 56$ and falls to about 7.6 MeV for a heavy nucleus such as uranium-238. This is why energy is released when very light nuclei fuse together (fusion) and when a very heavy nucleus splits into middle-weight nuclei (fission): in both cases the nucleons end up more tightly bound. Nucleons are held together by the strong nuclear force, which is much stronger than the electrostatic repulsion between protons but acts only over very short distances.

## Atomic Number, Mass Number, and Isotopes

Every element is defined by the number of protons it contains, which is known as the atomic number, denoted by $Z$. The total number of protons and neutrons in a nucleus is called the mass number, denoted by $A$. The number of neutrons in a specific nucleus is therefore given by $A - Z$.

Atoms of the same element always have the same atomic number $Z$, but they can have different mass numbers $A$ because they contain different numbers of neutrons. These atoms are called isotopes. A nucleus is written as ${}^{A}_{Z}\mathrm{X}$. For example, a nucleus with 8 protons and 8 neutrons is represented as ${}^{16}_{8}\mathrm{O}$, where 8 is the atomic number and 16 is the mass number. Hydrogen has three isotopes, all with $Z = 1$: ordinary hydrogen ${}^{1}_{1}\mathrm{H}$ with no neutron, deuterium ${}^{2}_{1}\mathrm{H}$ with one neutron, and tritium ${}^{3}_{1}\mathrm{H}$ with two neutrons. Isotopes have the same chemical properties because they have the same number of electrons, but their masses differ. Nuclei with the same mass number $A$ but different $Z$ are called isobars, and nuclei with the same number of neutrons are called isotones.

## Size and Density of the Nucleus

The size of the nucleus is extremely small compared to the size of the atom. Early experiments involving the scattering of alpha-particles from gold foils allowed scientists to estimate that the radius of a nucleus is smaller than $4.0 \times 10^{-14}\mathrm{m}$. Modern experiments using fast electrons have provided more accurate measurements, revealing that the radius $R$ of a nucleus with mass number $A$ is given by the formula $R = R_0 A^{1/3}$, where $R_0 = 1.2 \times 10^{-15}\mathrm{m}$.

Because the volume of a nucleus is proportional to $A$, the density of nuclear matter is approximately constant for all nuclei and is about $2.3 \times 10^{17}\mathrm{kg\,m^{-3}}$. This density is incredibly high, comparable to the density of matter found in neutron stars. For instance, the density of an iron nucleus with a mass of 55.85 u and $A=56$ is calculated to be $2.29 \times 10^{17}\mathrm{kg\,m^{-3}}$.

## Worked Example

Consider the zinc nucleus with mass number $A=64$ and atomic number $Z=30$. It has $64 - 30 = 34$ neutrons. We want to calculate its approximate radius using the standard nuclear radius formula.

First, we identify the given values. The mass number is $A=64$ and the constant $R_0$ is $1.2 \times 10^{-15}\mathrm{m}$. 

Using the formula $R = R_0 A^{1/3}$, we substitute the values into the equation:
$R = 1.2 \times 10^{-15} \times 64^{1/3}$

To find the cube root of 64, we calculate $64^{1/3} = 4$, because $4 \times 4 \times 4 = 64$.

Therefore, the radius of the nucleus is:
$R = 1.2 \times 10^{-15} \times 4 = 4.8 \times 10^{-15}\mathrm{m}$

This calculation demonstrates how the radius of a nucleus scales with its mass number, showing that larger nuclei have larger radii. Because the radius grows only as $A^{1/3}$, a nucleus with 8 times as many nucleons has only twice the radius.

Now consider the binding energy of a helium-4 nucleus. The masses of two hydrogen atoms (1.007825 u each) and two neutrons (1.008665 u each) add up to 4.032980 u, while the mass of a helium-4 atom is 4.002603 u. The mass defect is $\Delta M = 4.032980 - 4.002603 = 0.030377$ u. Then $E_b = 0.030377 \times 931.5\,\mathrm{MeV} \approx 28.3$ MeV, and the binding energy per nucleon is $28.3/4 \approx 7.1$ MeV.

## Key points
- The nucleus is composed of protons and neutrons, collectively called nucleons, and contains more than 99.9% of an atom's mass.
- The mass defect, $\Delta M$, is the difference between the sum of the masses of the individual nucleons and the actual mass of the nucleus, related to binding energy by $E_b = \Delta M c^2$.
- The binding energy per nucleon, $E_{bn} = E_b / A$, is a measure of how tightly the nucleons are held together, with a maximum value of about 8.75 MeV for $A=56$.
- The radius of a nucleus is given by $R = R_0 A^{1/3}$, where $R_0 = 1.2 \times 10^{-15}\mathrm{m}$, leading to a constant nuclear density of approximately $2.3 \times 10^{17}\mathrm{kg\,m^{-3}}$.
- Nuclear masses are measured in atomic mass units, and 1 u is equivalent to 931.5 MeV.
- Binding energy per nucleon is greatest near $A = 56$, so fusion of light nuclei and fission of heavy nuclei both release energy.
- Isotopes are atoms of the same element (same atomic number $Z$) but with different mass numbers ($A$) due to varying numbers of neutrons.