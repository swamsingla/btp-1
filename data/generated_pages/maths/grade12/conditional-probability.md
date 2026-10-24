---
{
  "concept": "Conditional Probability",
  "slug": "conditional-probability",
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
    "completion_tokens": 1354,
    "prompt_tokens": 7819,
    "total_tokens": 9173,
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
  "generated_at": "2026-10-19T03:13:50",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_009",
      "chapter": "chapter7",
      "section": "13.2.1 Properties of conditional probability"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter7_004",
      "chapter": "chapter7",
      "section": "13.2 Conditional Probability"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter7_001",
      "chapter": "chapter7",
      "section": "13.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 849,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 849 words, under 1050"
    ]
  },
  "terms": [
    "conditional probability",
    "sample space",
    "event",
    "complement",
    "disjoint events",
    "intersection",
    "union",
    "equally likely"
  ]
}
---

# Conditional Probability

Probability measures the chance of events in a random experiment. However, in everyday life, we often have extra information that changes the likelihood of an outcome. Conditional probability is the study of how the probability of an event changes when we know that another event has already occurred. It allows us to update our expectations based on new information, which is a fundamental concept in statistics and decision-making.

## The Definition and Formula

When we calculate the probability of an event, we consider the entire sample space of possible outcomes. But if we are told that a specific event, let us call it $F$, has already happened, we can ignore all outcomes that do not belong to $F$. This reduces our sample space to just the outcomes in $F$. To find the probability of another event, $E$, under this new, smaller sample space, we look at the outcomes that are common to both $E$ and $F$. The conditional probability of $E$ given $F$, denoted as $P(E|F)$, is the ratio of the probability of both $E$ and $F$ occurring together to the probability of $F$ occurring.

The formula for this is given by:
$$ P(E|F) = \frac{P(E \cap F)}{P(F)} $$
This formula is valid provided that $P(F) \neq 0$, meaning the event $F$ must have a non-zero chance of happening.

## Properties of Conditional Probability

Conditional probability follows several important rules that help us manipulate probabilities algebraically. The first property states that the conditional probability of the entire sample space $S$, given any event $F$, is always 1, as long as $P(F) \neq 0$. The same is true of $F$ itself: $P(F|F) = \frac{P(F \cap F)}{P(F)} = 1$. Conditional probabilities also satisfy $0 \le P(E|F) \le 1$.

Note that these rules, and the definition itself, hold even when the elementary outcomes in the sample space are not equally likely.

The second property deals with the union of two events. If $A$ and $B$ are any two events and $F$ is another event with $P(F) \neq 0$, the conditional probability of $A$ or $B$ given $F$ is the sum of their individual conditional probabilities minus the conditional probability of their intersection:
$$ P((A \cup B)|F) = P(A|F) + P(B|F) - P((A \cap B)|F) $$
If $A$ and $B$ are disjoint events, meaning they cannot happen at the same time, then their intersection is empty. In this specific case, the formula simplifies because the probability of their intersection given $F$ is 0. Therefore, for disjoint events, the conditional probability of their union is simply the sum of their individual conditional probabilities.

The third property relates to the complement of an event. If $E$ is an event, then the conditional probability of its complement, $E'$, given $F$, is equal to 1 minus the conditional probability of $E$ given $F$. This is because the event $E$ and its complement $E'$ are disjoint and together they make up the entire sample space $S$.

## Worked Example

Let us apply these rules to a practical scenario. Suppose a fair die is thrown three times. We define two events: $A$ is the event that a 4 appears on the third throw, and $B$ is the event that a 6 appears on the first throw and a 5 appears on the second throw. We want to find the probability of $A$ given that $B$ has already occurred.

First, we note that the total number of possible outcomes when throwing a die three times is $6 \times 6 \times 6 = 216$. The event $B$ consists of outcomes where the first two throws are fixed as 6 and 5, and the third throw can be any of the 6 faces. Thus, $B$ has 6 outcomes: $(6, 5, 1), (6, 5, 2), \dots, (6, 5, 6)$. The probability of $B$ is $P(B) = \frac{6}{216}$.

Next, we find the intersection of $A$ and $B$. This occurs only when the third throw is a 4, which gives us exactly one outcome: $(6, 5, 4)$. Therefore, $P(A \cap B) = \frac{1}{216}$.

Using the definition of conditional probability, we calculate $P(A|B)$ as follows:
$$ P(A|B) = \frac{P(A \cap B)}{P(B)} = \frac{\frac{1}{216}}{\frac{6}{216}} = \frac{1}{6} $$
This result makes intuitive sense: once we know that the first two throws are 6 and 5, the probability that the third throw is a 4 is simply $\frac{1}{6}$, which is the standard probability of rolling a 4 on a fair die.

## Key points

- Conditional probability, $P(E|F)$, measures the probability of event $E$ occurring given that event $F$ has already occurred.
- The formula $P(E|F) = \frac{P(E \cap F)}{P(F)}$ is used to calculate conditional probability, provided $P(F) \neq 0$.
- For any event $F$, $P(S|F) = 1$ and $P(F|F) = 1$.
- The conditional probability of the union of two events is $P((A \cup B)|F) = P(A|F) + P(B|F) - P((A \cap B)|F)$.
- If $A$ and $B$ are disjoint, $P((A \cup B)|F) = P(A|F) + P(B|F)$.
- The conditional probability of the complement of an event is $P(E'|F) = 1 - P(E|F)$.
- The definition of conditional probability applies even when the elementary events in the sample space are not equally likely, as long as $P(F) \neq 0$.