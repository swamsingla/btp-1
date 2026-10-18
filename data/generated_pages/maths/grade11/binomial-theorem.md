---
{
  "concept": "Binomial Theorem",
  "slug": "binomial-theorem",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1719,
    "prompt_tokens": 7452,
    "total_tokens": 9171,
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
  "generated_at": "2026-10-18T18:36:19",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter7_011",
      "chapter": "chapter7",
      "section": "7.2.1 Binomial theorem for any positive integer $n$,"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter7_001",
      "chapter": "chapter7",
      "section": "7.1 Introduction"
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
    "words": 942,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "latex: '\\sum_{k=0}^{n} ^ {n} \\mathrm{C} _ {k} a ^ {n - k} ' does not parse -- KaTeX parse error: Double superscript at position 16: \\sum_{k=0}^{n} ^Ì² {n} \\mathrm{C}â€¦",
      "latex: '(x - y) ^ {n} = ^ {n} \\mathrm{C} _ {0} x ^ {n} - ^' does not parse -- KaTeX parse error: Double superscript at position 154: â€¦ + (- 1) ^ {n} ^Ì² {n} \\mathrm{C}â€¦",
      "latex: '(1 - x) ^ {n} = ^ {n} \\mathrm{C} _ {0} - ^ {n} \\ma' does not parse -- KaTeX parse error: Double superscript at position 122: â€¦ + (- 1) ^ {n} ^Ì² {n} \\mathrm{C}â€¦",
      "latex: '0 = ^ {n} \\mathrm{C} _ {0} - ^ {n} \\mathrm{C} _ {1' does not parse -- KaTeX parse error: Double superscript at position 100: â€¦ + (- 1) ^ {n} ^Ì² {n} \\mathrm{C}â€¦"
    ]
  },
  "terms": [
    "binomial theorem",
    "binomial coefficients",
    "binomial expansion",
    "mathematical induction",
    "positive integer"
  ]
}
---

# Binomial Theorem

The Binomial Theorem is a powerful tool in algebra that allows you to expand expressions of the form $(a + b)^n$ without having to multiply the binomial by itself repeatedly. In earlier classes, you might have expanded squares or cubes of binomials, but as the power $n$ grows larger, repeated multiplication becomes tedious and prone to errors. This theorem provides a direct formula to find the expanded form for any positive integer $n$.

## The Expansion Formula

The Binomial Theorem states that for any positive integer $n$, the expansion of $(a + b)^n$ is given by the sum of terms involving binomial coefficients. The general expansion is:
$$
(a + b) ^ {n} = {}^{n}\mathrm{C} _ {0} a ^ {n} + {}^{n}\mathrm{C} _ {1} a ^ {n - 1} b + {}^{n}\mathrm{C} _ {2} a ^ {n - 2} b ^ {2} + \dots + {}^{n}\mathrm{C} _ {n - 1} a b ^ {n - 1} + {}^{n}\mathrm{C} _ {n} b ^ {n}
$$

Here, $^{n}C_{r}$ represents the binomial coefficients, which are calculated using combinations. The theorem can also be written using summation notation as $\sum_{k=0}^{n} {}^{n}\mathrm{C} _ {k} a ^ {n - k} b ^ {k}$.

The binomial coefficients are ${}^{n}\mathrm{C}_{r} = \frac{n!}{r!(n-r)!}$. For example, ${}^{4}\mathrm{C}_{0} = 1$, ${}^{4}\mathrm{C}_{1} = 4$, ${}^{4}\mathrm{C}_{2} = 6$, ${}^{4}\mathrm{C}_{3} = 4$ and ${}^{4}\mathrm{C}_{4} = 1$, so $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$.

## Patterns in the Expansion

When expanding $(a + b)^n$, several patterns emerge that help in identifying the terms quickly. The total number of terms in the expansion is $(n + 1)$, which is one more than the power $n$. 

In the successive terms, the exponent of $a$ decreases by 1, starting from $n$ in the first term down to $0$ in the last term. Simultaneously, the exponent of $b$ increases by 1, starting from $0$ in the first term up to $n$ in the last term. 

A crucial observation is that in every term of the expansion, the sum of the exponents of $a$ and $b$ is always equal to $n$. For instance, in the first term, $n + 0 = n$; in the second term, $(n - 1) + 1 = n$; and in the last term, $0 + n = n$.

## Special Cases

The Binomial Theorem can be adapted for different forms of binomials by substituting specific values for $a$ and $b$.

### Case 1: $(x - y)^n$
By taking $a = x$ and $b = -y$, we obtain:
$$
(x - y) ^ {n} = {}^{n}\mathrm{C} _ {0} x ^ {n} - {}^{n}\mathrm{C} _ {1} x ^ {n - 1} y + {}^{n}\mathrm{C} _ {2} x ^ {n - 2} y ^ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n} y ^ {n}
$$

### Case 2: $(1 + x)^n$
By taking $a = 1$ and $b = x$, the expansion becomes:
$$
(1 + x) ^ {n} = {}^{n}\mathrm{C} _ {0} + {}^{n}\mathrm{C} _ {1} x + {}^{n}\mathrm{C} _ {2} x ^ {2} + \dots + {}^{n}\mathrm{C} _ {n} x ^ {n}
$$

In particular, if we substitute $x = 1$, we get the sum of all binomial coefficients:
$$
2 ^ {n} = {}^{n}\mathrm{C} _ {0} + {}^{n}\mathrm{C} _ {1} + {}^{n}\mathrm{C} _ {2} + \dots + {}^{n}\mathrm{C} _ {n}
$$

### Case 3: $(1 - x)^n$
By taking $a = 1$ and $b = -x$, we obtain:
$$
(1 - x) ^ {n} = {}^{n}\mathrm{C} _ {0} - {}^{n}\mathrm{C} _ {1} x + {}^{n}\mathrm{C} _ {2} x ^ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n} x ^ {n}
$$

For $x = 1$ and $n \geq 1$, this simplifies to:
$$
0 = {}^{n}\mathrm{C} _ {0} - {}^{n}\mathrm{C} _ {1} + {}^{n}\mathrm{C} _ {2} - \dots + (- 1) ^ {n} {}^{n}\mathrm{C} _ {n}
$$

## Worked Example

Let us expand $(x + 2)^6$ using the Binomial Theorem.

The expansion is:
$$
\begin{array}{r l}
(x + 2)^6 & = {}^{6}\mathrm{C} _ {0} x ^ {6} + {}^{6}\mathrm{C} _ {1} x ^ {5} \cdot 2 + {}^{6}\mathrm{C} _ {2} x ^ {4} \cdot 2 ^ {2} + {}^{6}\mathrm{C} _ {3} x ^ {3} \cdot 2 ^ {3} + {}^{6}\mathrm{C} _ {4} x ^ {2} \cdot 2 ^ {4} + {}^{6}\mathrm{C} _ {5} x \cdot 2 ^ {5} + {}^{6}\mathrm{C} _ {6} \cdot 2 ^ {6} \\
& = x ^ {6} + 12 x ^ {5} + 60 x ^ {4} + 160 x ^ {3} + 240 x ^ {2} + 192 x + 64
\end{array}
$$

Thus, $(x + 2)^6 = x^6 + 12x^5 + 60x^4 + 160x^3 + 240x^2 + 192x + 64$.

The coefficients come from ${}^{6}\mathrm{C}_{0} = 1$, ${}^{6}\mathrm{C}_{1} = 6$, ${}^{6}\mathrm{C}_{2} = 15$, ${}^{6}\mathrm{C}_{3} = 20$, ${}^{6}\mathrm{C}_{4} = 15$, ${}^{6}\mathrm{C}_{5} = 6$ and ${}^{6}\mathrm{C}_{6} = 1$, each multiplied by the matching power of $2$. For example, the coefficient of $x^3$ is ${}^{6}\mathrm{C}_{3} \times 2^3 = 20 \times 8 = 160$, and the coefficient of $x^2$ is ${}^{6}\mathrm{C}_{4} \times 2^4 = 15 \times 16 = 240$. As a check, putting $x = 1$ gives $3^6 = 729$, and the coefficients add up to $1 + 12 + 60 + 160 + 240 + 192 + 64 = 729$.

## Key points

*   The Binomial Theorem expands $(a + b)^n$ into $(n + 1)$ terms where the sum of exponents of $a$ and $b$ in each term equals $n$.
*   The coefficients $^{n}C_{r}$ are known as binomial coefficients.
*   The theorem can be applied to $(x - y)^n$, $(1 + x)^n$, and $(1 - x)^n$ by substituting appropriate values for $a$ and $b$.
*   For $(1 + x)^n$, substituting $x = 1$ yields the sum of binomial coefficients as $2^n$.
*   For $(1 - x)^n$, substituting $x = 1$ yields an alternating sum of binomial coefficients equal to $0$.