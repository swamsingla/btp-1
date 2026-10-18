---
{
  "concept": "Permutations",
  "slug": "permutations",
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
    "completion_tokens": 1569,
    "prompt_tokens": 5055,
    "total_tokens": 6624,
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
  "generated_at": "2026-10-18T18:35:57",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter6_008",
      "chapter": "chapter6",
      "section": "6.3 Permutations"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter6_009",
      "chapter": "chapter6",
      "section": "6.3.1 Permutations when all the objects are distinct"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter6_012",
      "chapter": "chapter6",
      "section": "6.3.3 Derivation of the formula for ${}^{\\mathrm{n}}\\mathrm{P}_{\\mathrm{r}}$"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter6_013",
      "chapter": "chapter6",
      "section": "6.3.3 Derivation of the formula for ${}^{\\mathrm{n}}\\mathrm{P}_{\\mathrm{r}}$"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 928,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "arithmetic: '1 * 2 * 3 = 3' -- 1 * 2 * 3 is 6, the page writes 3",
      "arithmetic: '1 * 2 * 3 * 4 = 4' -- 1 * 2 * 3 * 4 is 24, the page writes 4"
    ]
  },
  "terms": [
    "factorial",
    "permutation",
    "n factorial",
    "r factorial",
    "permutation formula",
    "distinct objects",
    "repetition",
    "multiplication principle"
  ]
}
---

# Permutations

Imagine you have a set of your favourite books, and you want to arrange exactly three of them on a small shelf. The order in which you place them matters: placing the thriller at the far left is a completely different arrangement than placing the comedy at the far left. This idea of arranging objects where the order is important is the foundation of permutations. In everyday life, this concept helps us count possibilities in situations like setting up a race starting order, arranging seating for a wedding, or even figuring out how many different passwords can be created from a given set of characters.

## What is a Permutation?

A permutation is an arrangement in a definite order of a number of objects taken some or all at a time. To understand this, consider the word ROSE. The arrangements ROSE, REOS, OSER, and SORE are all different from one another because the order of the letters is important. When we arrange all four letters, we are looking at the permutations of 4 different letters taken all at a time. 

If we want to form 3-letter words using the letters of the word NUMBER, where the repetition of the letters is not allowed, we need to count the arrangements NUM, NMU, MUN, NUB, and so on. Here, we are counting the permutations of 6 different letters taken 3 at a time. The required number of words is $6 \times 5 \times 4 = 120$ by using the multiplication principle.

## Counting with Factorials

The expression $n(n-1)(n-2)\dots(n-r+1)$ is cumbersome, so we use a special notation called factorial notation to simplify it. The notation $n!$ represents the product of the first $n$ natural numbers, i.e., the product $1 \times 2 \times 3 \times \dots \times (n-1) \times n$ is denoted as $n!$. We read this symbol as 'n factorial'. 

For example, $1! = 1$, $2! = 1 \times 2 = 2$, $3! = 1 \times 2 \times 3 = 6$ and $4! = 1 \times 2 \times 3 \times 4 = 24$, and so on.

We also define $0! = 1$. When all $n$ objects are arranged, the answer is $n!$; for instance, the four letters of ROSE can be arranged in $4! = 24$ ways.

## The Formula for Permutations

The number of permutations of $n$ different objects taken $r$ at a time, where $0 < r \leq n$ and the objects do not repeat, is $n(n-1)(n-2)\dots(n-r+1)$, which is denoted by ${}^n\mathrm{P}_r$. 

Multiplying and dividing this expression by $(n-r)(n-r-1)\dots 3 \times 2 \times 1$, the numerator becomes $n!$ and the denominator becomes $(n-r)!$. This gives a much more convenient expression for ${}^{n}\mathrm{P}_{r}$:
$$
{}^n \mathrm{P} _ {r} = \frac {n !}{(n - r) !}, \text{ where } 0 \leq r \leq n
$$
This formula is applicable for $r = 0$ also. When $r = 0$, arranging no object at all is the same as leaving behind all the objects, and there is only one way of doing so. Thus, ${ } ^ { n } \mathrm{P} _ { 0 } = 1 = \frac { n ! } { n ! } = \frac { n ! } { ( n - 0 ) ! }$.

In particular, when $r = n$, $^n\mathrm{P}_n = \frac{n!}{0!} = n!$.

## Permutations with Repetition

Sometimes, the rules of the game allow objects to be repeated. For instance, if we are forming words where repetition is allowed, the counting changes. The number of permutations of $n$ different objects taken $r$ at a time, where repetition is allowed, is $n^r$, because each of the $r$ places can be filled in $n$ ways. 

For example, the number of 3-letter words which can be formed by the letters of the word NUMBER is $^6\mathrm{P}_3=\frac{6!}{3!}=4\times5\times6=120$ when the repetition is not allowed. If the repetition is allowed, the required number of words would be $6^{3}=216$.

## Worked example

Let us apply the formula to a practical situation. Suppose a club has 12 members, and they need to elect a Chairman and a Vice-Chairman. The same person cannot hold both positions. We need to find the number of ways to choose these two officers. 

Here, we have $n = 12$ people and we need to choose $r = 2$ people. Since the positions are different, the order matters. We use the permutation formula ${}^n\mathrm{P}_r = \frac{n!}{(n-r)!}$:

$$
{}^{12}\mathrm{P}_2 = \frac{12!}{(12-2)!} = \frac{12!}{10!}
$$

To simplify this, we expand the $12!$:
$$
\frac{12 \times 11 \times 10 \times 9 \times \dots \times 1}{10 \times 9 \times \dots \times 1}
$$

The $10!$ in the numerator and denominator cancel out, leaving us with:
$$
12 \times 11 = 132
$$

Therefore, there are 132 different ways to choose a Chairman and a Vice-Chairman from a group of 12 persons. Notice that choosing Asha as Chairman and Ravi as Vice-Chairman is a different outcome from choosing Ravi as Chairman and Asha as Vice-Chairman, which is why the order is counted.

## Key points

*   A permutation is an arrangement in a definite order of a number of objects taken some or all at a time.
*   The number of permutations of $n$ different objects taken $r$ at a time, where repetition is not allowed, is given by the formula ${}^n\mathrm{P}_r = \frac{n!}{(n-r)!}$, for $0 \leq r \leq n$.
*   The notation $n!$ (n factorial) represents the product of the first $n$ natural numbers, and $0!$ is defined as $1$.
*   The number of permutations of $n$ different objects taken $r$ at a time, where repetition is allowed, is $n^r$.
*   When $r = n$, the number of permutations is $^n\mathrm{P}_n = \frac{n!}{0!} = n!$.