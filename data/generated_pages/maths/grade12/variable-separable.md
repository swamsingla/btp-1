---
{
  "concept": "Variable Separable Method",
  "slug": "variable-separable",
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
    "completion_tokens": 1791,
    "prompt_tokens": 5142,
    "total_tokens": 6933,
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
  "generated_at": "2026-10-19T04:07:23",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter3_010",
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
      "passage_id": "g12_maths_part2_chapter3_002",
      "chapter": "chapter3",
      "section": "9.2 Basic Concepts"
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
    "words": 1146,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "differential equation",
    "ordinary differential equation",
    "variable separable method",
    "separation of variables",
    "general solution",
    "particular solution",
    "arbitrary constant"
  ]
}
---

# Variable Separable Method

A given function $f$ can be differentiated with respect to an independent variable, i.e., $f'(x)$ can be found for a given function $f$ at each $x$ in its domain of definition. We can also find a function $f$ whose derivative is the function $g$, which may also be formulated as follows: for a given function $g$, find a function $f$ such that $\frac {d y}{d x} = g (x)$. An equation of the form $\frac {d y}{d x} = g (x)$ is known as a differential equation. A differential equation is an equation involving derivatives of the dependent variable with respect to the independent variable. A differential equation involving derivatives of the dependent variable with respect to only one independent variable is called an ordinary differential equation. The order of a differential equation is defined as the order of the highest order derivative of the dependent variable with respect to the independent variable involved in the given differential equation.

The Variable Separable Method is a powerful technique used to solve a specific type of first order-first degree differential equation. It is called the separation of variables, or variables separable. The method works when the right-hand side of the equation can be split into a product of two parts: one part depends only on $x$, and the other part depends only on $y$. By moving these parts to opposite sides of the equation, you can integrate each side separately to find the general solution.

## Identifying a Variable Separable Equation

A first order-first degree differential equation is of the form $\frac {d y}{d x} = \mathrm{F} (x, y)$. If $\mathrm{F} (x, y)$ can be expressed as a product $g(x) h(y)$, where $g(x)$ is a function of $x$ and $h(y)$ is a function of $y$, then the differential equation is said to be of variable separable type. The differential equation then has the form $\frac {d y}{d x} = h (y) \cdot g (x)$. If $h(y) \neq 0$, separating the variables, the equation can be rewritten as $\frac {1}{h (y)} d y = g (x) d x$.

For example, consider the differential equation $\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}$. Since $1 + y^{2} \neq 0$, the equation is variable separable. You can rewrite it as $\frac {d y}{1 + y ^ {2}} = \frac {d x}{1 + x ^ {2}}$. Here, the $y$ terms are on the left and the $x$ terms are on the right. Integrating both sides gives $\tan^{-1} y = \tan^{-1} x + C$, which is the general solution.

## Integrating Both Sides

Once you have separated the variables, the next step is to integrate both sides of the equation. Integrating both sides of the separated equation, we get $\int \frac {1}{h (y)} d y = \int g (x) d x$. Thus, the integration provides the solutions of the given differential equation in the form $\mathrm{H} (y) = \mathrm{G} (x) + \mathrm{C}$. Here, $\mathrm{H} (y)$ and $\mathrm{G} (x)$ are the anti derivatives of $\frac{1}{h(y)}$ and $g(x)$ respectively and $\mathrm{C}$ is the arbitrary constant.

For instance, if you have the separated equation $\frac {d y}{y ^ {2}} = - 4 x d x$, you integrate both sides to get $\int \frac {d y}{y ^ {2}} = - 4 \int x d x$. This gives $-\frac {1}{y} = - 2 x ^ {2} + C$, which is the general solution.

## Finding the Particular Solution

Sometimes, you are given an initial condition, such as $y = 1$ when $x = 0$. In this case, you need to find a particular solution. After finding the general solution, you substitute the given values of $x$ and $y$ into the equation to find the value of the arbitrary constant $C$.

For example, if the general solution is $y = \frac{1}{2 x ^ {2} - \mathrm{C}}$ and you are given that $y = 1$ when $x = 0$, you substitute these values to get $1 = \frac{1}{2 (0) ^ {2} - \mathrm{C}}$. This gives $C = -1$. Now substituting the value of $C$ in the general solution, you get the particular solution $y=\frac{1}{2x^{2}+1}$.

## Finding the Equation of a Curve

The variable separable method can also be used to find the equation of a curve passing through a given point. If the differential equation of a curve is given, you can separate the variables and integrate both sides to find the general solution. Then, you use the given point to find the value of the arbitrary constant $C$ and write the particular equation of the curve.

For example, if the differential equation is $x \, dy = (2x^2 + 1) \, dx$ ($x \neq 0$) and the curve passes through the point $(1, 1)$, you can rewrite the equation as $d y = \left(2 x + \frac {1}{x}\right) d x$. Integrating both sides gives $y = x ^ {2} + \log | x | + C$. Substituting $x = 1$ and $y = 1$ gives $C = 0$. The equation of the required curve is $y = x^{2} + \log |x|$.

## Worked example

Find the general solution of the differential equation $\frac{dy}{dx} = \frac{x + 1}{2 - y}$, $(y \neq 2)$.

Solution: We have $\frac {d y}{d x} = \frac {x + 1}{2 - y}$. Separating the variables, we get $(2 - y) d y = (x + 1) d x$. Integrating both sides of this equation, we get $\int (2 - y) d y = \int (x + 1) d x$. This gives $2 y - \frac {y ^ {2}}{2} = \frac {x ^ {2}}{2} + x + C_1$. Multiplying by 2 and rearranging, we get $x ^ {2} + y ^ {2} + 2 x - 4 y + 2 C_1 = 0$. Letting $C = 2 C_1$, the general solution is $x ^ {2} + y ^ {2} + 2 x - 4 y + C = 0$.

## Key points

*   A differential equation is of variable separable type if its right-hand side can be written as a product of a function of $x$ and a function of $y$.
*   To solve, separate the variables so that all $y$ terms are on one side and all $x$ terms are on the other.
*   Integrate both sides of the separated equation to find the general solution.
*   If an initial condition is given, substitute it into the general solution to find the particular solution.
*   The general solution is of the form $\mathrm{H} (y) = \mathrm{G} (x) + \mathrm{C}$, where $C$ is an arbitrary constant.