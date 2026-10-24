# Operations on Matrices

Matrices are powerful tools used to organize and manipulate data in a structured way. In Grade 12 mathematics, understanding how to perform operations on matrices is essential for solving complex problems in linear algebra, statistics, and computer science. By learning these operations, you can efficiently manage large sets of numbers, solve systems of equations, and model real-world scenarios. This page covers the fundamental operations you need to master.

## Addition of Matrices

Addition of matrices is a fundamental operation that allows us to combine two matrices of the same dimensions by adding their corresponding elements. For this operation to be valid, both matrices must have the same number of rows and the same number of columns. The result is a new matrix of the same order, where each element is the sum of the elements in the same position from the original matrices.

To add two matrices, say $P$ and $Q$, you simply add the element in the $i$-th row and $j$-th column of $P$ to the element in the $i$-th row and $j$-th column of $Q$. For instance, if $P = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $Q = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$, then $P + Q = \begin{bmatrix} 1+5 & 2+6 \\ 3+7 & 4+8 \end{bmatrix} = \begin{bmatrix} 6 & 8 \\ 10 & 12 \end{bmatrix}$.

Matrix addition is commutative, meaning $P + Q = Q + P$, and it is associative, meaning $(P + Q) + R = P + (Q + R)$ for any three matrices of the same order [S1].

## Scalar Multiplication

Scalar multiplication involves multiplying every element of a matrix by a single number, known as a scalar. This operation is straightforward: if $k$ is a scalar and $A$ is a matrix, then $kA$ is a matrix where each element is $k$ times the corresponding element in $A$.

For example, if $A = \begin{bmatrix} 2 & 3 \\ 4 & 5 \end{bmatrix}$ and $k = 2$, then $2A = \begin{bmatrix} 2 \times 2 & 2 \times 3 \\ 2 \times 4 & 2 \times 5 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 8 & 10 \end{bmatrix}$.

Scalar multiplication distributes over matrix addition, meaning $k(A + B) = kA + kB$ for any scalar $k$ and matrices $A$ and $B$ of the same order [S2].

## Difference of Matrices

The difference of two matrices is found by subtracting the corresponding elements of the second matrix from the first. Like addition, subtraction requires both matrices to be of the same order. The difference $A - B$ is calculated by subtracting each element of $B$ from the corresponding element of $A$.

For instance, if $A = \begin{bmatrix} 5 & 7 \\ 9 & 11 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, then $A - B = \begin{bmatrix} 5-1 & 7-2 \\ 9-3 & 11-4 \end{bmatrix} = \begin{bmatrix} 4 & 5 \\ 6 & 7 \end{bmatrix}$.

Matrix subtraction is not commutative; that is, $A - B \neq B - A$ in general.

## Multiplication of Matrices

Matrix multiplication is a more complex operation that involves the dot product of rows and columns. To multiply two matrices, the number of columns in the first matrix must equal the number of rows in the second matrix. The resulting matrix will have the same number of rows as the first matrix and the same number of columns as the second matrix.

For example, if $A$ is a $2 \times 3$ matrix and $B$ is a $3 \times 2$ matrix, then the product $AB$ will be a $2 \times 2$ matrix. The element in the $i$-th row and $j$-th column of $AB$ is calculated as $\sum_{k=1}^{3} a_{ik} b_{kj}$.

Matrix multiplication is not commutative; that is, $AB \neq BA$ in general. However, it is associative and distributive over matrix addition [S2].

## Properties of Matrix Multiplication

Matrix multiplication possesses several important properties that are essential for solving problems efficiently. These properties include the associative law, the distributive law, and the existence of a multiplicative identity.

The associative law states that for any three matrices $A$, $B$, and $C$, we have $(AB)C = A(BC)$, whenever both sides of the equality are defined [S2]. This means that the grouping of matrices during multiplication does not affect the result.

The distributive law states that for three matrices $A$, $B$, and $C$:
$$A(B + C) = AB + AC$$
$$ (A + B)C = AC + BC $$
whenever both sides of the equality are defined [S2].

The existence of a multiplicative identity means that for every square matrix $A$, there exists an identity matrix $I$ of the same order such that $IA = AI = A$ [S2].

## Worked Example

To illustrate the associative law, consider the following matrices:
$$A = \begin{bmatrix} 1 & 1 & -1 \\ 2 & 0 & 3 \\ 3 & -1 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 3 \\ 0 & 2 \\ -1 & 4 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 2 & 3 & -4 \\ 2 & 0 & -2 & 1 \end{bmatrix}$$

First, we calculate $AB$:
$$AB = \begin{bmatrix} 1 & 1 & -1 \\ 2 & 0 & 3 \\ 3 & -1 & 2 \end{bmatrix} \begin{bmatrix} 1 & 3 \\ 0 & 2 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ -1 & 18 \\ 1 & 15 \end{bmatrix}$$

Next, we calculate $(AB)C$:
$$(AB)C = \begin{bmatrix} 2 & 1 \\ -1 & 18 \\ 1 & 15 \end{bmatrix} \begin{bmatrix} 1 & 2 & 3 & -4 \\ 2 & 0 & -2 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 4 & 4 & -7 \\ 35 & -2 & -39 & 22 \\ 31 & 2 & -27 & 11 \end{bmatrix}$$

Now, we calculate $BC$:
$$BC = \begin{bmatrix} 1 & 3 \\ 0 & 2 \\ -1 & 4 \end{bmatrix} \begin{bmatrix} 1 & 2 & 3 & -4 \\ 2 & 0 & -2 & 1 \end{bmatrix} = \begin{bmatrix} 7 & 2 & -3 & -1 \\ 4 & 0 & -4 & 2 \\ 7 & -2 & -11 & 8 \end{bmatrix}$$

Finally, we calculate $A(BC)$:
$$A(BC) = \begin{bmatrix} 1 & 1 & -1 \\ 2 & 0 & 3 \\ 3 & -1 & 2 \end{bmatrix} \begin{bmatrix} 7 & 2 & -3 & -1 \\ 4 & 0 & -4 & 2 \\ 7 & -2 & -11 & 8 \end{bmatrix} = \begin{bmatrix} 4 & 4 & 4 & -7 \\ 35 & -2 & -39 & 22 \\ 31 & 2 & -27 & 11 \end{bmatrix}$$

As expected, $(AB)C = A(BC)$.

## Key points

* Matrix addition requires matrices of the same order.
* Scalar multiplication multiplies every element by the scalar.
* Matrix subtraction is element-wise and requires same order.
* Matrix multiplication requires the number of columns in the first matrix to equal the number of rows in the second.
* Matrix multiplication is associative and distributive but not commutative.
* The identity matrix $I$ satisfies $IA = AI = A$ for any square matrix $A$.

<!-- TERMS: matrix, scalar, scalar multiplication, additive identity, multiplicative identity, order, dimensions, associative law, distributive law, commutative property -->