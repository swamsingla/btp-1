---
{
  "concept": "Bayes' Theorem",
  "slug": "bayes-theorem",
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
    "completion_tokens": 1708,
    "prompt_tokens": 6823,
    "total_tokens": 8531,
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
  "generated_at": "2026-10-08T06:57:03",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_026",
      "chapter": "chapter7",
      "section": "13.5 Bayes' Theorem"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter7_006",
      "chapter": "chapter7",
      "section": "13.2.1 Properties of conditional probability"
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
    "explanatory_paragraphs_without_a_citation": 6,
    "words": 943,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [],
    "grounding": {
      "cited_sentences": 5,
      "checked": 3,
      "not_judgeable_mostly_maths": 2,
      "cites_a_source_never_given": 0,
      "unsupported": [
        {
          "claim": "However, the real challenge arises when we observe an outcome and need to figure out the probability of the initial condition that caused it .",
          "cites": [
            "S1"
          ],
          "support_probability": 0.1
        },
        {
          "claim": "Since there are 430 girls out of 1000 students, $P(F) = \\frac{430}{1000} = 0.43$ .",
          "cites": [
            "S2"
          ],
          "support_probability": 0.106
        }
      ],
      "unsupported_fraction": 0.667,
      "threshold": 0.5,
      "max_unsupported_fraction": 0.34
    }
  },
  "terms": [
    "bayes' theorem",
    "prior probability",
    "likelihood",
    "total probability",
    "conditional probability",
    "reverse probability"
  ]
}
---

# Bayes' Theorem

Bayes' Theorem is a powerful tool in probability that allows us to update our beliefs about an event after we have observed some new evidence. In everyday life, we often want to know the probability of a cause given an effect, rather than the probability of an effect given a cause. This theorem, published posthumously in 1763, provides a mathematical way to reverse conditional probabilities.

## The Problem of Reverse Probability

In standard conditional probability, we know the initial conditions and want to find the outcome. For instance, we can easily calculate the probability of drawing a white ball if we are told that the ball came from Bag I. The real challenge arises when we observe an outcome and need to work out the probability of the condition that caused it: given that the ball is white, how likely is it that it came from Bag I? This is called reverse probability, and Bayes' Theorem is the tool for it.

## The Formula and Its Components

Suppose $E_1, E_2, \dots, E_n$ are events that cannot happen together, together cover the whole sample space, and each has non-zero probability (such a set is called a partition of the sample space). Let $A$ be any event with $P(A) > 0$ that happens along with one of the $E_i$. Then
$$ P(E_i|A) = \frac{P(E_i)\,P(A|E_i)}{\sum_{k=1}^{n} P(E_k)\,P(A|E_k)} \qquad (i = 1, 2, \dots, n) $$

The parts have names:
- $P(E_i)$ is the prior probability of the cause $E_i$, before any evidence is observed.
- $P(A|E_i)$ is the likelihood: the probability of observing the evidence $A$ if $E_i$ is the cause.
- The denominator is $P(A)$, the total probability of the evidence, found from the theorem of total probability: $P(A) = \sum_{k} P(E_k)P(A|E_k)$.
- $P(E_i|A)$ is the posterior probability: how likely cause $E_i$ is after seeing $A$.

## Why the Formula Works

By the definition of conditional probability, $P(E_i \cap A) = P(E_i)\,P(A|E_i)$ and also $P(E_i \cap A) = P(A)\,P(E_i|A)$. Equating the two and dividing by $P(A)$ gives
$$ P(E_i|A) = \frac{P(E_i)\,P(A|E_i)}{P(A)} $$
Substituting the total probability $P(A) = \sum_k P(E_k)P(A|E_k)$ in the denominator gives the formula above.

## Worked Example: Two Bags and Balls

Bag I contains 2 white and 3 red balls, while Bag II contains 4 white and 5 red balls. One bag is chosen at random and a ball is drawn from it. Find the probability that the ball was drawn from Bag II, given that it is white.

Let $B_1$ be the event that Bag I is selected and $B_2$ the event that Bag II is selected. Since the bag is chosen at random, $P(B_1) = P(B_2) = \frac{1}{2}$. Let $A$ be the event that the ball is white. Then $P(A|B_1) = \frac{2}{5}$ and $P(A|B_2) = \frac{4}{9}$.

The total probability of drawing a white ball is
$$ P(A) = P(B_1)P(A|B_1) + P(B_2)P(A|B_2) = \frac{1}{2} \times \frac{2}{5} + \frac{1}{2} \times \frac{4}{9} = \frac{1}{5} + \frac{2}{9} = \frac{19}{45} $$

By Bayes' Theorem,
$$ P(B_2|A) = \frac{P(B_2)P(A|B_2)}{P(A)} = \frac{\frac{1}{2} \times \frac{4}{9}}{\frac{19}{45}} = \frac{2}{9} \times \frac{45}{19} = \frac{10}{19} $$
So the probability that the white ball came from Bag II is $\frac{10}{19}$. The probability for Bag I is the rest, $\frac{9}{19}$, since the two posteriors add to 1.

## Key points

*   Bayes' Theorem reverses conditional probabilities: it gives the probability of a cause $E_i$ given the observed effect $A$.
*   The formula is $P(E_i|A) = \frac{P(E_i)P(A|E_i)}{\sum_k P(E_k)P(A|E_k)}$, where the $E_i$ form a partition of the sample space.
*   $P(E_i)$ is the prior, $P(A|E_i)$ is the likelihood, and the denominator is the total probability $P(A)$ from the theorem of total probability.
*   The formula follows from writing $P(E_i \cap A)$ in two ways using conditional probability.
*   The posterior probabilities over all the causes add up to 1.
