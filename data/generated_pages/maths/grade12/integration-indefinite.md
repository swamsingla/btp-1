---
{
  "concept": "Integration — Indefinite Integrals",
  "slug": "integration-indefinite",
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
    "completion_tokens": 1136,
    "prompt_tokens": 7484,
    "total_tokens": 8620,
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
  "generated_at": "2026-10-19T03:35:06",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_007",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_060",
      "chapter": "chapter1",
      "section": "7.8.3 Second fundamental theorem of integral calculus"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 715,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 715 words, under 1050"
    ]
  },
  "terms": [
    "indefinite integral",
    "antiderivative",
    "constant of integration",
    "constant multiplier",
    "standard integral",
    "power rule"
  ]
}
---

# Integration — Indefinite Integrals

Integration is the inverse process of differentiation. If you know the rate at which something changes, integration helps you find the original quantity. We write an indefinite integral using the symbol $\int$. For a function $f(x)$, the indefinite integral is written as $\int f(x) dx$. This gives us a family of functions, usually written as $F(x) + C$, where $C$ is the constant of integration.

## The Constant of Integration

When you differentiate a constant, like $5$ or $-100$, the result is always zero. This means that if you have a function $F(x)$ and you add any constant $C$ to it, the derivative remains $f(x)$. Therefore, the general antiderivative of $f(x)$ is $F(x) + C$. This constant represents the fact that we can only determine the shape of the curve, not its exact vertical position, just by knowing its slope.

## Basic Properties of Indefinite Integrals

There are several fundamental rules that make integration easier. The first rule states that differentiation and integration are inverse operations. If you integrate a function and then differentiate the result, you get back the original function. Conversely, if you differentiate a function first and then integrate it, you get back the original function plus a constant.

Another important property is that the integral of a sum is the sum of the integrals. If you have two functions, $f(x)$ and $g(x)$, you can integrate them separately and then add the results. This is written as $\int [f(x) + g(x)] dx = \int f(x) dx + \int g(x) dx$.

Similarly, you can pull out any constant multiplier from the integral. If $k$ is a real number, then $\int k f(x) dx = k \int f(x) dx$. These two properties can be combined to handle complex expressions. For example, if you have a sum of several terms multiplied by constants, you can distribute the integral across all the terms.

## Standard Integrals

To solve integrals, you need to recognize standard forms. For example, the derivative of $\sin x$ is $\cos x$, so the integral of $\cos x$ is $\sin x$. However, you must always remember to divide by the coefficient of $x$ inside the function. For instance, the derivative of $\sin 2x$ is $2\cos 2x$. To find the integral of $\cos 2x$, you must divide by $2$, giving $\frac{1}{2}\sin 2x$.

Another crucial standard integral is for the function $\frac{1}{x}$. The derivative of $\log x$ is $\frac{1}{x}$ for positive values of $x$. For negative values of $x$, the derivative of $\log (-x)$ is also $\frac{1}{x}$. Combining these, we get the standard integral $\int \frac{1}{x} dx = \log |x| + C$, which is valid for all $x$ except zero.

Here are the standard integrals used most often (each with a constant $C$ added):
$$\int x^n dx = \frac{x^{n+1}}{n+1} \; (n \neq -1), \quad \int \cos x\, dx = \sin x, \quad \int \sin x\, dx = -\cos x, \quad \int e^x dx = e^x$$
Each one is checked by differentiating the right-hand side.

## Worked example

Let us apply these rules to find the antiderivative of $3x^2 + 4x^3$. We can split this into two separate integrals: $\int 3x^2 dx + \int 4x^3 dx$. Using the constant multiplier rule, we can pull out the constants to get $3\int x^2 dx + 4\int x^3 dx$.

Now we apply the power rule for integration, which states that $\int x^n dx = \frac{x^{n+1}}{n+1} + C$ for $n \neq -1$. For the first term, we increase the exponent by one to get $x^3$, and divide by $3$. This gives us $3 \cdot \frac{x^3}{3}$, which simplifies to $x^3$.

For the second term, we increase the exponent by one to get $x^4$, and divide by $4$. This gives us $4 \cdot \frac{x^4}{4}$, which simplifies to $x^4$.

Combining these results and adding the constant of integration, we get the final answer: $x^3 + x^4 + C$.

## Key points

*   An indefinite integral, written as $\int f(x) dx$, represents the family of all antiderivatives of $f(x)$.
*   The result of an indefinite integral always includes an arbitrary constant, $C$, known as the constant of integration.
*   The integral of a sum is the sum of the integrals: $\int [f(x) + g(x)] dx = \int f(x) dx + \int g(x) dx$.
*   A constant multiplier can be factored out of an integral: $\int k f(x) dx = k \int f(x) dx$.
*   Standard integrals include $\int \frac{1}{x} dx = \log |x| + C$ for $x \neq 0$ and $\int \cos x\, dx = \sin x + C$.