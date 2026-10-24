---
{
  "concept": "Vectors — Introduction",
  "slug": "vectors",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Vectors",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1743,
    "prompt_tokens": 3839,
    "total_tokens": 5582,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    950,
    1450
  ],
  "generated_at": "2026-10-19T04:07:46",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_001",
      "chapter": "chapter4",
      "section": "10.1 Introduction"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter4_002",
      "chapter": "chapter4",
      "section": "10.2 Some Basic Concepts"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 979,
    "target_words": [
      950,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "scalar",
    "vector",
    "magnitude",
    "direction",
    "directed line segment",
    "initial point",
    "terminal point",
    "position vector",
    "direction cosines",
    "direction ratios"
  ]
}
---

# Vectors — Introduction

In our day to day life, we come across many queries such as – What is your height? How should a football player hit the ball to give a pass to another player of his team? Observe that a possible answer to the first query may be 1.6 meters, a quantity that involves only one value (magnitude) which is a real number. Such quantities are called scalars. However, an answer to the second query is a quantity (called force) which involves muscular strength (magnitude) and direction (in which another player is positioned). Such quantities are called vectors. In mathematics, physics and engineering, we frequently come across with both types of quantities.

## Scalars and Vectors

A quantity that has magnitude as well as direction is called a vector. Notice that a directed line segment is a vector, denoted as $\overline{\mathrm{AB}}$ or simply as $\vec{a}$, and read as 'vector $\overline{\mathrm{AB}}$' or 'vector $\vec{a}$'. The point A from where the vector AB starts is called its initial point, and the point B where it ends is called its terminal point. The distance between initial and terminal points of a vector is called the magnitude (or length) of the vector, denoted as $|\overline{AB}|$, or $|\vec{a}|$, or $a$. The arrow indicates the direction of the vector.

Since the length is never negative, the notation $|\vec{a}| < 0$ has no meaning.

Scalar quantities include length, mass, time, distance, speed, area, volume, temperature, work, money, voltage, density and resistance. Vector quantities include displacement, velocity, acceleration, force, weight, momentum and electric field intensity.

## Directed Line Segments

Let $l$ be any straight line in plane or three dimensional space. This line can be given two directions by means of arrowheads. A line with one of these directions prescribed is called a directed line. Now observe that if we restrict the line $l$ to the line segment AB, then a magnitude is prescribed on the line $l$ with one of the two directions, so that we obtain a directed line segment. Thus, a directed line segment has magnitude as well as direction.

## Position Vectors

Consider the three dimensional right handed rectangular coordinate system. Consider a point P in space, having coordinates $(x,y,z)$ with respect to the origin $O(0,0,0)$. Then, the vector $\overline{\mathrm{OP}}$ having O and P as its initial and terminal points, respectively, is called the position vector of the point P with respect to O. Using the distance formula, the magnitude of $\overline{\mathrm{OP}}$ (or $\vec{r}$) is given by $\mid \overline {{\mathrm{OP}}} \mid = \sqrt {x ^ {2} + y ^ {2} + z ^ {2}}$. In practice, the position vectors of points A, B, C, etc., with respect to the origin O are denoted by $\vec{a}$, $\vec{b}$, $\vec{c}$, etc., respectively.

## Direction Cosines

Consider the position vector $\overline{\mathrm{OP}}$ (or $\vec{r}$) of a point $\mathrm{P}(x,y,z)$. The angles $\alpha$, $\beta$, $\gamma$ made by the vector $\vec{r}$ with the positive directions of $x$, $y$ and $z$-axes respectively, are called its direction angles. The cosine values of these angles, i.e., $\cos \alpha$, $\cos \beta$ and $\cos \gamma$ are called direction cosines of the vector $\vec{r}$, and usually denoted by $l$, $m$ and $n$, respectively. Drop perpendiculars from P to the three axes, meeting them at A, B and C. The triangle OAP is right angled at A, and in it we have $\cos \alpha = \frac{x}{r}$ ($r$ stands for $|\vec{r}|$). Similarly, from the right angled triangles OBP and OCP, we may write $\cos \beta = \frac{y}{r}$ and $\cos \gamma = \frac{z}{r}$. Thus, the coordinates of the point P may also be expressed as $(lr, mr, nr)$. The numbers $lr, mr$ and $nr$, proportional to the direction cosines are called as direction ratios of vector $\vec{r}$, and denoted as $a, b$ and $c$, respectively. One may note that $l^2 + m^2 + n^2 = 1$ but $a^2 + b^2 + c^2 \neq 1$, in general.

## Worked Example

Let us find the magnitude and direction cosines of the position vector $\vec{r}$ of a point $P(3, 4, 5)$ with respect to the origin $O(0, 0, 0)$. 

First, we calculate the magnitude using the formula $\mid \overline {{\mathrm{OP}}} \mid = \sqrt {x ^ {2} + y ^ {2} + z ^ {2}}$.
Substituting the coordinates, we get:
$\mid \overline {{\mathrm{OP}}} \mid = \sqrt {3 ^ {2} + 4 ^ {2} + 5 ^ {2}} = \sqrt {9 + 16 + 25} = \sqrt {50} = 5\sqrt{2}$.

Next, we find the direction cosines $l$, $m$, and $n$ using the relations $\cos \alpha = \frac{x}{r}$, $\cos \beta = \frac{y}{r}$, and $\cos \gamma = \frac{z}{r}$.
Here, $r = 5\sqrt{2}$, $x = 3$, $y = 4$, and $z = 5$.
Therefore, $\cos \alpha = \frac{3}{5\sqrt{2}} = \frac{3\sqrt{2}}{10}$, $\cos \beta = \frac{4}{5\sqrt{2}} = \frac{4\sqrt{2}}{10} = \frac{2\sqrt{2}}{5}$, and $\cos \gamma = \frac{5}{5\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$.

We can verify that $l^2 + m^2 + n^2 = 1$:
$\left(\frac{3\sqrt{2}}{10}\right)^2 + \left(\frac{2\sqrt{2}}{5}\right)^2 + \left(\frac{\sqrt{2}}{2}\right)^2 = \frac{18}{100} + \frac{8}{25} + \frac{2}{4} = 0.18 + 0.32 + 0.5 = 1$.

## Key points
- A scalar quantity has only magnitude, while a vector quantity has both magnitude and direction.
- A directed line segment is a vector, denoted by an arrow, with an initial point and a terminal point.
- The magnitude of a vector is its length, always non-negative.
- A position vector $\overline{\mathrm{OP}}$ of a point $P(x,y,z)$ has magnitude $\sqrt{x^2 + y^2 + z^2}$.
- Direction cosines $l, m, n$ are the cosines of the angles a vector makes with the positive coordinate axes, and satisfy $l^2 + m^2 + n^2 = 1$.