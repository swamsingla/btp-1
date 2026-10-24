# Geometric Progressions

A geometric progression, or G.P., is a sequence of numbers where every term after the first is found by multiplying the previous term by a fixed, non-zero number. This fixed number is called the common ratio. Understanding geometric progressions is essential because they model real-world growth and decay, such as the compounding of interest, the decay of radioactive materials, and the expansion of family trees over generations.

## Defining the Common Ratio and General Term

To understand a G.P., we must first look at how the terms progress. Consider a sequence $a_1, a_2, a_3, \ldots$. If we divide any term by the term immediately before it, we get a constant value. For instance, if the sequence is $2, 4, 8, 16, \ldots$, then $\frac{4}{2} = 2$, $\frac{8}{4} = 2$, and so on. This constant value is the common ratio, denoted by $r$ [S1]. 

A sequence $a_1, a_2, a_3, \ldots, a_n, \ldots$ is called a geometric progression if each term is non-zero and $\frac{a_{k+1}}{a_k} = r$ (constant), for $k \geq 1$ [S1]. By letting $a_1 = a$, we obtain a geometric progression $a, ar, ar^2, ar^3, \ldots$, where $a$ is the first term and $r$ is the common ratio [S1]. 

The general term, or the $n$-th term, of a G.P. is given by the formula $a_n = ar^{n-1}$ [S1]. This formula allows us to find any term in the sequence without having to calculate all the preceding terms.

## Sum to n Terms

The sum to $n$ terms of a G.P. is denoted by $S_n$. The formula for the sum depends on the value of the common ratio $r$.

If $r = 1$, the sum is simply $S_n = na$ [S1]. 

If $r \neq 1$, the sum is given by the formula $S_n = \frac{a(r^n - 1)}{r - 1}$ [S1]. This formula is derived by multiplying the sum $S_n = a + ar + ar^2 + \dots + ar^{n-1}$ by $r$ and then subtracting the resulting equation from the original sum [S1].

## Geometric Mean

The geometric mean of two positive numbers $a$ and $b$ is the number $\sqrt{ab}$ [S1]. For example, the geometric mean of 2 and 8 is 4. We observe that the three numbers 2, 4, 8 are consecutive terms of a G.P. 

This leads to a generalisation. Given any two positive numbers $a$ and $b$, we can insert as many numbers as we like between them to make the resulting sequence a G.P. Let $G_1, G_2, \ldots, G_n$ be $n$ numbers between $a$ and $b$ such that $a, G_1, G_2, \ldots, G_n, b$ is a G.P. [S1].

<!-- TERMS: geometric progression, common ratio, first term, general term, sum to n terms, geometric mean -->