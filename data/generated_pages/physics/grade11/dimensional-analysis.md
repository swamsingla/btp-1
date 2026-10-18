---
{
  "concept": "Dimensional Analysis",
  "slug": "dimensional-analysis",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Units and Measurement",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1734,
    "prompt_tokens": 5545,
    "total_tokens": 7279,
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
  "generated_at": "2026-10-18T21:57:12",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter1_021",
      "chapter": "chapter1",
      "section": "1.6 DIMENSIONAL ANALYSIS AND ITS APPLICATIONS"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter1_022",
      "chapter": "chapter1",
      "section": "1.6.1 Checking the Dimensional Consistency of Equations"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part1_chapter1_020",
      "chapter": "chapter1",
      "section": "1.5 DIMENSIONAL FORMULAE AND DIMENSIONAL EQUATIONS"
    },
    {
      "ref": "S4",
      "passage_id": "g11_physics_part1_chapter1_015",
      "chapter": "chapter1",
      "section": "1.3.3 Rules for Determining the Uncertainty in the Results of Arithmetic Calculations"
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
    "explanatory_paragraphs_without_a_citation": 4,
    "words": 1165,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "dimensional analysis",
    "dimensions",
    "dimensional formula",
    "dimensional equation",
    "principle of homogeneity",
    "dimensional consistency",
    "base quantities",
    "physical quantity",
    "dimensionless quantity"
  ]
}
---

# Dimensional Analysis

Dimensional analysis is a powerful tool in physics that helps us understand the fundamental nature of physical quantities. It is based on the idea that only those physical quantities that have the same dimensions can be added or subtracted from one another. This means you cannot add a velocity to a force, or subtract an electric current from a thermodynamic temperature. By understanding the dimensions of physical quantities, we can deduce certain relations among different physical quantities and check the derivation, accuracy, and dimensional consistency or homogeneity of various mathematical expressions. The recognition of concepts of dimensions, which guide the description of physical behaviour, is of basic importance.

## Dimensions and Dimensional Formulae

The expression which shows how and which of the base quantities represent the dimensions of a physical quantity is called the dimensional formula of the given physical quantity. For example, the dimensional formula of the volume is $[M^{\circ} L^{3} T^{\circ}]$, and that of speed or velocity is $[M^{\circ} L T^{-1}]$. Similarly, $[M^{\circ} L T^{-2}]$ is the dimensional formula of acceleration and $[M L^{-3} T^{\circ}]$ that of mass density. 

An equation obtained by equating a physical quantity with its dimensional formula is called the dimensional equation of the physical quantity. Thus, the dimensional equations are the equations, which represent the dimensions of a physical quantity in terms of the base quantities. For example, the dimensional equations of volume $[V]$, speed $[v]$, force $[F]$ and mass density $[\rho]$ may be expressed as

$$
\begin{array}{l}
[ V ] = [ M ^ {0} L ^ {3} T ^ {0} ] \\
[ v ] = [ M ^ {0} L T ^ {-1} ] \\
[ F ] = [ M L T ^ {-2} ] \\
[ \rho ] = [ M L ^ {-3} T ^ {0} ]
\end{array}
$$

## Checking the Dimensional Consistency of Equations

The magnitudes of physical quantities may be added together or subtracted from one another only if they have the same dimensions. In other words, we can add or subtract similar physical quantities. This simple principle called the principle of homogeneity of dimensions in an equation is extremely useful in checking the correctness of an equation. If the dimensions of all the terms are not same, the equation is wrong. Hence, if we derive an expression for the length (or distance) of an object, regardless of the symbols appearing in the original mathematical relation, when all the individual dimensions are simplified, the remaining dimension must be that of length. Similarly, if we derive an equation of speed, the dimensions on both the sides of equation, when simplified, must be of length/time, or $[L T^{-1}]$.

Let us test the dimensional consistency or homogeneity of the equation

$$
x = x _ {0} + v _ {0} t + (1 / 2) a t ^ {2}
$$

for the distance $x$ travelled by a particle or body in time $t$ which starts from the position $x_{0}$ with an initial velocity $v_{0}$ at time $t = 0$ and has uniform acceleration $a$ along the direction of motion. The dimensions of each term may be written as

$$
\begin{array}{r l}
& [ x ] = [ \mathrm{L} ] \\
& [ x _ {0} ] = [ \mathrm{L} ] \\
& [ v _ {0} t ] = [ \mathrm{LT} ^ {- 1} ] [ \mathrm{T} ] \\
& \quad = [ \mathrm{L} ] \\
& [ (1 / 2) a t ^ {2} ] = [ \mathrm{LT} ^ {- 2} ] [ \mathrm{T} ^ {2} ] \\
& \quad = [ \mathrm{L} ]
\end{array}
$$

As each term on the right hand side of this equation has the same dimension, namely that of length, which is same as the dimension of left hand side of the equation, hence this equation is a dimensionally correct equation.

## The Limitations of Dimensional Analysis

Dimensions are customarily used as a preliminary test of the consistency of an equation, when there is some doubt about the correctness of the equation. However, the dimensional consistency does not guarantee correct equations. It is uncertain to the extent of dimensionless quantities or functions. The arguments of special functions, such as the trigonometric, logarithmic and exponential functions must be dimensionless. A pure number, ratio of similar physical quantities, such as angle as the ratio (length/length), refractive index as the ratio (speed of light in vacuum/speed of light in medium) etc., has no dimensions.

Now we can test the dimensional consistency or homogeneity of the equation

$$
\frac {1}{2} m v ^ {2} = m g h
$$

where $m$ is the mass of the body, $v$ its velocity, $g$ is the acceleration due to gravity and $h$ is the height. The dimensions of LHS are

$$
\begin{array}{r l}
\left[ \mathrm{M} \right] & \left[ \mathrm{L} \mathrm{T} ^ {-1} \right] ^ {2} = \left[ \mathrm{M} \right] \left[ \mathrm{L} ^ {2} \mathrm{T} ^ {-2} \right] \\
& = \left[ \mathrm{M} \mathrm{L} ^ {2} \mathrm{T} ^ {-2} \right]
\end{array}
$$

The dimensions of RHS are

$$
\begin{array}{r}
\mathrm {[M][L T ^ {-2} ] [L] = [M][L^ {2} T^ {-2} ]} \\
= [ \mathrm {ML ^ {2} T^ {-2}} ]
\end{array}
$$

The dimensions of LHS and RHS are the same and hence the equation is dimensionally correct.

## Worked Example

Every correct formula or equation must have the same dimensions on both sides of the equation. Also, only quantities with the same physical dimensions can be added or subtracted.

Suppose we are given five candidate formulas for the kinetic energy $K$ of a body of mass $m$, speed $v$ and acceleration $a$: (a) $K = m^{2}v^{3}$; (b) $K = \frac{1}{2}mv^{2}$; (c) $K = ma$; (d) $K = \frac{3}{16}mv^{2}$; (e) $K = \frac{1}{2}mv^{2} + ma$. Which can be ruled out?

The dimensions of the quantity on the right side are $[M^{2} L^{3} T^{-3}]$ for (a); $[M L^{2} T^{-2}]$ for (b) and (d); $[M L T^{-2}]$ for (c). The quantity on the right side of (e) has no proper dimensions since two quantities of different dimensions have been added. Since the kinetic energy $K$ has the dimensions of $[M L^{2} T^{-2}]$, formulas (a), (c) and (e) are ruled out. Note that dimensional arguments cannot tell which of the two, (b) or (d), is the correct formula, because pure numbers such as $\frac{1}{2}$ and $\frac{3}{16}$ have no dimensions.

## Key points

*   Only those physical quantities can be added or subtracted which have the same dimensions.
*   The expression which shows how and which of the base quantities represent the dimensions of a physical quantity is called the dimensional formula of the given physical quantity.
*   An equation obtained by equating a physical quantity with its dimensional formula is called the dimensional equation of the physical quantity.
*   If the dimensions of all the terms are not same, the equation is wrong.
*   A dimensionally correct equation need not be actually an exact (correct) equation, but a dimensionally wrong (incorrect) or inconsistent equation must be wrong.