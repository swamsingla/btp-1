---
{
  "concept": "Capacitance and Capacitors",
  "slug": "capacitance",
  "grade": 12,
  "language": "en",
  "subject": "physics",
  "area": "Electricity and Magnetism",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1507,
    "prompt_tokens": 6417,
    "total_tokens": 7924,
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
  "generated_at": "2026-10-19T19:29:11",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part1_chapter2_045",
      "chapter": "chapter2",
      "section": "2.11 CAPACITORS AND CAPACITANCE"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part1_chapter2_055",
      "chapter": "chapter2",
      "section": "2.14.1 Capacitors in series"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part1_chapter2_057",
      "chapter": "chapter2",
      "section": "2.14.2 Capacitors in parallel"
    },
    {
      "ref": "S4",
      "passage_id": "g12_physics_part1_chapter2_049",
      "chapter": "chapter2",
      "section": "2.12 THE PARALLEL PLATE CAPACITOR"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 948,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "capacitance",
    "capacitor",
    "farad",
    "parallel plate capacitor",
    "electric field",
    "potential difference",
    "series combination",
    "parallel combination",
    "dielectric strength",
    "dielectric"
  ]
}
---

# Capacitance and Capacitors

A capacitor is a fundamental electronic component that stores electrical charge. It consists of two conductors separated by an insulating material, allowing it to hold energy in an electric field. Understanding how capacitors work is essential because they are used in many circuits, from radio tuners to camera flashes, to store charge and energy.

## The Definition of Capacitance

The capacitance of a capacitor is defined by the ratio of the charge stored on one of its plates to the potential difference across the plates. If a capacitor has a charge $Q$ and a potential difference $V$, its capacitance $C$ is given by the formula $C = \frac {Q}{V}$. This constant $C$ is independent of the charge $Q$ or the potential difference $V$. Instead, the capacitance depends only on the geometrical configuration, such as the shape, size, and separation of the two conductors. The SI unit of capacitance is the farad, where $1\mathrm{F} = 1\mathrm{CV}^{-1}$. In practice, a farad is a very large unit, so sub-multiples like the microfarad, nanofarad, and picofarad are more commonly used.

## The Parallel Plate Capacitor

A common type of capacitor is the parallel plate capacitor, which consists of two large, flat, parallel conducting plates separated by a small distance. Let $A$ be the area of each plate and $d$ be the separation between them. The two plates carry equal and opposite charges $Q$ and $-Q$. Because the separation $d$ is much smaller than the linear dimensions of the plates ($d^2 << A$), the electric field between the plates is uniform and localized. The electric field $E$ in the region between the plates is given by $E = \frac {Q}{\varepsilon_ {0} A}$. The potential difference $V$ across the plates is the product of the electric field and the distance $d$, so $V = E d = \frac {Q d}{\varepsilon_ {0} A}$. Substituting this into the definition of capacitance yields the specific formula for a parallel plate capacitor: $C = \frac {\varepsilon_ {0} A}{d}$. This equation shows that increasing the area $A$ or decreasing the separation $d$ will increase the capacitance.

When the space between the plates is filled with an insulating material called a dielectric, of dielectric constant $K$, the capacitance increases by the factor $K$, so that $C = \frac{K\varepsilon_0 A}{d}$. A dielectric also allows a larger voltage to be applied before it breaks down and starts to conduct; the maximum electric field it can withstand is called its dielectric strength.

For example, a parallel plate capacitor with plates of area $A = 0.01\ \mathrm{m^2}$ separated by $d = 1\ \mathrm{mm}$ in air has $C = \frac{8.85 \times 10^{-12} \times 0.01}{10^{-3}} \approx 8.9 \times 10^{-11}\ \mathrm{F}$, that is, about 89 pF.

## Combinations of Capacitors

Capacitors can be connected in series or in parallel to achieve a desired total capacitance. In a series combination, the left plate of the first capacitor and the right plate of the last capacitor are connected to the battery terminals. The charges on the inner plates are equal and opposite, meaning the charge $Q$ on each capacitor in the series chain is the same. The total potential difference $V$ across the combination is the sum of the individual potential drops $V_{1}$ and $V_{2}$, giving the rule $\frac {1}{C} = \frac {1}{C _ {1}} + \frac {1}{C _ {2}}$. This rule generalizes to $n$ capacitors as $\frac {1}{C} = \frac {1}{C _ {1}} + \frac {1}{C _ {2}} + \dots + \frac {1}{C _ {\mathrm{n}}}$. 

In a parallel combination, the same potential difference $V$ is applied across each capacitor. However, the charges $Q_{1}$ and $Q_{2}$ on the individual capacitors can be different. The total charge $Q$ stored by the combination is the sum of the individual charges, $Q = Q_{1} + Q_{2}$. This leads to the rule for effective capacitance in parallel: $C = C_{1} + C_{2}$. This rule also generalizes to $n$ capacitors as $C = C_{1} + C_{2} + \dots + C_{n}$.

## Worked Example

Consider a network where three capacitors, $C_1$, $C_2$, and $C_3$, each with a capacitance of $10 \, \mu\text{F}$, are connected in series. They are then connected in parallel with a fourth capacitor, $C_4$, which also has a capacitance of $10 \, \mu\text{F}$. First, we calculate the effective capacitance $C'$ of the series combination of $C_1$, $C_2$, and $C_3$. Using the series rule, $\frac {1}{C ^ {\prime}} = \frac {1}{C _ {1}} + \frac {1}{C _ {2}} + \frac {1}{C _ {3}}$. For identical capacitors, this gives $C' = \frac {10}{3} \, \mu\text{F}$. Next, this effective capacitance $C'$ is connected in parallel with $C_4$, so we apply the parallel rule $C = C' + C_{4}$. Substituting the values, $C = \left(\frac {10}{3} + 10\right) \mu \mathrm{F} = 13.3 \mu \mathrm{F}$.

## Energy Stored

A capacitor stores energy in the electric field established between its plates. When a charge $Q$ is moved against the electric field to charge the capacitor, work is done on the system. The energy $U$ stored in a capacitor can be expressed in terms of its charge and capacitance, or its potential difference and capacitance. The energy is given by the formula $U = \frac {1}{2} Q V = \frac {1}{2} C V^{2} = \frac {Q^{2}}{2C}$. This stored energy can be released when the capacitor discharges, which is why capacitors are used in applications requiring a quick burst of power.

## Key points
- Capacitance $C$ is defined as the ratio of charge $Q$ to potential difference $V$, given by $C = \frac {Q}{V}$.
- The capacitance of a parallel plate capacitor is $C = \frac {\varepsilon_ {0} A}{d}$, depending only on the geometry and the permittivity of the medium.
- For capacitors in series, the reciprocals of the capacitances add up: $\frac {1}{C} = \frac {1}{C _ {1}} + \frac {1}{C _ {2}} + \dots + \frac {1}{C _ {\mathrm{n}}}$.
- For capacitors in parallel, the capacitances add directly: $C = C_{1} + C_{2} + \dots + C_{n}$.
- The energy $U$ stored in a capacitor is $U = \frac {1}{2} C V^{2}$.