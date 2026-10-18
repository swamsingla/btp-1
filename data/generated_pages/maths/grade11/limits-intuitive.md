---
{
  "concept": "Limits — Intuitive Idea",
  "slug": "limits-intuitive",
  "grade": 11,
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
    "completion_tokens": 1767,
    "prompt_tokens": 6664,
    "total_tokens": 8431,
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
  "generated_at": "2026-10-18T20:20:52",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_006",
      "chapter": "chapter12",
      "section": "12.3 Limits"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter12_009",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter12_010",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter12_011",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S5",
      "passage_id": "g11_maths_chapter12_012",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S6",
      "passage_id": "g11_maths_chapter12_013",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    },
    {
      "ref": "S7",
      "passage_id": "g11_maths_chapter12_014",
      "chapter": "chapter12",
      "section": "12.3 Limits — Summary"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "4",
      "5",
      "6",
      "7"
    ],
    "explanatory_paragraphs_without_a_citation": 4,
    "words": 1044,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "limit",
    "left hand limit",
    "right hand limit",
    "function",
    "tend to"
  ]
}
---

# Limits — Intuitive Idea

Limits are the foundation of calculus. They describe the value a function approaches as the input gets arbitrarily close to a specific number. Understanding limits allows us to analyze the behavior of functions at points where they might not be perfectly defined or where they change abruptly.

## What is a Limit?

A limit is the value a function should assume at a given point. Consider a function $f(x) = x^2$. Observe that as $x$ takes values very close to 0, the value of $f(x)$ also moves towards 0. We say

$$
\lim _ {x \to 0} f (x) = 0
$$

This is to be read as limit of $f(x)$ as $x$ tends to zero equals zero.

In general, as $x \to a$, $f(x) \to l$, then $l$ is called the limit of the function $f(x)$, which is symbolically written as $\lim_{x \to a} f(x) = l$.

Sometimes a function is not defined at a specific point. For example, consider the function $g(x) = |x|$ where $x \neq 0$. Computing the value of $g(x)$ for values of $x$ very near to 0, we see that the value of $g(x)$ moves towards 0. So, $\lim_{x \to 0} g(x) = 0$.

## Approaching a Point

There are essentially two ways $x$ could approach a number $a$: either from the left or from the right. This naturally leads to two limits - the right hand limit and the left hand limit.

The right hand limit of a function $f(x)$ is that value of $f(x)$ which is dictated by the values of $f(x)$ when $x$ tends to $a$ from the right. Similarly, the left hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the left.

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

In this case the right and left hand limits are different, and hence we say that the limit of $f(x)$ as $x$ tends to zero does not exist (even though the function is defined at 0).

## When Limits Coincide

If the right and left hand limits coincide, we call that common value the limit of $f(x)$ at $x = a$ and denote it by $\lim_{x\to a}f(x)$.

We say $\lim_{x\to a^{-}}f(x)$ is the expected value of $f$ at $x = a$ given the values of $f$ near $x$ to the left of $a$. This value is called the left hand limit of $f$ at $a$.

We say $\lim_{x\to a^{+}}f(x)$ is the expected value of $f$ at $x = a$ given the values of $f$ near $x$ to the right of $a$. This value is called the right hand limit of $f(x)$ at $a$.

## Worked Example

Consider the function $f(x) = x + 10$. We want to find the limit of this function at $x = 5$. Let us compute the value of the function $f(x)$ for $x$ very near to 5. Some of the points near and to the left of 5 are 4.9, 4.95, 4.99, 4.995, ..., etc. Values of the function at these points are tabulated below. Similarly, the real number 5.001, 5.01, 5.1 are also points near and to the right of 5. Values of the function at these points are also given in the table below.

| x | 4.9 | 4.95 | 4.99 | 4.995 | 5.001 | 5.01 | 5.1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| f(x) | 14.9 | 14.95 | 14.99 | 14.995 | 15.001 | 15.01 | 15.1 |

From the table, we deduce that value of $f(x)$ at $x = 5$ should be greater than 14.995 and less than 15.001 assuming nothing dramatic happens between $x = 4.995$ and 5.001. It is reasonable to assume that the value of the $f(x)$ at $x = 5$ as dictated by the numbers to the left of 5 is 15, i.e.,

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

This conclusion about the limit being equal to 15 is somewhat strengthened by the graph of this function. The graph of $f(x) = x + 10$ is a straight line, and as $x$ approaches 5 from either the right or the left, the graph approaches the point $(5, 15)$.

Now consider $f(x) = \frac{x^2 - 1}{x - 1}$, which is not defined at $x = 1$. For $x \neq 1$ we have $f(x) = x + 1$. Taking $x = 0.9, 0.99$ from the left gives $f(x) = 1.9, 1.99$, and taking $x = 1.01, 1.1$ from the right gives $f(x) = 2.01, 2.1$. Both sides approach $2$, so $\lim_{x \to 1} f(x) = 2$, even though $f(1)$ does not exist. The limit depends only on the values of $f$ near $1$, not at $1$.

## Key points

*   A limit is the value a function should assume at a given point.
*   The right hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the right.
*   The left hand limit is dictated by the values of $f(x)$ when $x$ tends to $a$ from the left.
*   If the right and left hand limits coincide, that common value is the limit of $f(x)$ at $x = a$.
*   If the right and left hand limits are different, the limit of $f(x)$ as $x$ tends to $a$ does not exist.