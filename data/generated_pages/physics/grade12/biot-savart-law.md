---
{
  "concept": "Biot-Savart Law",
  "slug": "biot-savart-law",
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
    "completion_tokens": 2069,
    "prompt_tokens": 6729,
    "total_tokens": 8798,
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
  "generated_at": "2026-10-19T19:29:00",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part1_chapter4_016",
      "chapter": "chapter4",
      "section": "4.4 MAGNETIC FIELD DUE TO A CURRENT ELEMENT, BIOT-SAVART LAW"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part1_chapter4_017",
      "chapter": "chapter4",
      "section": "4.5 MAGNETIC FIELD ON THE AXIS OF A CIRCULAR"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part1_chapter4_040",
      "chapter": "chapter4",
      "section": "4.9.2 Circular current loop as a magnetic dipole"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1293,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "biot-savart law",
    "current element",
    "magnetic field",
    "permeability of free space",
    "right hand screw rule",
    "displacement vector",
    "circular loop"
  ]
}
---

# Biot-Savart Law

The Biot-Savart Law is the fundamental rule that connects an electric current to the magnetic field it creates. Whenever a wire carries a flow of charge, it generates a magnetic field around it, and this law tells us exactly how strong that field is at any point in space. It is the magnetic equivalent of Coulomb's law in electrostatics, providing a way to calculate the magnetic field produced by a small piece of current-carrying wire, known as a current element.

## The Law for a Current Element

To understand how a wire creates a magnetic field, we must look at the wire in tiny, infinitesimal pieces. Imagine a finite conductor XY carrying a steady current $I$. If we zoom in on a very small segment of this wire, we can call it an infinitesimal element $d\boldsymbol{l}$. To find the magnetic field at a specific point P, we need to know the distance and direction from this tiny wire segment to point P. We represent this spatial relationship with a displacement vector $\mathbf{r}$.

The Biot-Savart law states that the magnitude of the magnetic field $d\mathbf{B}$ produced by this tiny current element is directly proportional to the current $I$, the length of the element $|d\boldsymbol{l}|$, and the sine of the angle $\theta$ between the current element and the displacement vector. It is inversely proportional to the square of the distance $r$ from the element to the point.

The direction of this magnetic field is always perpendicular to the plane that contains the current element $d\boldsymbol{l}$ and the displacement vector $\mathbf{r}$.

In vector notation, we write the Biot-Savart law as:

$$
d\mathbf{B} = \frac{\mu_0}{4\pi} \frac{I \, d\boldsymbol{\ell} \times \mathbf{r}}{r^3}
$$

where $\mu_0$ is the permeability of free space. In SI units, this constant is fixed to be equal to $4\pi \times 10^{-7}$ in magnitude.

The direction of the cross-product $d\boldsymbol{\ell} \times \mathbf{r}$ is determined by the Right Hand Screw rule. To apply this, look at the plane containing the vectors $d\boldsymbol{\ell}$ and $\mathbf{r}$. Imagine moving from the first vector towards the second vector. If this movement is anticlockwise, the resultant direction of the magnetic field is towards you. If the movement is clockwise, the resultant is away from you.

## The Magnetic Field of a Circular Loop

While the law above calculates the field from a single, tiny wire segment, we often need to find the total magnetic field produced by a complete wire shape, such as a circular loop. To do this, we must sum up the effects of all the infinitesimal current elements that make up the loop.

Consider a circular loop of radius $R$ carrying a steady current $I$. Let us place the loop in the y-z plane with its centre at the origin O. We wish to calculate the magnetic field at a point P located on the x-axis at a distance $x$ from the centre.

For any single conducting element $dl$ on the loop, the magnitude of the magnetic field $dB$ is given by the Biot-Savart law.

$$
dB = \frac{\mu_0}{4\pi} \frac{I |d\boldsymbol{l} \times \boldsymbol{r}|}{r^3}
$$

Because any element of the loop is perpendicular to the displacement vector from the element to the axial point P, the magnitude of the cross-product simplifies to $|dl \times r| = r \, dl$.

$$
dB = \frac{\mu_0}{4\pi} \frac{I \, dl}{x^2 + R^2}
$$

The direction of $dB$ is perpendicular to the plane formed by $dl$ and $r$. It has an x-component $dB_x$ and a component perpendicular to the x-axis, $dB_{\perp}$. When we sum the contributions of all the elements around the entire loop, the components perpendicular to the x-axis cancel each other out. For example, the $dB_{\perp}$ component due to one element is exactly cancelled by the contribution due to the diametrically opposite element on the loop.

Thus, only the x-component survives. The net contribution along the x-direction can be obtained by integrating $dB_x = dB \cos \theta$ over the loop.

$$
dB_x = \frac{\mu_0 I \, dl}{4\pi} \frac{R}{(x^2 + R^2)^{3/2}}
$$

The summation of all the infinitesimal elements $dl$ over the loop yields $2\pi R$, which is the circumference of the loop. Integrating this over the entire loop gives the total magnetic field at point P.

$$
\mathbf{B} = B_x \hat{\mathbf{i}} = \frac{\mu_0 I R^2}{2 (x^2 + R^2)^{3/2}} \hat{\mathbf{i}}
$$

As a special case, we can find the magnetic field at the exact centre of the loop. Here, the distance $x$ is 0. Substituting $x = 0$ into the equation gives.

$$
\mathbf{B}_0 = \frac{\mu_0 I}{2 R} \hat{\mathbf{i}}
$$

The direction of the magnetic field for a circular loop is given by the right-hand thumb rule. Curl the palm of your right hand around the circular wire with the fingers pointing in the direction of the current. The right-hand thumb gives the direction of the magnetic field.

## Worked example

Let us apply the rules stated in the Biot-Savart law to a practical problem. Imagine a long wire carrying a current of 12 A that runs along a straight line, then bends into a semicircular arc of radius 2.0 cm, then continues along the same straight line. The two straight parts point directly towards and away from the centre O of the arc. We want to find the magnetic field B at O.

For the straight segments of the wire, which lie along lines passing through O, the current element $dl$ and the displacement vector $r$ are parallel to each other. According to the cross-product rule, when two vectors are parallel, their cross-product is zero. Therefore, the straight segments do not contribute to the magnitude of the magnetic field.

For the semicircular arc itself, the contribution to the magnetic field differs from that of a full circular loop. For all segments of the semicircular arc, the cross-products $dl \times r$ are all parallel to each other, pointing into the plane of the paper. Because all such contributions add up in magnitude, the direction of B for a semicircular arc is given by the right-hand rule and is normal to the plane of the paper.

The magnitude of the magnetic field for a full circular loop is given by $B = \frac{\mu_0 I}{2R}$. Since our arc is only a semicircle, the contribution to B is exactly half that of a full circular loop, that is, $B = \frac{\mu_0 I}{4R}$.

Substituting the values, where $I = 12$ A, $R = 2.0$ cm, and $\mu_0 = 4\pi \times 10^{-7}$ T m/A, we get:

$$
B = \frac{1}{2} \times \frac{4\pi \times 10^{-7} \times 12}{2 \times 2.0 \times 10^{-2}} = 1.9 \times 10^{-4} \text{ T}
$$

The direction of this field is normal to the plane of the paper and going into it. If the wire were bent into a semicircular arc of the same radius but in the opposite way, the magnitude of $\mathbf{B}$ would remain the same, but the direction would be opposite to that calculated above.

## Key points

*   The Biot-Savart law relates a steady current $I$ to the magnetic field $d\mathbf{B}$ produced by an infinitesimal current element $I d\boldsymbol{\ell}$: $d\mathbf{B} = \frac{\mu_0}{4\pi} \frac{I d\boldsymbol{\ell} \times \mathbf{r}}{r^3}$.
*   The magnitude of the magnetic field is proportional to the current $I$, the length of the element $|d\boldsymbol{l}|$, and $\sin \theta$, and inversely proportional to the square of the distance $r$.
*   The direction of the magnetic field is perpendicular to the plane containing the current element and the displacement vector, determined by the Right Hand Screw rule.
*   For a circular loop, the perpendicular components of the magnetic field cancel out, leaving only the axial component.
*   The magnetic field at the centre of a circular loop of radius $R$ carrying current $I$ is $B_0 = \frac{\mu_0 I}{2R}$.