---
{
  "concept": "Types of Relations",
  "slug": "types-of-relations",
  "grade": 12,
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
    "completion_tokens": 2574,
    "prompt_tokens": 5946,
    "total_tokens": 8520,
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
  "generated_at": "2026-10-19T04:07:00",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter1_004",
      "chapter": "chapter1",
      "section": "1.2 Types of Relations"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter1_001",
      "chapter": "chapter1",
      "section": "1.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1311,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "empty relation",
    "universal relation",
    "trivial relations",
    "reflexive",
    "symmetric",
    "transitive",
    "equivalence relation",
    "congruence",
    "equivalence class"
  ]
}
---

# Types of Relations

In mathematics, a relation in a set $A$ is a subset of $\mathrm{A} \times \mathrm{A}$. Since a relation is just a subset, the empty set $\phi$ and $\mathrm{A} \times \mathrm{A}$ are two extreme relations. For illustration, consider a relation $R$ in the set $\mathrm{A} = \{1, 2, 3, 4\}$ given by $\mathrm{R} = \{(a, b): a - b = 10\}$. This is the empty set, as no pair $(a, b)$ satisfies the condition $a - b = 10$. Similarly, $\mathrm{R}' = \{(a, b): |a - b| \geq 0\}$ is the whole set $\mathrm{A} \times \mathrm{A}$, as all pairs $(a, b)$ in $\mathrm{A} \times \mathrm{A}$ satisfy $|a - b| \geq 0$. These two extreme examples lead us to the following definitions.

## Extreme Relations

Definition 1: A relation $R$ in a set $A$ is called an empty relation, if no element of $A$ is related to any element of $A$, i.e., $\mathrm{R} = \phi \subset \mathrm{A} \times \mathrm{A}$. 

Definition 2: A relation $R$ in a set $A$ is called a universal relation, if each element of $A$ is related to every element of $A$, i.e., $\mathrm{R} = \mathrm{A} \times \mathrm{A}$.

Both the empty relation and the universal relation are sometimes called trivial relations.

Example 1: Let $A$ be the set of all students of a boys school. Show that the relation $R$ in $A$ given by $\mathrm{R} = \{(a, b) : a \text{ is sister of } b\}$ is the empty relation and $\mathrm{R}' = \{(a, b) : \text{the difference between heights of } a \text{ and } b \text{ is less than 3 meters}\}$ is the universal relation.

Solution: Since the school is a boys school, no student of the school can be sister of any student of the school. Hence, $R = \phi$, showing that $R$ is the empty relation. It is also obvious that the difference between heights of any two students of the school has to be less than 3 meters. This shows that $R' = A \times A$ is the universal relation.

## Reflexive, Symmetric, and Transitive Relations

One of the most important relations, which plays a significant role in mathematics, is an equivalence relation. To study equivalence relations, we first consider three types of relations: reflexive, symmetric, and transitive.

Definition 3: A relation $R$ in a set $A$ is called
(i) reflexive, if $(a,a)\in \mathrm{R}$, for every $a\in \mathrm{A}$.
(ii) symmetric, if $(a_1, a_2) \in \mathbb{R}$ implies that $(a_2, a_1) \in \mathbb{R}$, for all $a_1, a_2 \in \mathrm{A}$.
(iii) transitive, if $(a_{1}, a_{2}) \in \mathrm{R}$ and $(a_{2}, a_{3}) \in \mathrm{R}$ implies that $(a_{1}, a_{3}) \in \mathrm{R}$ , for all $a_{1}, a_{2}, a_{3} \in A$.

Definition 4: A relation $R$ in a set $A$ is said to be an equivalence relation if $R$ is reflexive, symmetric, and transitive.

Example 2: Let $\mathrm{T}$ be the set of all triangles in a plane with $\mathrm{R}$ a relation in $\mathrm{T}$ given by $\mathrm{R} = \{(T_1, T_2) : T_1 \text{ is congruent to } T_2\}$. Show that $\mathrm{R}$ is an equivalence relation.

Solution: $R$ is reflexive, since every triangle is congruent to itself. Further, $(T_{1}, T_{2}) \in \mathrm{R} \Rightarrow T_{1}$ is congruent to $T_{2} \Rightarrow T_{2}$ is congruent to $T_{1} \Rightarrow (T_{2}, T_{1}) \in \mathrm{R}$. Hence, $R$ is symmetric. Moreover, $(T_{1}, T_{2}), (T_{2}, T_{3}) \in \mathrm{R} \Rightarrow T_{1}$ is congruent to $T_{2}$ and $T_{2}$ is congruent to $T_{3} \Rightarrow T_{1}$ is congruent to $T_{3} \Rightarrow (T_{1}, T_{3}) \in \mathrm{R}$. Therefore, $R$ is an equivalence relation.

## Relations That Are Not Equivalence Relations

Example 3: Let $L$ be the set of all lines in a plane and $R$ be the relation in $L$ defined as $R = \{(L_{1}, L_{2}) : L_{1} \text{ is perpendicular to } L_{2}\}$ . Show that $R$ is symmetric but neither reflexive nor transitive.

Solution: $R$ is not reflexive, as a line $L_{1}$ cannot be perpendicular to itself, i.e., $(\mathrm{L}_{1}, \mathrm{L}_{1}) \notin \mathrm{R}$. $R$ is symmetric as $(L_{1}, L_{2}) \in \mathrm{R}$ implies $L_{1}$ is perpendicular to $L_{2}$, which implies $L_{2}$ is perpendicular to $L_{1}$, which implies $(L_{2}, L_{1}) \in \mathrm{R}$.

$R$ is not transitive. Indeed, if $L_{1}$ is perpendicular to $L_{2}$ and $L_{2}$ is perpendicular to $L_{3}$, then $L_{3}$ is parallel to $L_{1}$. In fact, $L_{1}$ is parallel to $L_{3}$, i.e., $(L_{1}, L_{2}) \in R$, $(L_{2}, L_{3}) \in R$ but $(L_{1}, L_{3}) \notin R$.

Example 4: Show that the relation $R$ in the set $\{1,2,3\}$ given by $R = \{(1,1),(2,2),(3,3),(1,2),(2,3)\}$ is reflexive but neither symmetric nor transitive.

Solution: $R$ is reflexive, since $(1, 1)$, $(2, 2)$ and $(3, 3)$ lie in $R$. Also, $R$ is not symmetric, as $(1, 2) \in \mathrm{R}$ but $(2, 1) \notin \mathrm{R}$. Similarly, $R$ is not transitive, as $(1, 2) \in \mathrm{R}$ and $(2, 3) \in \mathrm{R}$ but $(1, 3) \notin \mathrm{R}$.

## Worked Example

Example 5: Show that the relation $\mathbf{R}$ in the set $\mathbf{Z}$ of integers given by $\mathrm{R} = \{(a, b): 2 \text{ divides } a - b\}$ is an equivalence relation.

Solution: $R$ is reflexive, as 2 divides $(a - a)$ for all $a \in Z$. Further, if $(a, b) \in R$, then 2 divides $a - b$. Therefore, 2 divides $b - a$. Hence, $(b, a) \in R$, which shows that $R$ is symmetric. Similarly, if $(a, b) \in R$ and $(b, c) \in R$, then $a - b$ and $b - c$ are divisible by 2. Now, $a - c = (a - b) + (b - c)$ is even, because the sum of two even numbers is even. So, $(a - c)$ is divisible by 2. This shows that $R$ is transitive. Thus, $R$ is an equivalence relation in $Z$.

In Example 5, note that all even integers are related to zero, as $(0, \pm 2)$, $(0, \pm 4)$ etc., lie in $R$ and no odd integer is related to 0, as $(0, \pm 1)$, $(0, \pm 3)$ etc., do not lie in $R$. Similarly, all odd integers are related to one and no even integer is related to one. Therefore, the set $E$ of all even integers and the set $O$ of all odd integers are subsets of $Z$ satisfying the following conditions:

(i) All elements of $E$ are related to each other and all elements of $O$ are related to each other.
(ii) No element of $E$ is related to any element of $O$ and vice-versa.
(iii) $E$ and $O$ are disjoint and $\mathbf{Z} = \mathrm{E} \cup \mathrm{O}$.

The subset $E$ is called the equivalence class containing zero and is denoted by $[0]$. Similarly, $O$ is the equivalence class containing 1 and is denoted by $[1]$. Note that $[0] \neq [1]$, $[0] = [2r]$ and $[1] = [2r + 1]$, $r \in \mathbf{Z}$.

## Key points

* A relation $R$ in a set $A$ is called an empty relation if $R = \phi \subset \mathrm{A} \times \mathrm{A}$.
* A relation $R$ in a set $A$ is called a universal relation if $R = \mathrm{A} \times \mathrm{A}$.
* A relation $R$ in a set $A$ is called reflexive if $(a,a)\in \mathrm{R}$ for every $a\in \mathrm{A}$.
* A relation $R$ in a set $A$ is called symmetric if $(a_1, a_2) \in \mathbb{R}$ implies that $(a_2, a_1) \in \mathbb{R}$ for all $a_1, a_2 \in \mathrm{A}$.
* A relation $R$ in a set $A$ is called transitive if $(a_{1}, a_{2}) \in \mathrm{R}$ and $(a_{2}, a_{3}) \in \mathrm{R}$ implies that $(a_{1}, a_{3}) \in \mathrm{R}$ for all $a_{1}, a_{2}, a_{3} \in A$.
* A relation $R$ in a set $A$ is said to be an equivalence relation if $R$ is reflexive, symmetric, and transitive.