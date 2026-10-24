---
{
  "concept": "Determinants",
  "slug": "determinants",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Linear Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 3108,
    "prompt_tokens": 7258,
    "total_tokens": 10366,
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
  "generated_at": "2026-10-19T03:14:30",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter4_009",
      "chapter": "chapter4",
      "section": "4.2.3 Determinant of a matrix of order $3 \\times 3$"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter4_004",
      "chapter": "chapter4",
      "section": "4.2.2 Determinant of a matrix of order two"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter4_001",
      "chapter": "chapter4",
      "section": "4.1 Introduction"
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
    "words": 1316,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "determinant",
    "matrix",
    "cofactor expansion",
    "row",
    "column",
    "sarrus' rule",
    "second-order determinant",
    "order of a matrix",
    "minor"
  ]
}
---

# Determinants

A system of linear equations can be expressed in the form of matrices, such as $\begin{bmatrix} a_1 & b_1 \\ a_2 & b_2 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} c_1 \\ c_2 \end{bmatrix}$. Whether such a system has a unique solution is determined by a specific number associated with the matrix. This number is called the determinant. For a $2 \times 2$ matrix $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$, the determinant is defined as $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = a_{11} a_{22} - a_{21} a_{12}$. Determinants have wide applications in Engineering, Science, Economics, Social Science, etc..

## Determinant of a $2 \times 2$ Matrix

The determinant of a matrix of order $2 \times 2$ is calculated by taking the product of the main diagonal elements and subtracting the product of the off-diagonal elements. If you have a matrix $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22} \end{bmatrix}$, then $\det (\mathrm{A}) = | \mathrm{A} | = \Delta = \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{21} & a_{22} \end{array} \right| = a_{11} a_{22} - a_{21} a_{12}$.

**Example:** Evaluate $\begin{vmatrix} 2 & 4 \\ -1 & 2 \end{vmatrix}$.
**Solution:** We have $\begin{vmatrix}2 & 4 \\ -1 & 2\end{vmatrix} = 2(2) - 4(-1) = 4 + 4 = 8$.

**Example:** Evaluate $\begin{vmatrix} x & x + 1 \\ x - 1 & x \end{vmatrix}$.
**Solution:** We have $\left| \begin{array}{c c} x & x + 1 \\ x - 1 & x \end{array} \right| = x(x) - (x + 1)(x - 1) = x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1$.

## Determinant of a $3 \times 3$ Matrix

For a $3 \times 3$ matrix, the determinant is determined by expressing it in terms of second-order determinants. This process is known as the expansion of a determinant along a row (or a column). There are six ways to expand a determinant of order 3, corresponding to each of the three rows ($R_1$, $R_2$, and $R_3$) and three columns ($C_1$, $C_2$, and $C_3$), and they all give the same value.

Consider the determinant of a square matrix $\mathrm{A} = [a_{ij}]_{3 \times 3}$, i.e.,
$$
\mid \mathrm{A} \mid = \left| \begin{array}{c c c} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right|
$$.

### Expansion along the First Row

The expansion along the first row is performed by following four steps.

**Step 1:** Multiply the first element $a_{11}$ of $R_1$ by $(-1)^{1+1}$ and by the second-order determinant obtained by deleting the elements of $R_1$ and $C_1$.
$$
(-1)^{1+1} a_{11} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right|
$$

**Step 2:** Multiply the second element $a_{12}$ of $R_1$ by $(-1)^{1+2}$ and by the second-order determinant obtained by deleting the elements of $R_1$ and $C_2$.
$$
(-1)^{1+2} a_{12} \left| \begin{array}{c c} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right|
$$

**Step 3:** Multiply the third element $a_{13}$ of $R_1$ by $(-1)^{1+3}$ and by the second-order determinant obtained by deleting the elements of $R_1$ and $C_3$.
$$
(-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$

**Step 4:** The expansion of $\det \mathrm{A}$ is the sum of all three terms obtained in steps 1, 2, and 3.
$$
\det \mathrm{A} = | \mathrm{A} | = (-1)^{1+1} a_{11} \left| \begin{array}{l l} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{1+2} a_{12} \left| \begin{array}{l l} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{1+3} a_{13} \left| \begin{array}{c c} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right|
$$
or
$$
\begin{array}{r l}
\mid \mathrm{A} \mid & = a_{11} (a_{22} a_{33} - a_{32} a_{23}) - a_{12} (a_{21} a_{33} - a_{31} a_{23}) \\
& + a_{13} (a_{21} a_{32} - a_{31} a_{22})
\end{array}
$$.

### Expansion along the Second Row

Expanding along $R_2$, we get
$$
\begin{array}{l}
\mid \mathrm{A} \mid = (-1)^{2+1} a_{21} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + (-1)^{2+2} a_{22} \left| \begin{array}{c c} a_{11} & a_{13} \\ a_{31} & a_{33} \end{array} \right| + (-1)^{2+3} a_{23} \left| \begin{array}{c c} a_{11} & a_{12} \\ a_{31} & a_{32} \end{array} \right| \\
= - a_{21} (a_{12} a_{33} - a_{32} a_{13}) + a_{22} (a_{11} a_{33} - a_{31} a_{13}) - a_{23} (a_{11} a_{32} - a_{31} a_{12})
\end{array}
$$.

### Expansion along the First Column

By expanding along $C_1$, we get
$$
\begin{array}{r l}
\mid \mathrm{A} \mid = & a_{11} (-1)^{1+1} \left| \begin{array}{c c} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| + a_{21} (-1)^{2+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{32} & a_{33} \end{array} \right| + a_{31} (-1)^{3+1} \left| \begin{array}{c c} a_{12} & a_{13} \\ a_{22} & a_{23} \end{array} \right| \\
= & a_{11} (a_{22} a_{33} - a_{23} a_{32}) - a_{21} (a_{12} a_{33} - a_{13} a_{32}) + a_{31} (a_{12} a_{23} - a_{13} a_{22})
\end{array}
$$.

Clearly, the values of $|\mathrm{A}|$ by expanding along any row or column are equal.

If every element of an $n \times n$ matrix $\mathrm{B}$ is multiplied by $k$ to give $\mathrm{A} = k\mathrm{B}$, then each of the $n$ rows contributes a factor $k$ to the determinant, so $|\mathrm{A}| = k^n |\mathrm{B}|$. For example, doubling every entry of a $3 \times 3$ matrix multiplies its determinant by $2^3 = 8$.

## Choosing a Row or Column, and Sarrus' Rule

Sarrus' rule is a shortcut for $3 \times 3$ determinants only. You write the first two columns of the matrix again to the right of the matrix. Then you add the products along the three diagonals running down to the right and subtract the products along the three diagonals running down to the left. For $\begin{vmatrix} 1 & 2 & 4 \\ -1 & 3 & 0 \\ 4 & 1 & 0 \end{vmatrix}$ this gives $(0 + 0 - 4) - (48 + 0 + 0) = -52$, the same value as the cofactor expansion below.

Expansion works best along the row or column with the most zeros, because each zero removes a term.

**Example:** Evaluate the determinant $\Delta = \begin{vmatrix} 1 & 2 & 4 \\ -1 & 3 & 0 \\ 4 & 1 & 0 \end{vmatrix}$.
**Solution:** Note that in the third column, two entries are zero. So expanding along the third column ($C_3$), we get
$$
\begin{array}{r l}
\Delta = 4 \left| \begin{array}{c c} -1 & 3 \\ 4 & 1 \end{array} \right| - 0 \left| \begin{array}{c c} 1 & 2 \\ 4 & 1 \end{array} \right| + 0 \left| \begin{array}{c c} 1 & 2 \\ -1 & 3 \end{array} \right| \\
= 4 (-1 - 12) - 0 + 0 = -52
\end{array}
$$.

## Worked example

**Example:** Evaluate $\Delta = \begin{vmatrix} 0 & \sin \alpha & -\cos \alpha \\ -\sin \alpha & 0 & \sin \beta \\ \cos \alpha & -\sin \beta & 0 \end{vmatrix}$.
**Solution:** We expand along the first row.
$$
\Delta = 0 \left| \begin{array}{c c} 0 & \sin \beta \\ -\sin \beta & 0 \end{array} \right| - \sin \alpha \left| \begin{array}{c c} -\sin \alpha & \sin \beta \\ \cos \alpha & 0 \end{array} \right| + (-\cos \alpha) \left| \begin{array}{c c} -\sin \alpha & 0 \\ \cos \alpha & -\sin \beta \end{array} \right|
$$
$$
= - \sin \alpha (0 - \sin \beta \cos \alpha) - \cos \alpha (\sin \alpha \sin \beta - 0)
$$
$$
= \sin \alpha \sin \beta \cos \alpha - \cos \alpha \sin \alpha \sin \beta = 0
$$

## Key points

*   The determinant of a $2 \times 2$ matrix $\mathrm{A} = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}$ is $\det (\mathrm{A}) = a_{11} a_{22} - a_{21} a_{12}$.
*   A $3 \times 3$ determinant can be expanded along any row or column, and all six expansions yield the same value.
*   The sign of each term in the expansion is determined by $(-1)^{i+j}$, where $i$ and $j$ are the row and column indices of the element.
*   For easier calculations, expand the determinant along the row or column containing the maximum number of zeros.
*   If $\mathrm{A} = k\mathrm{B}$ where $\mathrm{A}$ and $\mathrm{B}$ are square matrices of order $n$, then $|\mathrm{A}| = k^n |\mathrm{B}|$, where $n$ is the order of the square matrices.