---
{
  "concept": "Sample Space and Events",
  "slug": "sample-space-events",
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
    "completion_tokens": 1753,
    "prompt_tokens": 6424,
    "total_tokens": 8177,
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
  "generated_at": "2026-10-18T20:21:25",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter14_001",
      "chapter": "chapter14",
      "section": "14.1 Event"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1077,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "repetition: 'Key points' has 9 bullets, asked for 3-5"
    ]
  },
  "terms": [
    "sample space",
    "outcome",
    "sample point",
    "event",
    "impossible event",
    "sure event",
    "simple event",
    "compound event",
    "complementary event",
    "mutually exclusive",
    "exhaustive",
    "union",
    "intersection",
    "difference"
  ]
}
---

# Sample Space and Events

In probability, we begin by listing every possible result of a random experiment. This complete list of all outcomes is called the sample space. It acts as the universal set for all questions concerning the experiment, meaning every event we study is simply a subset of this sample space.

## The Sample Space as a Set

A sample space is the collection of all possible outcomes of an experiment. For example, when we toss a coin two times, the sample space is $S = \{HH, HT, TH, TT\}$. Each outcome in $S$ is a sample point.

## Types of Events

An event is any subset of a sample space. We can classify events based on the number of sample points they contain.

### Impossible and Sure Events

The empty set $\phi$ describes an impossible event because no outcome satisfies the condition. For example, if we roll a die, the event "a multiple of 7 appears" has no outcome, so it corresponds to $\phi$. Conversely, the sample space $S$ itself is called the sure event because it includes every possible outcome. If $S = \{1, 2, 3, 4, 5, 6\}$, then the event "the number turns up is odd or even" is $S$, meaning it is certain to occur.

### Simple and Compound Events

A simple event has exactly one sample point. In the experiment of tossing two coins, the sample space is $S = \{\mathrm{HH}, \mathrm{HT}, \mathrm{TH}, \mathrm{TT}\}$, and the four simple events are $\{\mathrm{HH}\}$, $\{\mathrm{HT}\}$, $\{\mathrm{TH}\}$, and $\{\mathrm{TT}\}$.

A compound event has more than one sample point. For example, in the experiment of tossing a coin thrice, the event "exactly one head appeared" is $E = \{\text{HTT}, \text{THT}, \text{TTH}\}$, which contains three sample points.

## Algebra of Events

We can combine events using set operations to describe complex outcomes.

### Complementary Event

For every event $A$, there is a complementary event $A'$, which is the event 'not A'. It is defined as $A' = S - A$. For example, in the experiment of tossing three coins, let $A = \{\text{HTH}, \text{HHT}, \text{THH}\}$ be the event 'only one tail appears'. The complementary event 'not A' is $A' = \{\text{HHH, HTT, THT, TTH, TTT}\}$.

### The Event 'A or B'

The event 'A or B' is the union $A \cup B$, containing all elements in $A$ or in $B$ or in both. For example, if $A = \{2, 3, 5\}$ and $B = \{1, 3, 5\}$ in a die roll, then 'A or B' = $A \cup B = \{1, 2, 3, 5\}$.

### The Event 'A and B'

The event 'A and B' is the intersection $A \cap B$, containing elements common to both $A$ and $B$. For example, in the experiment of throwing a die twice, let $A$ be the event 'score on the first throw is six' and $B$ be the event 'sum of two scores is at least 11'. Then $A = \{(6, 1), (6, 2), (6, 3), (6, 4), (6, 5), (6, 6)\}$ and $B = \{(5, 6), (6, 5), (6, 6)\}$, so $A \cap B = \{(6,5), (6,6)\}$.

### The Event 'A but not B'

The event 'A but not B' is the difference $A - B$. We know that $A - B = A \cap B'$. For example, in the experiment of rolling a die, let $A$ be the event 'getting a prime number' and $B$ be the event 'getting an odd number'. Then $A = \{2, 3, 5\}$ and $B = \{1, 3, 5\}$, so 'A but not B' = $A - B = \{2\}$.

## Mutually Exclusive Events

Two events $A$ and $B$ are called mutually exclusive events if the occurrence of any one of them excludes the occurrence of the other event, i.e., if they cannot occur simultaneously. In this case, the sets $A$ and $B$ are disjoint. For example, in the experiment of rolling a die, consider the events $A$ 'an odd number appears' and $B$ 'an even number appears'. We have $A = \{1, 3, 5\}$ and $B = \{2, 4, 6\}$, and clearly $A \cap B = \phi$.

## Exhaustive Events

Events $E_1, E_2, \dots, E_n$ are said to be exhaustive if at least one of them necessarily occurs whenever the experiment is performed. In general, if $E_1 \cup E_2 \cup \dots \cup E_n = S$, then $E_1, E_2, \dots, E_n$ are called exhaustive events. If $E_i \cap E_j = \phi$ for $i \neq j$ and $\bigcup_{i=1}^{n} E_i = S$, then the events are called mutually exclusive and exhaustive events. For example, in the experiment of throwing a die, let $A$ be 'a number less than 4 appears', $B$ be 'a number greater than 2 but less than 5 appears', and $C$ be 'a number greater than 4 appears'. Then $A = \{1, 2, 3\}$, $B = \{3, 4\}$, and $C = \{5, 6\}$, and we observe that $A \cup B \cup C = S$. These events are exhaustive, but they are not mutually exclusive, because $A \cap B = \{3\}$. By contrast, 'an odd number appears' $= \{1, 3, 5\}$ and 'an even number appears' $= \{2, 4, 6\}$ are both mutually exclusive and exhaustive: they do not overlap and together make up $S$.

## Worked example

Consider the experiment of rolling a die. Let $A$ be the event 'getting a prime number' and $B$ be the event 'getting an odd number'. We have $S = \{1, 2, 3, 4, 5, 6\}$, $A = \{2, 3, 5\}$, and $B = \{1, 3, 5\}$.

(i) 'A or B' = $A \cup B = \{1, 2, 3, 5\}$.
(ii) 'A and B' = $A \cap B = \{3, 5\}$.
(iii) 'A but not B' = $A - B = \{2\}$.
(iv) 'not A' = $A' = \{1, 4, 6\}$.

## Key points

- An event is any subset of a sample space.
- The empty set $\phi$ is an impossible event and the sample space $S$ is a sure event.
- A simple event has exactly one sample point, while a compound event has more than one sample point.
- 'Not A' is $A' = S - A$, 'A or B' is $A \cup B$, 'A and B' is $A \cap B$, and 'A but not B' is $A - B$.
- Mutually exclusive events cannot occur simultaneously ($A \cap B = \phi$); exhaustive events cover the entire sample space ($\bigcup E_i = S$).