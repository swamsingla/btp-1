---
{
  "concept": "Electric Potential and Potential Difference",
  "slug": "electric-potential",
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
    "completion_tokens": 2038,
    "prompt_tokens": 5689,
    "total_tokens": 7727,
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
  "generated_at": "2026-10-19T19:30:25",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part1_chapter2_018",
      "chapter": "chapter2",
      "section": "2.6.1 Relation between field and potential"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part1_chapter2_007",
      "chapter": "chapter2",
      "section": "2.3 POTENTIAL DUE TO A POINT CHARGE"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part1_chapter2_016",
      "chapter": "chapter2",
      "section": "2.6 EQUIPOTENTIAL SURFACES"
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
    "words": 1348,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "electric potential",
    "potential difference",
    "equipotential surfaces",
    "electric field",
    "point charge"
  ]
}
---

# Electric Potential and Potential Difference

Electric potential and potential difference are the driving forces behind the movement of electric charges in a circuit. Just as water requires a pressure difference to flow through a horizontal pipe, electric charges require a difference in electric pressure to move through a conducting wire. This electric pressure difference is what causes charges to flow, producing an electric current. Without this driving force, electrons remain stationary in a conductor.

The potential difference between two points is the work done per unit positive charge in moving a test charge from one point to the other without accelerating it, $V_B - V_A = W_{AB}/q$. Its SI unit is the volt, where $1\ \mathrm{V} = 1\ \mathrm{J\,C^{-1}}$. Because the electrostatic force is conservative, this work depends only on the end points and not on the path.

## Relation Between Field and Potential

The electric field is a vector quantity that exerts a force on a charged particle. This page explores how the electric field is mathematically related to the electric potential at a specific location. The electric field is in the direction in which the potential decreases steepest.

Consider two close equipotential surfaces, surface 1 at potential $V$ and surface 2 at potential $V + \delta V$, where $\delta V$ is the change in $V$ in the direction of the electric field $\mathbf{E}$. Let P be a point on surface 1, and let $\delta l$ be the perpendicular distance of surface 2 from P. Imagine that a unit positive charge is moved along this perpendicular from surface 2 to surface 1 against the electric field. The work done in this process is $|E| \delta l$.

This work equals the potential difference between the two surfaces, $V - (V + \delta V)$. Thus, we have the equation:

$$
\left| \mathbf {E} \right| \delta l = V - (V + \delta V) = - \delta V
$$

$$
\text{i.e.,} | \mathbf {E} | = - \frac {\delta V}{\delta l}
$$

Since $\delta V$ is negative, $\delta V = -|\delta V|$. We can rewrite the equation above as:

$$
\left| \mathbf {E} \right| = - \frac {\delta V}{\delta l} = + \frac {\left| \delta V \right|}{\delta l}
$$

We thus arrive at two important conclusions concerning the relation between electric field and potential.

(i) Electric field is in the direction in which the potential decreases steepest.
(ii) Its magnitude is given by the change in the magnitude of potential per unit displacement normal to the equipotential surface at the point.

## Potential Due to a Point Charge

The potential at a point in an electric field due to a single point charge is a scalar quantity. It represents the work required to bring a unit positive test charge from infinity to that specific point. The potential due to a point charge depends on the magnitude of the charge and the distance from the charge.

Consider a point charge $Q$ at the origin. For definiteness, take $Q$ to be positive. We wish to determine the potential at any point $P$ with position vector $r$ from the origin. For that we must calculate the work done in bringing a unit positive test charge from infinity to the point $P$. For $Q > 0$, the work done against the repulsive force on the test charge is positive. Since work done is independent of the path, we choose a convenient path – along the radial direction from infinity to the point $P$.

At some intermediate point $P'$ on the path, the electrostatic force on a unit positive charge is:

$$
\frac {Q \times 1}{4 \pi \varepsilon_ {0} r ^ {\prime 2}} \hat {\mathbf {r}} ^ {\prime}
$$

where $\hat{r}^{\prime}$ is the unit vector along OP'. Work done against this force in moving the charge from $r^{\prime}$ to $r^{\prime} + \Delta r^{\prime}$ is:

$$
\Delta W = - \frac {Q}{4 \pi \varepsilon_ {0} r ^ {\prime 2}} \Delta r ^ {\prime}
$$

The negative sign appears because for $\Delta r' < 0$, $\Delta W$ is positive. Total work done (W) by the external force is obtained by integrating this expression from $r' = \infty$ to $r' = r$:

$$
W = - \int_ {\infty} ^ {r} \frac {Q}{4 \pi \varepsilon_ {0} r ^ {\prime 2}} d r ^ {\prime} = \frac {Q}{4 \pi \varepsilon_ {0} r}
$$

This, by definition is the potential at $\mathrm{P}$ due to the charge $Q$:

$$ V (r) = \frac {Q}{4 \pi \varepsilon_ {0} r} $$

This result is true for any sign of the charge $Q$, though we considered $Q > 0$ in its derivation. For $Q < 0$, $V < 0$, i.e., work done (by the external force) per unit positive test charge in bringing it from infinity to the point is negative. This is equivalent to saying that work done by the electrostatic force in bringing the unit positive charge from infinity to the point $P$ is positive. This is as it should be, since for $Q < 0$, the force on a unit positive test charge is attractive, so that the electrostatic force and the displacement (from infinity to $P$) are in the same direction. Finally, we note that this result is consistent with the choice that potential at infinity be zero.

## Equipotential Surfaces

Equipotential surfaces are imaginary surfaces in an electric field where the electric potential is the same at every point on the surface. These surfaces are always perpendicular to the electric field lines.

For a single charge $q$, equipotential surfaces are spherical surfaces centred at the charge. Now the electric field lines for a single charge $q$ are radial lines starting from or ending at the charge, depending on whether $q$ is positive or negative. Clearly, the electric field at every point is normal to the equipotential surface passing through that point. This is true in general: for any charge configuration, equipotential surface through a point is normal to the electric field at that point.

The proof of this statement is simple. If the field were not normal to the equipotential surface, it would have non-zero component along the surface. To move a unit test charge against the direction of the component of the field, work would have to be done. But this is in contradiction to the definition of an equipotential surface: there is no potential difference between any two points on the surface and no work is required to move a test charge on the surface. The electric field must, therefore, be normal to the equipotential surface at every point.

For a uniform electric field $\mathbf{E}$, say, along the $x$-axis, the equipotential surfaces are planes normal to the $x$-axis, i.e., planes parallel to the $y-z$ plane.

## Worked Example

Consider a scenario where we need to calculate the potential at a point $P$ due to a charge of $3 \times 10^{-8} \mathrm{C}$ located $15 \mathrm{~cm}$ away. We use the formula for potential due to a point charge:

$$ V (r) = \frac {Q}{4 \pi \varepsilon_ {0} r} $$

Substituting the given values, we calculate:

$$ V = 9 \times 10^9 \mathrm{Nm} ^ {2} \mathrm{C} ^ {- 2} \times \frac {3 \times 10 ^ {- 8} \mathrm{C}}{0.15 \mathrm{m}} = 1.8 \times 10^3 \mathrm{V} $$

Hence, the potential at point $P$ is $1800 \mathrm{~V}$. Because potential is a scalar, the potential due to several point charges is simply the algebraic sum of the potentials due to each charge. For example, if a second charge of $-3 \times 10^{-8}\ \mathrm{C}$ were also $15\ \mathrm{cm}$ from $P$, its potential of $-1800\ \mathrm{V}$ would cancel the first, giving $V = 0$ at $P$.

## Key points

- Electric field is in the direction in which the potential decreases steepest, and its magnitude is given by the change in the magnitude of potential per unit displacement normal to the equipotential surface at the point.
- The potential at a point in an electric field due to a single point charge is given by $V(r) = \frac{Q}{4\pi\varepsilon_0 r}$, which is true for any sign of the charge $Q$.
- For a single charge $q$, equipotential surfaces are spherical surfaces centred at the charge, and the electric field is normal to the equipotential surface at every point.
- Work done in bringing a unit positive test charge from infinity to a point is positive for $Q > 0$ and negative for $Q < 0$.
- Work done is independent of the path taken to bring the charge from infinity to the point $P$.