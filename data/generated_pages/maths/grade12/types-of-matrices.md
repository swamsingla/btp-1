---
{
  "concept": "Types of Matrices",
  "slug": "types-of-matrices",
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
    "completion_tokens": 1748,
    "prompt_tokens": 7216,
    "total_tokens": 8964,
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
  "generated_at": "2026-10-19T04:06:45",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter3_010",
      "chapter": "chapter3",
      "section": "3.3 Types of Matrices"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter3_035",
      "chapter": "chapter3",
      "section": "3.4.5 Multiplication of matrices"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1020,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "row matrix",
    "column matrix",
    "square matrix",
    "diagonal",
    "diagonal matrix",
    "scalar matrix",
    "identity matrix",
    "zero matrix",
    "null matrix"
  ]
}
---

# Types of Matrices

Matrices are rectangular arrays of numbers, symbols, or expressions arranged in rows and columns. They are used to represent and solve systems of linear equations, perform transformations in geometry, and model real-world data. Understanding the different types of matrices is fundamental because the specific structure of a matrix determines the mathematical operations that can be performed on it. In this section, we will explore the various classifications of matrices based on their dimensions and the values of their elements.

## Row and Column Matrices

A row matrix is a matrix that contains only a single row. This means it has one row and multiple columns, giving it an order of $1 \times n$. For example, $B=\left[-\frac{1}{2} \quad \sqrt{5} \quad 2 \quad 3\right]_{1\times4}$ is a row matrix. In general, $B = [b_{ij}]_{1 \times n}$ is a row matrix of order $1 \times n$.

A column matrix, on the other hand, is a matrix that contains only a single column. This means it has multiple rows and one column, giving it an order of $m \times 1$. For example, $\mathbf{A} = \begin{bmatrix} 0 \\ \sqrt{3} \\ -1 \\ 1/2 \end{bmatrix}$ is a column matrix of order $4 \times 1$. In general, $\mathrm{A} = [a_{ij}]_{m\times 1}$ is a column matrix of order $m\times 1$.

## Square and Diagonal Matrices

A square matrix is a matrix in which the number of rows is equal to the number of columns. Thus an $m \times n$ matrix is said to be a square matrix if $m = n$ and is known as a square matrix of order 'n'. For example $A=\begin{bmatrix}3&-1&0\\ \frac{3}{2}&3\sqrt{2}&1\\ 4&3&-1\end{bmatrix}$ is a square matrix of order 3. In general, $\mathrm{A} = [a_{ij}]_{m\times m}$ is a square matrix of order $m$.

If $\mathrm{A} = [a_{ij}]$ is a square matrix of order $n$, then elements (entries) $a_{11}, a_{22}, \ldots, a_{nn}$ are said to constitute the diagonal, of the matrix A. For instance, if $\mathrm{A} = \begin{bmatrix} 1 & -3 & 1 \\ 2 & 4 & -1 \\ 3 & 5 & 6 \end{bmatrix}$, then the elements of the diagonal of A are 1, 4, 6.

A diagonal matrix is a special type of square matrix where all the non-diagonal elements are zero. Formally, a square matrix $\mathrm{B} = [b_{ij}]_{m\times m}$ is said to be a diagonal matrix if $b_{ij} = 0$, when $i\neq j$. The diagonal elements themselves may be zero or non-zero. For example, $B = \begin{bmatrix} -1 & 0 \\ 0 & 2 \end{bmatrix}$ and $C = \begin{bmatrix} -1.1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$ are diagonal matrices of order 2 and 3, respectively.

## Scalar and Identity Matrices

A scalar matrix is a diagonal matrix in which all the diagonal elements are equal to the same constant value $k$. In other words, a square matrix $\mathrm{B} = [b_{ij}]_{n \times n}$ is said to be a scalar matrix if $b_{ij} = 0$ , when $i\neq j$ and $b_{ij} = k,\quad \text{when } i = j,\text{ for some constant } k$. For example, $\mathrm{A} = [ 3 ], \quad \mathrm{B} = \left[ \begin{array}{c c} - 1 & 0 \\ 0 & - 1 \end{array} \right], \quad \mathrm{C} = \left[ \begin{array}{c c c} \sqrt {3} & 0 & 0 \\ 0 & \sqrt {3} & 0 \\ 0 & 0 & \sqrt {3} \end{array} \right]$ are scalar matrices of order 1, 2 and 3, respectively.

An identity matrix is a special type of scalar matrix where the diagonal elements are all 1 and the rest are all zero. In other words, the square matrix $\mathrm{A} = [a_{ij}]_{n \times n}$ is an identity matrix, if $a_{ij} = \begin{cases} 1 & \text{if} \quad i = j \\ 0 & \text{if} \quad i \neq j \end{cases}$. We denote the identity matrix of order $n$ by $\mathrm{I}_n$. For example, $\begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix}$ and $\begin{bmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{bmatrix}$ are identity matrices of order 2 and 3, respectively. Observe that a scalar matrix is an identity matrix when $k = 1$.

## Zero Matrix

A zero matrix, also known as a null matrix, is a matrix in which all the elements are zero. For example, $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, and $[0, 0]$ are all zero matrices. We denote the zero matrix by $\mathrm{O}$.

## Worked example

Let us consider a square matrix $\mathrm{A} = \begin{bmatrix} 5 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 5 \end{bmatrix}$. To determine if this is a scalar matrix, we check if it is a diagonal matrix and if its diagonal elements are equal. The non-diagonal elements are all zero, so it is a diagonal matrix. The diagonal elements are 5, 5, and 5, which are all equal to the constant $k = 5$. Therefore, this matrix is a scalar matrix of order 3.

## Key points

*   A row matrix has only one row, giving it an order of $1 \times n$.
*   A column matrix has only one column, giving it an order of $m \times 1$.
*   A square matrix has an equal number of rows and columns, giving it an order of $n \times n$.
*   The diagonal of a square matrix consists of the elements from the top-left to the bottom-right.
*   A diagonal matrix has non-diagonal elements equal to zero.
*   A scalar matrix is a diagonal matrix with all diagonal elements equal to the same constant $k$.
*   An identity matrix is a scalar matrix where the constant $k$ is equal to 1.
*   A zero matrix has all its elements equal to zero.