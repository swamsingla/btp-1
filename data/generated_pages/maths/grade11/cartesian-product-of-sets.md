---
{
  "concept": "Cartesian Product of Sets",
  "slug": "cartesian-product-of-sets",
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
    "completion_tokens": 1272,
    "prompt_tokens": 7342,
    "total_tokens": 8614,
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
  "generated_at": "2026-10-18T18:33:52",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter2_004",
      "chapter": "chapter2",
      "section": "2.2 Cartesian Products of Sets"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter1_019",
      "chapter": "chapter1",
      "section": "1.6 Subsets"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter1_015",
      "chapter": "chapter1",
      "section": "1.5 Equal Sets"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 731,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 731 words, under 1050"
    ]
  },
  "terms": [
    "cartesian product",
    "ordered pair",
    "null set",
    "ordered triplet",
    "subset"
  ]
}
---

# Cartesian Product of Sets

When you are packing a suitcase, you might pair every shirt with every pair of trousers. If you have 2 shirts and 3 pairs of trousers, you can create 6 distinct outfits. This is exactly what the Cartesian product of sets does: it pairs every element from one set with every element from another set. The result is a new set of ordered pairs. This concept is fundamental in mathematics because it allows us to construct coordinates in geometry and model relationships between different categories.

## Ordered Pairs and the Definition

An ordered pair of elements taken from any two sets $P$ and $Q$ is a pair of elements written in small brackets and grouped together in a particular order, i.e., $(p,q), p \in \mathrm{P}$ and $q \in \mathrm{Q}$. The order in which these elements are paired is crucial. For example, the code $(\mathrm{DL}, 01)$ will not be the same as the code $(\mathrm{01}, \mathrm{DL})$.

Given two non-empty sets $P$ and $Q$, The Cartesian product $P \times Q$ is the set of all ordered pairs of elements from $P$ and $Q$, i.e.,
$$
\mathrm{P} \times \mathrm{Q} = \{(p, q) : p \in \mathrm{P}, q \in \mathrm{Q}\}
$$
If either $\mathrm{P}$ or $\mathrm{Q}$ is the null set, then $\mathrm{P} \times \mathrm{Q}$ will also be empty set, i.e., $\mathrm{P} \times \mathrm{Q} = \phi$.

## Calculating the Number of Elements

If there are $p$ elements in $A$ and $q$ elements in $B$, then there will be $pq$ elements in $A \times B$, i.e., if $n(A) = p$ and $n(B) = q$, then $n(A \times B) = pq$. This is because each element of the first set is paired with every element of the second set.

Consider the two sets:
$A = \{DL, MP, KA\}$, where DL, MP, KA represent Delhi, Madhya Pradesh and Karnataka, respectively and $B = \{01,02,03\}$ representing codes for the licence plates of vehicles issued by DL, MP and KA. If the three states, Delhi, Madhya Pradesh and Karnataka were making codes for the licence plates of vehicles, with the restriction that the code begins with an element from set $A$, the available pairs are $(DL,01), (DL,02), (DL,03), (MP,01), (MP,02), (MP,03), (KA,01), (KA,02), (KA,03)$ and the product of set $A$ and set $B$ is given by $A \times B = \{(DL,01), (DL,02), (DL,03), (MP,01), (MP,02), (MP,03), (KA,01), (KA,02), (KA,03)\}$. It can easily be seen that there will be 9 such pairs in the Cartesian product, since there are 3 elements in each of the sets $A$ and $B$. This gives us 9 possible codes.

The shirts and trousers example works the same way. Let $S = \{s_1, s_2\}$ be the shirts and $T = \{t_1, t_2, t_3\}$ be the trousers. Then $S \times T$ contains the six outfits $(s_1, t_1), (s_1, t_2), (s_1, t_3), (s_2, t_1), (s_2, t_2), (s_2, t_3)$, and $n(S \times T) = 2 \times 3 = 6$. If either set has no elements, there are no pairs at all, so a product with the empty set is empty.

## Equality of Ordered Pairs

Two ordered pairs are equal, if and only if the corresponding first elements are equal and the second elements are also equal. This means that $(a,b)$ is the same as $(c,d)$ only when $a=c$ and $b=d$.

For example, suppose $(x + 1, y - 2) = (3, 1)$. The first elements must be equal, so $x + 1 = 3$ and $x = 2$. The second elements must be equal, so $y - 2 = 1$ and $y = 3$.

## Cartesian Product with Itself

The Cartesian product of a set $A$ with itself is $A \times A = \{(a, b) : a, b \in \mathrm{A}\}$. If $n(A) = 3$, then $n(A \times A) = 3 \times 3 = 9$. The Cartesian product $A \times A \times A$ is defined as $\{(a,b,c):a,b,c\in \mathrm{A}\}$. Here $(a,b,c)$ is called an ordered triplet. If $n(A) = 3$, then $A \times A \times A$ has $3 \times 3 \times 3 = 27$ ordered triplets.

## The Product of the Real Numbers with Itself

The set $\mathbf{R} \times \mathbf{R} = \{(x, y) : x, y \in \mathbf{R}\}$ is the set of all ordered pairs of real numbers. Each ordered pair $(x, y)$ is a point of the coordinate plane, with $x$ as its first coordinate and $y$ as its second coordinate. Because the order matters, the point $(2, 5)$ is different from the point $(5, 2)$. This is the reason why the Cartesian product is so useful in geometry: every point of the plane is exactly one ordered pair, and every ordered pair is exactly one point.

## Worked Example

Let $P = \{a, b, c\}$ and $Q = \{r\}$. We want to form the sets $P \times Q$ and $Q \times P$ and determine if they are equal.

By the definition of the Cartesian product,
$P \times Q = \{(a, r), (b, r), (c, r)\}$ and $Q \times P = \{(r, a), (r, b), (r, c)\}$.
Since, by the definition of equality of ordered pairs, the pair $(a, r)$ is not equal to the pair $(r, a)$, we conclude that $P \times Q \neq Q \times P$.
However, the number of elements in each set will be the same, because $n(P \times Q) = 3 \times 1 = 3$ and $n(Q \times P) = 1 \times 3 = 3$.

## Worked Example: Counting Pairs

Let $A = \{1, 2\}$ and $B = \{3, 4\}$. Then $A \times B = \{(1, 3), (1, 4), (2, 3), (2, 4)\}$ and $B \times A = \{(3, 1), (3, 2), (4, 1), (4, 2)\}$. Each product has $2 \times 2 = 4$ ordered pairs. The two products have no pair in common, so $A \times B \neq B \times A$, even though they have the same number of elements.

## Key points
*   The Cartesian product $P \times Q$ is the set of all ordered pairs $(p,q)$ where $p$ is from $P$ and $q$ is from $Q$.
*   The order of elements in an ordered pair is crucial; $(p,q)$ is not the same as $(q,p)$.
*   The number of elements in $P \times Q$ is the product of the number of elements in $P$ and $Q$, i.e., $n(P \times Q) = n(P) \times n(Q)$.
*   $A \times A \times A$ represents ordered triplets $(a,b,c)$ where each element is from set $A$.
*   $P \times Q \neq Q \times P$ in general; they are equal when $P = Q$ or when one of the sets is empty.
*   $\mathbf{R} \times \mathbf{R}$ is the set of all points of the coordinate plane.