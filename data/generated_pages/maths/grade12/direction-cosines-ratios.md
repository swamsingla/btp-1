---
{
  "concept": "Direction Cosines and Direction Ratios",
  "slug": "direction-cosines-ratios",
  "grade": 12,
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
    "completion_tokens": 1840,
    "prompt_tokens": 6100,
    "total_tokens": 7940,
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
  "generated_at": "2026-10-19T03:14:50",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_003",
      "chapter": "chapter5",
      "section": "11.2 Direction Cosines and Direction Ratios of a Line"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_005",
      "chapter": "chapter5",
      "section": "11.2.1 Direction cosines of a line passing through two points"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter4_003",
      "chapter": "chapter4",
      "section": "10.2 Some Basic Concepts"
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
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 1095,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "direction cosines",
    "direction ratios",
    "direction angles",
    "directed line"
  ]
}
---

# Direction Cosines and Direction Ratios

When you study three-dimensional geometry, you need a way to describe exactly how a line is pointing in space. You cannot simply say it is going to the right or left. In three dimensions, a line can point in any direction relative to the x, y, and z-axes. Direction cosines and direction ratios are the mathematical tools used to describe this orientation precisely. They give you a numerical fingerprint for the direction of a line.

## Direction Angles and Direction Cosines

To understand direction cosines, we must first look at the concept of a directed line. A directed line is a line in space with one of its two possible directions prescribed, indicated by an arrowhead. Imagine a directed line L passing through the origin. This line makes specific angles with the positive directions of the x, y, and z-axes. These angles, denoted as $\alpha$, $\beta$, and $\gamma$, are called the direction angles of the line.

The direction cosines of the directed line L are the cosines of these direction angles. Specifically, they are $\cos \alpha$, $\cos \beta$, and $\cos \gamma$. To give these direction cosines unique names, they are usually denoted by the letters $l$, $m$, and $n$.

If you reverse the direction of the line L, the direction angles are replaced by their supplements, which are $\pi - \alpha$, $\pi - \beta$, and $\pi - \gamma$. Because of this change in direction, the signs of the direction cosines are reversed.

## The Fundamental Identity

There is a very important rule that connects the direction cosines $l$, $m$, and $n$. For any line, the sum of the squares of the direction cosines is always equal to one:

$$
l^2 + m^2 + n^2 = 1
$$

This identity is useful because it provides a constant check for your calculations. If you calculate $l$, $m$, and $n$ for a line and they do not satisfy this equation, then an error has occurred in your arithmetic.

## Direction Ratios

While direction cosines are unique for a directed line, they can sometimes be inconvenient to work with directly. To make calculations easier, we use direction ratios. Any three numbers that are proportional to the direction cosines of a line are called the direction ratios of that line.

Let $a$, $b$, and $c$ be the direction ratios of a line, and let $l$, $m$, and $n$ be the direction cosines. Since they are proportional, there exists a constant $\lambda$ such that $a = \lambda l$, $b = \lambda m$, and $c = \lambda n$.

Because of this proportional relationship, you can find the direction cosines if you know the direction ratios. Let the ratio of direction cosines to direction ratios be a constant $k$, so $l = ak$, $m = bk$, and $n = ck$. Since $l^2 + m^2 + n^2 = 1$, substituting these values gives $k^2 (a^2 + b^2 + c^2) = 1$. Solving for $k$, we get $k = \pm \frac{1}{\sqrt{a^2 + b^2 + c^2}}$.

Therefore, the direction cosines are given by the formula:

$$
l = \pm \frac{a}{\sqrt{a^2 + b^2 + c^2}}, \quad m = \pm \frac{b}{\sqrt{a^2 + b^2 + c^2}}, \quad n = \pm \frac{c}{\sqrt{a^2 + b^2 + c^2}}
$$

The sign you choose for $k$ (and thus for $l$, $m$, and $n$) depends on the specific direction of the line you are considering.

## Direction Cosines of a Line Through Two Points

Often, you will be given two points in space, $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$, and you will need to find the direction cosines of the line passing through them. You can determine the direction cosines of the line segment joining these points.

Let $l$, $m$, and $n$ be the direction cosines of the line segment PQ. Let the line segment make angles $\alpha$, $\beta$, and $\gamma$ with the x, y, and z-axes, respectively.

The distance between points P and Q, denoted as PQ, is found using the three-dimensional distance formula. The distance PQ is equal to the square root of the sum of the squares of the differences in the coordinates. Specifically, PQ is equal to $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.

The direction cosines of the line segment joining the points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ are given by the ratios of the differences in the coordinates to the total distance PQ:

$$
l = \frac{x_2 - x_1}{\text{PQ}}, \quad m = \frac{y_2 - y_1}{\text{PQ}}, \quad n = \frac{z_2 - z_1}{\text{PQ}}
$$

The direction ratios of the line segment joining these two points can be taken as the differences in the coordinates. You can use $x_2 - x_1$, $y_2 - y_1$, $z_2 - z_1$, or the opposite signs $x_1 - x_2$, $y_1 - y_2$, $z_1 - z_2$.

## Worked Example

Let us apply these rules to find the direction cosines of a line passing through the points A$(2, 3, -4)$ and B$(1, -2, 3)$.

First, we calculate the distance AB. Using the distance formula, AB is equal to $\sqrt{(1 - 2)^2 + (-2 - 3)^2 + (3 - (-4))^2}$. This simplifies to $\sqrt{(-1)^2 + (-5)^2 + (7)^2}$, which is $\sqrt{1 + 25 + 49}$, giving us $\sqrt{75}$.

Next, we find the direction cosines by dividing the differences in the coordinates by the distance AB. The x-coordinate difference is $1 - 2 = -1$. The y-coordinate difference is $-2 - 3 = -5$. The z-coordinate difference is $3 - (-4) = 7$.

Therefore, since $\sqrt{75} = 5\sqrt{3}$, the direction cosines are $\frac{-1}{5\sqrt{3}}$, $\frac{-5}{5\sqrt{3}} = \frac{-1}{\sqrt{3}}$, and $\frac{7}{5\sqrt{3}}$. As a check, $l^2 + m^2 + n^2 = \frac{1 + 25 + 49}{75} = 1$.

## Key points

*   Direction cosines $l$, $m$, and $n$ are the cosines of the angles a directed line makes with the x, y, and z-axes respectively.
*   The direction cosines of any line always satisfy the identity $l^2 + m^2 + n^2 = 1$.
*   Direction ratios $a$, $b$, and $c$ are any three numbers proportional to the direction cosines, related by $a = \lambda l$, $b = \lambda m$, and $c = \lambda n$.
*   The direction cosines of a line through points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ are $\frac{x_2 - x_1}{\text{PQ}}$, $\frac{y_2 - y_1}{\text{PQ}}$, and $\frac{z_2 - z_1}{\text{PQ}}$.
*   The direction ratios of a line segment between two points are simply the differences in their respective coordinates, $x_2 - x_1$, $y_2 - y_1$, $z_2 - z_1$.