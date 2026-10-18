---
{
  "concept": "Relations",
  "slug": "relations",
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
    "completion_tokens": 1240,
    "prompt_tokens": 4670,
    "total_tokens": 5910,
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
  "generated_at": "2026-10-18T18:34:01",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter2_010",
      "chapter": "chapter2",
      "section": "2.3 Relations"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter8_016",
      "chapter": "chapter8",
      "section": "8.5 Relationship Between A.M. and G.M."
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter2_001",
      "chapter": "chapter2",
      "section": "2.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 819,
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
    "relation",
    "cartesian product",
    "subset",
    "ordered pair",
    "domain",
    "range",
    "codomain",
    "image",
    "roster method",
    "set-builder method",
    "arrow diagram"
  ]
}
---

# Relations

In mathematics, we often look for patterns and recognisable links between quantities that change. Just as we see everyday relationships like teacher and student, or brother and sister, we also find mathematical relationships between numbers and sets. A relation is one of the most fundamental ways to describe such a link. It is essentially a rule that pairs elements from one set with elements from another set. Understanding relations is crucial because they form the foundation for many other mathematical ideas, including the concept of a function.

## What is a Relation?

To understand a relation, we first need the Cartesian product of two sets. If we take two non-empty sets, let us call them A and B, their Cartesian product, written as $\mathrm{A} \times \mathrm{B}$, is the set of all possible ordered pairs $(x, y)$ where $x$ is an element of A and $y$ is an element of B. 

A relation is simply a specific subset of this Cartesian product. We create a relation by selecting certain ordered pairs from $\mathrm{A} \times \mathrm{B}$ based on a specific rule or relationship. For example, if we have a set $\mathrm{P} = \{a,b,c\}$ and a set $\mathrm{Q} = \{\text{Ali}, \text{Bhanu}, \text{Binoy}, \text{Chandra}, \text{Divya}\}$, the Cartesian product $\mathrm{P} \times \mathrm{Q}$ contains 15 ordered pairs. We can define a relation $\mathrm{R}$ by stating that the first element $x$ is the first letter of the name $y$. This gives us the subset $\mathrm{R} = \{(a, \text{Ali}), (b, \text{Bhanu}), (b, \text{Binoy}), (c, \text{Chandra})\}$.

Formally, a relation R from a non-empty set A to a non-empty set B is a subset of the Cartesian product $\mathrm{A} \times \mathrm{B}$. This subset is derived by describing a relationship between the first element and the second element of the ordered pairs in $\mathrm{A} \times \mathrm{B}$. The second element is called the image of the first element.

## Representing a Relation

A relation can be written in two main ways. The first is the Roster method, where you simply list all the ordered pairs in the set, separated by commas. The second is the Set-builder method, where you describe the rule that generates the ordered pairs using mathematical notation.

Another way to look at a relation is visually. An arrow diagram is a visual representation of a relation. In this diagram, you draw two circles representing the sets A and B, and then draw arrows from the elements in A to the elements in B according to the relation.

## Domain, Range, and Codomain

When we look at a relation, we often want to know which elements are actually involved. The set of all first elements of the ordered pairs in a relation R from a set A to a set B is called the domain of the relation R.

Similarly, the set of all second elements in a relation R from a set A to a set B is called the range of the relation R. It is important to note that the range is always a subset of the codomain. The whole set B is called the codomain of the relation R. The codomain is the set of all possible second elements, while the range is the set of all actual second elements that are paired with the first elements.

## Number of Relations

Because a relation is just a subset of the Cartesian product, we can actually count how many possible relations exist between two sets. The total number of relations that can be defined from a set A to a set B is equal to the number of possible subsets of $\mathrm{A} \times \mathrm{B}$. If the number of elements in set A is $p$ and the number of elements in set B is $q$, then the number of elements in the Cartesian product $\mathrm{A} \times \mathrm{B}$ is $pq$. Since a set with $n$ elements has $2^n$ subsets, the total number of relations from A to B is $2^{pq}$.

## Worked Example

Let us look at a simple relation from a set A to itself. Let $\mathrm{A} = \{1,2,3,4,5,6\}$. We define a relation $\mathrm{R}$ from $\mathrm{A}$ to $\mathrm{A}$ by the rule $R = \{(x,y):y = x + 1\}$. 

First, we find the actual ordered pairs. By the definition of the relation, $R = \{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\}$. 

Now, let us find the domain, codomain, and range of this relation. Looking at the ordered pairs, the domain is the set of all first elements, which is $\{1, 2, 3, 4, 5\}$. The codomain is the entire set A, which is $\{1, 2, 3, 4, 5, 6\}$. The range is the set of all second elements, which is $\{2, 3, 4, 5, 6\}$. Notice that the range is a subset of the codomain, but it is not the whole codomain, because $1$ is in $\mathrm{A}$ and is not the second element of any pair.

## Key points

* A relation $\mathrm{R}$ from a non-empty set $\mathrm{A}$ to a non-empty set $\mathrm{B}$ is a subset of the Cartesian product $\mathrm{A} \times \mathrm{B}$.
* A relation can be written in roster form, in set-builder form, or shown with an arrow diagram.
* The domain is the set of all first elements of the ordered pairs, and the range is the set of all second elements.
* The whole set $\mathrm{B}$ is the codomain, and the range is always a subset of the codomain.
* If $n(\mathrm{A}) = p$ and $n(\mathrm{B}) = q$, the number of relations from $\mathrm{A}$ to $\mathrm{B}$ is $2^{pq}$.