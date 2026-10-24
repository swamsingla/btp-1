---
{
  "concept": "Continuity of Functions",
  "slug": "continuity-of-functions",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Calculus",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1726,
    "prompt_tokens": 6680,
    "total_tokens": 8406,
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
  "generated_at": "2026-10-19T03:14:01",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_005",
      "chapter": "chapter5",
      "section": "5.2 Continuity"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1124,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "continuity",
    "limit",
    "left-hand limit",
    "right-hand limit",
    "point of discontinuity",
    "domain",
    "polynomial",
    "piecewise function",
    "vertical asymptote",
    "removable hole"
  ]
}
---

# Continuity of Functions

Understanding whether a function is continuous is a fundamental step in calculus and higher mathematics. Continuity describes the idea that a function has no sudden jumps, breaks, or holes in its graph. When a function is continuous, you can trace its graph from left to right without ever lifting your pen. This concept matters because it guarantees that small changes in the input lead to small changes in the output, which is essential for solving real-world problems involving rates of change, such as the speed of a vehicle or the growth of a population.

## The Definition of Continuity

A function is considered continuous at a specific point if the limit of the function as it approaches that point is exactly equal to the function's actual value at that point. Mathematically, if $f$ is a real function and $c$ is a point in its domain, then $f$ is continuous at $c$ if $\lim_{x \to c} f(x) = f(c)$. This definition can also be understood by examining the left-hand limit, the right-hand limit, and the value of the function at $c$. If all three of these values exist and are equal to each other, then the function is continuous at $x = c$. 

If a function fails to meet this condition at a point $c$, we say it is discontinuous at $c$, and $c$ is called a point of discontinuity of $f$. For instance, consider a function defined as $f(x) = 1$ if $x \leq 0$ and $f(x) = 2$ if $x > 0$. At $x = 0$, the left-hand limit is $1$, while the right-hand limit is $2$. Because these limits do not coincide, the function is not continuous at $x = 0$.

## Checking Continuity of Basic Functions

Many common functions, such as linear, quadratic, and absolute value functions, are continuous at every point in their domain. To check the continuity of a function, you must first ensure that the function is defined at the point in question. Then, you calculate the limit of the function as $x$ approaches that point. If the limit equals the function's value, the function is continuous there.

For example, consider the function $f(x) = 2x + 3$. To check its continuity at $x = 1$, we first note that the function is defined at $x = 1$ and its value is $5$. Next, we find the limit: $\lim_{x \to 1} (2x + 3) = 2(1) + 3 = 5$. Since the limit equals the function's value, $f$ is continuous at $x = 1$. 

Similarly, the absolute value function $f(x) = |x|$ is continuous at $x = 0$ because the left-hand limit, the right-hand limit, and the function's value at $0$ are all equal to $0$. For polynomial functions like $f(x) = x^2$, the limit as $x$ approaches any real number $c$ is $c^2$, which is exactly the value of the function at $c$, making it continuous everywhere.

## Points of Discontinuity

A function can fail to be continuous at a point if there is a jump, a removable hole, or an asymptote. A removable hole occurs when the limit of the function exists, but the function's value at that point is different or undefined. For example, a function defined as $f(x) = 1$ if $x \neq 0$ and $f(x) = 2$ if $x = 0$ has a limit of $1$ as $x$ approaches $0$, but the function's value at $0$ is $2$. This mismatch makes the function discontinuous at $0$.

Another common type of discontinuity occurs at vertical asymptotes, where the function grows infinitely large. Consider the function $f(x) = \frac{1}{x}$ for $x \neq 0$. As $x$ approaches $0$ from the right, the value of $f(x)$ becomes arbitrarily large, written as $\lim_{x \to 0^+} f(x) = +\infty$. As $x$ approaches $0$ from the left, the value becomes arbitrarily small, written as $\lim_{x \to 0^-} f(x) = -\infty$. Since these limits do not exist as real numbers, $f$ has an infinite discontinuity at $x = 0$. Strictly, $0$ is not in the domain of $\frac{1}{x}$, so $f$ is continuous at every point of its domain; it simply cannot be extended continuously to $x = 0$.

## The Algebra of Continuous Functions

One of the most useful properties of continuous functions is that they can be combined using basic arithmetic operations to create new continuous functions. If you have two functions, $f$ and $g$, that are both continuous at a point $c$, then their sum, difference, product, and quotient (provided $g(c)$ is not zero) are also continuous at $c$. This means that the set of continuous functions is closed under these algebraic operations.

For example, if $f(x) = x^3 + x^2 - 1$ and $g(x) = x + 1$, both of which are continuous everywhere, then their sum $f(x) + g(x)$ is also continuous everywhere. You can verify this by checking that the limit of the sum as $x$ approaches any point $c$ is equal to the sum of the individual limits, which are equal to the sum of the function values at $c$.

## Worked example

Let us apply the definition of continuity to a piecewise function. Consider the function $f(x)$ defined as $f(x) = x + 2$ if $x < 0$ and $f(x) = -x + 2$ if $x > 0$. We want to determine if this function is continuous at $x = 0$.

First, we must check if the function is defined at $x = 0$. According to the definition, the function is not defined at $x = 0$. Therefore, $f$ cannot be continuous at $x = 0$. 

However, we can examine the limits from both sides. The left-hand limit as $x$ approaches $0$ is $\lim_{x \to 0^-} (x + 2) = 2$. The right-hand limit as $x$ approaches $0$ is $\lim_{x \to 0^+} (-x + 2) = 2$. Although the left and right limits coincide, the function is not continuous at $x = 0$ because it is not defined there. This is a removable discontinuity: if we also define $f(0) = 2$, then $\lim_{x \to 0} f(x) = f(0)$ and the function becomes continuous at $0$.

## Key points

*   A function $f$ is continuous at a point $c$ if and only if $\lim_{x \to c} f(x) = f(c)$.
*   For continuity, the left-hand limit, the right-hand limit, and the value of the function at $c$ must all exist and be equal.
*   Polynomial functions, such as $x^2$ and $x^3 + x^2 - 1$, are continuous at every real number.
*   A function is discontinuous at $c$ if it is not defined at $c$, if the limit does not exist, or if the limit does not equal the function's value.
*   The sum, difference, product, and quotient of continuous functions are also continuous, provided the denominator is not zero.