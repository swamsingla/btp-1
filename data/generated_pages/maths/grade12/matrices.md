---
{
  "concept": "Matrices",
  "slug": "matrices",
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
    "completion_tokens": 2040,
    "prompt_tokens": 5129,
    "total_tokens": 7169,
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
  "generated_at": "2026-10-19T04:05:05",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter3_001",
      "chapter": "chapter3",
      "section": "3.1 Introduction"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter3_002",
      "chapter": "chapter3",
      "section": "3.2 Matrix"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter3_005",
      "chapter": "chapter3",
      "section": "3.2.1 Order of a matrix"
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
    "explanatory_paragraphs_without_a_citation": 4,
    "words": 1235,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "matrix",
    "elements",
    "entries",
    "rows",
    "columns",
    "order",
    "rectangular array"
  ]
}
---

# Matrices

Matrices are one of the most powerful tools in mathematics. They are an ordered rectangular array of numbers or functions. This mathematical tool simplifies our work to a great extent when compared with other straightforward methods. The evolution of the concept of matrices is the result of an attempt to obtain compact and simple methods of solving systems of linear equations. Here we become acquainted with the fundamentals of matrices.

## What is a Matrix?

Suppose we wish to express the information that Radha has 15 notebooks. We may express it as $[15]$ with the understanding that the number inside $[ ]$ is the number of notebooks that Radha has. Now, if we have to express that Radha has 15 notebooks and 6 pens, we may express it as $[15 \ 6]$ with the understanding that the first number inside $[ ]$ is the number of notebooks while the other one is the number of pens possessed by Radha. 

Let us now suppose that we wish to express the information regarding the possession of notebooks and pens by Radha and her two friends Fauzia and Simran. This information can be arranged in the following tabular form:

|  | Notebooks | Pens |
| --- | --- | --- |
| Radha | 15 | 6 |
| Fauzia | 10 | 2 |
| Simran | 13 | 5 |

This tabular arrangement can be expressed as a matrix by dropping the labels:
$$
\mathrm{A} = \left[ \begin{array}{c c} 15 & 6 \\ 10 & 2 \\ 13 & 5 \end{array} \right]
$$
The entries in the first column are the numbers of notebooks of Radha, Fauzia and Simran, and the entries in the second column are their numbers of pens. The same information can be written with the rows and columns swapped, $\left[ \begin{array}{c c c} 15 & 10 & 13 \\ 6 & 2 & 5 \end{array} \right]$, where the first row now gives the notebooks and the second row the pens. An arrangement of this kind is called a matrix. Formally, we define a matrix as follows: a matrix is an ordered rectangular array of numbers or functions. The numbers or functions are called the elements or the entries of the matrix. We denote matrices by capital letters.

## Order of a Matrix

A matrix having $m$ rows and $n$ columns is called a matrix of order $m \times n$ or simply $m \times n$ matrix (read as an $m$ by $n$ matrix). For example, the notebooks-and-pens matrix above has 3 rows and 2 columns, so it is a $3 \times 2$ matrix with $3 \times 2 = 6$ elements; its rearranged form is a $2 \times 3$ matrix, also with 6 elements.

In general, an $m \times n$ matrix has the following rectangular array:

$$
\left[ \begin{array}{c c c c c c} a_{11} & a_{12} & a_{13} \dots & a_{1j} \dots & a_{1n} \\ a_{21} & a_{22} & a_{23} \dots & a_{2j} \dots & a_{2n} \\ \vdots & \vdots & \vdots & \vdots & \\ a_{i1} & a_{i2} & a_{i3} \dots & a_{ij} \dots & a_{in} \\ \vdots & \vdots & \vdots & \vdots & \\ a_{m1} & a_{m2} & a_{m3} \dots & a_{mj} \dots & a_{mn} \end{array} \right]_{m \times n}
$$

or $\mathrm{A} = [a_{ij}]_{m \times n}, 1 \leq i \leq m, 1 \leq j \leq n \quad i,j \in \mathrm{N}$. Thus the $i^{\mathrm{th}}$ row consists of the elements $a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$, while the $j^{\mathrm{th}}$ column consists of the elements $a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$. In general $a_{ij}$ is an element lying in the $i^{\mathrm{th}}$ row and $j^{\mathrm{th}}$ column. We can also call it as the $(i,j)^{\mathrm{th}}$ element of A. The number of elements in an $m \times n$ matrix will be equal to $mn$.

## Types of Matrices

Matrices can be represented in different forms based on their elements. For example, consider the following matrices:

$$
\mathrm{A} = \left[ \begin{array}{c c} - 2 & 5 \\ 0 & \sqrt{5} \\ 3 & 6 \end{array} \right], \mathrm{B} = \left[ \begin{array}{c c c} 2 + i & 3 & - \frac{1}{2} \\ 3.5 & - 1 & 2 \\ \sqrt{3} & 5 & \frac{5}{7} \end{array} \right], \mathrm{C} = \left[ \begin{array}{c c c} 1 + x & x^{3} & 3 \\ \cos x & \sin x + 2 & \tan x \end{array} \right]
$$

In these examples, the horizontal lines of elements constitute the rows of the matrix and the vertical lines constitute the columns. Here A is a $3 \times 2$ matrix, B is a $3 \times 3$ matrix and C is a $2 \times 3$ matrix, so they have 6, 9 and 6 elements respectively. Notice that the elements can be real numbers, complex numbers or functions of $x$.

## Representation of Geometric Figures

We can also represent any point $(x,y)$ in a plane by a matrix (column or row) as $\begin{bmatrix} x \\ y \end{bmatrix}$ (or $[x, y]$). For example point P(0, 1) as a matrix representation may be given as $\mathrm{P} = \left[ \begin{array}{c} 0 \\ 1 \end{array} \right]$ or $[0 \ 1]$. Observe that in this way we can also express the vertices of a closed rectilinear figure in the form of a matrix. For example, consider a quadrilateral ABCD with vertices A (1, 0), B (3, 2), C (1, 3), D (-1, 2). Now, quadrilateral ABCD in the matrix form, can be represented as $\mathrm{X} = \left[ \begin{array}{c c c c} 1 & 3 & 1 & - 1 \\ 0 & 2 & 3 & 2 \end{array} \right]_{2 \times 4}$ or $\mathrm{Y} = \left[ \begin{array}{c c} A & 1 \\ B & 3 \\ C & 1 \\ D & - 1 \end{array} \right]_{4 \times 2}$.

## Worked Example

Consider the following information regarding the number of men and women workers in three factories I, II and III.

|  | Men workers | Women workers |
| --- | --- | --- |
| I | 30 | 25 |
| II | 25 | 31 |
| III | 27 | 26 |

Represent the above information in the form of a $3 \times 2$ matrix. What does the entry in the third row and second column represent?

Solution: The information is represented in the form of a $3 \times 2$ matrix as follows:

$$
\mathbf{A} = \left[ \begin{array}{c c} 30 & 25 \\ 25 & 31 \\ 27 & 26 \end{array} \right]
$$

The entry in the third row and second column represents the number of women workers in factory III.

## Key points

- A matrix is an ordered rectangular array of numbers or functions.
- The numbers or functions in a matrix are called the elements or the entries of the matrix.
- Matrices are denoted by capital letters.
- A matrix having $m$ rows and $n$ columns is called a matrix of order $m \times n$.
- The number of elements in an $m \times n$ matrix will be equal to $mn$.
- The $i^{\mathrm{th}}$ row consists of the elements $a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$, while the $j^{\mathrm{th}}$ column consists of the elements $a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$.
- Matrices are not only used as a representation of the coefficients in system of linear equations, but utility of matrices far exceeds that use.