---
{
  "concept": "Ellipse",
  "slug": "ellipse",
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
    "completion_tokens": 2020,
    "prompt_tokens": 7295,
    "total_tokens": 9315,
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
  "generated_at": "2026-10-18T20:20:04",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter10_015",
      "chapter": "chapter10",
      "section": "10.5 Ellipse"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_017",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter10_021",
      "chapter": "chapter10",
      "section": "10.5.4 Latus rectum"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter10_030",
      "chapter": "chapter10",
      "section": "10.6.3 Latus rectum"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1116,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "ellipse",
    "foci",
    "centre",
    "major axis",
    "minor axis",
    "vertices",
    "semi-major axis",
    "semi-minor axis",
    "eccentricity",
    "standard equation",
    "latus rectum"
  ]
}
---

# Ellipse

An ellipse is a fundamental shape in mathematics that appears frequently in the real world. From the orbits of planets around the Sun to the shape of certain bridges and architectural arches, this curve is everywhere. Understanding its properties is essential for advanced geometry and physics.

## Definition and Basic Parts

An ellipse is the set of all points in a plane, the sum of whose distances from two fixed points in the plane is a constant. The two fixed points are called the foci (plural of 'focus') of the ellipse. The midpoint of the line segment joining the foci is called the centre of the ellipse. The line segment through the foci of the ellipse is called the major axis, and the line segment through the centre and perpendicular to the major axis is called the minor axis. The end points of the major axis are called the vertices of the ellipse.

We denote the length of the major axis by $2a$, the length of the minor axis by $2b$, and the distance between the foci by $2c$. Thus, the length of the semi-major axis is $a$ and the semi-minor axis is $b$. The constant sum of the distances of a point on the ellipse from the two fixed points is always greater than the distance between the two fixed points.

## The Fundamental Relationship

There is a crucial mathematical relationship connecting the semi-major axis, the semi-minor axis, and the distance of the focus from the centre. Consider a point $Q$ at one end of the minor axis. The sum of the distances from the point $Q$ to the foci is $\sqrt{b^2 + c^2} + \sqrt{b^2 + c^2} = 2 \sqrt{b^2 + c^2}$. Since both $Q$ and the endpoints of the major axis lie on the ellipse, by the definition of ellipse, we have $2 \sqrt{b^2 + c^2} = 2a$, which simplifies to $a = \sqrt{b^2 + c^2}$ or $a^2 = b^2 + c^2$. This means that $c = \sqrt{a^2 - b^2}$.

## Eccentricity

The eccentricity of an ellipse is the ratio of the distances from the centre of the ellipse to one of the foci and to one of the vertices of the ellipse. Eccentricity is denoted by $e$, i.e., $e = \frac{c}{a}$. Since $c^2 = a^2 - b^2 < a^2$, we have $c < a$, so $0 < e < 1$; the closer $e$ is to $0$, the rounder the ellipse. Since the focus is at a distance of $c$ from the centre, in terms of the eccentricity, the focus is at a distance of $ae$ from the centre.

## The Standard Equation

The equation of an ellipse is simplest if the centre of the ellipse is at the origin and the foci are on the x-axis or y-axis. Let $F_1$ and $F_2$ be the foci and $O$ be the midpoint of the line segment $F_1F_2$. Let $O$ be the origin and the line from $O$ through $F_2$ be the positive x-axis and that through $F_1$ as the negative x-axis. Let the line through $O$ perpendicular to the x-axis be the y-axis. Let the coordinates of $F_1$ be $(-c, 0)$ and $F_2$ be $(c, 0)$.

Let $P(x, y)$ be any point on the ellipse such that the sum of the distances from $P$ to the two foci be $2a$.
$$ \mathrm{PF}_1 + \mathrm{PF}_2 = 2a $$
Using the distance formula, we have
$$ \sqrt{(x + c)^2 + y^2} + \sqrt{(x - c)^2 + y^2} = 2a $$
Squaring both sides, simplifying, and squaring again, we get
$$ \frac{x^2}{a^2} + \frac{y^2}{a^2 - c^2} = 1 $$
Since $c^2 = a^2 - b^2$, this becomes
$$ \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 $$
Hence any point on the ellipse satisfies $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. Conversely, any point that satisfies this equation lies on the ellipse.

From this equation, it follows that for every point $P(x, y)$ on the ellipse, we have $\frac{x^2}{a^2} = 1 - \frac{y^2}{b^2} \leq 1$, i.e., $x^2 \leq a^2$, so $-a \leq x \leq a$. Therefore, the ellipse lies between the lines $x = -a$ and $x = a$ and touches these lines. Similarly, the ellipse lies between the lines $y = -b$ and $y = b$ and touches these lines.

If the major axis is along the y-axis, the equation is $\frac{x^2}{b^2} + \frac{y^2}{a^2} = 1$. These two equations are known as standard equations of the ellipses.

## Latus Rectum

The latus rectum of an ellipse is a line segment perpendicular to the major axis through any of the foci and whose end points lie on the ellipse. To find the length of the latus rectum of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

Let the latus rectum through the focus $F_2$ meet the ellipse at $A$ and $B$, and let the length of $AF_2$ be $l$. Then the coordinates of $A$ are $(c, l)$, i.e., $(ae, l)$. Since $A$ lies on the ellipse, we have
$$ \frac{(ae)^2}{a^2} + \frac{l^2}{b^2} = 1 $$
$$ \Rightarrow l^2 = b^2(1 - e^2) $$
But $e^2 = \frac{c^2}{a^2} = \frac{a^2 - b^2}{a^2} = 1 - \frac{b^2}{a^2}$.
$$ l^2 = \frac{b^4}{a^2}, \text{i.e.,} l = \frac{b^2}{a} $$
Since the ellipse is symmetric with respect to the x-axis, $AF_2 = F_2B$ and so the length of the latus rectum is $\frac{2b^2}{a}$.

## Worked example

Let's apply these rules to find the properties of the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$. Since the denominator of $\frac{x^2}{25}$ is larger than the denominator of $\frac{y^2}{9}$, the major axis is along the x-axis. Comparing the given equation with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we get $a = 5$ and $b = 3$. Also $c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} = 4$.

Therefore, the coordinates of the foci are $(-4, 0)$ and $(4, 0)$, vertices are $(-5, 0)$ and $(5, 0)$. The length of the major axis is $2a = 10$ units, the length of the minor axis is $2b = 6$ units, the eccentricity is $e = \frac{c}{a} = \frac{4}{5}$, and the latus rectum is $\frac{2b^2}{a} = \frac{2 \times 9}{5} = \frac{18}{5}$.

## Key points

- An ellipse is the set of all points in a plane where the sum of the distances from two fixed points (foci) is a constant.
- The standard equation of an ellipse with its centre at the origin and major axis along the x-axis is $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.
- The relationship between the semi-major axis, semi-minor axis, and the distance to the focus is given by $a^2 = b^2 + c^2$.
- The eccentricity $e$ is the ratio $\frac{c}{a}$, where $0 < e < 1$.
- The length of the latus rectum is given by the formula $\frac{2b^2}{a}$.