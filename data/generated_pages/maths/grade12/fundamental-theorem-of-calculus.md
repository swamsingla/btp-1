---
{
  "concept": "Fundamental Theorem of Calculus",
  "slug": "fundamental-theorem-of-calculus",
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
    "completion_tokens": 991,
    "prompt_tokens": 8361,
    "total_tokens": 9352,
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
  "generated_at": "2026-10-19T03:33:54",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_059",
      "chapter": "chapter1",
      "section": "7.8.2 First fundamental theorem of integral calculus"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_060",
      "chapter": "chapter1",
      "section": "7.8.3 Second fundamental theorem of integral calculus"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter1_068",
      "chapter": "chapter1",
      "section": "7.10 Some Properties of Definite Integrals"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 612,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 612 words, under 1050",
      "arithmetic: '(2) = ((3**3)/(3)) - ((2**3)/(3)) = ((27)/(3)) - ((8)/(3)) =' -- (2) is 2, the page writes ((3**3)/(3)) - ((2**3)/(3))"
    ]
  },
  "terms": [
    "antiderivative",
    "definite integral",
    "continuous function",
    "closed interval",
    "integrand",
    "limit of a sum"
  ]
}
---

# Fundamental Theorem of Calculus

The Fundamental Theorem of Calculus is the bridge that connects the two main branches of calculus: differentiation and integration. Before this theorem, finding the area under a curve required tedious calculations involving the limits of sums. The theorem provides a powerful shortcut, allowing you to evaluate the area under a curve simply by finding an antiderivative of the function. This is why it matters: it transforms a complex, time-consuming process into a straightforward algebraic evaluation.

## The First Fundamental Theorem

The First Fundamental Theorem of Calculus establishes the direct relationship between differentiation and integration. Let $f$ be continuous on a closed interval $[a, b]$ and let $A(x)$ be the area function, the area under the curve from $a$ up to a variable point $x$:
$$A(x) = \int_{a}^{x} f(t)\,dt$$
The theorem states that $A'(x) = f(x)$ for all $x$ in the interval. To see why, note that moving from $x$ to $x + h$ adds a thin strip of area, which is approximately $f(x)\cdot h$ for small $h$. So $\frac{A(x+h) - A(x)}{h} \approx f(x)$, and the limit as $h \to 0$ is $f(x)$. In simpler terms, the rate at which the accumulated area grows is exactly the height of the curve. This means that integration and differentiation are essentially inverse operations.

## The Second Fundamental Theorem

While the First Fundamental Theorem connects the concepts, the Second Fundamental Theorem gives us a practical method for calculating definite integrals. It states that if $f$ is a continuous function defined on the closed interval $[a, b]$, and $F$ is an antiderivative of $f$, then the definite integral of $f$ from $a$ to $b$ is equal to $F(b) - F(a)$. In words, the theorem tells us that $\int_{a}^{b}f(x)dx$ is equal to the value of the antiderivative $F$ of $f$ at the upper limit $b$ minus the value of the same antiderivative at the lower limit $a$.

## Evaluating Definite Integrals

The crucial operation in evaluating a definite integral is finding a function whose derivative is equal to the integrand. This process is known as finding the antiderivative. Because of the Second Fundamental Theorem, we do not need to calculate the limit of a sum to find the area. Instead, we simply find the antiderivative and evaluate it at the bounds.

When finding the antiderivative, you might be tempted to add the constant of integration, $C$. However, this is unnecessary. If you consider $F(x) + C$ instead of $F(x)$, you get $\int_{a}^{b} f(x) dx = [F(x) + C]_{a}^{b} = [F(b) + C] - [F(a) + C] = F(b) - F(a)$. Thus, the arbitrary constant disappears in evaluating the value of the definite integral.

## Worked example

Let's apply the Second Fundamental Theorem to a simple integral. Consider the integral $\int_{2}^{3} x^2 dx$. To evaluate this, we first find the antiderivative of the integrand. The antiderivative of $x^2$ is $\frac{x^3}{3}$. Let this be $F(x)$.

Next, we evaluate $F(b) - F(a)$. In this case, $b = 3$ and $a = 2$. So, we calculate $F(3) - F(2) = \frac{3^3}{3} - \frac{2^3}{3} = \frac{27}{3} - \frac{8}{3} = \frac{19}{3}$. Therefore, the value of $\int_{2}^{3} x^2 dx$ is $\frac{19}{3}$.

## Key points

*   The First Fundamental Theorem of Calculus states that if $f$ is continuous on $[a, b]$ and $A(x)$ is the area function, then $A'(x) = f(x)$.
*   The Second Fundamental Theorem of Calculus states that $\int_{a}^{b} f(x) dx = [\mathbf{F}(x)]_a^b = \mathbf{F}(b) - \mathbf{F}(a)$, where $F$ is an antiderivative of $f$.
*   The function $f$ needs to be well defined and continuous in $[a,b]$ for the theorem to apply.
*   There is no need to keep the integration constant $C$ when evaluating a definite integral, as it cancels out.
*   Differentiation and integration are inverse operations: differentiating the area function returns the integrand.