---
{
  "concept": "Combinations",
  "slug": "combinations",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Combinatorics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1181,
    "prompt_tokens": 6796,
    "total_tokens": 7977,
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
  "generated_at": "2026-10-18T18:36:06",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter6_026",
      "chapter": "chapter6",
      "section": "6.4 Combinations"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter6_010",
      "chapter": "chapter6",
      "section": "6.3.1 Permutations when all the objects are distinct"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 4,
    "words": 659,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": [
      "length: 659 words, under 1050"
    ]
  },
  "terms": [
    "combinations",
    "factorial notation",
    "permutations",
    "pascal's identity",
    "committee selection"
  ]
}
---

# Combinations

A combination is a selection of items from a larger set where the order in which the items are chosen does not matter. This concept is essential in probability, statistics, and everyday decision-making. For example, if you are choosing a team of players, the team consisting of X and Y is exactly the same as the team consisting of Y and X. We use combinations to count the number of ways to form such groups without caring about the sequence.

## The Formula for Combinations

The number of ways to select $r$ objects from a group of $n$ different objects is denoted by $^{n}\mathrm{C}_r$ and is calculated using the formula $^n\mathrm{C}_r = \frac{n!}{r!(n-r)!}$. This formula holds true for $0 \leq r \leq n$. The factorial notation $n!$ represents the product of the first $n$ natural numbers, i.e., $1 \times 2 \times 3 \times \ldots \times n$. By definition, $0! = 1$. The formula can be derived from the relationship between permutations and combinations. Specifically, the number of permutations of $n$ different objects taken $r$ at a time is $^{n}\mathrm{P}_r = \frac{n!}{(n-r)!}$. Since each combination can be arranged in $r!$ different ways, we have $^{n}\mathrm{P}_r = ^ {n}\mathrm{C} _ {r} \times r!$, which simplifies to $^{n}\mathrm{C}_r = \frac{n!}{r!(n-r)!}$.

## Special Cases of Combinations

There are specific values of $r$ for which the combinations have special properties. If $r = n$, then $^{n}\mathrm{C}_n = \frac{n!}{n! 0!} = 1$. We also define $^n\mathrm{C}_0 = 1$, which represents the number of ways to select nothing at all from a set of $n$ objects. Selecting nothing is the same as leaving behind all the objects, and there is only one way to do so. The formula $^{n}\mathrm{C}_r=\frac{n!}{r!(n-r)!}$ is applicable for $r=0$ as well. Another important property is that $^{n}\mathrm{C}_{n-r}=\frac{n!}{(n-r)!(n-(n-r))!}=\frac{n!}{(n-r)!r!}=^{n}\mathrm{C}_r$. This means that selecting $r$ objects out of $n$ objects is the same as rejecting $(n - r)$ objects.

## Pascal's Identity

Pascal's identity is a fundamental theorem in combinatorics that relates combinations of different sizes. The theorem states that $^{n}\mathrm{C}_{r} + ^{n}\mathrm{C}_{r - 1} = ^{n + 1}\mathrm{C}_{r}$. This identity can be proven algebraically by expressing the combinations in terms of factorials and simplifying the expression. The proof involves combining the two terms over a common denominator and simplifying the resulting expression to show that it equals $^{n + 1}\mathrm{C}_r$. Written out,
$$
^{n}\mathrm{C}_{r} + ^{n}\mathrm{C}_{r - 1} = \frac{n!}{r!(n-r)!} + \frac{n!}{(r-1)!(n-r+1)!} = \frac{n!}{r!(n-r+1)!}\left[(n - r + 1) + r\right] = \frac{(n+1)!}{r!(n+1-r)!} = ^{n+1}\mathrm{C}_r
$$
Here we used $r! = r\,(r-1)!$ and $(n-r+1)! = (n-r+1)(n-r)!$ to bring both terms to the common denominator $r!(n-r+1)!$.

## Permutation or Combination?

The two ideas answer different questions. If the order of the chosen objects matters, as in arranging letters or electing a Chairman and a Vice-Chairman, we count permutations. If only the group matters, as in choosing a team or a committee, we count combinations. Since each group of $r$ objects can be arranged in $r!$ ways, the number of permutations is always $r!$ times the number of combinations.

For example, the number of ways to choose 2 players from 5 for a doubles match is $^{5}\mathrm{C}_{2} = \frac{5!}{2!\,3!} = \frac{5 \times 4}{2} = 10$, but the number of ways to choose a captain and then a vice-captain from the same 5 is $^{5}\mathrm{P}_{2} = \frac{5!}{3!} = 5 \times 4 = 20$, which is $2! \times 10$.

The symmetry $^{n}\mathrm{C}_{n-r} = ^{n}\mathrm{C}_r$ often saves work. To find $^{10}\mathrm{C}_{6}$, we can use $^{10}\mathrm{C}_{6} = ^{10}\mathrm{C}_{4} = \frac{10!}{4!\,6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = \frac{5040}{24} = 210$.

## Applications of Combinations

Combinations are used in various real-world scenarios. For instance, if twelve persons meet in a room and each shakes hands with all the others, the number of handshakes is equal to the number of combinations of 12 different things taken 2 at a time, because a handshake between A and B is the same as a handshake between B and A. This is $^{12}\mathrm{C}_{2} = \frac{12!}{2!\,10!} = \frac{12 \times 11}{2} = 66$ handshakes. Similarly, if seven points lie on a circle, the number of chords that can be drawn by joining these points pairwise is equal to the number of combinations of 7 different things taken 2 at a time, which is $^{7}\mathrm{C}_{2} = \frac{7!}{2!\,5!} = \frac{7 \times 6}{2} = 21$ chords. These examples illustrate how combinations are used to count the number of ways to form groups or pairs without considering the order.

## Worked example

Consider a committee of 3 persons to be constituted from a group of 2 men and 3 women. The order does not matter, so we need to count combinations. There will be as many committees as there are combinations of 5 different persons taken 3 at a time. Hence, the number of ways to form the committee with no further condition is $^{5}\mathrm{C}_{3} = \frac{5!}{3!2!} = \frac{4\times 5}{2} = 10$. Now suppose the committee must have exactly 1 man and 2 women. Then 1 man can be selected from 2 men in $^{2}\mathrm{C}_{1}$ ways and 2 women can be selected from 3 women in $^{3}\mathrm{C}_{2}$ ways. Therefore, the required number of committees is $^{2}\mathrm{C}_{1} \times ^{3}\mathrm{C}_{2} = \frac{2!}{1!1!} \times \frac{3!}{2!1!} = 6$.

## Key points

*   A combination is a selection of items where the order does not matter.
*   The formula for combinations is $^n\mathrm{C}_r = \frac{n!}{r!(n-r)!}$.
*   $^{n}\mathrm{C}_n = 1$ and $^{n}\mathrm{C}_0 = 1$.
*   $^{n}\mathrm{C}_{n-r} = ^{n}\mathrm{C}_r$.
*   $^{n}\mathrm{C}_{r} + ^{n}\mathrm{C}_{r - 1} = ^{n + 1}\mathrm{C}_{r}$