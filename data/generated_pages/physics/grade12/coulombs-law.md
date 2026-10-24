---
{
  "concept": "Coulomb's Law",
  "slug": "coulombs-law",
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
    "completion_tokens": 1959,
    "prompt_tokens": 6123,
    "total_tokens": 8082,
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
  "generated_at": "2026-10-19T19:29:49",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part1_chapter1_017",
      "chapter": "chapter1",
      "section": "1.5 COULOMB'S LAW"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 3,
    "words": 1074,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "arithmetic: '2 = -3' -- 2 is 2, the page writes -3",
      "arithmetic: '0 = 8.854 * 10**(-12)         .' -- 0 is 0, the page writes 8.854 * 10**(-12)"
    ]
  },
  "terms": [
    "point charge",
    "vacuum",
    "torsion balance",
    "permittivity of free space",
    "superposition principle",
    "vector notation",
    "unit vector",
    "coulomb"
  ]
}
---

# Coulomb's Law

Coulomb's law is a fundamental principle in physics that describes the electric force between two stationary point charges. It is the electrical analogue of Newton's law of universal gravitation, but instead of mass, it relates to electric charge. Understanding this law is essential because it allows us to calculate the magnitude and direction of the electrostatic force acting between charged objects. This law was experimentally established by Charles Augustin de Coulomb in 1785.

## The Mathematical Statement

When the physical dimensions of charged objects are much smaller than the distance separating them, we can treat them as point charges. Coulomb discovered that the force between two point charges, $q_1$ and $q_2$, separated by a distance $r$ in a vacuum, is directly proportional to the product of the magnitudes of the two charges and inversely proportional to the square of the distance between them. The force acts along the straight line joining the two charges. It is repulsive if the charges are of the same sign and attractive if they are of opposite signs. Like Newton's law of gravitation, it is an inverse-square law, but the electric force can be either attractive or repulsive, while gravity is always attractive. The SI unit of charge is the coulomb (C).

The magnitude of the force $F$ is given by the formula:
$$ F = k \frac {| q _ {1} \quad q _ {2} |}{r ^ {2}} $$
where $k$ is a proportionality constant. In SI units, $k$ is approximately $9 \times 10^9 \frac{\mathrm{Nm}^2}{\mathrm{C}^2}$.

Because force is a vector quantity, it is more convenient to express Coulomb's law using vector notation. Let the position vectors of the charges be $\mathbf{r}_1$ and $\mathbf{r}_2$. The force on $q_1$ due to $q_2$, denoted $\mathbf{F}_{21}$, is given by:
$$ \mathbf {F} _ {2 1} = \frac {1}{4 \pi \varepsilon_ {o}} \frac {q _ {1} q _ {2}}{r _ {2 1} ^ {2}} \hat {\mathbf {r}} _ {2 1} $$
Here, $\hat{\mathbf{r}}_{21}$ is the unit vector pointing from charge 2 to charge 1, and $r_{21}$ is the magnitude of the distance between them. The force on $q_2$ due to $q_1$ has the same magnitude and the opposite direction, so Coulomb's law agrees with Newton's third law.

## Permittivity of Free Space

The constant $k$ can be expressed in terms of the permittivity of free space, $\varepsilon_0$. This is done by setting $k = 1 / 4\pi \varepsilon_0$. The value of $\varepsilon_0$ in SI units is $8.854 \times 10^{-12} \mathrm{C} ^ {2} \mathrm{N} ^ {- 1} \mathrm{m} ^ {- 2}$.

The permittivity of free space, $\varepsilon_0$, is a fundamental constant that represents the ability of a vacuum to permit electric field lines. It relates the electric force between two charges to the magnitude of those charges and their separation. By using $\varepsilon_0$, we can write the law in a form that is particularly useful in electrostatics, because the factor $4\pi$ then does not appear in other laws such as Gauss's law.

## Superposition Principle

Coulomb's law strictly applies to two point charges at a time. However, in real-world situations, we often have systems with three or more charges. To find the total force on a single charge due to multiple other charges, we use the superposition principle. This principle states that the total force on a charge is the vector sum of the individual forces exerted by all the other charges.

For example, if we have three charges, $q_1$, $q_2$, and $q_3$, the force on $q_1$ is the vector sum of the force due to $q_2$ and the force due to $q_3$. This allows us to break down complex systems into simpler pairwise interactions.

## Worked Example

Let us consider a scenario to apply the superposition principle and the formula for Coulomb's law. Suppose we have three point charges in a vacuum: $q_1 = 2 \, \mu\text{C}$ at the origin, $q_2 = -3 \, \mu\text{C}$ at a distance of 10 cm along the x-axis, and $q_3 = 4 \, \mu\text{C}$ at a distance of 10 cm along the y-axis. We want to find the magnitude and direction of the total force on $q_1$.

First, we calculate the force on $q_1$ due to $q_2$. The distance $r_{21}$ is 0.1 m. Since the charges are of opposite signs, the force is attractive, meaning it points from $q_1$ towards $q_2$ along the positive x-axis.
$$ F_{21} = \frac{1}{4 \pi \varepsilon_0} \frac {|q_1 q_2|}{r_{21}^2} = (9 \times 10^9) \frac{(2 \times 10^{-6})(3 \times 10^{-6})}{(0.1)^2} $$
$$ F_{21} = (9 \times 10^9) \frac{6 \times 10^{-12}}{10^{-2}} = 9 \times 10^9 \times 6 \times 10^{-10} = 5.4 \, \text{N} $$
This force acts along the positive x-axis.

Next, we calculate the force on $q_1$ due to $q_3$. The distance $r_{31}$ is also 0.1 m. Since the charges are of the same sign, the force is repulsive, meaning it points from $q_1$ away from $q_3$ along the negative y-axis.
$$ F_{31} = \frac{1}{4 \pi \varepsilon_0} \frac {|q_1 q_3|}{r_{31}^2} = (9 \times 10^9) \frac{(2 \times 10^{-6})(4 \times 10^{-6})}{(0.1)^2} $$
$$ F_{31} = (9 \times 10^9) \frac{8 \times 10^{-12}}{10^{-2}} = 9 \times 10^9 \times 8 \times 10^{-10} = 7.2 \, \text{N} $$
This force acts along the negative y-axis.

To find the total force on $q_1$, we add these two forces as vectors. The x-component of the total force is 5.4 N, and the y-component is -7.2 N.
$$ F_{\text{total}} = \sqrt{F_x^2 + F_y^2} = \sqrt{(5.4)^2 + (-7.2)^2} = \sqrt{29.16 + 51.84} = \sqrt{81} = 9 \, \text{N} $$
The direction of this force is given by the angle $\theta$ below the positive x-axis:
$$ \tan \theta = \frac{|F_y|}{F_x} = \frac{7.2}{5.4} = \frac{4}{3} $$
$$ \theta = \arctan\left(\frac{4}{3}\right) \approx 53.1^\circ $$
Thus, the total force on $q_1$ has a magnitude of 9 N and is directed $53.1^\circ$ below the positive x-axis.

## Key points

- Coulomb's law states that the force between two point charges is directly proportional to the product of their charges and inversely proportional to the square of the distance between them.
- The force acts along the line joining the two charges and is repulsive for like charges and attractive for unlike charges.
- The law is valid when the linear size of the charged bodies is much smaller than the distance separating them.
- The constant $k$ is related to the permittivity of free space, $\varepsilon_0$, by the relation $k = 1 / 4\pi \varepsilon_0$, where $\varepsilon_0 = 8.854 \times 10^{-12} \mathrm{C} ^ {2} \mathrm{N} ^ {- 1} \mathrm{m} ^ {- 2}$.
- The superposition principle is used to find the total force on a charge due to multiple other charges by vector addition.
- Coulomb's law agrees with Newton's third law, as the force on $q_1$ due to $q_2$ is equal and opposite to the force on $q_2$ due to $q_1$.