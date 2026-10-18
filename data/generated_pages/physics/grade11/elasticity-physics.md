---
{
  "concept": "Elasticity",
  "slug": "elasticity-physics",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Mechanics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2389,
    "prompt_tokens": 6641,
    "total_tokens": 9030,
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
  "generated_at": "2026-10-18T21:57:27",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter1_005",
      "chapter": "chapter1",
      "section": "8.3 HOOKE'S LAW"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter1_009",
      "chapter": "chapter1",
      "section": "8.5.1 Young's Modulus"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter1_008",
      "chapter": "chapter1",
      "section": "8.5 ELASTIC MODULI"
    },
    {
      "ref": "S4",
      "passage_id": "g11_physics_part2_chapter1_016",
      "chapter": "chapter1",
      "section": "8.5.3 Bulk Modulus"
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
    "explanatory_paragraphs_without_a_citation": 8,
    "words": 1552,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "stress",
    "strain",
    "hooke's law",
    "young's modulus",
    "bulk modulus",
    "compressibility",
    "yield strength",
    "tensile stress",
    "compressive stress",
    "volume strain",
    "modulus of elasticity",
    "pascal"
  ]
}
---

# Elasticity

Have you ever wondered why a steel spring snaps back to its original shape after being stretched, while a piece of clay stays deformed? The answer lies in a property of matter called elasticity. Elasticity is the ability of a material to resist changes in shape and size when an external force is applied, and then to return to its original dimensions once that force is removed. This property is fundamental to engineering, from the bridges we cross to the bones that support our bodies. Without elasticity, structures would collapse under their own weight, and our bodies would not be able to withstand the daily pressures of movement and impact.

## Stress and Strain

When you pull on a rubber band, you apply a force. But in physics, we are more interested in how much force is applied per unit area, and how much the material actually deforms. The measure of the internal force per unit area that a material experiences is called stress. Stress is calculated by dividing the applied force by the cross-sectional area of the material, represented by the formula $\sigma = \frac{F}{A}$. The unit of stress is the same as that of pressure, which is the Newton per square metre, or Pascal (Pa).

When a material is stressed, it undergoes a change in its dimensions. This change, measured as a fraction of the original dimension, is called strain. For example, if you stretch a wire by 0.1% of its original length, the strain is 0.001. Strain is a dimensionless quantity because it is a ratio of two lengths. The relationship between stress and strain is crucial for understanding how materials behave under load.

## Hooke's Law

For small deformations, the stress and strain are proportional to each other. This is known as Hooke's law. The law can be written as $\text{stress} = k \times \text{strain}$, where $k$ is the proportionality constant and is known as the modulus of elasticity. Hooke's law is an empirical law and is found to be valid for most materials. However, there are some materials which do not exhibit this linear relationship. The proportional region within the elastic limit of the stress-strain curve is of great importance for structural and manufacturing engineering designs. The ratio of stress and strain, called modulus of elasticity, is found to be a characteristic of the material.

## Young's Modulus

For a given material, the magnitude of the strain produced is the same whether the stress is tensile or compressive. The ratio of tensile (or compressive) stress $(\sigma)$ to the longitudinal strain $(\varepsilon)$ is defined as Young's modulus and is denoted by the symbol $Y$.

$$
Y = \frac{\sigma}{\varepsilon}
$$

From the definitions of stress and strain, we have:

$$
\begin{array}{r l}
Y & = (F / A) / (\Delta L / L) \\
& = (F \times L) / (A \times \Delta L)
\end{array}
$$

Since strain is a dimensionless quantity, the unit of Young's modulus is the same as that of stress, which is N m $^{-2}$ or Pascal (Pa). From the data given in the table below, it is noticed that for metals Young's moduli are large.

Young's moduli and yield strengths of some materials

| Substance | Density ρ (kg m⁻³) | Young's modulus Y (10⁹ N m⁻²) | Ultimate strength σu (10⁶ N m⁻²) | Yield strength σy (10⁶ N m⁻²) |
| --- | --- | --- | --- | --- |
| Aluminium | 2710 | 70 | 110 | 95 |
| Copper | 8890 | 110 | 400 | 200 |
| Iron (wrought) | 7800-7900 | 190 | 330 | 170 |
| Steel | 7860 | 200 | 400 | 250 |
| Glass# | 2190 | 65 | 50 | — |
| Concrete | 2320 | 30 | 40 | — |
| Wood# | 525 | 13 | 50 | — |
| Bone# | 1900 | 9.4 | 170 | — |
| Polystyrene | 1050 | 3 | 48 | — |

\# Substance tested under compression

Therefore, these materials require a large force to produce small change in length. To increase the length of a thin steel wire of $0.1 \, cm^{2}$ cross-sectional area by 0.1%, a force of 2000 N is required. The force required to produce the same strain in aluminium, brass and copper wires having the same cross-sectional area are about 700 N, 900 N and 1100 N respectively. It means that steel is more elastic than copper, brass and aluminium. It is for this reason that steel is preferred in heavy-duty machines and in structural designs. Wood, bone, concrete and glass have rather small Young's moduli.

## Bulk Modulus

Not all stress is applied by pulling or pushing. When a body is submerged in a fluid, it undergoes a hydraulic stress (equal in magnitude to the hydraulic pressure). This leads to the decrease in the volume of the body thus producing a strain called volume strain. The ratio of hydraulic stress to the corresponding hydraulic strain is called bulk modulus. It is denoted by symbol B.

$$
B = - p / (\Delta V / V)
$$

The negative sign indicates the fact that with an increase in pressure, a decrease in volume occurs. That is, if p is positive, $\Delta V$ is negative. Thus for a system in equilibrium, the value of bulk modulus B is always positive. SI unit of bulk modulus is the same as that of pressure i.e., N m $^{-2}$ or Pa. The bulk moduli of a few common materials are given in the table below.

The reciprocal of the bulk modulus is called compressibility and is denoted by k. It is defined as the fractional change in volume per unit increase in pressure.

$$
k = (1 / B) = - (1 / \Delta p) \times (\Delta V / V)
$$

It can be seen from the data given in the table that the bulk moduli for solids are much larger than for liquids, which are again much larger than the bulk modulus for gases (air).

Bulk moduli (B) of some common materials

| Material | $B (10^{9} \text{ N m}^{-2} \text{ or GPa})$ |
| --- | --- |
| **Solids** | |
| Aluminium | 72 |
| Brass | 61 |
| Copper | 140 |
| Glass | 37 |
| Iron | 100 |
| Nickel | 260 |
| Steel | 160 |
| **Liquids** | |
| Water | 2.2 |
| Ethanol | 0.9 |
| Carbon disulphide | 1.56 |
| Glycerine | 4.76 |
| Mercury | 25 |
| **Gases** | |
| Air (at STP) | $1.0 \times 10^{-4}$ |

Thus, solids are the least compressible, whereas, gases are the most compressible. Gases are about a million times more compressible than solids! Gases have large compressibilities, which vary with pressure and temperature. The incompressibility of the solids is primarily due to the tight coupling between the neighbouring atoms. The molecules in liquids are also bound with their neighbours but not as strong as in solids. Molecules in gases are very poorly coupled to their neighbours.

## Worked example

Let us apply the concept of Young's modulus to a real-world scenario. Imagine you are designing a suspension bridge and need to calculate how much a steel cable will stretch under a heavy load. Suppose a steel cable has a cross-sectional area of $100 \, \text{mm}^2$ and a length of $100 \, \text{m}$. A tensile force of $10,000 \, \text{N}$ is applied to the cable. The Young's modulus of steel is $2.0 \times 10^{11} \, \text{Nm}^{-2}$.

First, we calculate the stress on the cable. The cross-sectional area in square metres is $100 \times 10^{-6} \, \text{m}^2$.

$$
\begin{array}{r l}
\text{Stress} & = \frac{F}{A} \\
& = \frac{10,000 \, \text{N}}{100 \times 10^{-6} \, \text{m}^2} \\
& = 1.0 \times 10^{8} \, \text{N m}^{-2}
\end{array}
$$

Next, we use the relationship between stress, strain, and Young's modulus to find the elongation.

$$
\begin{array}{r l}
\text{Strain} & = \frac{\text{Stress}}{Y} \\
& = \frac{1.0 \times 10^{8}}{2.0 \times 10^{11}} \\
& = 5.0 \times 10^{-4}
\end{array}
$$

The elongation $\Delta L$ is the strain multiplied by the original length $L$:

$$
\Delta L = \text{Strain} \times L = 5.0 \times 10^{-4} \times 100 \, \text{m} = 0.05 \, \text{m}
$$

So, the cable stretches by $5.0 \, \text{cm}$ under the load.

## Key points

*   Stress is the internal force per unit area within a material, measured in Pascals.
*   Strain is the fractional change in dimension, and it is dimensionless.
*   Hooke's law states that stress is proportional to strain for small deformations, with the constant of proportionality being the modulus of elasticity.
*   Young's modulus ($Y$) is the ratio of tensile or compressive stress to longitudinal strain, and it is a characteristic property of a material, with metals having large values.
*   Bulk modulus ($B$) is the ratio of hydraulic stress to volume strain, and it measures a material's resistance to compression, with solids having much larger values than liquids and gases.