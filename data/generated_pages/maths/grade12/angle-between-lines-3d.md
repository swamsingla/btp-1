---
{
  "concept": "Angle Between Two Lines in 3D",
  "slug": "angle-between-lines-3d",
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
    "completion_tokens": 1404,
    "prompt_tokens": 6569,
    "total_tokens": 7973,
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
  "generated_at": "2026-10-08T05:15:44",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_015",
      "chapter": "chapter5",
      "section": "11.4 Angle between Two Lines"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_005",
      "chapter": "chapter5",
      "section": "11.2.1 Direction cosines of a line passing through two points"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_001",
      "chapter": "chapter5",
      "section": "11.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 897,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "direction ratios",
    "direction cosines",
    "angle",
    "vector",
    "dot product",
    "perpendicular",
    "parallel",
    "origin",
    "magnitude",
    "cartesian form",
    "scalar product"
  ]
}
---

# Angle Between Two Lines in 3D

Just as you can measure the angle between two roads on a map, you can measure the angle between two lines in space. This skill is essential for physics and engineering, where forces and beams interact in 3D. To find the angle, you use direction ratios or direction cosines, which come from the vectors that point along each line.

## From Direction Ratios to Direction Cosines

Let $L_{1}$ and $L_{2}$ be two lines through the origin with direction ratios $a_{1}, b_{1}, c_{1}$ and $a_{2}, b_{2}, c_{2}$. Pick a point $P$ on $L_{1}$ and a point $Q$ on $L_{2}$; then $\overrightarrow{OP}$ and $\overrightarrow{OQ}$ act as vectors along the lines, and the angle $\theta$ between the lines is the angle between these vectors. The dot product formula gives
$$
\cos \theta = \left| \frac{a_{1}a_{2} + b_{1}b_{2} + c_{1}c_{2}}{\sqrt{a_{1}^{2} + b_{1}^{2} + c_{1}^{2}}\,\sqrt{a_{2}^{2} + b_{2}^{2} + c_{2}^{2}}} \right|
$$
The absolute value is there because two lines meet at two supplementary angles, and we take the acute one.

If the lines are described by direction cosines $l_{1}, m_{1}, n_{1}$ and $l_{2}, m_{2}, n_{2}$, the cosines of the angles the lines make with the $x$, $y$ and $z$-axes, then $l^2 + m^2 + n^2 = 1$ for each line and the denominators equal 1, so
$$
\cos \theta = |l_{1}l_{2} + m_{1}m_{2} + n_{1}n_{2}|
$$

## The Sine of the Angle

The sine of the angle is also useful, especially to test whether lines are parallel. Using $\sin\theta = \sqrt{1 - \cos^2\theta}$ and expanding with direction ratios gives
$$
\sin \theta = \frac{\sqrt{(a_{1}b_{2} - a_{2}b_{1})^{2} + (b_{1}c_{2} - b_{2}c_{1})^{2} + (c_{1}a_{2} - c_{2}a_{1})^{2}}}{\sqrt{a_{1}^{2} + b_{1}^{2} + c_{1}^{2}}\,\sqrt{a_{2}^{2} + b_{2}^{2} + c_{2}^{2}}}
$$
If the lines are parallel, every difference of products in the numerator is zero, so $\sin\theta = 0$.

## The Vector Approach

If the lines are given in vector form, $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$, the direction vectors $\vec{b}_1$ and $\vec{b}_2$ play the role of the direction ratios, and
$$
\cos \theta = \left| \frac{\vec{b}_1 \cdot \vec{b}_2}{|\vec{b}_1||\vec{b}_2|} \right|
$$
Lines that do not pass through the origin can be handled by drawing lines through the origin parallel to them; the angle is unchanged, and only the directions matter.

## Cartesian Form

For lines in Cartesian form, $\frac{x - x_1}{a_1} = \frac{y - y_1}{b_1} = \frac{z - z_1}{c_1}$ and $\frac{x - x_2}{a_2} = \frac{y - y_2}{b_2} = \frac{z - z_2}{c_2}$, the numbers $a_1, b_1, c_1$ and $a_2, b_2, c_2$ in the denominators are the direction ratios. Plug them directly into the cosine formula above.

## Perpendicular and Parallel Lines

The lines are perpendicular when $\cos\theta = 0$, that is, when
$$a_1a_2 + b_1b_2 + c_1c_2 = 0$$
They are parallel when $\sin\theta = 0$, that is, when
$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$

## Worked Example

Find the angle between the lines $\vec{r} = 3 \hat{i} + 2 \hat{j} - 4 \hat{k} + \lambda (\hat{i} + 2 \hat{j} + 2 \hat{k})$ and $\frac{x + 1}{1} = \frac{y - 4}{1} = \frac{z - 5}{2}$.

The direction ratios of the first line are $1, 2, 2$, read from the vector multiplying $\lambda$. The direction ratios of the second line are $1, 1, 2$, read from the denominators. If $\theta$ is the angle between them, then
$$
\cos \theta = \left| \frac{1 \cdot 1 + 2 \cdot 1 + 2 \cdot 2}{\sqrt{1^2 + 2^2 + 2^2}\,\sqrt{1^2 + 1^2 + 2^2}} \right| = \frac{7}{3\sqrt{6}} = \frac{7\sqrt{6}}{18}
$$
Hence the required angle is $\cos^{-1}\left(\frac{7\sqrt{6}}{18}\right)$, which is about $17.7^\circ$.

## Key points
* The angle between two lines in 3D is $\cos\theta = \left|\frac{a_1a_2 + b_1b_2 + c_1c_2}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}\right|$, or $|l_1l_2 + m_1m_2 + n_1n_2|$ with direction cosines.
* If the lines do not pass through the origin, draw parallel lines through the origin and use the same formula.
* Two lines are perpendicular if $a_1a_2 + b_1b_2 + c_1c_2 = 0$.
* Two lines are parallel if $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$.
* In vector form the direction vectors $\vec{b}_1$, $\vec{b}_2$ are used exactly as direction ratios: $\cos\theta = \left|\frac{\vec{b}_1\cdot\vec{b}_2}{|\vec{b}_1||\vec{b}_2|}\right|$.
