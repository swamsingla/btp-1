# Limits — Intuitive Idea

Limits are the foundation of calculus. They describe the value a function approaches as the input gets arbitrarily close to a specific number. Understanding limits allows us to analyze the behavior of functions at points where they might not be perfectly defined or where they change abruptly.

## What is a Limit?

A limit is the value a function should assume at a given point. Consider a function $f(x) = x^2$. Observe that as $x$ takes values very close to 0, the value of $f(x)$ also moves towards 0. We say

$$
\lim _ {x \to 0} f (x) = 0
$$

This is to be read as limit of $f(x)$ as $x$ tends to zero equals zero [S1].

In general, as $x \to a$, $f(x) \to l$, then $l$ is called the limit of the function $f(x)$, which is symbolically written as $\lim_{x \to a} f(x) = l$ [S1].

Sometimes a function is not defined at a specific point. For example, consider the function $g(x) = |x|$ where $x \neq 0$. Computing the value of $g(x)$ for values of $x$ very near to 0, we see that the value of $g(x)$ moves towards 0. So, $\lim_{x \to 0} g(x) = 0$ [S1].

## Approaching a Point

There are essentially two ways $x$ could approach a number $a$: either from the left or from the right. This naturally leads to two limits - the right hand limit and the left hand limit.

The right hand limit of a function $f(x)$ is that value of $f(x)$ which is dictated by the values of $f(x)$ when $x$ tends to $a$ from the right. Similarly, the left hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the left [S1].

To illustrate this, consider the function

$$
f (x) = \left\{ \begin{array}{l l} 1, & x \leq 0 \\ 2, & x > 0 \end{array} \right.
$$

It is clear that the value of $f$ at 0 dictated by values of $f(x)$ with $x \leq 0$ equals 1, i.e., the left hand limit of $f(x)$ at 0 is

$$
\lim _ {x \to 0 ^ {-}} f (x) = 1.
$$

Similarly, the value of $f$ at 0 dictated by values of $f(x)$ with $x > 0$ equals 2, i.e., the right hand limit of $f(x)$ at 0 is

$$
\lim _ {x \to 0 ^ {+}} f (x) = 2.
$$

In this case the right and left hand limits are different, and hence we say that the limit of $f(x)$ as $x$ tends to zero does not exist (even though the function is defined at 0) [S1].

## When Limits Coincide

If the right and left hand limits coincide, we call that common value the limit of $f(x)$ at $x = a$ and denote it by $\lim_{x\to a}f(x)$ [S2].

We say $\lim_{x\to a^{-}}f(x)$ is the expected value of $f$ at $x = a$ given the values of $f$ near $x$ to the left of $a$. This value is called the left hand limit of $f$ at $a$ [S2].

We say $\lim_{x\to a^{+}}f(x)$ is the expected value of $f$ at $x = a$ given the values of $f$ near $x$ to the right of $a$. This value is called the right hand limit of $f(x)$ at $a$ [S2].

## Worked Example

Consider the function $f(x) = x + 10$. We want to find the limit of this function at $x = 5$. Let us compute the value of the function $f(x)$ for $x$ very near to 5. Some of the points near and to the left of 5 are 4.9, 4.95, 4.99, 4.995, ..., etc. Values of the function at these points are tabulated below. Similarly, the real number 5.001, 5.01, 5.1 are also points near and to the right of 5. Values of the function at these points are also given in the Table 12.4 [S3].

Table 12.4

| x | 4.9 | 4.95 | 4.99 | 4.995 | 5.001 | 5.01 | 5.1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| f(x) | 14.9 | 14.95 | 14.99 | 14.995 | 15.001 | 15.01 | 15.1 |

From the Table 12.4, we deduce that value of $f(x)$ at $x = 5$ should be greater than 14.995 and less than 15.001 assuming nothing dramatic happens between $x = 4.995$ and 5.001. It is reasonable to assume that the value of the $f(x)$ at $x = 5$ as dictated by the numbers to the left of 5 is 15, i.e.,

$$
\lim _ {x \to 5 ^ {-}} f (x) = 1 5.
$$

Similarly, when $x$ approaches 5 from the right, $f(x)$ should be taking value 15, i.e.,

$$
\lim _ {x \to 5 ^ {+}} f (x) = 1 5.
$$

Hence, it is likely that the left hand limit of $f(x)$ and the right hand limit of $f(x)$ are both equal to 15. Thus,

$$
\lim _ {x \to 5 ^ {-}} f (x) = \lim _ {x \to 5 ^ {+}} f (x) = \lim _ {x \to 5} f (x) = 1 5.
$$

This conclusion about the limit being equal to 15 is somewhat strengthened by seeing the graph of this function which is given in Fig 2.16, Chapter 2. In this figure, we note that as x approaches 5 from either right or left, the graph of the function $f(x) = x + 10$ approaches the point (5, 15) [S3].

## Key points

*   A limit is the value a function should assume at a given point [S1].
*   The right hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the right [S2].
*   The left hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the left [S2].
*   If the right and left hand limits coincide, that common value is the limit of $f(x)$ at $x = a$ [S2].
*   If the right and left hand limits are different, the limit of $f(x)$ as $x$ tends to $a$ does not exist [S1].

<!-- TERMS: limit, left hand limit, right hand limit, function, tend to -->