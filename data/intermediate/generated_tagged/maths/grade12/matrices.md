# Matrices

Matrices are one of the most powerful tools in mathematics [S1]. They are an ordered rectangular array of numbers or functions [S2]. This mathematical tool simplifies our work to a great extent when compared with other straightforward methods [S1]. The evolution of the concept of matrices is the result of an attempt to obtain compact and simple methods of solving systems of linear equations [S1]. In this chapter, we shall find it interesting to become acquainted with the fundamentals of matrices and matrix algebra [S1].

## What is a Matrix?

Suppose we wish to express the information that Radha has 15 notebooks. We may express it as $[15]$ with the understanding that the number inside $[ ]$ is the number of notebooks that Radha has [S2]. Now, if we have to express that Radha has 15 notebooks and 6 pens, we may express it as $[15 \ 6]$ with the understanding that the first number inside $[ ]$ is the number of notebooks while the other one is the number of pens possessed by Radha [S2]. 

Let us now suppose that we wish to express the information regarding the possession of notebooks and pens by Radha and her two friends Fauzia and Simran. This information can be arranged in the following tabular form:

|  | Notebooks | Pens |
| --- | --- | --- |
| Radha | 15 | 6 |
| Fauzia | 10 | 2 |
| Simran | 13 | 5 |

This tabular arrangement can be expressed as a matrix [S2]. In the first arrangement, the entries in the first column represent the number of notebooks possessed by Radha, Fauzia, and Simran, respectively, and the entries in the second column represent the number of pens possessed by Radha, Fauzia, and Simran, respectively [S2]. Similarly, in the second arrangement, the entries in the first row represent the number of notebooks possessed by Radha, Fauzia, and Simran, respectively. The entries in the second row represent the number of pens possessed by Radha, Fauzia, and Simran, respectively [S2]. An arrangement or display of the above kind is called a matrix [S2]. Formally, we define a matrix as: Definition 1 A matrix is an ordered rectangular array of numbers or functions. The numbers or functions are called the elements or the entries of the matrix. We denote matrices by capital letters [S2].

## Order of a Matrix

A matrix having $m$ rows and $n$ columns is called a matrix of order $m \times n$ or simply $m \times n$ matrix (read as an $m$ by $n$ matrix) [S3]. So referring to the above examples of matrices, we have A as $3 \times 2$ matrix, B as $3 \times 3$ matrix and C as $2 \times 3$ matrix [S3]. We observe that A has $3 \times 2 = 6$ elements, B and C have 9 and 6 elements, respectively [S3].

In general, an $m \times n$ matrix has the following rectangular array [S3]:

$$
\left[ \begin{array}{c c c c c c} a_{11} & a_{12} & a_{13} \dots & a_{1j} \dots & a_{1n} \\ a_{21} & a_{22} & a_{23} \dots & a_{2j} \dots & a_{2n} \\ \vdots & \vdots & \vdots & \vdots & \\ a_{i1} & a_{i2} & a_{i3} \dots & a_{ij} \dots & a_{in} \\ \vdots & \vdots & \vdots & \vdots & \\ a_{m1} & a_{m2} & a_{m3} \dots & a_{mj} \dots & a_{mn} \end{array} \right]_{m \times n}
$$

or $\mathrm{A} = [a_{ij}]_{m \times n}, 1 \leq i \leq m, 1 \leq j \leq n \quad i,j \in \mathrm{N}$ [S3]. Thus the $i^{\mathrm{th}}$ row consists of the elements $a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$, while the $j^{\mathrm{th}}$ column consists of the elements $a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$ [S3]. In general $a_{ij}$ is an element lying in the $i^{\mathrm{th}}$ row and $j^{\mathrm{th}}$ column. We can also call it as the $(i,j)^{\mathrm{th}}$ element of A [S3]. The number of elements in an $m \times n$ matrix will be equal to $mn$ [S3].

## Types of Matrices

Matrices can be represented in different forms based on their elements. For example, consider the following matrices [S2]:

$$
\mathrm{A} = \left[ \begin{array}{c c} - 2 & 5 \\ 0 & \sqrt{5} \\ 3 & 6 \end{array} \right], \mathrm{B} = \left[ \begin{array}{c c c} 2 + i & 3 & - \frac{1}{2} \\ 3.5 & - 1 & 2 \\ \sqrt{3} & 5 & \frac{5}{7} \end{array} \right], \mathrm{C} = \left[ \begin{array}{c c c} 1 + x & x^{3} & 3 \\ \cos x & \sin x + 2 & \tan x \end{array} \right]
$$

In the above examples, the horizontal lines of elements are said to constitute rows of the matrix and the vertical lines of elements are said to constitute columns of the matrix [S2].

## Representation of Geometric Figures

We can also represent any point $(x,y)$ in a plane by a matrix (column or row) as $\begin{bmatrix} x \\ y \end{bmatrix}$ (or $[x, y]$) [S3]. For example point P(0, 1) as a matrix representation may be given as $\mathrm{P} = \left[ \begin{array}{c} 0 \\ 1 \end{array} \right]$ or $[0 \ 1]$ [S3]. Observe that in this way we can also express the vertices of a closed rectilinear figure in the form of a matrix [S3]. For example, consider a quadrilateral ABCD with vertices A (1, 0), B (3, 2), C (1, 3), D (-1, 2). Now, quadrilateral ABCD in the matrix form, can be represented as $\mathrm{X} = \left[ \begin{array}{c c c c} 1 & 3 & 1 & - 1 \\ 0 & 2 & 3 & 2 \end{array} \right]_{2 \times 4}$ or $\mathrm{Y} = \left[ \begin{array}{c c} A & 1 \\ B & 3 \\ C & 1 \\ D & - 1 \end{array} \right]_{4 \times 2}$ [S3].

## Worked Example

Consider the following information regarding the number of men and women workers in three factories I, II and III [S3].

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

The entry in the third row and second column represents the number of women workers in factory III [S3].

## Key points

- A matrix is an ordered rectangular array of numbers or functions.
- The numbers or functions in a matrix are called the elements or the entries of the matrix.
- Matrices are denoted by capital letters.
- A matrix having $m$ rows and $n$ columns is called a matrix of order $m \times n$.
- The number of elements in an $m \times n$ matrix will be equal to $mn$.
- The $i^{\mathrm{th}}$ row consists of the elements $a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$, while the $j^{\mathrm{th}}$ column consists of the elements $a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$.
- Matrices are not only used as a representation of the coefficients in system of linear equations, but utility of matrices far exceeds that use.

<!-- TERMS: matrix, elements, entries, rows, columns, order, rectangular array -->