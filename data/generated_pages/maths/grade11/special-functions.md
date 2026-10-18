---
{
  "concept": "Special Functions and Their Graphs",
  "slug": "special-functions",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1817,
    "prompt_tokens": 5799,
    "total_tokens": 7616,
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
  "generated_at": "2026-10-18T18:34:20",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter2_022",
      "chapter": "chapter2",
      "section": "2.4.1 Some functions and their graphs"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter2_013",
      "chapter": "chapter2",
      "section": "2.4 Functions"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter2_001",
      "chapter": "chapter2",
      "section": "2.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1048,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "modulus",
    "greatest integer",
    "signum",
    "polynomial",
    "rational functions",
    "identity function",
    "constant function",
    "domain",
    "range",
    "codomain",
    "real numbers"
  ]
}
---

# Special Functions and Their Graphs

Functions are the backbone of mathematics because they capture the idea of a mathematically precise correspondence between one quantity and another. You may already know that a function is a rule which produces new elements out of some given elements. In this section, we will explore special types of functions that appear frequently in mathematics, such as the modulus, greatest integer, signum, polynomial, and rational functions. Understanding their graphs is essential because it helps you visualize how these mathematical rules behave and how they transform inputs into outputs.

## Identity and Constant Functions

Before we dive into more complex special functions, let us look at two of the simplest and most fundamental functions: the identity function and the constant function.

The identity function is defined as $y = f(x) = x$ for each $x \in \mathbf{R}$. Here, $\mathbf{R}$ represents the set of real numbers. The domain and range of this function are both $\mathbf{R}$. When you graph the identity function, it appears as a straight line that passes through the origin. This makes perfect sense because the output $y$ is always exactly equal to the input $x$.

On the other hand, a constant function is defined by $y = f(x) = c$, where $c$ is a constant and each $x \in \mathbf{R}$. The domain of this function is $\mathbf{R}$, but its range is the single set $\{c\}$. Graphically, the identity function is a straight line passing through the origin, whereas the constant function is a line parallel to the $x$-axis.

## Polynomial Functions

A polynomial function is a very important class of functions that you will encounter frequently. A function $f: \mathbf{R} \to \mathbf{R}$ is said to be a polynomial function if for each $x$ in $\mathbf{R}, y = f(x) = a_0 + a_1 x + a_2 x^2 + \ldots + a_n x^n$, where $n$ is a non-negative integer and $a_0, a_1, a_2, \ldots, a_n \in \mathbf{R}$.

For example, the functions defined by $f(x) = x^{3} - x^{2} + 2$ and $g(x) = x^{4} + \sqrt{2} x$ are polynomial functions. However, the function $h$ defined by $h(x) = x^{\frac{2}{3}} + 2x$ is not a polynomial function because the exponent $\frac{2}{3}$ is not a non-negative integer.

## Rational Functions

Rational functions are formed by dividing one polynomial by another. Specifically, rational functions are functions of the type $\frac{f(x)}{g(x)}$, where $f(x)$ and $g(x)$ are polynomial functions of $x$ defined in a domain, where $g(x) \neq 0$.

Consider the real valued function $f\colon \mathbf{R} - \{0\} \to \mathbf{R}$ defined by $f(x) = \frac{1}{x}$, $x \in \mathbf{R} - \{0\}$. The domain of this function is all real numbers except 0, and its range is also all real numbers except 0. If we complete a table of values, we see that as $x$ approaches 0 from the positive side, $y$ grows very large, and as $x$ approaches 0 from the negative side, $y$ drops very low.

## Modulus and Signum Functions

The modulus function, also known as the absolute value function, is defined as $f\colon \mathbf{R}\to \mathbf{R}$ defined by $f(x) = |x|$ for each $x\in \mathbf{R}$. For each non-negative value of $x$, $f(x)$ is equal to $x$. But for negative values of $x$, the value of $f(x)$ is the negative of the value of $x$, i.e., $f (x) = \left\{ \begin{array}{l} x, x \geq 0 \\ - x, x < 0 \end{array} \right.$. The domain is $\mathbf{R}$ and the range is the set of non-negative real numbers. The graph has the shape of the letter V, with its vertex at the origin: for $x \geq 0$ it lies along the line $y = x$, and for $x < 0$ it lies along the line $y = -x$.

The signum function is another interesting special function. The function $f:\mathbf{R}\rightarrow \mathbf{R}$ is defined by $f (x) = \left\{ \begin{array}{l} 1, \text{if } x > 0 \\ 0, \text{if } x = 0 \\ - 1, \text{if } x < 0 \end{array} \right.$. The domain of the signum function is $\mathbf{R}$ and the range is the set $\{-1, 0, 1\}$. Its graph consists of the horizontal ray $y = 1$ for $x > 0$, the horizontal ray $y = -1$ for $x < 0$, and the single point $(0, 0)$.

## Greatest Integer Function

The greatest integer function, also known as the floor function, is defined as $f\colon \mathbf{R}\to \mathbf{R}$ defined by $f(x) = [x], x\in \mathbf{R}$. This function assumes the value of the greatest integer, less than or equal to $x$.

From the definition of $[x]$, we can see that $[ x ] = - 1$ for $- 1 \leq x < 0$, $[ x ] = 0$ for $0 \leq x < 1$, $[ x ] = 1$ for $1 \leq x < 2$, $[ x ] = 2$ for $2 \leq x < 3$, and so on. For example, $[3.7] = 3$, $[5] = 5$ and $[-2.3] = -3$. The domain is $\mathbf{R}$ and the range is the set of all integers. The graph looks like a staircase: on each interval $n \leq x < n + 1$ it is a horizontal segment at height $n$, including the left end and excluding the right end.

## Worked Example

Two real functions can be added, subtracted, multiplied and divided. For real functions $f$ and $g$, we define $(f + g)(x) = f(x) + g(x)$, $(f - g)(x) = f(x) - g(x)$, $(fg)(x) = f(x)g(x)$, and $\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$ where $g(x) \neq 0$. Let us apply these rules to a problem. Let $f(x) = x^2$ and $g(x) = 2x + 1$ be two real functions. We want to find $(f + g) (x), (f - g) (x), (f g) (x), \left(\frac {f}{g}\right) (x)$.

Using these rules, we have:
- $(f + g) (x) = x ^ {2} + 2 x + 1$
- $(f - g) (x) = x ^ {2} - 2 x - 1$
- $(f g) (x) = x ^ {2} (2 x + 1) = 2 x ^ {3} + x ^ {2}$
- $\left(\frac {f}{g}\right) (x) = \frac {x ^ {2}}{2 x + 1}$, where $x \neq - \frac {1}{2}$

## Key points

- The identity function is defined by $y = f(x) = x$, and its graph is a straight line passing through the origin.
- A constant function is defined by $y = f(x) = c$, and its graph is a line parallel to the $x$-axis.
- A polynomial function is defined by $y = f(x) = a_0 + a_1 x + a_2 x^2 + \ldots + a_n x^n$, where $n$ is a non-negative integer.
- A rational function is of the type $\frac{f(x)}{g(x)}$, where $f(x)$ and $g(x)$ are polynomial functions and $g(x) \neq 0$.
- The modulus function is defined by $f(x) = |x|$, and the signum function is defined by $f (x) = \left\{ \begin{array}{l} 1, \text{if } x > 0 \\ 0, \text{if } x = 0 \\ - 1, \text{if } x < 0 \end{array} \right.$.
- The greatest integer function assumes the value of the greatest integer less than or equal to $x$.