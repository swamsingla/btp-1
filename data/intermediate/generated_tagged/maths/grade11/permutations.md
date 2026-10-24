# Permutations

Imagine you have a set of your favourite books, and you want to arrange exactly three of them on a small shelf. The order in which you place them matters: placing the thriller at the far left is a completely different arrangement than placing the comedy at the far left. This idea of arranging objects where the order is important is the foundation of permutations. In everyday life, this concept helps us count possibilities in situations like setting up a race starting order, arranging seating for a wedding, or even figuring out how many different passwords can be created from a given set of characters.

## What is a Permutation?

A permutation is an arrangement in a definite order of a number of objects taken some or all at a time. To understand this, consider the word ROSE. The arrangements ROSE, REOS, OSER, and SORE are all different from one another because the order of the letters is important. When we arrange all four letters, we are looking at the permutations of 4 different letters taken all at a time. 

If we want to form 3-letter words using the letters of the word NUMBER, where the repetition of the letters is not allowed, we need to count the arrangements NUM, NMU, MUN, NUB, and so on. Here, we are counting the permutations of 6 different letters taken 3 at a time. The required number of words is $6 \times 5 \times 4 = 120$ by using the multiplication principle [S1].

## Counting with Factorials

The expression $n(n-1)(n-2)\dots(n-r+1)$ is cumbersome, so we use a special notation called factorial notation to simplify it. The notation $n!$ represents the product of the first $n$ natural numbers, i.e., the product $1 \times 2 \times 3 \times \dots \times (n-1) \times n$ is denoted as $n!$ [S2]. We read this symbol as 'n factorial'. 

For example:
$$
\begin{array}{l} 
1 = 1! \\ 
1 \times 2 = 2! \\ 
1 \times 2 \times 3 = 3! \\ 
1 \times 2 \times 3 \times 4 = 4! \text{and so on.} 
\end{array}
$$

We also define $0! = 1$ [S2]. 

## The Formula for Permutations

The number of permutations of $n$ different objects taken $r$ at a time, where $0 < r \leq n$ and the objects do not repeat, is $n(n-1)(n-2)\dots(n-r+1)$, which is denoted by ${}^n\mathrm{P}_r$ [S2]. 

Multiplying the numerator and the denominator by $(n-r)(n-r-1)\dots 3 \times 2 \times 1$, we get a much more convenient expression for ${}^{n}\mathrm{P}_{r}$:
$$
{ } ^ { n } \mathrm{P} _ { r } = \frac { n ! } { ( n - r ) ! }
$$
Thus,
$$
^ n \mathrm{P} _ {r} = \frac {n !}{(n - r) !}, \text{where} 0 \leq   r \leq n
$$
This formula is applicable for $r = 0$ also. When $r = 0$, arranging no object at all is the same as leaving behind all the objects, and there is only one way of doing so. Thus, ${ } ^ { n } \mathrm{P} _ { 0 } = 1 = \frac { n ! } { n ! } = \frac { n ! } { ( n - 0 ) ! }$ [S3, S4].

In particular, when $r = n$, $^n\mathrm{P}_n = \frac{n!}{0!} = n!$ [S3].

## Permutations with Repetition

Sometimes, the rules of the game allow objects to be repeated. For instance, if we are forming words where repetition is allowed, the counting changes. The number of permutations of $n$ different objects taken $r$ at a time, where repetition is allowed, is $n^r$ [S4]. 

For example, the number of 3-letter words which can be formed by the letters of the word NUMBER is $^6\mathrm{P}_3=\frac{6!}{3!}=4\times5\times6=120$ [S4]. Here, the repetition is not allowed. If the repetition is allowed, the required number of words would be $6^{3}=216$ [S4].

## Worked example

Let us apply the formula to a practical situation. Suppose a club has 12 members, and they need to elect a Chairman and a Vice-Chairman. The same person cannot hold both positions. We need to find the number of ways to choose these two officers. 

Here, we have $n = 12$ people and we need to choose $r = 2$ people. Since the positions are different, the order matters. We use the permutation formula ${}^n\mathrm{P}_r = \frac{n!}{(n-r)!}$:

$$
{}^{12}\mathrm{P}_2 = \frac{12!}{(12-2)!} = \frac{12!}{10!}
$$

To simplify this, we expand the $12!$:
$$
\frac{12 \times 11 \times 10 \times 9 \times \dots \times 1}{10 \times 9 \times \dots \times 1}
$$

The $10!$ in the numerator and denominator cancel out, leaving us with:
$$
12 \times 11 = 132
$$

Therefore, there are 132 different ways to choose a Chairman and a Vice-Chairman from a group of 12 persons.

## Key points

*   A permutation is an arrangement in a definite order of a number of objects taken some or all at a time [S1].
*   The number of permutations of $n$ different objects taken $r$ at a time, where repetition is not allowed, is given by the formula ${}^n\mathrm{P}_r = \frac{n!}{(n-r)!}$, for $0 \leq r \leq n$ [S2, S3, S4].
*   The notation $n!$ (n factorial) represents the product of the first $n$ natural numbers, and $0!$ is defined as $1$ [S2].
*   The number of permutations of $n$ different objects taken $r$ at a time, where repetition is allowed, is $n^r$ [S4].
*   When $r = n$, the number of permutations is $^n\mathrm{P}_n = \frac{n!}{0!} = n!$ [S3].
<!-- TERMS: factorial, permutation, n factorial, r factorial, permutation formula, distinct objects, repetition, multiplication principle -->