---
{
  "concept": "Functions",
  "slug": "functions",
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
    "completion_tokens": 749,
    "prompt_tokens": 7125,
    "total_tokens": 7874,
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
  "generated_at": "2026-10-18T18:34:08",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter2_013",
      "chapter": "chapter2",
      "section": "2.4 Functions"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter3_013",
      "chapter": "chapter3",
      "section": "3.3 Trigonometric Functions"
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
    "words": 512,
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
    "function",
    "domain",
    "range",
    "codomain",
    "image",
    "preimage",
    "ordered pair",
    "natural numbers"
  ]
}
---

# Functions

Mathematics is full of patterns, and functions are the most important of these patterns. A function is a special type of relation where each input has exactly one output. It captures the idea of a mathematically precise correspondence between one quantity and another, making it one of the most important concepts in mathematics. You can visualise a function as a rule, which produces new elements out of some given elements.

## Definition and Core Properties

A relation $f$ from a set $A$ to a set $B$ is said to be a function if every element of set $A$ has one and only one image in set $B$. In other words, a function $f$ is a relation from a non-empty set $A$ to a non-empty set $B$ such that the domain of $f$ is $A$ and no two distinct ordered pairs in $f$ have the same first element.

If $f$ is a function from $A$ to $B$ and $(a, b) \in f$, then $f(a) = b$, where $b$ is called the image of $a$ under $f$ and $a$ is called the preimage of $b$ under $f$. The function $f$ from $A$ to $B$ is denoted by $f: A \rightarrow B$.

## Domain and Range

The domain of a function is the set of all possible inputs. The range is the set of all possible outputs. For example, if we consider the relation $R$ defined on the set of natural numbers $\mathbf{N}$ such that $R = \{(x,y): y = 2x, x,y \in \mathbf{N}\}$, the domain is the set of natural numbers, the codomain is the set of natural numbers, and the range is the set of even natural numbers.

## Non-Function Relations

Not all relations are functions. A relation from $A$ to $B$ is not a function if some element of $A$ has no image, or if some element of $A$ is connected to more than one image.

For instance, let $A = \{1, 2, 3\}$ and $B = \{4, 5, 6\}$. The relation $\{(1, 4), (2, 5)\}$ is not a function, because the element $3$ of $A$ has no image. The relation $\{(1, 4), (1, 5), (2, 6), (3, 6)\}$ is not a function either, because the element $1$ has two images, $4$ and $5$. The relation $\{(1, 4), (2, 4), (3, 6)\}$ is a function: every element of $A$ has exactly one image. Note that two different elements, $1$ and $2$, may share the same image $4$. Only the reverse is forbidden, that one element has two images.

## Ways to Describe a Function

A function can be described in several ways: by a formula, by a table of values, by an arrow diagram, or by a graph. A formula is the most common. For example, let $f: \{1, 2, 3, 4\} \rightarrow \mathbf{N}$ be given by $f(x) = x^2$. Then $f(1) = 1$, $f(2) = 4$, $f(3) = 9$ and $f(4) = 16$. As a set of ordered pairs, $f = \{(1, 1), (2, 4), (3, 9), (4, 16)\}$. The domain is $\{1, 2, 3, 4\}$ and the range is $\{1, 4, 9, 16\}$. In an arrow diagram, each of the four elements of the domain has exactly one arrow leaving it.

## Real Functions and Their Domains

A function whose domain and range are both subsets of the real numbers $\mathbf{R}$ is called a real function. When a real function is given only by a formula, its domain is taken to be the set of all real numbers for which the formula makes sense. For example, the function $f(x) = \frac{1}{x}$ cannot be evaluated at $x = 0$, so its domain is $\mathbf{R} - \{0\}$. The function $g(x) = \sqrt{x}$ is a real number only when $x \geq 0$, so its domain is the set of non-negative real numbers, and its range is also the set of non-negative real numbers. The function $h(x) = x^2$ can be evaluated for every real $x$, so its domain is $\mathbf{R}$, while its range is the set of non-negative real numbers, because a square is never negative.

## Worked Example

Let us consider the relation $R$ defined on the set of natural numbers $\mathbf{N}$ such that $R = \{(x,y): y = 2x, x,y \in \mathbf{N}\}$. 

First, we identify the domain, codomain, and range. The domain is the set of natural numbers $\mathbf{N}$, because $x$ can be any natural number. The codomain is also the set of natural numbers $\mathbf{N}$, because $y$ is defined to be a natural number. The range is the set of even natural numbers, because $y$ is always twice $x$.

Next, we check if this relation is a function. For every element $x$ in the domain, there is exactly one corresponding element $y$ in the codomain, because $y = 2x$ gives a unique value for $y$ for each $x$. Therefore, this relation is a function. For example, $f(3) = 6$, so $6$ is the image of $3$ and $3$ is the preimage of $6$. The number $5$ is in the codomain but is not in the range, because $2x = 5$ has no natural number solution.

## Key points

* A function $f$ from a set $A$ to a set $B$ is a relation in which every element of $A$ has one and only one image in $B$.
* If $(a, b) \in f$, we write $f(a) = b$; $b$ is the image of $a$ and $a$ is the preimage of $b$.
* The domain of a function from $A$ to $B$ is the whole set $A$, and the range is the set of images, which is a subset of the codomain $B$.
* A relation is not a function if some element of the domain has no image or has more than one image.
* Two different elements of the domain may have the same image.