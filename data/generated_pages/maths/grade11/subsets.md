---
{
  "concept": "Subsets and Power Set",
  "slug": "subsets",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Set Theory",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1055,
    "prompt_tokens": 5670,
    "total_tokens": 6725,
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
  "generated_at": "2026-10-18T18:33:28",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter1_018",
      "chapter": "chapter1",
      "section": "1.6 Subsets"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter1_022",
      "chapter": "chapter1",
      "section": "1.6.1 Subsets of set of real numbers"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter1_014",
      "chapter": "chapter1",
      "section": "1.5 Equal Sets"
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
    "explanatory_paragraphs_without_a_citation": 7,
    "words": 706,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": [
      "length: 706 words, under 1050"
    ]
  },
  "terms": [
    "subset",
    "superset",
    "proper subset",
    "empty set",
    "natural numbers",
    "integers",
    "rational numbers",
    "real numbers",
    "interval",
    "open interval",
    "closed interval",
    "half-open interval"
  ]
}
---

# Subsets and Power Set

Understanding subsets is a crucial step in learning about sets. It helps us see how different sets relate to one another based on their elements. For example, the set of students in a single class is a subset of the set of all students in the entire school. This relationship allows us to organize information and build more complex mathematical structures.

## Definition of a Subset

A set $A$ is called a subset of another set $B$ if every element of $A$ is also an element of $B$. This relationship is written using the symbol $\subset$. We can express this condition using an implication. If $a$ is an element of $A$, then $a$ must also be an element of $B$. In symbols, $A \subset B$ if $a \in A \Rightarrow a \in B$.

Every set is a subset of itself. This means $A \subset A$ is always true. Additionally, the empty set, denoted by $\phi$, is a subset of every set. This is because the empty set has no elements, so there is no element in $\phi$ that is not also in $B$.

## Proper Subsets and Equal Sets

When we have two sets, $A$ and $B$, there are a few possible relationships. If $A$ is a subset of $B$ but $A$ is not equal to $B$, then $A$ is called a proper subset of $B$. In this case, $B$ is called a superset of $A$.

Two sets $A$ and $B$ are equal if every element of $A$ is in $B$ and every element of $B$ is in $A$. This means they have exactly the same elements. If $A \subset B$ and $B \subset A$, then it must be that $A = B$.

## Subsets of Real Numbers

The set of real numbers, $\mathbf{R}$, contains many important subsets. For instance, the set of natural numbers $\mathbf{N}$, the set of integers $\mathbf{Z}$, and the set of rational numbers $\mathbf{Q}$ are all subsets of $\mathbf{R}$. The relationship between these specific subsets is $\mathrm{N} \subset \mathrm{Z} \subset \mathrm{Q}, \mathrm{Q} \subset \mathrm{R}$.

## Intervals as Subsets

We can also describe subsets of real numbers using intervals. An open interval, denoted by $(a, b)$, includes all real numbers $x$ such that $a < x < b$, so it is the set $\{x : a < x < b\}$. The endpoints $a$ and $b$ are not included in this interval. A closed interval, denoted by $[a, b]$, includes all real numbers $x$ such that $a \leq x \leq b$, so it is the set $\{x : a \leq x \leq b\}$ and both endpoints belong to it.

There are also half-open intervals. The interval $[a, b)$ includes $a$ but excludes $b$, and is defined as $\{x : a \leq x < b\}$. The interval $(a, b]$ includes $b$ but excludes $a$, and is defined as $\{x : a < x \leq b\}$.

Every interval is a subset of $\mathbf{R}$. For example, $[2, 5] \subset \mathbf{R}$ and $(2, 5) \subset [2, 5]$. The second statement is a proper subset, because $2$ and $5$ belong to $[2, 5]$ but not to $(2, 5)$. The number of points between the endpoints is infinite, so every interval with $a < b$ is an infinite set. On the number line, an open interval is drawn with open circles at its endpoints, and a closed interval is drawn with filled circles.

## Power Set

The collection of all subsets of a set $A$ is called the power set of $A$. It is denoted by $P(A)$. Every element of $P(A)$ is a set, and the empty set $\phi$ and the set $A$ itself are always two of its elements.

For example, let $A = \{1, 2\}$. The subsets of $A$ are $\phi$, $\{1\}$, $\{2\}$ and $\{1, 2\}$. So $P(A) = \{\phi, \{1\}, \{2\}, \{1, 2\}\}$, and $P(A)$ has 4 elements.

If a set $A$ has $n$ elements, then $P(A)$ has $2^n$ elements. The reason is that each of the $n$ elements has two choices when we build a subset: either it is in the subset or it is not. Multiplying the choices gives $2 \times 2 \times \cdots \times 2 = 2^n$. For $n = 2$ this gives $2^2 = 4$, which matches the list above. The empty set has $n = 0$ elements, and $P(\phi) = \{\phi\}$ has $2^0 = 1$ element. Since $A$ itself is not a proper subset of $A$, a set with $n$ elements has $2^n - 1$ proper subsets.

## Worked Example

Let $A = \{a, b, c\}$. We want to list all subsets of $A$ and count them.

The subset with no elements is $\phi$. The subsets with one element are $\{a\}$, $\{b\}$ and $\{c\}$. The subsets with two elements are $\{a, b\}$, $\{a, c\}$ and $\{b, c\}$. The subset with three elements is $\{a, b, c\}$. Counting them gives $1 + 3 + 3 + 1 = 8$ subsets, which agrees with $2^3 = 8$. Of these, $7$ are proper subsets, because only $A$ itself is not proper.

## Worked Example: Equal Sets

Consider the sets $\mathrm{A} = \{1, 3, 5\}$ and $\mathrm{B} = \{x : x \text{ is an odd natural number less than } 6\}$. We want to determine if $A$ is a subset of $B$ and if $B$ is a subset of $A$.

Every element of $A$ is $1$, $3$, and $5$. Each of these numbers is an odd natural number less than $6$, so every element of $A$ is in $B$. This means $A \subset B$.

Now consider the set $B$. It contains all odd natural numbers less than $6$, which are $1$, $3$, and $5$. Since every element of $B$ is also in $A$, we have $B \subset A$.

Because $A \subset B$ and $B \subset A$, we can conclude that $A = B$.

## Key points

- A set $A$ is a subset of $B$ if every element of $A$ is also an element of $B$, written as $A \subset B$.
- Every set is a subset of itself, and the empty set is a subset of every set.
- If $A$ is a subset of $B$ but $A \neq B$, then $A$ is a proper subset of $B$.
- Two sets are equal if they contain exactly the same elements.
- Intervals such as $(a, b)$, $[a, b]$, $[a, b)$ and $(a, b]$ are subsets of the real numbers.
- The power set $P(A)$ is the set of all subsets of $A$. If $A$ has $n$ elements, then $P(A)$ has $2^n$ elements.