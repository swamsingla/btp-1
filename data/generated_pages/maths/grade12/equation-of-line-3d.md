---
{
  "concept": "Equation of a Line in 3D",
  "slug": "equation-of-line-3d",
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
    "completion_tokens": 2301,
    "prompt_tokens": 7144,
    "total_tokens": 9445,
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
  "generated_at": "2026-10-19T03:33:37",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter5_010",
      "chapter": "chapter5",
      "section": "11.3.1 Equation of a line through a given point and parallel to $\\vec{a}$ given vector $\\vec{b}$"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter5_008",
      "chapter": "chapter5",
      "section": "11.3 Equation of a Line in Space"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter4_032",
      "chapter": "chapter4",
      "section": "10.6.2 Projection of a vector on a line"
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
    "words": 1250,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "vector form",
    "position vector",
    "direction vector",
    "direction ratios",
    "direction cosines",
    "parametric equations",
    "cartesian equation",
    "origin",
    "rectangular coordinate system",
    "parameter"
  ]
}
---

# Equation of a Line in 3D

A straight line on a flat, two-dimensional plane can be described using simple $x$ and $y$ coordinates. However, the real world is three-dimensional, and to describe the path of a flying drone, a ray of light, or a moving satellite, you need to add a third dimension, $z$. An equation of a line in 3D is a mathematical formula that defines the exact path of a straight line through three-dimensional space. It matters because it allows you to calculate the precise location of any point along that path at any given time.

## Vector Form of a Line

The most direct way to express a line in 3D is using vectors, which naturally handle direction and magnitude in space. A line is uniquely determined if it passes through a given point and has a given direction, or if it passes through two given points. 

Imagine you know a specific point $A$ that the line crosses and a vector $\vec{b}$ that shows the exact direction the line is heading. Let $\vec{a}$ be the position vector of the given point $A$ with respect to the origin $O$ of the rectangular coordinate system, and let $l$ be the line which passes through the point $A$ and is parallel to a given vector $\vec{b}$. Now, consider any other arbitrary point $P$ on that line. Let $\vec{r}$ be the position vector of this point $P$.

The vector connecting point $A$ to point $P$ is simply the difference between their position vectors: $\overline{\mathrm{AP}} = \overline{\mathrm{OP}} - \overline{\mathrm{OA}}$, which translates to $\overline{\mathrm{AP}} = \vec{r} - \vec{a}$. Because the line is parallel to the vector $\vec{b}$, the vector $\overline{\mathrm{AP}}$ must be a scalar multiple of $\vec{b}$. We can write this as $\overline{\mathrm{AP}} = \lambda \vec{b}$, where $\lambda$ is some real number that tells us how far along the direction we have travelled from point $A$.

Setting the two expressions for $\overline{\mathrm{AP}}$ equal to each other gives us the fundamental vector equation of the line:
$$
\vec{r} = \vec{a} + \lambda \vec{b}
$$
This equation is incredibly useful. If you want to find the exact coordinates of any point on the line, you simply choose a value for $\lambda$ and calculate $\vec{r}$. For instance, if $\lambda = 0$, you get $\vec{r} = \vec{a}$, which places you exactly at point $A$. If $\lambda = 1$, you move one full unit of the vector $\vec{b}$ away from $A$ to reach another point on the line.

## Direction Ratios and Direction Cosines

To use the vector equation, you need to understand the components of the direction vector $\vec{b}$. If $\vec{b} = a\hat{i} + b\hat{j} + c\hat{k}$, then $a$, $b$, and $c$ are called the direction ratios of the line. Conversely, if $a$, $b$, and $c$ are direction ratios of a line, then the vector $\vec{b} = a\hat{i} + b\hat{j} + c\hat{k}$ will be parallel to the line. 

It is important not to confuse the scalar $b$ in the vector component $b\hat{j}$ with the magnitude of the vector $\vec{b}$, denoted as $|\vec{b}|$. 

Sometimes, instead of direction ratios, it is more convenient to use direction cosines. These are the cosines of the angles the line makes with the positive $x$, $y$, and $z$ axes. If $\alpha$, $\beta$, and $\gamma$ are the direction angles of a vector $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, then its direction cosines are given by $\cos \alpha = \frac{a_1}{|\vec{a}|}$, $\cos \beta = \frac{a_2}{|\vec{a}|}$, and $\cos \gamma = \frac{a_3}{|\vec{a}|}$.

## Deriving the Cartesian and Parametric Forms

While the vector equation is elegant, you often need the standard coordinate form, known as the Cartesian equation, to plug into other algebraic problems. To derive this, we substitute the coordinate expressions for $\vec{r}$, $\vec{a}$, and $\vec{b}$ into the vector equation.

Let the coordinates of the given point $A$ be $(x_1, y_1, z_1)$, and let the direction ratios of the line be $a, b, c$. Consider the coordinates of any point $P$ on the line to be $(x, y, z)$. Then:
$$
\vec{r} = x \hat{i} + y \hat{j} + z \hat{k}, \quad \vec{a} = x_1 \hat{i} + y_1 \hat{j} + z_1 \hat{k}, \quad \text{and} \quad \vec{b} = a \hat{i} + b \hat{j} + c \hat{k}
$$
Substituting these into $\vec{r} = \vec{a} + \lambda \vec{b}$ and equating the coefficients of $\hat{i}, \hat{j},$ and $\hat{k}$, we get the parametric equations of the line:
$$
x = x_1 + \lambda a, \quad y = y_1 + \lambda b, \quad z = z_1 + \lambda c
$$
These equations tell you the exact $x$, $y$, and $z$ coordinates for any value of $\lambda$. To get the Cartesian equation, we simply eliminate the parameter $\lambda$ from these three equations, which results in:
$$
\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}
$$
This symmetric form is the Cartesian equation of the line. Alternatively, if $l, m, n$ are the direction cosines of the line, the equation of the line is:
$$
\frac{x - x_1}{l} = \frac{y - y_1}{m} = \frac{z - z_1}{n}
$$

## Line Through Two Points

If the line passes through two points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, the vector $\overrightarrow{AB}$ lies along the line, so its components $x_2 - x_1$, $y_2 - y_1$, $z_2 - z_1$ are direction ratios. Using $A$ as the known point gives
$$
\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}
$$
and in vector form $\vec{r} = \vec{a} + \lambda(\vec{b} - \vec{a})$, where $\vec{a}$ and $\vec{b}$ are now the position vectors of $A$ and $B$.

## Worked Example

Let us apply these rules to find the equations of a line that passes through the point $(5, 2, -4)$ and is parallel to the vector $3\hat{i} + 2\hat{j} - 8\hat{k}$.

First, we identify the given values. The position vector of point $A$ is $\vec{a} = 5\hat{i} + 2\hat{j} - 4\hat{k}$. The direction vector is $\vec{b} = 3\hat{i} + 2\hat{j} - 8\hat{k}$.

Using the vector equation $\vec{r} = \vec{a} + \lambda \vec{b}$, the vector equation of the line is:
$$
\vec{r} = 5\hat{i} + 2\hat{j} - 4\hat{k} + \lambda(3\hat{i} + 2\hat{j} - 8\hat{k})
$$
Now, we find the parametric equations. Let $\vec{r}$ be the position vector of any point $P(x, y, z)$ on the line.
$$
x\hat{i} + y\hat{j} + z\hat{k} = (5 + 3\lambda)\hat{i} + (2 + 2\lambda)\hat{j} + (-4 - 8\lambda)\hat{k}
$$
By comparing the coefficients, we get:
$$
x = 5 + 3\lambda, \quad y = 2 + 2\lambda, \quad z = -4 - 8\lambda
$$
To find the Cartesian equation, we eliminate $\lambda$. From the $x$ equation, $\lambda = \frac{x - 5}{3}$. Substituting this into the $y$ and $z$ equations:
$$
y = 2 + 2\left(\frac{x - 5}{3}\right), \quad z = -4 - 8\left(\frac{x - 5}{3}\right)
$$
Rearranging these into the standard symmetric form, we get:
$$
\frac{x - 5}{3} = \frac{y - 2}{2} = \frac{z + 4}{-8}
$$
This is the Cartesian equation of the line.

## Key points
*   A line in 3D is uniquely determined by a given point and a given direction, or by two given points.
*   The vector equation of a line passing through point $A$ with position vector $\vec{a}$ and parallel to vector $\vec{b}$ is $\vec{r} = \vec{a} + \lambda \vec{b}$.
*   The components of the direction vector $\vec{b}$ (e.g., $a, b, c$ in $a\hat{i} + b\hat{j} + c\hat{k}$) are the direction ratios of the line.
*   The parametric equations are $x = x_1 + \lambda a$, $y = y_1 + \lambda b$, $z = z_1 + \lambda c$, and the Cartesian equation is $\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}$.
*   If $l, m, n$ are the direction cosines, the Cartesian equation uses these values in the denominators.