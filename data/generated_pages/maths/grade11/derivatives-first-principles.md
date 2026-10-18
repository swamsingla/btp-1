---
{
  "concept": "Derivatives — First Principles",
  "slug": "derivatives-first-principles",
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
    "completion_tokens": 1232,
    "prompt_tokens": 6973,
    "total_tokens": 8205,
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
  "generated_at": "2026-10-18T20:19:34",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_037",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 712,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 712 words, under 1050"
    ]
  },
  "terms": [
    "derivative",
    "first principle",
    "limit",
    "difference quotient",
    "tangent",
    "slope",
    "leibniz notation",
    "leibniz rule"
  ]
}
---

# Derivatives — First Principles

The derivative of a function at a point measures the rate at which the function's output is changing with respect to its input. This concept is crucial in real-world scenarios such as predicting when a reservoir will overflow based on water depth or determining the precise velocity of a satellite. The derivative at a point quantifies the change in the function at that specific point.

## The First Principle Definition

The first principle of a derivative provides the formal mathematical definition for finding the rate of change of a function at any given point. According to the definition, if $f$ is a real-valued function and $a$ is a point in its domain, the derivative of $f$ at $a$ is defined by the limit of the difference quotient as $h$ approaches zero:

$$
\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}
$$

provided this limit exists. The derivative of $f(x)$ at $a$ is denoted by $f'(a)$. When we generalize this to find the derivative at any point $x$, the definition becomes:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

This definition is also referred to as the first principle of the derivative.

## Geometric Interpretation

Geometrically, the derivative of a function at a point corresponds to the slope of the tangent line to the curve at that point. Consider a function $y = f(x)$ and two points $P = (a, f(a))$ and $Q = (a + h, f(a + h))$ on the graph. The ratio $\frac{f(a+h)-f(a)}{h}$ represents the slope of the chord connecting $P$ and $Q$. As $h$ approaches zero, the point $Q$ moves infinitely close to $P$, and the chord PQ approaches the tangent at $P$. Therefore, the limit of the slope of the chord as $h \to 0$ gives the slope of the tangent at point $P$, which is exactly $f'(a)$.

## Notation and Terminology

There are several standard notations used to represent the derivative of a function. The derivative of $f(x)$ is often denoted by $f'(x)$, or using Leibniz's notation as $\frac{d}{dx}\big(f(x)\big)$. If $y = f(x)$, the derivative is denoted by $\frac{dy}{dx}$. This notation represents the derivative of $f(x)$ or $y$ with respect to $x$. Additionally, the derivative of $f$ at $x = a$ can be denoted by $\frac{d}{dx}f(x)\bigg|_a$, $\frac{df}{dx}\bigg|_a$, or even $\left(\frac{df}{dx}\right)_{x=a}$.

## Worked Example

Let us find the derivative of the function $f(x) = x^2$ using the first principle. We start by substituting $f(x) = x^2$ into the definition of the derivative:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

Substituting the function gives:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {(x + h) ^ {2} - (x) ^ {2}}{h}
$$

Expanding the numerator $(x + h)^2 - x^2 = 2xh + h^2$, we get:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {2 x h + h ^ {2}}{h}
$$

Since $h$ is only approaching zero and is not equal to zero, we can factor $h$ out of the numerator and cancel it with the denominator:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} (2 x + h)
$$

Taking the limit as $h$ approaches zero, the $h$ term vanishes, leaving us with:

$$
f ^ {\prime} (x) = 2 x
$$

Thus, the derivative of $f(x) = x^2$ is $2x$. In particular, at $x = 3$ the derivative is $2 \times 3 = 6$, so the tangent to $y = x^2$ at the point $(3, 9)$ has slope $6$.

## Key points

- The derivative of a function at a point $a$ is defined as $\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}$ provided this limit exists.
- The derivative $f'(a)$ quantifies the change in $f(x)$ at $a$ with respect to $x$.
- The first principle of a derivative is the definition $f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$.
- The derivative of a function can be denoted by $f'(x)$, $\frac{d}{dx}\big(f(x)\big)$, or $\frac{dy}{dx}$ if $y = f(x)$.
- The domain of the derivative $f'(x)$ is wherever the limit $\lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$ exists.