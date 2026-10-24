---
{
  "concept": "Types of Functions",
  "slug": "types-of-functions",
  "grade": 12,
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
    "completion_tokens": 1592,
    "prompt_tokens": 4107,
    "total_tokens": 5699,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    1025,
    1450
  ],
  "generated_at": "2026-10-19T04:06:33",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter1_013",
      "chapter": "chapter1",
      "section": "1.3 Types of Functions"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1"
    ],
    "explanatory_paragraphs_without_a_citation": 13,
    "words": 1008,
    "target_words": [
      1025,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": [
      "arithmetic: '2 = -1 .' -- 2 is 2, the page writes -1",
      "arithmetic: '(-1) = 1 .' -- (-1) is -1, the page writes 1"
    ]
  },
  "terms": [
    "one-one",
    "injective",
    "onto",
    "surjective",
    "bijective",
    "constant function",
    "identity function",
    "domain",
    "co-domain",
    "range",
    "many-one"
  ]
}
---

# Types of Functions

A function maps elements from a domain to a co-domain. Special functions include the identity and constant functions, and arithmetic operations can be performed on functions. We now classify functions based on how they map elements, which is essential for understanding deeper concepts in higher mathematics and computer science.

## One-One (Injective) Functions

A function is called one-one, or injective, if distinct elements in the domain always map to distinct elements in the co-domain. In other words, no two different inputs can produce the same output. If a function fails this condition and two different inputs share the same output, it is called many-one. 

The formal condition for a function $f: X \to Y$ to be one-one is that for every $x_1, x_2 \in X$, $f(x_1) = f(x_2)$ implies $x_1 = x_2$. 

**Everyday context:** Think of assigning unique seat numbers to students in a classroom. If two different students were assigned the exact same seat number, the mapping would be many-one. Since every student must have a unique seat, the mapping is one-one.

**Example:** Let $f: \mathbb{N} \to \mathbb{N}$ be defined by $f(x) = x + 1$. Suppose $f(x_1) = f(x_2)$. This means $x_1 + 1 = x_2 + 1$, which directly implies $x_1 = x_2$. Therefore, $f$ is a one-one function.

## Onto (Surjective) Functions

A function is said to be onto, or surjective, if every single element in the co-domain is mapped to by at least one element in the domain. There should be no leftover elements in the co-domain that are not the image of any domain element. 

The formal definition states that a function $f: X \to Y$ is onto if for every $y \in Y$, there exists an element $x$ in $X$ such that $f(x) = y$. A useful shortcut is that $f\colon \mathrm{X}\to \mathrm{Y}$ is onto if and only if Range of $f = \mathrm{Y}$.

**Everyday context:** Imagine a delivery driver visiting every house on a street. If there is even one house on the street that the driver never visits, the delivery is not onto. 

**Example:** Consider $f: \mathbb{N} \to \mathbb{N}$ given by
$$
f (x) = \begin{cases} 
x + 1, \text{if } x \text{ is odd}, \\ 
x - 1, \text{if } x \text{ is even} 
\end{cases}
$$
To show this is onto, take any odd number $2r + 1$ in the co-domain. It is the image of $2r + 2$ in the domain, since $2r + 2$ is even and $f(2r + 2) = (2r + 2) - 1 = 2r + 1$. Similarly, any even number $2r$ in the co-domain is the image of $2r - 1$ in the domain. Thus, every element of $\mathbb{N}$ has a pre-image, making $f$ onto.

## Bijective Functions

A function is bijective if it satisfies both conditions simultaneously: it is one-one and it is onto. This means the function establishes a perfect pairing between the domain and the co-domain, with no overlaps and no missing elements.

**Everyday context:** A bijective function is like a seating plan in which every student gets exactly one seat and every seat is used by exactly one student. No seat is shared, and no seat is left empty.

**Example:** The function $f: \mathbb{R} \to \mathbb{R}$ given by $f(x) = x + 1$ is bijective. It is one-one, since $x_1 + 1 = x_2 + 1$ gives $x_1 = x_2$. It is onto, since any real $y$ is the image of $y - 1$, because $f(y - 1) = y$.

**Example:** Let $f: \{1,2,3\} \to \{1,2,3\}$. If $f$ is onto, every element in the co-domain (1, 2, and 3) must be mapped to by at least one element in the domain. Since the domain and co-domain have the exact same finite number of elements, the only way to cover all three elements in the co-domain is to map each element in the domain to a unique element in the co-domain. Therefore, an onto function from a set to itself of the same finite size must be one-one, making it bijective.

## Constant and Identity Functions

Before moving to complex classifications, it is helpful to look at two fundamental functions. 

A **constant function** is a function where every input is mapped to the exact same output value, regardless of the input. For example, $f(x) = 5$ for all $x \in \mathbb{R}$ maps every real number to the constant 5.

An **identity function** is a function where every input is mapped to itself. For example, $f(x) = x$ for all $x \in \mathbb{R}$ maps every real number to the exact same real number.

## Worked example

Consider the function $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^2$. We will determine if this function is one-one, onto, or bijective.

First, we test if it is one-one. Take $x_1 = 1$ and $x_2 = -1$. We have $f(1) = 1$ and $f(-1) = 1$. Since $f(1) = f(-1)$ but $1 \neq -1$, the function fails the one-one condition. It is many-one.

Next, we test if it is onto. Consider the element $-2$ in the co-domain $\mathbb{R}$. There is no real number $x$ such that $x^2 = -2$. Therefore, $-2$ is not the image of any element in the domain. Because not every element of the co-domain is covered, the function is not onto.

Since $f$ is neither one-one nor onto, it is not bijective.

## Key points

*   A function is **one-one (injective)** if distinct inputs always yield distinct outputs, formally meaning $f(x_1) = f(x_2)$ implies $x_1 = x_2$.
*   A function is **onto (surjective)** if every element in the co-domain is the image of at least one element in the domain, meaning Range of $f = Y$.
*   A function is **bijective** if and only if it is both one-one and onto.
*   A **constant function** maps every input to a single, fixed output value.
*   An **identity function** maps every input to itself, satisfying $f(x) = x$.
*   An onto function mapping a finite set to itself is always one-one, and therefore bijective.