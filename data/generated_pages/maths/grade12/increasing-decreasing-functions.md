---
{
  "concept": "Increasing and Decreasing Functions",
  "slug": "increasing-decreasing-functions",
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
    "completion_tokens": 1784,
    "prompt_tokens": 6308,
    "total_tokens": 8092,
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
  "generated_at": "2026-10-19T03:34:16",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter6_013",
      "chapter": "chapter6",
      "section": "6.3 Increasing and Decreasing Functions"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 3,
    "words": 1049,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "increasing function",
    "decreasing function",
    "strictly increasing",
    "strictly decreasing",
    "constant function",
    "first derivative test",
    "critical points",
    "interval"
  ]
}
---

# Increasing and Decreasing Functions

Understanding whether a function is increasing or decreasing is a fundamental skill in calculus. It allows us to predict how the output of a function changes as we move along its input. This knowledge is crucial for solving real-world problems involving rates of change, such as tracking the growth of a population or the cooling of a hot object. By using differentiation, we can move from simply looking at a graph to mathematically proving exactly where a function rises or falls.

## Graphical Intuition and Definitions

Before diving into the analytical tools, it is helpful to visualize how functions behave. Consider the function $f(x) = x^2$. If you look at the values to the right of the origin (for example, $x = 0, \frac{1}{2}, 1, \frac{3}{2}, 2$), you will notice that as you move from left to right, the height of the graph continuously increases. For this reason, the function is said to be increasing for the real numbers $x > 0$. Conversely, if you look at the values to the left of the origin (for example, $x = -2, -\frac{3}{2}, -1, -\frac{1}{2}, 0$), as you move from left to right, the height of the graph continuously decreases. Consequently, the function is said to be decreasing for the real numbers $x < 0$.

To make this precise, we use specific mathematical definitions. Let $I$ be an interval contained in the domain of a real valued function $f$. Then $f$ is said to be:
(i) increasing on $I$ if $x_{1} < x_{2}$ in $I \Rightarrow f(x_{1}) \leq f(x_{2})$ for all $x_{1}, x_{2} \in I$.
(ii) decreasing on $I$, if $x_{1} < x_{2}$ in $I \Rightarrow f(x_{1}) \geq f(x_{2})$ for all $x_{1}, x_{2} \in I$.
(iii) constant on $I$, if $f(x) = c$ for all $x \in I$, where $c$ is a constant.
(iv) strictly increasing on $I$ if $x_{1} < x_{2}$ in $I \Rightarrow f(x_{1}) < f(x_{2})$ for all $x_{1}, x_{2} \in I$.
(v) strictly decreasing on $I$ if $x_1 < x_2$ in $I \Rightarrow f(x_1) > f(x_2)$ for all $x_1, x_2 \in I$.

## The First Derivative Test

While looking at a graph is useful, calculus gives us a powerful analytical shortcut called the First Derivative Test. This test allows us to determine if a function is increasing or decreasing by simply looking at its first derivative, $f'(x)$. The logic is straightforward: the derivative measures the instantaneous rate of change. If the derivative is positive, the function is climbing; if it is negative, the function is falling.

Theorem 1 formalizes this relationship. Let $f$ be continuous on $[a, b]$ and differentiable on the open interval $(a, b)$. Then:
(a) $f$ is increasing in $[a,b]$ if $f'(x)\geq 0$ for each $x\in (a,b)$.
(b) $f$ is decreasing in $[a,b]$ if $f'(x)\leq 0$ for each $x\in (a,b)$.
(c) $f$ is a constant function in $[a,b]$ if $f'(x) = 0$ for each $x\in (a,b)$.

There is also a more generalised theorem, which states that if $f'(x) > 0$ for $x$ in an interval excluding the end points and $f$ is continuous in the interval, then $f$ is increasing. Similarly, if $f'(x) < 0$ for $x$ in an interval excluding the end points and $f$ is continuous in the interval, then $f$ is decreasing.

## Step-by-Step Analysis

To apply the First Derivative Test to a specific function, you must follow a clear, systematic process. The goal is to find the intervals where the derivative is positive and where it is negative.

First, find the first derivative of the function, $f'(x)$. Second, set $f'(x) = 0$ to find the critical points where the slope is zero. These points divide the real line into distinct intervals. Third, test a value within each interval to determine the sign of $f'(x)$. If the derivative is positive in an interval, the function is increasing there. If the derivative is negative, the function is decreasing there.

For instance, consider the function $f(x) = x^{2} - 4x + 6$. The first derivative is $f'(x) = 2x - 4$. Setting this equal to zero gives $x = 2$. The point $x = 2$ divides the real line into two disjoint intervals namely, $(-\infty, 2)$ and $(2, \infty)$. In the interval $(-\infty, 2)$, $f'(x) = 2x - 4 < 0$. Therefore, $f$ is decreasing in this interval. Also, in the interval $(2,\infty)$, $f'(x)>0$ and so the function $f$ is increasing in this interval.

## A Worked Example

Let us apply this step-by-step process to a new polynomial function. Consider $f(x) = 4x^{3} - 6x^{2} - 72x + 30$. Our first step is to find the first derivative. Using the basic differentiation rules, the derivative is $f'(x) = 12x^{2} - 12x - 72$. We can factor this expression to make it easier to analyze: $f'(x) = 12(x - 3)(x + 2)$.

Next, we find the critical points by setting $f'(x) = 0$. This gives us $x = 3$ and $x = -2$. These two points divide the real line into three disjoint intervals: $(-\infty, -2)$, $(-2, 3)$, and $(3, \infty)$.

Finally, we test the sign of $f'(x)$ in each interval. In the intervals $(-\infty, -2)$ and $(3, \infty)$, $f'(x)$ is positive. Consequently, the function $f$ is increasing in the intervals $(-\infty,-2)$ and $(3,\infty)$. In the interval $(-2, 3)$, $f'(x)$ is negative, so the function is decreasing in that interval. It is important to note that $f$ is neither increasing nor decreasing in the entire set of real numbers $\mathbf{R}$.

## Key points

*   A function is increasing on an interval if $x_{1} < x_{2}$ implies $f(x_{1}) \leq f(x_{2})$, and strictly increasing if it implies $f(x_{1}) < f(x_{2})$.
*   A function is decreasing on an interval if $x_{1} < x_{2}$ implies $f(x_{1}) \geq f(x_{2})$, and strictly decreasing if it implies $f(x_{1}) > f(x_{2})$.
*   The First Derivative Test states that a function is increasing where $f'(x) \geq 0$ and decreasing where $f'(x) \leq 0$.
*   Critical points, found by setting $f'(x) = 0$, divide the domain into intervals that must be tested individually.
*   A function can be increasing on one interval and decreasing on another, so it need not be increasing or decreasing on the whole real line.