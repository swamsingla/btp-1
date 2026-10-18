---
{
  "concept": "Basic Differentiation Rules",
  "slug": "derivatives-rules-basic",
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
    "completion_tokens": 1157,
    "prompt_tokens": 7158,
    "total_tokens": 8315,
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
  "generated_at": "2026-10-18T20:19:43",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter12_040",
      "chapter": "chapter12",
      "section": "12.5 Derivatives"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter12_001",
      "chapter": "chapter12",
      "section": "12.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 6,
    "words": 709,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 709 words, under 1050"
    ]
  },
  "terms": [
    "derivative",
    "differentiation",
    "power rule",
    "constant multiple",
    "sum rule",
    "difference rule",
    "first principle"
  ]
}
---

# Basic Differentiation Rules

Imagine you are tracking the water level in a large reservoir. Knowing the depth of the water at various times is useful, but knowing exactly how fast the water level is rising or falling is critical to prevent an overflow. This rate of change is exactly what differentiation measures in mathematics. While we can find the rate of change using the first principle, which involves a limit, doing so for every function is slow and tedious. Basic differentiation rules give us shortcuts to find the derivative of a function quickly and efficiently. These rules allow us to break down complex functions into simple pieces and find their rates of change with ease.

## The Power Rule

One of the most fundamental rules in differentiation is the power rule. It tells us how to find the derivative of a function where the variable is raised to a power. If you have a function of the form $f(x) = x^n$, where $n$ is a positive integer, the derivative is $nx^{n-1}$. This means you simply multiply the coefficient by the power and then reduce the power by one.

Consider the function $f(x) = x^2$. Using the power rule, the derivative is $2x^{2-1}$, which simplifies to $2x$. This rule is incredibly useful for handling polynomial terms.

**Worked example**
Let's find the derivative of the function $f(x) = 5x^3$.
Using the power rule, we multiply the coefficient 5 by the power 3 to get 15. We then reduce the power by one, leaving $x^{3-1}$, which is $x^2$. Therefore, the derivative of $5x^3$ is $15x^2$.

The derivative of a constant function is zero. If $f(x) = c$ for every $x$, its graph is a horizontal line with slope $0$, so $f'(x) = 0$. For example, the derivative of $7$ is $0$.

## The Constant Multiple Rule

When a function is multiplied by a constant, the constant multiple rule applies. This rule states that the derivative of a constant times a function is simply the constant times the derivative of the function. If you have $f(x) = c \cdot g(x)$, where $c$ is a constant, then $f'(x) = c \cdot g'(x)$.

For instance, if $f(x) = 10x$, we can think of this as $10 \cdot x$. The derivative of $x$ is $1$, so applying the constant multiple rule, the derivative of $10x$ is $10 \cdot 1 = 10$. This rule simplifies the process of differentiating functions with coefficients.

**Worked example**
Let's differentiate the function $f(x) = 8x^4$.
Here, the constant is 8 and the function is $x^4$. The derivative of $x^4$ using the power rule is $4x^3$. Multiplying by the constant, the derivative of $8x^4$ is $8 \cdot 4x^3 = 32x^3$.

## The Sum and Difference Rules

The sum and difference rules allow us to differentiate functions that are added or subtracted together. The sum rule states that the derivative of a sum of functions is the sum of their derivatives. Similarly, the difference rule states that the derivative of a difference of functions is the difference of their derivatives.

If $f(x) = g(x) + h(x)$, then $f'(x) = g'(x) + h'(x)$. If $f(x) = g(x) - h(x)$, then $f'(x) = g'(x) - h'(x)$.

Consider the function $f(x) = 2x^2 + 3x - 5$. Using the sum and difference rules, we can differentiate each term separately. The derivative of $2x^2$ is $4x$, the derivative of $3x$ is $3$, and the derivative of the constant $-5$ is $0$. Combining these, the derivative of $2x^2 + 3x - 5$ is $4x + 3$.

**Worked example**
Let's find the derivative of the function $f(x) = 3x^3 - 6x^2 + 2x$.
Using the sum and difference rules, we differentiate each term:
- The derivative of $3x^3$ is $9x^2$.
- The derivative of $-6x^2$ is $-12x$.
- The derivative of $2x$ is $2$.
Combining these, the derivative of $3x^3 - 6x^2 + 2x$ is $9x^2 - 12x + 2$.

## Key points

*   The power rule states that the derivative of $x^n$ is $nx^{n-1}$.
*   The constant multiple rule states that the derivative of $c \cdot f(x)$ is $c \cdot f'(x)$.
*   The sum rule states that the derivative of $f(x) + g(x)$ is $f'(x) + g'(x)$.
*   The difference rule states that the derivative of $f(x) - g(x)$ is $f'(x) - g'(x)$.
*   The derivative of a constant function is always zero.