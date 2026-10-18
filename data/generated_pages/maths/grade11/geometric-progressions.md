---
{
  "concept": "Geometric Progressions",
  "slug": "geometric-progressions",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Sequences",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 756,
    "prompt_tokens": 6365,
    "total_tokens": 7121,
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
  "generated_at": "2026-10-18T20:20:12",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter8_008",
      "chapter": "chapter8",
      "section": "8.4 Geometric Progression (G. P.)"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 450,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "sections: no 'key points' section"
    ]
  },
  "terms": [
    "geometric progression",
    "common ratio",
    "first term",
    "general term",
    "sum to n terms",
    "geometric mean"
  ]
}
---

# Geometric Progressions

A geometric progression, or G.P., is a sequence of numbers where every term after the first is found by multiplying the previous term by a fixed, non-zero number. This fixed number is called the common ratio. Understanding geometric progressions is essential because they model real-world growth and decay, such as the compounding of interest, the decay of radioactive materials, and the expansion of family trees over generations.

## Defining the Common Ratio and General Term

To understand a G.P., we must first look at how the terms progress. Consider a sequence $a_1, a_2, a_3, \ldots$. If we divide any term by the term immediately before it, we get a constant value. For instance, if the sequence is $2, 4, 8, 16, \ldots$, then $\frac{4}{2} = 2$, $\frac{8}{4} = 2$, and so on. This constant value is the common ratio, denoted by $r$. 

A sequence $a_1, a_2, a_3, \ldots, a_n, \ldots$ is called a geometric progression if each term is non-zero and $\frac{a_{k+1}}{a_k} = r$ (constant), for $k \geq 1$. By letting $a_1 = a$, we obtain a geometric progression $a, ar, ar^2, ar^3, \ldots$, where $a$ is the first term and $r$ is the common ratio. 

The general term, or the $n$-th term, of a G.P. is given by the formula $a_n = ar^{n-1}$. This formula allows us to find any term in the sequence without having to calculate all the preceding terms.

## Sum to n Terms

The sum to $n$ terms of a G.P. is denoted by $S_n$. The formula for the sum depends on the value of the common ratio $r$.

If $r = 1$, the sum is simply $S_n = na$. 

If $r \neq 1$, the sum is given by the formula $S_n = \frac{a(r^n - 1)}{r - 1}$. This formula is derived by multiplying the sum $S_n = a + ar + ar^2 + \dots + ar^{n-1}$ by $r$ and then subtracting the resulting equation from the original sum. Subtracting $rS_n = ar + ar^2 + \dots + ar^{n}$ from $S_n$ leaves $S_n - rS_n = a - ar^n$, so $S_n(1 - r) = a(1 - r^n)$, which gives the formula above.

## Geometric Mean

The geometric mean of two positive numbers $a$ and $b$ is the number $\sqrt{ab}$. For example, the geometric mean of 2 and 8 is 4. We observe that the three numbers 2, 4, 8 are consecutive terms of a G.P. 

This leads to a generalisation. Given any two positive numbers $a$ and $b$, we can insert as many numbers as we like between them to make the resulting sequence a G.P. Let $G_1, G_2, \ldots, G_n$ be $n$ numbers between $a$ and $b$ such that $a, G_1, G_2, \ldots, G_n, b$ is a G.P.

Here $b$ is the $(n+2)$-th term, so $b = ar^{n+1}$, where $r$ is the common ratio. Hence $r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$, and the inserted numbers are $G_1 = ar$, $G_2 = ar^2$, $\ldots$, $G_n = ar^n$. For $n = 1$ we get a single number between $a$ and $b$: $r = \sqrt{\frac{b}{a}}$, so $G_1 = a\sqrt{\frac{b}{a}} = \sqrt{ab}$, which is the geometric mean defined above.

## Worked example

Consider the G.P. $3, 6, 12, 24, \ldots$. Here $a = 3$ and $r = \frac{6}{3} = 2$.

The 8th term is $a_8 = ar^{7} = 3 \times 2^{7} = 3 \times 128 = 384$.

The sum of the first 6 terms is $S_6 = \frac{a(r^6 - 1)}{r - 1} = \frac{3(64 - 1)}{2 - 1} = 189$. We can check this by adding: $3 + 6 + 12 + 24 + 48 + 96 = 189$.

Now insert 3 geometric means between $1$ and $16$. Here $a = 1$, $b = 16$ and $n = 3$, so $r = 16^{\frac{1}{4}} = 2$. The inserted numbers are $2, 4, 8$, and the G.P. is $1, 2, 4, 8, 16$.

## Key points

* A G.P. has the form $a, ar, ar^2, \ldots$, where each term is non-zero and the common ratio $r = \frac{a_{k+1}}{a_k}$ is constant.
* The $n$-th term is $a_n = ar^{n-1}$.
* The sum of the first $n$ terms is $S_n = na$ if $r = 1$, and $S_n = \frac{a(r^n - 1)}{r - 1}$ if $r \neq 1$.
* The geometric mean of two positive numbers $a$ and $b$ is $\sqrt{ab}$.
* To insert $n$ geometric means between $a$ and $b$, use $r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$.