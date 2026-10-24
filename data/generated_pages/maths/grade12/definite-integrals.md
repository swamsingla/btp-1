---
{
  "concept": "Definite Integrals",
  "slug": "definite-integrals",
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
    "completion_tokens": 1753,
    "prompt_tokens": 7859,
    "total_tokens": 9612,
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
  "generated_at": "2026-10-19T03:14:13",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_074",
      "chapter": "chapter1",
      "section": "7.10 Some Properties of Definite Integrals"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_065",
      "chapter": "chapter1",
      "section": "7.9 Evaluation of Definite Integrals by Substitution"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_057",
      "chapter": "chapter1",
      "section": "7.7 Definite Integral"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 951,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "definite integral",
    "antiderivative",
    "limits of integration",
    "lower limit",
    "upper limit",
    "limit of a sum",
    "substitution",
    "even function",
    "odd function",
    "dummy variable"
  ]
}
---

# Definite Integrals

A definite integral is a number that represents the signed area under a curve between two points on the x-axis. Unlike an indefinite integral, which gives a family of functions, a definite integral has a unique value. This concept matters because it allows us to calculate exact quantities, such as total distance traveled or total profit, by summing up infinitely many tiny pieces. The notation $\int_{a}^{b}f(x)dx$ tells us to evaluate the integral of $f(x)$ from the lower limit $a$ to the upper limit $b$.

## The Definition as a Limit of a Sum

The definite integral is formally introduced as the limit of a sum. Imagine dividing the interval $[a, b]$ into $n$ very small subintervals. In each subinterval, we calculate the area of a rectangle with width $\Delta x = \frac{b-a}{n}$ and height $f(x_i)$, where $x_i$ is a point in that subinterval. We then add up all these rectangular areas and take the limit as the number of rectangles approaches infinity:
$$\int_{a}^{b}f(x)dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x$$
This limit gives the exact area under the curve whenever $f$ is continuous on $[a, b]$. Understanding that a definite integral is fundamentally a limit of a sum helps explain why it produces a specific, fixed number.

## The Fundamental Theorem of Calculus

If a function $f(x)$ has an antiderivative $F(x)$ on the interval $[a, b]$, we can find the value of the definite integral without directly computing the limit of a sum. The value is simply the difference between the values of the antiderivative at the upper and lower limits, specifically
$$\int_{a}^{b}f(x)dx = F(b) - F(a) = \big[F(x)\big]_a^b$$
This method is the most common way to evaluate definite integrals. It connects the concept of integration with differentiation, providing a powerful shortcut.

## Properties of Definite Integrals

Definite integrals follow several useful rules that make them easier to evaluate. These properties are especially helpful when dealing with complex functions or symmetrical intervals.

**Property 1:** The variable of integration is a dummy variable. This means we can replace $x$ with any other letter, such as $t$, without changing the value of the integral.

**Property 2:** Reversing the limits of integration changes the sign of the result. This means $\int_{a}^{b}f(x)dx = -\int_{b}^{a}f(x)dx$. A direct consequence of this is that if the upper and lower limits are the same, the integral is zero: $\int_{a}^{a}f(x)dx = 0$.

**Property 3:** The interval of integration can be split at any point $c$ between $a$ and $b$. The integral from $a$ to $b$ is equal to the integral from $a$ to $c$ plus the integral from $c$ to $b$.

**Property 4:** Replacing $x$ by $a + b - x$ reflects the interval $[a, b]$ onto itself, so the value of the integral does not change. It states that $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(a + b - x)dx$.

**Property 5:** A specific case of Property 4 where the lower limit is 0. It states that $\int_{0}^{a}f(x)dx = \int_{0}^{a}f(a - x)dx$.

**Property 6:** This property deals with integrals over symmetric intervals, specifically from $-a$ to $a$. 
- If $f$ is an even function, meaning $f(-x) = f(x)$, then $\int_{-a}^{a}f(x)dx = 2\int_{0}^{a}f(x)dx$.
- If $f$ is an odd function, meaning $f(-x) = -f(x)$, then $\int_{-a}^{a}f(x)dx = 0$.

## Evaluation by Substitution

Substitution is a powerful method for evaluating definite integrals. The basic idea is to replace a complicated part of the integrand with a simpler variable, integrate, and then substitute back. There are two common ways to handle the limits during this process.

The first method involves finding the antiderivative in the new variable and then substituting the original limits back into the expression. For example, if we substitute $t = x^5 + 1$ in the integral $\int_{-1}^{1}5x^4\sqrt{x^5 + 1} dx$, we first find the antiderivative $\frac{2}{3}t^{3/2}$, which becomes $\frac{2}{3}(x^5 + 1)^{3/2}$. We then evaluate this at $x = 1$ and $x = -1$: $\frac{2}{3}(2)^{3/2} - \frac{2}{3}(0)^{3/2} = \frac{2}{3}\cdot 2\sqrt{2} = \frac{4\sqrt{2}}{3}$.

The second, often quicker method, involves changing the limits of integration to match the new variable. Using the same example, if $t = x^5 + 1$, then when $x = -1$, $t = 0$, and when $x = 1$, $t = 2$. We can then integrate directly with respect to $t$ from 0 to 2, since $5x^4 dx = dt$: $\int_{0}^{2}\sqrt{t}\,dt = \left[\frac{2}{3}t^{3/2}\right]_0^2 = \frac{4\sqrt{2}}{3}$, the same answer with no need to substitute back.

## Worked example

Let us apply Property 5 to evaluate the integral $\int_{0}^{\frac{\pi}{2}}\frac{\sin^4x}{\sin^4x + \cos^4x} dx$. Let $I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x}{\sin^4 x + \cos^4 x} dx$. 

Using Property 5, with $a = \frac{\pi}{2}$, we know that $I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 (\frac{\pi}{2} - x)}{\sin^4 (\frac{\pi}{2} - x) + \cos^4 (\frac{\pi}{2} - x)} dx$. This simplifies to $I = \int_{0}^{\frac{\pi}{2}}\frac{\cos^4 x}{\cos^4 x + \sin^4 x} dx$.

Now, if we add the original expression for $I$ and this new expression for $I$, we get:
$$ 2I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x + \cos^4 x}{\sin^4 x + \cos^4 x} dx $$
The fraction simplifies to 1, so:
$$ 2I = \int_{0}^{\frac{\pi}{2}} 1 \, dx = [x]_{0}^{\frac{\pi}{2}} = \frac{\pi}{2} $$
Dividing both sides by 2, we find that $I = \frac{\pi}{4}$.

## Key points

*   A definite integral $\int_{a}^{b}f(x)dx$ has a unique value representing the signed area under the curve from $a$ to $b$.
*   The variable of integration is a dummy variable, so $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(t)dt$.
*   Reversing the limits of integration changes the sign: $\int_{a}^{b}f(x)dx = -\int_{b}^{a}f(x)dx$.
*   The interval can be split at any point $c$: $\int_{a}^{b}f(x)dx = \int_{a}^{c}f(x)dx + \int_{c}^{b}f(x)dx$.
*   Over symmetric intervals $[-a, a]$, even functions integrate to $2\int_{0}^{a}f(x)dx$, while odd functions integrate to $0$.
*   Substitution can be performed by either substituting the original limits back into the antiderivative or by changing the limits to match the new variable.