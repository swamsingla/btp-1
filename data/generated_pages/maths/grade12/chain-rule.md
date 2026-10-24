---
{
  "concept": "Chain Rule",
  "slug": "chain-rule",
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
    "completion_tokens": 1231,
    "prompt_tokens": 7010,
    "total_tokens": 8241,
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
  "generated_at": "2026-10-19T03:13:41",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_029",
      "chapter": "chapter5",
      "section": "5.3.1 Derivatives of composite functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_008",
      "chapter": "chapter1",
      "section": "7.2.1 Some properties of indefinite integral"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 660,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 660 words, under 1050"
    ]
  },
  "terms": [
    "composite functions",
    "derivative",
    "chain rule",
    "indefinite integral",
    "differentiation",
    "trigonometric functions",
    "power rule"
  ]
}
---

# Chain Rule

When you differentiate a function of a function, you are finding the rate of change of an outer function with respect to an inner function. This is the essence of the chain rule, a fundamental tool in calculus for finding the derivative of composite functions. It allows you to break down complex functions into simpler parts, making differentiation manageable.

## The Basic Rule

Suppose a function $f$ is a composite of two functions $u$ and $v$, that is, $f = v \circ u$, so $f(x) = v(u(x))$. Put $t = u(x)$. If both $\frac{dt}{dx}$ and $\frac{dv}{dt}$ exist, then
$$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$$
In words: differentiate the outer function with respect to the inner one, then multiply by the derivative of the inner function.

The rule extends to three functions. If $f = w \circ (v \circ u)$, put $t = u(x)$ and $s = v(t)$. Then
$$\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$$
provided all the derivatives in the statement exist.

## The Power Rule for Composite Functions

A common application of the chain rule is differentiating powers of linear functions. Consider the function $f(x) = (2x + 1)^3$. One way is to expand $(2x + 1)^3$ using binomial theorem and find the derivative as a polynomial function. However, the chain rule simplifies the calculation. We can write $f(x) = (h \circ g)(x)$ where $g(x) = 2x + 1$ and $h(x) = x^3$. Put $t = g(x) = 2x + 1$. Then $f(x) = h(t) = t^3$. The derivative is $\frac{df}{dx} = 6(2x + 1)^2 = 3(2x + 1)^2 \cdot 2 = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx}$. The advantage with such observation is that it simplifies the calculation in finding the derivative of, say, $(2x + 1)^{100}$. Here $t = 2x + 1$, so $\frac{d}{dx}(2x+1)^{100} = 100(2x+1)^{99} \cdot 2 = 200(2x+1)^{99}$, which would be very long to find by expanding.

## The Trigonometric Chain Rule

The chain rule also applies to trigonometric functions. For example, to find the derivative of $f(x) = \sin(x^2)$. Observe that the given function is a composite of two functions. Indeed, if $t = u(x) = x^2$ and $v(t) = \sin t$, then $f(x) = (v \circ u)(x) = v(u(x)) = v(x^2) = \sin x^2$. Put $t = u(x) = x^2$. Observe that $\frac{dv}{dt} = \cos t$ and $\frac{dt}{dx} = 2x$ exist. Hence, by chain rule $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$. It is normal practice to express the final result only in terms of $x$. Thus $\frac{df}{dx} = \cos t \cdot 2x = 2x \cos x^2$.

## Worked example: two functions

Suppose $f(x) = (x^2 + 1)^3$. Put $t = x^2 + 1$, so $f = t^3$. Then $\frac{df}{dt} = 3t^2$ and $\frac{dt}{dx} = 2x$. Therefore
$$\frac{df}{dx} = \frac{df}{dt} \cdot \frac{dt}{dx} = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$$

## Worked example: three functions

Suppose $f(x) = (\sin x^2)^3$. This is a composite of three functions. Put $t = x^2$ and $s = \sin t$, so that $f = s^3$. Then $\frac{ds}{dt}$ and $\frac{dt}{dx}$ are $\cos t$ and $2x$, and $\frac{df}{ds} = 3s^2$. By the rule for three functions,
$$\frac{df}{dx} = 3s^2 \cdot \cos t \cdot 2x = 6x \sin^2(x^2)\cos(x^2)$$

## Key points

* The chain rule is used to find the derivative of composite functions.
* The basic rule is $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ for two functions.
* The chain rule can be extended to three or more functions.
* The result of the chain rule is usually expressed in terms of the original variable $x$.
* For three functions, $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$; work from the outermost function inward.