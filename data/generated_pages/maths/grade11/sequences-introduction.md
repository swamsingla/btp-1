---
{
  "concept": "Sequences — Introduction",
  "slug": "sequences-introduction",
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
    "completion_tokens": 1972,
    "prompt_tokens": 4265,
    "total_tokens": 6237,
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
  "generated_at": "2026-10-18T18:36:33",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter8_004",
      "chapter": "chapter8",
      "section": "8.2 Sequences"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter8_001",
      "chapter": "chapter8",
      "section": "8.1 Introduction"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 Introduction"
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
    "explanatory_paragraphs_without_a_citation": 5,
    "words": 1238,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "sequence",
    "terms",
    "finite sequence",
    "infinite sequence",
    "general term",
    "natural numbers",
    "recurrence relation",
    "fibonacci sequence"
  ]
}
---

# Sequences — Introduction

A sequence is simply an ordered list of objects, numbers, or events where each item has a specific position, such as the first member, the second member, the third member, and so on. The word "sequence" is used in mathematics in much the same way as it is in ordinary English. When we say that a collection of objects is listed in a sequence, we usually mean that the collection is ordered in such a way that it has an identified first member, second member, third member and so on. You may already know that in everyday life, population counts of human beings or bacteria at different times form a sequence. The amount of money deposited in a bank, over a number of years, form a sequence. Depreciated values of certain commodities occur in a sequence. Sequences have important applications in several spheres of human activities. To understand this better, let us look at a practical example from family history.

## Finite and Infinite Sequences

Imagine that there is a generation gap of 30 years, and we are asked to find the number of ancestors—that is, parents, grandparents, great grandparents, etc.—that a person might have over 300 years. Here, the total number of generations is $\frac{300}{30}$ = 10. The number of a person's ancestors for the first, second, third, ..., tenth generations are 2, 4, 8, 16, 32, ..., 1024. These numbers form what we call a sequence. Because this list has a fixed number of terms—exactly 10 terms—it is called a finite sequence.

On the other hand, consider the successive quotients that we obtain in the division of 10 by 3 at different steps of division. In this process, we get 3, 3.3, 3.33, 3.333, ... and so on. These quotients also form a sequence. Because this list never ends and does not have a fixed number of terms, it is called an infinite sequence.

## Notation and Terms

The various numbers occurring in a sequence are called its terms. We denote the terms of a sequence by $a_1$, $a_2$, $a_3$, ..., $a_n$, ..., etc. The subscripts denote the position of the term. The $n^{\text{th}}$ term is the number at the $n^{\text{th}}$ position of the sequence and is denoted by $a_n$. The $n^{\text{th}}$ term is also called the general term of the sequence.

Thus, the terms of the sequence of a person's ancestors mentioned above are:

$$
a _ {1} = 2, a _ {2} = 4, a _ {3} = 8, \dots , a _ {1 0} = 1 0 2 4.
$$

Similarly, in the example of successive quotients:

$$
a _ {1} = 3, a _ {2} = 3. 3, a _ {3} = 3. 3 3, \dots , a _ {6} = 3. 3 3 3 3 3, \text{etc.}
$$

## Rules and Formulas

Often, it is possible to express the rule, which yields the various terms of a sequence, in terms of an algebraic formula. Consider, for instance, the sequence of even natural numbers 2, 4, 6, .... We can write:

$$
\begin{array}{l l}
a _ {1} = 2 = 2 \times 1 & a _ {2} = 4 = 2 \times 2 \\
a _ {3} = 6 = 2 \times 3 & a _ {4} = 8 = 2 \times 4 \\
\dots \quad \dots \quad \dots & \dots \quad \dots \quad \dots \\
\dots \quad \dots \quad \dots & \dots \quad \dots \quad \dots \\
a _ {2 3} = 4 6 = 2 \times 2 3, a _ {2 4} = 4 8 = 2 \times 2 4, \text{and so on.}
\end{array}
$$

In fact, we see that the $n^{\text{th}}$ term of this sequence can be written as $a_{n} = 2n$, where $n$ is a natural number.

Similarly, in the sequence of odd natural numbers 1, 3, 5, ..., the $n^{\text{th}}$ term is given by the formula $a_{n} = 2n - 1$, where $n$ is a natural number.

In some cases, an arrangement of numbers such as 1, 1, 2, 3, 5, 8,.. has no visible pattern, but the sequence is generated by the recurrence relation given by:

$$
\begin{array}{l}
a _ {1} = a _ {2} = 1 \\
a _ {3} = a _ {1} + a _ {2} \\
a _ {n} = a _ {n - 2} + a _ {n - 1}, n > 2
\end{array}
$$

This sequence is called the Fibonacci sequence.

In the sequence of primes 2, 3, 5, 7, ..., we find that there is no formula for the $n^{\text{th}}$ prime. Such a sequence can only be described by a verbal description.

In every sequence, we should not expect that its terms will necessarily be given by a specific formula. However, we expect a theoretical scheme or a rule for generating the terms $a_1, a_2, a_3, \ldots, a_n, \ldots$ in succession.

## Sequences as Functions

In view of the above, a sequence can be regarded as a function whose domain is the set of natural numbers or some subset of it. Sometimes, we use the functional notation $a(n)$ for $a_{n}$.

## Worked Example

Let us apply the rule for the sequence of even natural numbers to find the first five terms. The rule states that the $n^{\text{th}}$ term is given by the formula $a_{n} = 2n$.

To find the first term, we substitute $n = 1$ into the formula:
$a_{1} = 2 \times 1 = 2$

To find the second term, we substitute $n = 2$ into the formula:
$a_{2} = 2 \times 2 = 4$

To find the third term, we substitute $n = 3$ into the formula:
$a_{3} = 2 \times 3 = 6$

To find the fourth term, we substitute $n = 4$ into the formula:
$a_{4} = 2 \times 4 = 8$

To find the fifth term, we substitute $n = 5$ into the formula:
$a_{5} = 2 \times 5 = 10$

Therefore, the first five terms of this sequence are 2, 4, 6, 8, and 10.

## Key points

- A sequence is an ordered list of objects, numbers, or events where each item has a specific position, such as the first member, the second member, the third member, and so on.
- The various numbers occurring in a sequence are called its terms.
- The $n^{\text{th}}$ term is the number at the $n^{\text{th}}$ position of the sequence and is denoted by $a_n$. The $n^{\text{th}}$ term is also called the general term of the sequence.
- A sequence containing a finite number of terms is called a finite sequence.
- A sequence that is not a finite sequence is called an infinite sequence.
- Often, a sequence can be described by an algebraic formula, such as $a_n = 2n$ for the sequence of even natural numbers or $a_n = 2n - 1$ for the sequence of odd natural numbers.
- In some cases, a sequence is generated by a recurrence relation, such as the Fibonacci sequence.
- A sequence can be regarded as a function whose domain is the set of natural numbers or some subset of it.