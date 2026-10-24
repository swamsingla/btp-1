---
{
  "concept": "Exponential and Logarithmic Functions",
  "slug": "exponential-and-log-functions",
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
    "completion_tokens": 1191,
    "prompt_tokens": 5923,
    "total_tokens": 7114,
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
  "generated_at": "2026-10-19T03:33:46",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_040",
      "chapter": "chapter5",
      "section": "5.4 Exponential and Logarithmic Functions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 8,
    "words": 727,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": [
      "sections: no 'key points' section"
    ]
  },
  "terms": [
    "exponential function",
    "natural exponential function",
    "logarithm",
    "common logarithm",
    "natural logarithm",
    "domain",
    "range",
    "ever increasing",
    "change of base rule",
    "product rule",
    "quotient rule",
    "derivative",
    "chain rule"
  ]
}
---

# Exponential and Logarithmic Functions

Polynomial functions like $x$, $x^2$, and $x^3$ grow at different rates depending on their degree. As the power of $x$ increases, the curve gets steeper, meaning the rate of growth increases. However, even the fastest-growing polynomial function, such as $x^{100}$, is eventually overtaken by an exponential function. For example, if $x$ is $10^3$, then $x^{100}$ is $10^{300}$, but $10^x$ is $10^{1000}$. So by $x = 10^3$ the exponential is already far ahead, and it stays ahead as $x$ increases. Exponential functions are therefore a distinct and rapidly growing class of functions.

## The Natural Exponential Function

An exponential function with a positive base $b > 1$ is defined as $y = b^x$. While $10^x$ is a common exponential function, the natural exponential function uses the special base $e$. The number $e$ is the sum of the series $1 + \frac{1}{1!} + \frac{1}{2!} + \dots$, which is a number between 2 and 3. The natural exponential function is written as $y = e^x$.

This function has several key features. Its domain is the set of all real numbers, $\mathbf{R}$, and its range is the set of all positive real numbers. The point $(0, 1)$ is always on the graph because $e^0 = 1$. The function is ever-increasing, meaning as we move from left to right, the graph rises. For very large negative values of $x$, the function gets very close to 0, approaching the x-axis but never meeting it.

## The Logarithmic Function

The logarithmic function is the inverse of the exponential function. If $b > 1$ is a real number, the logarithm of $a$ to base $b$ is $x$ if $b^x = a$. This is denoted as $\log_b a = x$. For instance, since $2^3 = 8$, we can write $\log_2 8 = 3$. If the base $b$ is 10, we have common logarithms, and if $b = e$, we have natural logarithms, which are often denoted by $\ln$. In this text, $\log x$ denotes the natural logarithm.

The logarithmic function is a function from positive real numbers to all real numbers, defined by $x \to \log_b x = y$ if $b^y = x$. Its domain is $\mathbf{R}^+$, the set of all positive real numbers, and its range is all real numbers. The point $(1, 0)$ is always on the graph. The function is ever-increasing, and for $x$ very near to zero, the value of $\log x$ can be made lesser than any given real number, approaching the y-axis but never meeting it.

## Properties of Logarithms

Logarithms have several important properties that make them useful for simplifying complex calculations. One property is the change of base rule, which allows us to express $\log_a p$ in terms of $\log_b p$. The rule is $\log_a p = \frac{\log_b p}{\log_b a}$.

Another key property is how logarithms handle products. For any positive numbers $p$ and $q$, $\log_b(pq) = \log_b p + \log_b q$. This means that the logarithm of a product is the sum of the logarithms of the individual factors. A direct consequence of this is that $\log_b p^n = n \log_b p$ for any positive integer $n$. Similarly, the logarithm of a quotient is the difference of the logarithms: $\log_b \frac{x}{y} = \log_b x - \log_b y$.

## Differentiation of Exponential and Logarithmic Functions

In differential calculus, the natural exponential and logarithmic functions have very simple derivatives. The derivative of $e^x$ with respect to $x$ is $e^x$ itself. The derivative of $\log x$ with respect to $x$ is $\frac{1}{x}$.

These rules can be applied to more complex functions using the chain rule. For example, to differentiate $e^{-x}$, we apply the chain rule to get $-e^{-x}$. To differentiate $\sin(\log x)$ for $x > 0$, we get $\frac{\cos(\log x)}{x}$.

## Worked example

Consider the function $y = \cos^{-1}(e^x)$. To differentiate this with respect to $x$, we use the chain rule. The derivative of $\cos^{-1}(u)$ is $\frac{-1}{\sqrt{1 - u^2}}$, and the derivative of $e^x$ is $e^x$. Applying the chain rule, we multiply these derivatives together:

$$ \frac{d}{dx} y = \frac{-1}{\sqrt{1 - (e^x)^2}} \cdot e^x = \frac{-e^x}{\sqrt{1 - e^{2x}}} $$

This shows how the derivative of $e^x$ is used in conjunction with the chain rule to find the derivative of a composite function.

## Key points

*   The natural exponential function $y = e^x$ has domain $\mathbf{R}$, range the positive reals, passes through $(0, 1)$ and is increasing.
*   The logarithm is the inverse of the exponential: $\log_b a = x$ means $b^x = a$. It has domain $\mathbf{R}^+$, range $\mathbf{R}$ and passes through $(1, 0)$.
*   $\log_b(pq) = \log_b p + \log_b q$, $\log_b \frac{x}{y} = \log_b x - \log_b y$, $\log_b p^n = n\log_b p$, and $\log_a p = \frac{\log_b p}{\log_b a}$.
*   $\frac{d}{dx}e^x = e^x$ and $\frac{d}{dx}\log x = \frac{1}{x}$ for $x > 0$; combine them with the chain rule for composite functions.