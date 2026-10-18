---
{
  "concept": "Sets",
  "slug": "sets",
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
    "completion_tokens": 1844,
    "prompt_tokens": 5618,
    "total_tokens": 7462,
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
  "generated_at": "2026-10-18T18:33:20",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter1_003",
      "chapter": "chapter1",
      "section": "1.2 Sets and their Representations"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter1_012",
      "chapter": "chapter1",
      "section": "1.4 Finite and Infinite Sets"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1249,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "set",
    "well-defined collection",
    "element",
    "member",
    "roster form",
    "set-builder form",
    "finite set",
    "infinite set",
    "natural numbers",
    "integers",
    "rational numbers",
    "real numbers",
    "belongs to",
    "does not belong to",
    "natural number",
    "positive integer"
  ]
}
---

# Sets

A set is a well-defined collection of distinct objects. In everyday life, we often speak of collections of objects of a particular kind, such as a pack of cards, a crowd of people, or a cricket team. In mathematics, we come across collections of natural numbers, points, prime numbers, and other specific items. A collection is considered well-defined if we can definitely decide whether a given particular object belongs to the collection or not. For example, we can say that the river Nile does not belong to the collection of rivers of India, while the river Ganga does. However, a collection like the five most renowned mathematicians of the world is not well-defined, because the criterion for determining a mathematician as most renowned may vary from person to person.

## What is a Set?

A set is a well-defined collection of objects. The objects, elements, and members of a set are synonymous terms. Sets are usually denoted by capital letters $A, B, C, X, Y, Z$, etc. The elements of a set are represented by small letters $a, b, c, x, y, z$, etc. If $a$ is an element of a set $A$, we say that "$a$ belongs to $A$". The Greek symbol $\in$ (epsilon) is used to denote the phrase 'belongs to'. Thus, we write $a \in A$. If 'b' is not an element of a set $A$, we write $b \notin A$ and read "b does not belong to A". 

For instance, in the set $V$ of vowels in the English alphabet, $a \in V$ but $b \notin V$. In the set $P$ of prime factors of 30, $3 \in P$ but $15 \notin P$. There are special sets used particularly in mathematics, such as $N$ for the set of all natural numbers, $Z$ for the set of all integers, $Q$ for the set of all rational numbers, and $R$ for the set of real numbers. We also use $\mathbf{Z}^{+}$ for the set of positive integers, $\mathbf{Q}^{+}$ for the set of positive rational numbers, and $\mathbf{R}^{+}$ for the set of positive real numbers.

## Roster Form

One of the two methods of representing a set is roster form, also known as tabular form. In roster form, all the elements of a set are listed, separated by commas, and enclosed within braces { }. For example, the set of all even positive integers less than 7 is described in roster form as $\{2, 4, 6\}$. Another example is the set of all natural numbers which divide 42, which is $\{1, 2, 3, 6, 7, 14, 21, 42\}$. 

In roster form, the order in which the elements are listed is immaterial. Thus, the set of all natural numbers which divide 42 can also be represented as $\{1, 3, 7, 21, 2, 6, 14, 42\}$. When writing a set in roster form, an element is not generally repeated, meaning all elements are taken as distinct. For example, the set of letters forming the word ‘SCHOOL’ is $\{S, C, H, O, L\}$ or $\{H, O, L, C, S\}$. 

For infinite sets, we represent them in roster form by writing a few elements followed by three dots to indicate the structure. For example, $\{1, 2, 3, \ldots\}$ represents the set of natural numbers, $\{1, 3, 5, 7, \ldots\}$ represents the set of odd natural numbers, and $\{\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots\}$ represents the set of integers. However, not all infinite sets can be described in roster form; for example, the set of real numbers cannot be described in this form because the elements do not follow a particular pattern.

## Set-Builder Form

The second method of representing a set is set-builder form. In set-builder form, all the elements of a set possess a single common property which is not possessed by any element outside the set. For example, in the set $\{a, e, i, o, u\}$, all elements possess the common property of being a vowel in the English alphabet, and no other letter possesses this property. Denoting this set by $V$, we write $V = \{x : x \text{ is a vowel in English alphabet}\}$. 

We describe the element of the set using a symbol $x$ (or any other symbol like $y, z$) followed by a colon ":". After the colon, we write the characteristic property possessed by the elements of the set and enclose the whole description within braces. The description is read as "the set of all $x$ such that $x$ is a vowel of the English alphabet". For example, the set $A = \{x : x \text{ is a natural number and } 3 < x < 10\}$ is read as "the set of all $x$ such that $x$ is a natural number and $x$ lies between 3 and 10".

## Finite and Infinite Sets

A set is finite if it is empty or consists of a definite number of elements; otherwise, it is called infinite. The number of elements of a set $S$ is denoted by $n(S)$. If $n(S)$ is a natural number, then $S$ is a non-empty finite set. For example, let $A = \{1, 2, 3, 4, 5\}$, $B = \{a, b, c, d, e, g\}$, and $C = \{\text{men living presently in different parts of the world}\}$. We observe that $A$ contains 5 elements and $B$ contains 6 elements. Set $C$ is finite but we do not know the exact number of elements.

Consider the set of natural numbers. The number of elements of this set is not finite since there are an infinite number of natural numbers. We say that the set of natural numbers is an infinite set. The sets $A$, $B$, and $C$ are finite sets, and $n(A) = 5$, $n(B) = 6$, and $n(C)$ is some finite number. 

Some examples of finite and infinite sets include:
(i) Let $W$ be the set of the days of the week. Then $W$ is finite.
(ii) Let $S$ be the set of solutions of the equation $x^2 - 16 = 0$. Then $S$ is finite.
(iii) Let $G$ be the set of points on a line. Then $G$ is infinite.

## Worked Example

Consider the equation $x^2 + x - 2 = 0$. To find the solution set in roster form, we first factor the equation:
$$
(x - 1)(x + 2) = 0
$$
This gives $x = 1$ or $x = -2$. Therefore, the solution set of the given equation in roster form is $\{1, -2\}$.

## Key points

* A set is a well-defined collection of objects.
* Objects, elements, and members of a set are synonymous terms.
* Sets are usually denoted by capital letters, and elements by small letters.
* The symbol $\in$ denotes that an element belongs to a set, and $\notin$ denotes that it does not.
* A set can be represented in roster form by listing its elements within braces { }.
* A set can be represented in set-builder form by describing a common property of its elements.
* A set is finite if it has a definite number of elements, otherwise it is infinite.