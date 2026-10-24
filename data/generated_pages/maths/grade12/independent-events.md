---
{
  "concept": "Independent Events",
  "slug": "independent-events",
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
    "completion_tokens": 951,
    "prompt_tokens": 7261,
    "total_tokens": 8212,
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
  "generated_at": "2026-10-19T03:34:23",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter7_018",
      "chapter": "chapter7",
      "section": "13.4 Independent Events"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter7_015",
      "chapter": "chapter7",
      "section": "13.3 Multiplication Theorem on Probability"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 761,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 761 words, under 1050"
    ]
  },
  "terms": [
    "independent events",
    "mutually exclusive",
    "conditional probability",
    "intersection",
    "sample space"
  ]
}
---

# Independent Events

In probability, we often encounter situations where one event does not influence the outcome of another. For example, when you toss a coin and then roll a die, the result of the coin toss does not change the probability of rolling a six. Understanding this concept is crucial because it allows us to simplify complex probability calculations. If two events are independent, we can use a straightforward multiplication rule to find the probability of both occurring. This rule is distinct from the concept of mutually exclusive events, which are events that cannot happen at the same time. Recognizing the difference between these two concepts is a fundamental skill in probability theory.

## The Definition of Independence

Two events are independent if the occurrence of one does not affect the probability of the occurrence of the other. This means that the conditional probability of an event given that another has occurred is exactly the same as the original probability of that event. Formally, two events E and F are said to be independent if the conditional probability of F given E is equal to the unconditional probability of F, provided that the probability of E is not zero:
$$P(F|E) = P(F)$$

Similarly, the conditional probability of E given F must equal the unconditional probability of E, provided that the probability of F is not zero: $P(E|F) = P(E)$. This mutual lack of influence is the core definition of independence. It is important to note that both conditions must hold true. If either conditional probability changes, the events are dependent, meaning one event's outcome affects the other.

## The Multiplication Rule

A powerful consequence of independence is a simplified multiplication rule. Normally, to find the probability of two events both happening, we must use conditional probability. However, if the events are independent, the conditional probability is simply the original probability. This leads to a much simpler formula for the intersection of two independent events.

If E and F are independent, the probability of both E and F occurring is the product of their individual probabilities. This is expressed as the probability of the intersection of E and F being equal to the probability of E multiplied by the probability of F. This rule applies to any two independent events, regardless of whether they share outcomes. It is a direct result of the definition of independence and the general multiplication theorem $P(E \cap F) = P(E)\,P(F|E)$:
$$P(E \cap F) = P(E) \cdot P(F)$$
Independence also carries over to complements. If E and F are independent, then $P(E \cap F') = P(E) - P(E \cap F) = P(E) - P(E)P(F) = P(E)\,(1 - P(F)) = P(E)\,P(F')$, so E and F' are independent as well.

## Distinguishing from Mutually Exclusive

A common point of confusion for students is the difference between independent events and mutually exclusive events. These two concepts are fundamentally different, and for events with non-zero probabilities they cannot both hold at once. Mutually exclusive events are events that cannot occur at the same time because they have no outcomes in common.

In contrast, independent events can have outcomes in common, and the occurrence of one does not prevent the other from occurring. The key distinction is that mutual exclusivity is defined by the events themselves, meaning their sets have no intersection, whereas independence is defined by the probabilities of those events. If two events are mutually exclusive and both have non-zero probabilities, they cannot be independent, because the occurrence of one makes the probability of the other zero.

## Worked Example

Consider the experiment of rolling a standard six-sided die. Let event E be the outcome being a multiple of 3, and let event F be the outcome being an even number. The sample space is {1, 2, 3, 4, 5, 6}. Event E is {3, 6} and event F is {2, 4, 6}. The intersection of E and F, which is the event of rolling a 6, is {6}.

The probability of E is 2/6, which simplifies to 1/3. The probability of F is 3/6, which simplifies to 1/2. The probability of the intersection of E and F is 1/6. To check for independence, we multiply the individual probabilities: 1/3 multiplied by 1/2 equals 1/6. Since the probability of the intersection equals the product of the individual probabilities, the events are independent.

## Key points

*   Two events are independent if the occurrence of one does not change the probability of the other.
*   The multiplication rule for independent events is $P(E \cap F) = P(E) \cdot P(F)$.
*   Mutually exclusive events cannot happen at the same time and are not independent.
*   Independent events may share common outcomes, whereas mutually exclusive events never do.
*   If E and F are independent, then E and F' are also independent.