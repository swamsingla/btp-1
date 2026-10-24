---
{
  "concept": "Integration by Partial Fractions",
  "slug": "integration-by-partial-fractions",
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
    "completion_tokens": 2160,
    "prompt_tokens": 7628,
    "total_tokens": 9788,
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
  "generated_at": "2026-10-19T03:34:37",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_038",
      "chapter": "chapter1",
      "section": "7.5 Integration by Partial Fractions"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1175,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "rational function",
    "proper rational function",
    "improper rational function",
    "long division",
    "partial fraction decomposition",
    "linear factor",
    "quadratic factor",
    "coefficient",
    "constant of integration"
  ]
}
---

# Integration by Partial Fractions

When you look at a complex fraction like $\frac{P(x)}{Q(x)}$, the first thing you should check is whether it is a proper rational function. A rational function is defined as the ratio of two polynomials in the form $\frac{P(x)}{Q(x)}$, where $P(x)$ and $Q(x)$ are polynomials in $x$ and $Q(x) \neq 0$. If the degree of $P(x)$ is less than the degree of $Q(x)$, then the rational function is called proper, otherwise, it is called improper. 

Improper rational functions can be reduced to the proper rational functions by long division process. Thus, if $\frac{P(x)}{Q(x)}$ is improper, then $\frac{P(x)}{Q(x)} = T(x) + \frac{P_1(x)}{Q(x)}$, where $T(x)$ is a polynomial in $x$ and $\frac{P_1(x)}{Q(x)}$ is a proper rational function. As we know how to integrate polynomials, the integration of any rational function is reduced to the integration of a proper rational function.

## The Method of Partial Fraction Decomposition

The rational functions which we shall consider here for integration purposes will be those whose denominators can be factorised into linear and quadratic factors. Assume that we want to evaluate $\int \frac{P(x)}{Q(x)} dx$, where $\frac{P(x)}{Q(x)}$ is proper rational function. It is always possible to write the integrand as a sum of simpler rational functions by a method called partial fraction decomposition. After this, the integration can be carried out easily using standard methods.

The following table indicates the types of simpler partial fractions that are to be associated with various kind of rational functions.

| S.No. | Form of the rational function | Form of the partial fraction |
| --- | --- | --- |
| 1. | $\frac{px + q}{(x - a)(x - b)}, a \neq b$ | $\frac{A}{x - a} + \frac{B}{x - b}$ |
| 2. | $\frac{px + q}{(x - a)^2}$ | $\frac{A}{x - a} + \frac{B}{(x - a)^2}$ |
| 3. | $\frac{px^2 + qx + r}{(x - a)(x - b)(x - c)}$ | $\frac{A}{x - a} + \frac{B}{x - b} + \frac{C}{x - c}$ |
| 4. | $\frac{px^2 + qx + r}{(x - a)^2(x - b)}$ | $\frac{A}{x - a} + \frac{B}{(x - a)^2} + \frac{C}{x - b}$ |
| 5. | $\frac{px^2 + qx + r}{(x - a)(x^2 + bx + c)}$ | $\frac{A}{x - a} + \frac{Bx + C}{x^2 + bx + c},$where $x^2 + bx + c$ cannot be factorised further |

In the above table, A, B and C are real numbers to be determined suitably.

## Solving for the Constants

Once you have set up the partial fractions, you need to find the values of the constants. You do this by clearing the denominators and comparing the coefficients of like powers of $x$ on both sides. This gives you a system of linear equations which you can solve to find the values of A, B, and C.

Consider the rational function $\frac{1}{(x + 1)(x + 2)}$. The integrand is a proper rational function. Therefore, by using the form in row 1 of the table, we write $\frac{1}{(x + 1)(x + 2)} = \frac{A}{x + 1} + \frac{B}{x + 2}$. This gives $1 = A(x + 2) + B(x + 1)$. Equating the coefficients of $x$ and the constant term, we get $A + B = 0$ and $2A + B = 1$. Solving these equations, we get $A = 1$ and $B = -1$.

## Integrating the Partial Fractions

After finding the values of the constants, you can substitute them back into the partial fractions. This allows you to break the original integral into a sum of simpler integrals. These simpler integrals can then be evaluated using the standard integration formulae.

For example, consider $\int \frac{dx}{(x + 1)(x + 2)}$. We found that $\frac{1}{(x + 1)(x + 2)} = \frac{1}{x + 1} - \frac{1}{x + 2}$. Therefore, $\int \frac{dx}{(x + 1)(x + 2)} = \int \frac{dx}{x + 1} - \int \frac{dx}{x + 2}$. This integrates to $\log |x + 1| - \log |x + 2| + C = \log \left| \frac{x + 1}{x + 2} \right| + C$.

## Handling Improper Rational Functions

If the rational function is improper, you must first perform long division to reduce it to a proper rational function. This is because the method of partial fraction decomposition only applies to proper rational functions.

For example, consider $\int \frac{x^2 + 1}{x^2 - 5x + 6} dx$. Here the integrand is not proper rational function, so we divide $x^2 + 1$ by $x^2 - 5x + 6$ and find that $\frac{x^2 + 1}{x^2 - 5x + 6} = 1 + \frac{5x - 5}{x^2 - 5x + 6} = 1 + \frac{5x - 5}{(x - 2)(x - 3)}$. We then apply partial fraction decomposition to the proper rational function $\frac{5x - 5}{(x - 2)(x - 3)}$. Writing it as $\frac{A}{x-2} + \frac{B}{x-3}$ gives $5x - 5 = A(x - 3) + B(x - 2)$. Putting $x = 2$ gives $5 = -A$, so $A = -5$; putting $x = 3$ gives $10 = B$. Therefore
$$\int \frac{x^2 + 1}{x^2 - 5x + 6}\,dx = x - 5\log|x - 2| + 10\log|x - 3| + C$$

## Worked example

Let us evaluate $\int \frac{3x - 2}{(x + 1)^2(x + 3)} dx$. The integrand is of the type in row 4 of the table. We write $\frac{3x - 2}{(x + 1)^2(x + 3)} = \frac{A}{x + 1} + \frac{B}{(x + 1)^2} + \frac{C}{x + 3}$. This gives $3x - 2 = A(x + 1)(x + 3) + B(x + 3) + C(x + 1)^2$. Comparing coefficient of $x^2$, $x$ and constant term on both sides, we get $A + C = 0$, $4A + B + 2C = 3$ and $3A + 3B + C = -2$. Solving these equations, we get $A = \frac{11}{4}$, $B = \frac{-5}{2}$ and $C = \frac{-11}{4}$. Thus the integrand is given by $\frac{3x - 2}{(x + 1)^2(x + 3)} = \frac{11}{4(x + 1)} - \frac{5}{2(x + 1)^2} - \frac{11}{4(x + 3)}$. Integrating, we get $\frac{11}{4} \int \frac{dx}{x + 1} - \frac{5}{2} \int \frac{dx}{(x + 1)^2} - \frac{11}{4} \int \frac{dx}{x + 3}$. This evaluates to $\frac{11}{4} \log |x + 1| + \frac{5}{2(x + 1)} - \frac{11}{4} \log |x + 3| + C = \frac{11}{4} \log \left| \frac{x + 1}{x + 3} \right| + \frac{5}{2(x + 1)} + C$.

## Key points

*   A rational function is the ratio of two polynomials, and it is called proper if the degree of the numerator is less than the degree of the denominator.
*   Improper rational functions must be reduced to proper rational functions using long division before applying partial fractions.
*   The method of partial fraction decomposition writes a proper rational function as a sum of simpler rational functions.
*   The form of the partial fraction depends on the factorisation of the denominator into linear and quadratic factors.
*   The constants in the partial fractions are found by equating the coefficients of like powers of $x$.
*   After decomposition, the integral is split into simpler integrals that can be evaluated using standard formulae.