---
{
  "concept": "Shortest Distance Between Two Lines",
  "slug": "shortest-distance-two-lines",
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
    "completion_tokens": 2807,
    "prompt_tokens": 5830,
    "total_tokens": 8637,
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
  "generated_at": "2026-10-19T04:05:59",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_018",
      "chapter": "chapter5",
      "section": "11.5 Shortest Distance between Two Lines"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_020",
      "chapter": "chapter5",
      "section": "11.5.1 Distance between two skew lines"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_023",
      "chapter": "chapter5",
      "section": "11.5.2 Distance between parallel lines"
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
    "words": 1533,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "latex: 'd = \\left| \\frac {\\left(\\vec {b} _ {1} \\times \\vec' does not parse -- KaTeX parse error: Expected '\\right', got 'EOF' at end of input: â€¦ _ {2} \\right|}"
    ]
  },
  "terms": [
    "shortest distance",
    "intersecting lines",
    "parallel lines",
    "perpendicular distance",
    "skew lines",
    "non coplanar",
    "vector equation",
    "position vector",
    "direction vector",
    "cross product",
    "dot product",
    "cartesian form"
  ]
}
---

# Shortest Distance Between Two Lines

When you look around a room you see lines everywhere: the edges of a table, the corner of a ceiling, the frames of a window. In three-dimensional geometry, finding the distance between two such lines is a fundamental skill, used for the paths of moving objects, the design of structures and the layout of roads. The shortest distance between two lines is the length of the shortest segment that joins a point of one line to a point of the other. Depending on how the lines sit in space, this distance can be zero, a perpendicular distance, or a value we have to calculate.

## Intersecting and Parallel Lines

In three-dimensional space, two lines can relate in a few specific ways. If two lines intersect at a point, the shortest distance between them is zero, because they share a common point.

If two lines are parallel, they never meet but lie in the same plane. For parallel lines, the shortest distance is the perpendicular distance: the length of the perpendicular drawn from a point on one line to the other line. Think of two parallel railway tracks; the shortest distance between them is the length of a ladder laid perfectly across the rails.

To find this distance with vectors, let $l_1$ and $l_2$ be parallel lines with vector equations $\vec{r} = \vec{a}_1 + \lambda \vec{b}$ and $\vec{r} = \vec{a}_2 + \mu \vec{b}$. Let $S$ be the point with position vector $\vec{a}_1$ on $l_1$ and $T$ the point with position vector $\vec{a}_2$ on $l_2$, so $\overrightarrow{ST} = \vec{a}_2 - \vec{a}_1$. Let $P$ be the foot of the perpendicular from $T$ to $l_1$, so the required distance is $PT$.

If $\theta$ is the angle between $\vec{b}$ and $\overrightarrow{ST}$, then $PT = ST\sin\theta$, and
$$\vec{b} \times \overrightarrow{ST} = |\vec{b}|\,|\overrightarrow{ST}|\sin\theta\,\hat{n} = |\vec{b}|\,PT\,\hat{n}$$
Taking magnitudes gives $|\vec{b} \times (\vec{a}_2 - \vec{a}_1)| = |\vec{b}|\,PT$. Hence the distance between the parallel lines is
$$d = \left| \frac{\vec{b} \times (\vec{a}_2 - \vec{a}_1)}{|\vec{b}|} \right|$$

## Skew Lines

In space there are lines that are neither intersecting nor parallel. Such pairs are non-coplanar and are called skew lines. For example, a diagonal across the ceiling of a room and a diagonal running down a side wall that starts at a different corner are skew: they are not parallel and they never meet.

For skew lines, the line of shortest distance is perpendicular to both of them. To find its length, let $l_1$ and $l_2$ be skew lines with equations $\vec{r} = \vec{a}_1 + \lambda \vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu \vec{b}_2$. Take $S$ on $l_1$ with position vector $\vec{a}_1$ and $T$ on $l_2$ with position vector $\vec{a}_2$. The shortest distance equals the length of the projection of $\overrightarrow{ST}$ along the direction of the common perpendicular.

If $\overrightarrow{PQ}$ is the shortest distance vector between $l_1$ and $l_2$, it is perpendicular to both $\vec{b}_1$ and $\vec{b}_2$, so the unit vector along it is
$$\hat{n} = \frac{\vec{b}_1 \times \vec{b}_2}{|\vec{b}_1 \times \vec{b}_2|}$$
and $\overrightarrow{PQ} = d\hat{n}$, where $d$ is the shortest distance. The length of the projection of $\overrightarrow{ST}$ on $\hat{n}$ is $|\overrightarrow{ST}\cdot\hat{n}|$, so
$$d = \left| \frac{(\vec{b}_1 \times \vec{b}_2) \cdot (\vec{a}_2 - \vec{a}_1)}{|\vec{b}_1 \times \vec{b}_2|} \right|$$

In Cartesian form, the shortest distance between $l_1: \frac{x - x_1}{a_1} = \frac{y - y_1}{b_1} = \frac{z - z_1}{c_1}$ and $l_2: \frac{x - x_2}{a_2} = \frac{y - y_2}{b_2} = \frac{z - z_2}{c_2}$ is
$$d = \frac{\left| \begin{array}{c c c} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{array} \right|}{\sqrt{(b_1 c_2 - b_2 c_1)^2 + (c_1 a_2 - c_2 a_1)^2 + (a_1 b_2 - a_2 b_1)^2}}$$
with the numerator taken in absolute value. For lines that are not parallel, a zero numerator means the lines intersect.

## Worked Example: Skew Lines

Find the shortest distance between the lines whose vector equations are $\vec{r} = \hat{i} + \hat{j} + \lambda(2\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = 2\hat{i} + \hat{j} - \hat{k} + \mu(3\hat{i} - 5\hat{j} + 2\hat{k})$.

Comparing with the standard forms, $\vec{a}_1 = \hat{i} + \hat{j}$, $\vec{b}_1 = 2\hat{i} - \hat{j} + \hat{k}$, $\vec{a}_2 = 2\hat{i} + \hat{j} - \hat{k}$ and $\vec{b}_2 = 3\hat{i} - 5\hat{j} + 2\hat{k}$. Therefore $\vec{a}_2 - \vec{a}_1 = \hat{i} - \hat{k}$, and
$$\vec{b}_1 \times \vec{b}_2 = \left| \begin{array}{c c c} \hat{i} & \hat{j} & \hat{k} \\ 2 & -1 & 1 \\ 3 & -5 & 2 \end{array} \right| = 3\hat{i} - \hat{j} - 7\hat{k}$$
so $|\vec{b}_1 \times \vec{b}_2| = \sqrt{9 + 1 + 49} = \sqrt{59}$. The dot product is $(3\hat{i} - \hat{j} - 7\hat{k})\cdot(\hat{i} - \hat{k}) = 3 + 0 + 7 = 10$. Hence
$$d = \frac{|10|}{\sqrt{59}} = \frac{10}{\sqrt{59}}$$

## Worked Example: Parallel Lines

Find the distance between the lines $\vec{r} = \hat{i} + 2\hat{j} - 4\hat{k} + \lambda(2\hat{i} + 3\hat{j} + 6\hat{k})$ and $\vec{r} = 3\hat{i} + 3\hat{j} - 5\hat{k} + \mu(2\hat{i} + 3\hat{j} + 6\hat{k})$.

The lines are parallel with $\vec{b} = 2\hat{i} + 3\hat{j} + 6\hat{k}$, and $\vec{a}_2 - \vec{a}_1 = 2\hat{i} + \hat{j} - \hat{k}$. Then
$$\vec{b} \times (\vec{a}_2 - \vec{a}_1) = \left| \begin{array}{c c c} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 6 \\ 2 & 1 & -1 \end{array} \right| = -9\hat{i} + 14\hat{j} - 4\hat{k}$$
with magnitude $\sqrt{81 + 196 + 16} = \sqrt{293}$, and $|\vec{b}| = \sqrt{4 + 9 + 36} = 7$. So $d = \frac{\sqrt{293}}{7}$.

## Key points

* If two lines in space intersect at a point, the shortest distance between them is zero.
* If two lines are parallel, the shortest distance is the perpendicular distance, $d = \left|\frac{\vec{b} \times (\vec{a}_2 - \vec{a}_1)}{|\vec{b}|}\right|$.
* Skew lines are non-coplanar: they are neither intersecting nor parallel.
* For skew lines, the shortest distance is along the common perpendicular, and $d = \left|\frac{(\vec{b}_1 \times \vec{b}_2) \cdot (\vec{a}_2 - \vec{a}_1)}{|\vec{b}_1 \times \vec{b}_2|}\right|$.
* In Cartesian form the numerator is a $3 \times 3$ determinant, and for non-parallel lines it is zero exactly when the lines intersect.
