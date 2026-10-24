---
{
  "concept": "Linear Differential Equations",
  "slug": "linear-differential-equations",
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
    "completion_tokens": 2234,
    "prompt_tokens": 6147,
    "total_tokens": 8381,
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
  "generated_at": "2026-10-19T03:35:18",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter3_030",
      "chapter": "chapter3",
      "section": "9.4.3 Linear differential equations"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1219,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "linear differential equation",
    "integrating factor",
    "standard form",
    "general solution",
    "particular solution",
    "constant of integration"
  ]
}
---

# Linear Differential Equations

In the Variable Separable Method, you can rearrange the equation so that all the $x$ terms are on one side and all the $y$ terms are on the other. However, not every first-order differential equation can be separated so neatly. This is where linear differential equations come in. They provide a powerful, structured way to solve equations that have a specific linear structure, allowing you to find exact solutions even when simple separation fails.

## The Standard Form

A differential equation of the form $\frac{dy}{dx} + Py = Q$, where $P$ and $Q$ are constants or functions of $x$ only, is known as a first order linear differential equation. The key feature is that the dependent variable $y$ and its derivative $\frac{dy}{dx}$ appear only to the first power, and they are not multiplied together. For instance, $\frac{dy}{dx} + y = \sin x$ fits this pattern with $P = 1$ and $Q = \sin x$. Another example is $\frac{dy}{dx} + \left(\frac{1}{x}\right) y = e^x$. 

It is crucial to write the equation in this exact standard form before attempting to solve it. If the equation is not already in this format, you must rearrange it. For example, consider the equation $x\frac{dy}{dx} + 2y = x^2$ where $x \neq 0$. To put this into the standard form, you divide every term by $x$, resulting in $\frac{dy}{dx} + \frac{2}{x} y = x$. Here, $P = \frac{2}{x}$ and $Q = x$. This standardization is the first step in the solving process, ensuring that the subsequent integration steps apply correctly.

## The Integrating Factor

To solve the first order linear differential equation of the type $\frac{dy}{dx} + Py = Q$, we multiply both sides of the equation by a function of $x$ say $g(x)$. The goal is to choose $g(x)$ in such a way that the left-hand side becomes a derivative of $y \cdot g(x)$. 

This means we want the left-hand side to be $\frac{d}{dx} [ y \cdot g(x) ]$. Expanding this derivative gives us $g(x) \frac{dy}{dx} + y g'(x)$. For this to match our multiplied equation $g(x) \frac{dy}{dx} + P \cdot g(x) y$, the coefficients of $y$ must be equal. This leads to the condition $P \cdot g(x) = g'(x)$. Rearranging this gives $P = \frac{g'(x)}{g(x)}$. 

Integrating both sides with respect to $x$, we get $\int P \, dx = \int \frac{g'(x)}{g(x)} \, dx$. This simplifies to $\int P \, dx = \log(g(x))$. Therefore, the function $g(x)$ is $e^{\int P \, dx}$. This function $g(x) = e^{\int P \, dx}$ is called the Integrating Factor (I.F.) of the given differential equation. 

Once you have the I.F., you multiply the standard form of the equation by it. This transforms the left-hand side into the derivative of $y$ multiplied by the I.F., making the equation easy to integrate. For example, if $P = -1$, the I.F. is $e^{\int -1 \, dx} = e^{-x}$.

## Solving the Equation

After finding the Integrating Factor (I.F.), you can write the solution of the given differential equation as $y(\text{I.F}) = \int (Q \times \text{I.F}) \, dx + C$. This formula gives the general solution. You simply multiply $Q$ by the I.F., integrate the result with respect to $x$, and add the constant of integration $C$. 

Let us look at a worked example to see how this works. Find the general solution of the differential equation $\frac{dy}{dx} - y = \cos x$. First, we identify $P = -1$ and $Q = \cos x$. The I.F. is $e^{\int -1 \, dx} = e^{-x}$. Multiplying both sides of the equation by the I.F., we get $e^{-x} \frac{dy}{dx} - e^{-x} y = e^{-x} \cos x$. 

The left-hand side is the derivative of $y e^{-x}$, so we have $\frac{d}{dx} (y e^{-x}) = e^{-x} \cos x$. Integrating both sides with respect to $x$, we get $y e^{-x} = \int e^{-x} \cos x \, dx + C$. To solve the integral $\int e^{-x} \cos x \, dx$, we use integration by parts. Let $I = \int e^{-x} \cos x \, dx$. Then $I = \cos x \left(\frac{e^{-x}}{-1}\right) - \int (-\sin x) (-e^{-x}) \, dx$. 

This simplifies to $I = -\cos x e^{-x} - \int \sin x e^{-x} \, dx$. Applying integration by parts again to the remaining integral, we get $I = -\cos x e^{-x} - \left[ \sin x (-e^{-x}) - \int \cos x (-e^{-x}) \, dx \right]$. This further simplifies to $I = -\cos x e^{-x} + \sin x e^{-x} - \int \cos x e^{-x} \, dx$. 

Notice that the last integral is just $I$ again. So we have $I = -e^{-x} \cos x + \sin x e^{-x} - I$. Adding $I$ to both sides gives $2I = (\sin x - \cos x) e^{-x}$. Therefore, $I = \frac{(\sin x - \cos x) e^{-x}}{2}$. 

Substituting this back into our equation for $y e^{-x}$, we get $y e^{-x} = \left(\frac{\sin x - \cos x}{2}\right) e^{-x} + C$. Multiplying both sides by $e^x$, we get the general solution $y = \left(\frac{\sin x - \cos x}{2}\right) + C e^x$.

## The Alternative Form

In some cases, the linear differential equation is given in the form $\frac{dx}{dy} + P_1 x = Q_1$, where $P_1$ and $Q_1$ are constants or functions of $y$ only. This is simply the standard form with the roles of $x$ and $y$ swapped. 

The method to solve this is very similar, but the Integrating Factor is found by integrating with respect to $y$. The I.F. is $e^{\int P_1 \, dy}$. The solution of the differential equation is given by $x(\text{I.F}) = \int (Q_1 \times \text{I.F}) \, dy + C$. 

For example, consider the equation $y \, dx - (x + 2y^2) \, dy = 0$. We can rewrite this as $\frac{dx}{dy} - \frac{x}{y} = 2y$. This is a linear differential equation of the type $\frac{dx}{dy} + P_1 x = Q_1$, where $P_1 = -\frac{1}{y}$ and $Q_1 = 2y$. 

Therefore, taking $y > 0$, the I.F. is $e^{\int -\frac{1}{y} \, dy} = e^{-\log y} = e^{\log (y)^{-1}} = \frac{1}{y}$. Hence, the solution of the given differential equation is $x \frac{1}{y} = \int (2y) \left(\frac{1}{y}\right) \, dy + C$. This simplifies to $\frac{x}{y} = \int 2 \, dy + C$, which gives $\frac{x}{y} = 2y + C$. Multiplying by $y$ gives the general solution $x = 2y^2 + Cy$.

## Key points
* A first order linear differential equation has the standard form $\frac{dy}{dx} + Py = Q$ where $P$ and $Q$ are constants or functions of $x$ only.
* The Integrating Factor (I.F.) is calculated as $e^{\int P \, dx}$.
* The general solution is found using the formula $y(\text{I.F}) = \int (Q \times \text{I.F}) \, dx + C$.
* If the equation is in the form $\frac{dx}{dy} + P_1 x = Q_1$, the I.F. is $e^{\int P_1 \, dy}$ and the solution is $x(\text{I.F}) = \int (Q_1 \times \text{I.F}) \, dy + C$.
* The first step in solving any such equation is to rearrange it into the correct standard form.