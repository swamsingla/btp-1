---
{
  "concept": "Differential Equations — Introduction",
  "slug": "differential-equations-intro",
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
    "completion_tokens": 1217,
    "prompt_tokens": 5174,
    "total_tokens": 6391,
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
  "generated_at": "2026-10-19T03:14:39",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter3_011",
      "chapter": "chapter3",
      "section": "9.4.1 Differential equations with variables separable"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter3_001",
      "chapter": "chapter3",
      "section": "9.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter3_005",
      "chapter": "chapter3",
      "section": "9.2.2 Degree of a differential equation"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 799,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 799 words, under 1050"
    ]
  },
  "terms": [
    "differential equation",
    "order",
    "degree",
    "arbitrary constant",
    "general solution",
    "particular solution",
    "variables separable",
    "highest order derivative"
  ]
}
---

# Differential Equations — Introduction

A differential equation is an equation that relates a function to its derivatives, for example $\frac{dy}{dx} = 2x$ or $y'' + y = 0$. Differentiation finds rates of change and integration undoes it; a differential equation describes how a quantity changes over time or space, and solving it means finding the function itself. These equations are fundamental tools in modern science, arising in Physics, Chemistry, Biology, and Economics, which is why an in-depth study of them is considered of prime importance in scientific investigations.

## The Order and Degree of a Differential Equation

To classify a differential equation, we look at its order and degree. The order of a differential equation is defined as the highest order derivative present in the equation. The degree is defined only when the equation is a polynomial equation in its derivatives. If it is a polynomial, the degree is the highest power (positive integral index) of the highest order derivative involved. It is important to note that both the order and the degree are always positive integers.

For example, consider the differential equation $\frac{dy}{dx} - \cos x = 0$. The highest order derivative present is $\frac{dy}{dx}$, so its order is one. It is a polynomial equation in $y'$ and the highest power raised to $\frac{dy}{dx}$ is one, so its degree is one. 

On the other hand, consider the differential equation $y''' + y^2 + e^{y'} = 0$. The highest order derivative present is $y'''$, so its order is three. However, the given differential equation is not a polynomial equation in its derivatives, and so its degree is not defined.

## Formation of a Differential Equation

The formation of a differential equation involves eliminating arbitrary constants from a given general solution. When a differential equation is formed from a general solution, the number of arbitrary constants in the general solution determines the order of the resulting differential equation. 

For instance, if we have a general solution involving two arbitrary constants, the resulting differential equation will be of the second order. The process of forming a differential equation is essentially the reverse of the process of solving it, and it allows us to describe the family of curves represented by the general solution.

For example, take $y = A\cos x + B\sin x$, which has two arbitrary constants. Differentiating twice gives $y' = -A\sin x + B\cos x$ and $y'' = -A\cos x - B\sin x = -y$. Eliminating $A$ and $B$ leaves $y'' + y = 0$, a second order equation, as expected. With one constant, $y = Ce^{x}$ gives $y' = Ce^{x} = y$, a first order equation.

## Variables Separable Type

A first order-first degree differential equation is of the form $\frac{dy}{dx} = F(x, y)$. If $F(x, y)$ can be expressed as a product $g(x) h(y)$, where $g(x)$ is a function of $x$ and $h(y)$ is a function of $y$, then the differential equation is said to be of variable separable type. The differential equation then has the form $\frac{dy}{dx} = h(y) \cdot g(x)$.

If $h(y) \neq 0$, separating the variables, the equation can be rewritten as $\frac{1}{h(y)} dy = g(x) dx$. Integrating both sides of this equation, we get $\int \frac{1}{h(y)} dy = \int g(x) dx$. Thus, this provides the solutions of the given differential equation in the form $H(y) = G(x) + C$. Here, $H(y)$ and $G(x)$ are the antiderivatives of $\frac{1}{h(y)}$ and $g(x)$ respectively, and $C$ is the arbitrary constant.

## Worked Example

Find the general solution of the differential equation $\frac{dy}{dx} = \frac{x + 1}{2 - y}$, where $y \neq 2$.

We have $\frac{dy}{dx} = \frac{x + 1}{2 - y}$. Separating the variables in this equation, we get $(2 - y) dy = (x + 1) dx$. Integrating both sides of this equation, we get $2y - \frac{y^2}{2} = \frac{x^2}{2} + x + C_1$. Rearranging this, we get $x^2 + y^2 + 2x - 4y + 2C_1 = 0$, which can be written as $x^2 + y^2 + 2x - 4y + C = 0$, where $C = 2C_1$. This is the general solution of the given differential equation.

## Key points

*   A differential equation is an equation that relates a function to its derivatives.
*   The order of a differential equation is the highest order derivative present in the equation.
*   The degree of a differential equation is defined only when the equation is a polynomial equation in its derivatives.
*   The degree is the highest power of the highest order derivative involved in the equation.
*   The order and degree of a differential equation are always positive integers.
*   The formation of a differential equation involves eliminating arbitrary constants from a given general solution.
*   A differential equation is of variable separable type if $F(x, y)$ can be expressed as a product $g(x) h(y)$.
*   The general solution of a variable separable type differential equation is given by $H(y) = G(x) + C$.