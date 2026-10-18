---
{
  "concept": "Series — Introduction",
  "slug": "series-introduction",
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
    "completion_tokens": 1182,
    "prompt_tokens": 4890,
    "total_tokens": 6072,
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
  "generated_at": "2026-10-18T18:36:44",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter8_005",
      "chapter": "chapter8",
      "section": "8.3 Series"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter8_001",
      "chapter": "chapter8",
      "section": "8.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter8_004",
      "chapter": "chapter8",
      "section": "8.2 Sequences"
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
    "words": 771,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 771 words, under 1050",
      "arithmetic: '1 = ((1 - 3)/(4)) = -((1)/(2))' -- 1 is 1, the page writes ((1 - 3)/(4))",
      "arithmetic: '2 = -((1)/(4))' -- 2 is 2, the page writes -((1)/(4))"
    ]
  },
  "terms": [
    "sequence",
    "series",
    "sigma notation",
    "finite series",
    "infinite series",
    "general term",
    "summation"
  ]
}
---

# Series — Introduction

In mathematics, the word “sequence” is used in much the same way as it is in ordinary English. When we say that a collection of objects is listed in a sequence, we usually mean that the collection is ordered in such a way that it has an identified first member, second member, third member and so on. For example, the population of human beings or bacteria at different times forms a sequence. The amount of money deposited in a bank over a number of years forms a sequence. Depreciated values of a commodity also occur in a sequence. Sequences have important applications in several spheres of human activities. Once we have a sequence, it is natural to ask what happens when its terms are added together. Adding the terms gives a series, and this page explains how a series is written, how it is shortened using sigma notation, and how to find the sum of some special series.

## From Sequence to Series

When we have a sequence of numbers, such as $a_1, a_2, a_3, \ldots, a_n$, we can form a new object by simply adding the terms together. Let $a_1, a_2, a_3, \ldots, a_n$, be a given sequence. Then, the expression

$$
a_1 + a_2 + a_3 + \dots + a_n + \dots
$$

is called the series associated with the given sequence. The series is finite or infinite according as the given sequence is finite or infinite. For instance, if you list the yearly savings of a family over ten years, you have a finite sequence with ten terms, and the sum of those ten amounts forms a finite series. On the other hand, if you are looking at the successive quotients from dividing a number like 10 by 3, the sequence of quotients $3, 3.3, 3.33, 3.333, \ldots$ is infinite, meaning it never ends. Consequently, the series formed by adding these terms is also infinite.

## Sigma Notation

Writing out a long series by hand can be tedious and prone to errors, especially when dealing with a large number of terms. To make this process more manageable, mathematicians use a compact form called sigma notation. Series are often represented in compact form, called sigma notation, using the Greek letter $\sum$ (sigma) as means of indicating the summation involved. Thus, the series $a_1 + a_2 + a_3 + \ldots + a_n$ is abbreviated as $\sum_{k=1}^{n} a_k$. The symbol $\sum$ tells us to add up the terms, the subscript $k=1$ tells us where to start counting, and the superscript $n$ tells us where to stop.

## Finite versus Infinite Series

It is crucial to understand the distinction between a series and its sum. The word series refers to the indicated sum, not to the sum itself. For example, $1 + 3 + 5 + 7$ is a finite series with four terms. When we use the phrase "sum of a series," we mean the number that results from adding the terms; the sum of this series is $16$. This distinction helps us keep track of the process of addition versus the final total.

In sigma notation, this series is $\sum_{k=1}^{4} (2k - 1) = 1 + 3 + 5 + 7 = 16$. Another example is $\sum_{k=1}^{5} k^2 = 1 + 4 + 9 + 16 + 25 = 55$.

## Some Special Series

Three series come up so often that their sums have standard formulas. We state them without proof. For a positive integer $n$:

$$
\sum_{k=1}^{n} k = 1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}
$$
$$
\sum_{k=1}^{n} k^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}
$$
$$
\sum_{k=1}^{n} k^3 = 1^3 + 2^3 + 3^3 + \dots + n^3 = \left[\frac{n(n+1)}{2}\right]^2
$$

For example, the sum of the first $10$ natural numbers is $\frac{10 \times 11}{2} = 55$. The sum of the squares of the first $5$ natural numbers is $\frac{5 \times 6 \times 11}{6} = 55$, which agrees with the sum we found above. The sum of the cubes of the first $4$ natural numbers is $\left[\frac{4 \times 5}{2}\right]^2 = 10^2 = 100$, and indeed $1 + 8 + 27 + 64 = 100$.

## Worked Example

Let us consider the sequence defined by the formula $a_n = \frac{n - 3}{4}$. To find the first three terms of this sequence, we substitute $n = 1, 2, 3$. Here $a_n = \frac{n - 3}{4}$. Substituting $n = 1,2,3$, we get $a_{1} = \frac{1 - 3}{4} = -\frac{1}{2}$, $a_{2} = \frac{2 - 3}{4} = -\frac{1}{4}$ and $a_{3} = \frac{3 - 3}{4} = 0$. Hence, the first three terms are $-\frac{1}{2}, -\frac{1}{4}$ and 0. The corresponding series would be $-\frac{1}{2} + (-\frac{1}{4}) + 0 + \frac{1}{4} + \frac{1}{2} + \dots$.

## Key points

*   A sequence is an ordered collection of numbers, while a series is the sum of the terms of that sequence.
*   The series associated with a given sequence is denoted by adding the terms together, such as $a_1 + a_2 + a_3 + \dots$.
*   Sigma notation, written as $\sum$, is a compact way to represent the summation of a series.
*   A series is finite if the sequence has a fixed number of terms, and infinite if the sequence continues without end.
*   The term "series" refers to the expression of the sum, while the "sum of the series" refers to the final calculated number.
*   The sums of the first $n$ natural numbers, their squares and their cubes are $\frac{n(n+1)}{2}$, $\frac{n(n+1)(2n+1)}{6}$ and $\left[\frac{n(n+1)}{2}\right]^2$.