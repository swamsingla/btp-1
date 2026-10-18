---
{
  "concept": "Axiomatic Approach to Probability",
  "slug": "axiomatic-probability",
  "grade": 11,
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
    "completion_tokens": 1188,
    "prompt_tokens": 8212,
    "total_tokens": 9400,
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
  "generated_at": "2026-10-18T20:19:10",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter14_019",
      "chapter": "chapter14",
      "section": "14.2 Axiomatic Approach to Probability"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1"
    ],
    "explanatory_paragraphs_without_a_citation": 10,
    "words": 824,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 5,
    "ok": false,
    "structural_problems": [
      "sections: no 'key points' section"
    ]
  },
  "terms": [
    "sample space",
    "event",
    "mutually exclusive",
    "kolmogorov axioms",
    "probability function",
    "empty set",
    "elementary event",
    "complement",
    "union",
    "intersection"
  ]
}
---

# Axiomatic Approach to Probability

You already know how to list outcomes and identify events when you flip a coin or roll a die. But how do we assign actual numbers to those chances in a way that is consistent and logical? The axiomatic approach to probability gives us a set of rules to do exactly that. It moves beyond simple counting to provide a rigorous mathematical framework for quantifying the chances of occurrence or non occurrence of events.

## The Kolmogorov Axioms

In this approach, we treat probability as a real-valued function defined on the sample space $S$. This function must satisfy three fundamental rules, known as Kolmogorov's axioms. First, the probability of any event $E$ must be greater than or equal to zero. Second, the probability of the entire sample space $S$ must be exactly one. Third, if two events are mutually exclusive, the probability of their union is the sum of their individual probabilities. From this third axiom, it logically follows that the probability of the empty set, representing an impossible event, is zero.

An important consequence of these axioms is that the probabilities assigned to individual outcomes must also follow strict rules. Each individual outcome $\omega_i$ in the sample space must have a probability between zero and one, inclusive. Furthermore, the sum of the probabilities of all individual outcomes in the sample space must equal exactly one.

## Calculating the Probability of an Event

Once we have valid probabilities for the individual outcomes, we can find the probability of any event $A$ by simply adding up the probabilities of the outcomes that make up that event. This is written as the sum of $P(\omega_i)$ for all $\omega_i$ in $A$.

For example, consider a sample space $S = \{\text{BBB}, \text{BBG}, \text{BGB}, \text{GBB}, \text{BGG}, \text{GBG}, \text{GGB}, \text{GGG}\}$ where $B$ represents a defective pen and $G$ represents a good pen. If we assign a probability of $\frac{1}{8}$ to each outcome, we can easily calculate the probability of specific events. The event $A$ of having exactly one defective pen consists of the outcomes $\{\text{BGG}, \text{GBG}, \text{GGB}\}$. The probability of $A$ is the sum of the probabilities of these three outcomes, which equals $\frac{3}{8}$.

## Probability of Equally Likely Outcomes

When all outcomes in a sample space are equally likely, we can use a simple ratio to find the probability of an event. If the total number of outcomes in the sample space is $n$, and the number of outcomes favorable to the event $E$ is $m$, then the probability of $E$ is simply $\frac{m}{n}$.

For instance, if we toss a coin twice, the sample space is $S = \{HH, HT, TH, TT\}$. If all outcomes are equally likely, the probability of any single outcome is $\frac{1}{4}$. If we want to find the probability that both tosses yield the same result, the event is $E = \{HH, TT\}$. The probability of $E$ is $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$.

## The Probability of A or B

When calculating the probability of the union of two events, $A$ or $B$, we must be careful not to double-count the outcomes that belong to both events. If we simply add $P(A)$ and $P(B)$, any outcomes in the intersection $A \cap B$ are counted twice. To correct for this, we subtract the probability of the intersection.

This gives us the general formula: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. This formula holds true for any two events associated with a random experiment.

## The Probability of Not A

The event that $A$ does not occur is called the complement of $A$, denoted as $A'$. Since $A$ and $A'$ are mutually exclusive and together they cover the entire sample space, the sum of their probabilities must equal the probability of the sample space, which is one.

Therefore, the probability of $A'$ is $1 - P(A)$. This is a very useful rule for finding the probability of an event by calculating the probability of its opposite.

## Worked example

Consider the experiment of drawing one card from a well shuffled deck of 52 cards. We assume that each outcome is equally likely. Let $A$ be the event that the card drawn is a diamond. There are 13 diamonds in the deck, so the number of favorable outcomes is 13. The total number of possible outcomes is 52. Using the formula for equally likely outcomes, the probability of $A$ is $\frac{13}{52}$, which simplifies to $\frac{1}{4}$.

Now, let $B$ be the event that the card drawn is an ace. There are 4 aces in the deck. The probability of $B$ is $\frac{4}{52}$, which simplifies to $\frac{1}{13}$. We want to find the probability of the event $B'$, which is that the card drawn is not an ace. Using the complement rule, $P(B') = 1 - P(B) = 1 - \frac{1}{13} = \frac{12}{13}$.

Finally, let us find the probability that the card is a diamond or an ace, that is $P(A \cup B)$. Only one card, the ace of diamonds, is both a diamond and an ace, so $P(A \cap B) = \frac{1}{52}$. Then

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}.$$

Had we simply added $\frac{13}{52}$ and $\frac{4}{52}$, the ace of diamonds would have been counted twice.

## Key points

* Probability is a real-valued function on the sample space $S$ with $P(E) \geq 0$ and $P(S) = 1$, and for mutually exclusive events $P(A \cup B) = P(A) + P(B)$.
* The probability of the empty set (an impossible event) is $0$, and the probabilities of all individual outcomes add up to $1$.
* For equally likely outcomes, $P(E) = \frac{m}{n}$, where $m$ is the number of favourable outcomes and $n$ the total number of outcomes.
* For any two events, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
* The probability that $A$ does not occur is $P(A') = 1 - P(A)$.