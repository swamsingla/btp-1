---
{
  "concept": "Theorem of Total Probability",
  "slug": "total-probability-theorem",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Probability",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1505,
    "prompt_tokens": 8267,
    "total_tokens": 9772,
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
  "generated_at": "2026-10-19T04:06:10",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_030",
      "chapter": "chapter7",
      "section": "13.5.2 Theorem of total probability"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 5,
    "words": 848,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 848 words, under 1050"
    ]
  },
  "terms": [
    "theorem of total probability",
    "partition",
    "sample space",
    "mutually exclusive",
    "exhaustive",
    "conditional probability",
    "multiplication rule"
  ]
}
---

# Theorem of Total Probability

The probability of two events happening together is calculated using the multiplication rule. But what if an event can happen in several different ways, and you want to find the total probability? The Theorem of Total Probability gives you a systematic way to do exactly this. It is a powerful tool that allows you to break down a complex probability into a sum of simpler, conditional probabilities.

## The Rule

Imagine you have a sample space $S$, which is the set of all possible outcomes of an experiment. Now, suppose you divide this sample space into $n$ smaller events, $E_1, E_2, \dots, E_n$. These smaller events must form a partition. This means that every outcome in the sample space belongs to exactly one of these events, and none of the events overlap. In mathematical terms, the sample space $S$ is the union of all these events, and the intersection of any two different events is the empty set: $\mathrm{S} = \mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}$ and $\mathrm{E} _ {i} \cap \mathrm{E} _ {j} = \phi , i \neq j$.

Let $A$ be any other event associated with $S$. The theorem states that the probability of $A$ is the sum of the probabilities of $A$ happening within each partition, weighted by the probability of that partition occurring. The formula is:

$$
\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}
$$

This can also be written out as $\mathrm{P(A)} = \mathrm {P(E_ {1}) P(A| E _ {1}) + P(E_ {2}) P(A| E_ {2}) + ...+ P(E_ {n}) P(A| E_ {n})}$.

## How It Works

To see why this makes sense, consider the event $A$. Since $A$ is part of the sample space $S$, we can write $A$ as $A \cap S$. Because the events $E_1, E_2, \dots, E_n$ partition the sample space, we can substitute $S$ with their union:

$$
\mathrm{A} = \mathrm{A} \cap (\mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}) = (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n})
$$

Because the events $E_i$ are disjoint, the subsets $A \cap E_i$ and $A \cap E_j$ are also disjoint for $i \neq j$. This means we can find the total probability of $A$ by adding up the probabilities of these smaller intersections:

$$
\mathrm{P(A)} = \mathrm{P} \left[ (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n}) \right] = \sum_ {j = 1} ^ {n} \mathrm {P(A \cap E_ {j})}
$$

Finally, using the multiplication rule of probability, we know that $\mathrm{P} (\mathrm{A} \cap \mathrm{E} _ {i}) = \mathrm{P} (\mathrm{E} _ {i}) \mathrm{P} (\mathrm{A} | \mathrm{E} _ {i})$, provided that $\mathrm{P} (\mathrm{E} _ {i}) \neq 0$. Substituting this back into our sum gives us the final formula for the Theorem of Total Probability.

## Worked example

Consider a scenario where a person has undertaken a construction job. The probability that there will be a strike is $0.65$. If there is no strike, the probability that the construction job will be completed on time is $0.80$. However, if there is a strike, the probability that the job will be completed on time drops to $0.32$.

Let $A$ be the event that the construction job will be completed on time, and let $B$ be the event that there will be a strike. We want to find $\mathrm{P(A)}$.

First, we need the probability of the complement of $B$, which is the probability of no strike:
$$
\mathrm {P(no strike) = P(B^{\prime}) = 1 - P(B) = 1-0.65 = 0.35}
$$

Since $B$ and $B^{\prime}$ form a partition of the sample space, we can apply the Theorem of Total Probability:
$$
\begin{array}{r l} \mathrm{P(A)} & = \mathrm{P(B)} \mathrm {P(A|B) + P(B^ {\prime}) P(A| B ^ {\prime})} \\ & = 0. 6 5 \times 0. 3 2 + 0. 3 5 \times 0. 8 \\ & = 0. 2 0 8 + 0. 2 8 = 0. 4 8 8 \end{array}
$$

Thus, the probability that the construction job will be completed in time is $0.488$.

## Key points

- The Theorem of Total Probability applies only when the events $E_1, E_2, \dots, E_n$ form a partition of the sample space, meaning they are mutually exclusive and exhaustive.
- The formula is $\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}$.
- Each event $E_j$ must have a non-zero probability of occurrence for the formula to be valid.
- The theorem is often used as a stepping stone to derive Bayes' theorem, which allows you to update the probability of a hypothesis as more evidence becomes available.
- In practical problems, identifying the correct partition is the most crucial step before applying the formula.