---
{
  "concept": "Hyperbola",
  "slug": "hyperbola",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1459,
    "prompt_tokens": 6483,
    "total_tokens": 7942,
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
  "generated_at": "2026-10-18T20:20:21",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter10_025",
      "chapter": "chapter10",
      "section": "10.6 Hyperbola"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_026",
      "chapter": "chapter10",
      "section": "10.6.1 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter10_017",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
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
    "words": 880,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 880 words, under 1050"
    ]
  },
  "terms": [
    "hyperbola",
    "foci",
    "centre",
    "transverse axis",
    "conjugate axis",
    "vertices",
    "eccentricity"
  ]
}
---

# Hyperbola

A hyperbola is a fascinating curve that belongs to the family of conic sections. You may already know that a parabola and an ellipse are also conic sections, but the hyperbola has a unique shape. When a plane cuts both halves (nappes) of a double cone, the resulting curve consists of two separate, mirror-image branches. Unlike an ellipse where the sum of distances to two fixed points is constant, a hyperbola is defined by the difference of distances. This property makes it highly relevant in fields like astronomy for describing the paths of comets and in engineering for designing cooling towers and certain types of lenses.

## The Geometric Definition and Key Terms

To understand the hyperbola, we must first look at its geometric definition. A hyperbola is the set of all points in a plane, the difference of whose distances from two fixed points in the plane is a constant. The two fixed points are called the foci of the hyperbola. The mid-point of the line segment joining the foci is called the centre of the hyperbola. The line through the foci is called the transverse axis and the line through the centre and perpendicular to the transverse axis is called the conjugate axis. The points at which the hyperbola intersects the transverse axis are called the vertices of the hyperbola.

We denote the distance between the two foci by $2c$, the distance between two vertices (the length of the transverse axis) by $2a$ and we define the quantity $b$ as $b = \sqrt{c^{2} - a^{2}}$. Also $2b$ is the length of the conjugate axis. 

To find the constant difference, we can consider the vertices. Let $A$ and $B$ be the two vertices, with $A$ nearer to $F_1$ and $B$ nearer to $F_2$. Taking the point $P$ at $B$ and then at $A$, the definition of the hyperbola gives $\mathrm{BF}_1 - \mathrm{BF}_2 = \mathrm{AF}_2 - \mathrm{AF}_1$. By symmetry $\mathrm{AF}_1 = \mathrm{BF}_2$, so $\mathrm{BF}_1 - \mathrm{BF}_2 = \mathrm{BF}_1 - \mathrm{AF}_1 = \mathrm{AB} = 2a$. So the constant difference is $2a$.

## The Standard Equation

The equation of a hyperbola is simplest if the centre of the hyperbola is at the origin and the foci are on the x-axis or y-axis. Let's derive the equation for the hyperbola with foci on the x-axis. Let $F_{1}$ and $F_{2}$ be the foci and O be the mid-point of the line segment $F_{1}F_{2}$. Let the line from O through $\mathrm{F}_2$ be the positive $x$-axis and that through $\mathrm{F}_1$ the negative $x$-axis. Let the line through O perpendicular to the $x$-axis be the $y$-axis. Let the coordinates of $\mathrm{F}_1$ be $(-c,0)$ and $\mathrm{F}_2$ be $(c,0)$. Let $P(x,y)$ be any point on the right branch, so that $F_1$ is the farther focus and $F_2$ the closer one, and the difference (farther minus closer) is $2a$. So $PF_{1}-PF_{2}=2a$.

Using the distance formula, we have $\sqrt {(x + c) ^ {2} + y ^ {2}} - \sqrt {(x - c) ^ {2} + y ^ {2}} = 2 a$. Squaring both sides and simplifying, we get $\frac {x ^ {2}}{a ^ {2}} - \frac {y ^ {2}}{c ^ {2} - a ^ {2}} = 1$. Since $c ^ {2} - a ^ {2} = b ^ {2}$, the equation becomes $\frac {x ^ {2}}{a ^ {2}} - \frac {y ^ {2}}{b ^ {2}} = 1$.

Conversely, let $\mathrm{P}(x,y)$ satisfy the above equation with $0 < a < c$. Then $y ^ {2} = b ^ {2} \left(\frac {x ^ {2} - a ^ {2}}{a ^ {2}}\right)$. Therefore, for $x \geq a$, $PF_{1} = a + \frac {c}{a} x$ and $PF_{2} = \frac {c}{a} x - a$. Thus, $PF_{1} - PF_{2} = 2a$.

From the equation, $\frac{x^2}{a^2} = 1 + \frac{y^2}{b^2} \geq 1$, so $x^2 \geq a^2$. Hence no part of the curve lies between the lines $x = -a$ and $x = a$.

Also, note that if $\mathrm{P}$ is to the left of the line $x = -a$, then $PF_{2}-PF_{1}=2a$.

## Eccentricity

Just like an ellipse, the ratio $e = \frac{c}{a}$ is called the eccentricity of the hyperbola. Since $c^2 = a^2 + b^2 > a^2$, we have $c > a$, so the eccentricity is always greater than one. In terms of the eccentricity, the foci are at a distance of $ae$ from the centre.

## Worked example

Let's consider a hyperbola with $a = 3$ and $b = 4$. We can find $c$ using the relationship $c^2 = a^2 + b^2$. So, $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, which means $c = 5$. The standard equation of this hyperbola is $\frac{x^2}{9} - \frac{y^2}{16} = 1$. The length of the transverse axis is $2a = 6$ and the length of the conjugate axis is $2b = 8$. The vertices are $(-3, 0)$ and $(3, 0)$, the foci are $(-5, 0)$ and $(5, 0)$, and the eccentricity is $e = \frac{c}{a} = \frac{5}{3}$.

## Key points

*   A hyperbola is defined as the set of all points where the difference of distances from two fixed points (foci) is constant.
*   The standard equation of a hyperbola with its centre at the origin and transverse axis along the x-axis is $\frac{x^{2}}{a^{2}} - \frac{y^{2}}{b^{2}} = 1$.
*   The eccentricity of a hyperbola is given by $e = \frac{c}{a}$ and is always greater than one.
*   The hyperbola is symmetric with respect to both the axes, and no portion of the curve lies between the lines $x = -a$ and $x = a$.
*   The quantities $a$, $b$ and $c$ are related by $c^{2} = a^{2} + b^{2}$, with $c > a$.