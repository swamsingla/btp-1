---
{
  "concept": "Kinetic Theory of Gases",
  "slug": "kinetic-theory-of-gases",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Heat and Thermodynamics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1591,
    "prompt_tokens": 4811,
    "total_tokens": 6402,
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
  "generated_at": "2026-10-18T21:57:51",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter5_014",
      "chapter": "chapter5",
      "section": "12.4 KINETIC THEORY OF AN IDEAL GAS"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter5_031",
      "chapter": "chapter5",
      "section": "12.6.3 Polyatomic Gases"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter5_035",
      "chapter": "chapter5",
      "section": "12.7 MEAN FREE PATH"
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
    "words": 1103,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "latex: '15.0\\;^{\\circ}C' does not parse -- KaTeX parse error: Got group of unknown type: 'internal'",
      "latex: '15.0\\;^{\\circ}C' does not parse -- KaTeX parse error: Got group of unknown type: 'internal'"
    ]
  },
  "terms": [
    "kinetic theory of gases",
    "molecular model",
    "collisions",
    "elastic collisions",
    "mean free path",
    "degrees of freedom",
    "equipartition of energy",
    "specific heat capacity",
    "monatomic gas",
    "diatomic gas",
    "polyatomic gas",
    "avogadro's number",
    "standard temperature and pressure"
  ]
}
---

# Kinetic Theory of Gases

Kinetic theory of gases provides a molecular picture of matter by explaining how gases behave. A given amount of gas is a collection of a large number of molecules, typically of the order of Avogadro's number, that are in incessant random motion. At ordinary pressure and temperature, the average distance between molecules is a factor of 10 or more than the typical size of a molecule, which is 2 Å. Because of this large distance, interaction between molecules is negligible. The molecules move freely in straight lines according to Newton's first law. Occasionally, they come close to each other, experience intermolecular forces, and their velocities change. These interactions are called collisions. The molecules collide incessantly against each other or with the walls of the container and change their velocities. The collisions are considered to be elastic, which implies that total kinetic energy is conserved and total momentum is conserved as usual.

## Molecular Model and Collisions

The kinetic theory is based on the idea that molecules of a gas are in incessant random motion. They collide against one another and with the walls of the container. All collisions between molecules among themselves or between molecules and the walls are elastic. This means that total kinetic energy is conserved during these interactions, and total momentum is conserved as usual. 

To understand why a gas takes time to spread out, consider a kitchen where gas leaks from a cylinder or a cloud of smoke holds together for hours. This happens because molecules in a gas have a finite though small size, so they are bound to undergo collisions. As a result, they cannot move straight unhindered; their paths keep getting incessantly deflected.

## Mean Free Path

Because molecules in a gas have a finite though small size, they are bound to undergo collisions. Suppose the molecules of a gas are spheres of diameter $d$. Focus on a single molecule with the average speed $\langle v \rangle$. It will suffer a collision with any molecule that comes within a distance $d$ between the centres. In time $\Delta t$, it sweeps a volume $\pi d^{2} \langle v \rangle \Delta t$ wherein any other molecule will collide with it. If $n$ is the number of molecules per unit volume, the molecule suffers $n\pi d^{2} \langle v \rangle \Delta t$ collisions in time $\Delta t$. Thus the rate of collisions is $n\pi d^{2} \langle v \rangle$, or the time between two successive collisions is on the average,
$$
\tau = 1 / (n \pi \langle v \rangle d^{2})
$$
The average distance between two successive collisions, called the mean free path $l$, is:
$$
l = \langle v \rangle \tau = 1 / (n \pi d^{2})
$$
In this derivation, we imagined the other molecules to be at rest. But actually all molecules are moving and the collision rate is determined by the average relative velocity of the molecules. Thus we need to replace $\langle v \rangle$ by the average relative velocity. A more exact treatment gives:
$$
l = 1 / \left(\sqrt{2} n \pi d^{2}\right)
$$
As expected, the mean free path depends inversely on the number density and the size of the molecules. In a highly evacuated tube, $n$ is rather small and the mean free path can be as large as the length of the tube.

## Degrees of Freedom and Specific Heats

In general a polyatomic molecule has 3 translational, 3 rotational degrees of freedom and a certain number $(f)$ of vibrational modes. According to the law of equipartition of energy, one mole of such a gas has specific heats given by $C_v = (3 + f)R$ and $C_p = (4 + f)R$. The ratio of specific heats, $\gamma$, is given by $\gamma = \frac{C_p}{C_v} = \frac{(4 + f)}{(3 + f)}$. Note that $C_p - C_v = R$ is true for any ideal gas, whether mono, di or polyatomic.

Ignoring any vibrational modes of motion ($f = 0$), the theoretical predictions are:

| Type of gas | Degrees of freedom | $C_v$ | $C_p$ | $\gamma$ |
| --- | --- | --- | --- | --- |
| Monatomic (e.g. He) | 3 | $\frac{3}{2}R$ | $\frac{5}{2}R$ | $\frac{5}{3} \approx 1.67$ |
| Diatomic (e.g. $O_2$) | 5 | $\frac{5}{2}R$ | $\frac{7}{2}R$ | $\frac{7}{5} = 1.40$ |
| Polyatomic (rigid) | 6 | $3R$ | $4R$ | $\frac{4}{3} \approx 1.33$ |

These values are in good agreement with the experimental values of specific heats of several gases, such as helium and oxygen at ordinary temperatures. Of course, there are discrepancies between predicted and actual values of specific heats of several other gases, such as $Cl_{2}$, $C_{2}H_{6}$ and many other polyatomic gases. Usually, the experimental values for specific heats of these gases are greater than the predicted values as given in the table above, suggesting that the agreement can be improved by including vibrational modes of motion in the calculation. The law of equipartition of energy is, thus, well verified experimentally at ordinary temperatures.

## Worked Example

A cylinder of fixed capacity 44.8 litres contains helium gas at standard temperature and pressure. What is the amount of heat needed to raise the temperature of the gas in the cylinder by 15.0 °C? We are given $R = 8.31\ J\ mol^{-1}\ K^{-1}$.

First, we note that helium is a monatomic gas, so it has 3 translational degrees of freedom. According to the law of equipartition of energy, a monatomic gas has $C_v = \frac{3}{2}R$. We can calculate the amount of heat $Q$ needed using the formula:
$$
Q = n C_v \Delta T
$$
At standard temperature and pressure, 1 mole of an ideal gas occupies 22.4 litres. Since the cylinder capacity is 44.8 litres, the number of moles $n$ is:
$$
n = \frac{44.8}{22.4} = 2\ mol
$$
Now, we substitute the values into the formula:
$$
Q = 2 \times \frac{3}{2} \times 8.31 \times 15.0 = 373.95\ J \approx 374\ J
$$
Therefore, about 374 joules of heat are needed to raise the temperature of the gas in the cylinder by 15.0 °C.

## Key points
- A gas is a collection of a large number of molecules in incessant random motion, moving freely in straight lines according to Newton's first law.
- Collisions between molecules and with the container walls are elastic, conserving total kinetic energy and total momentum.
- The mean free path is the average distance between two successive collisions and is given by $l = 1 / \left(\sqrt{2} n \pi d^{2}\right)$.
- For a polyatomic molecule, the law of equipartition of energy gives $C_v = (3 + f)R$ and $C_p = (4 + f)R$, where $f$ is the number of vibrational modes.
- The difference $C_p - C_v$ is always equal to $R$ for any ideal gas.
- Ignoring vibrations, a monatomic gas has $C_v = \frac{3}{2}R$ and $\gamma = \frac{5}{3}$, and a diatomic gas has $C_v = \frac{5}{2}R$ and $\gamma = \frac{7}{5}$.