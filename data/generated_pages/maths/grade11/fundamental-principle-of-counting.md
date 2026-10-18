---
{
  "concept": "Fundamental Principle of Counting",
  "slug": "fundamental-principle-of-counting",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Combinatorics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1626,
    "prompt_tokens": 6067,
    "total_tokens": 7693,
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
  "generated_at": "2026-10-18T18:35:47",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter6_003",
      "chapter": "chapter6",
      "section": "6.2 Fundamental Principle of Counting"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter1_028",
      "chapter": "chapter1",
      "section": "1.9 Operations on Sets"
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
    "words": 1288,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "fundamental principle of counting",
    "multiplication principle",
    "combinatorics",
    "factorial",
    "arrangement",
    "repetition",
    "sequence",
    "event"
  ]
}
---

# Fundamental Principle of Counting

Have you ever stood in front of your wardrobe and wondered how many different outfits you could wear? Or perhaps you have tried to guess how many different ways you could arrange the letters of your name. These everyday questions are exactly what the Fundamental Principle of Counting helps us answer. Instead of listing every single possibility by hand, which can take forever, this principle gives us a quick and reliable mathematical method to calculate the total number of outcomes. It is one of the most powerful tools in combinatorics, the branch of mathematics that deals with counting and arranging objects.

## The Multiplication Principle

The core idea behind counting is surprisingly simple. Imagine you are getting ready to go out. First, you need to choose a pant, and then you need to choose a shirt. If you have 3 different pairs of pants and 2 different shirts, how many unique outfits can you create? You might think you need to list them all out, but there is a much faster way. For the first choice of a pant, there are exactly 3 ways to make that selection because there are 3 pants available. Once you have picked a pant, you still have 2 ways to choose a shirt. This means that for every single pant you pick, there are 2 different shirts to pair with it. Therefore, the total number of different pairs of a pant and a shirt is $3 \times 2 = 6$.

This logic is so important that it has its own name. It is called the fundamental principle of counting, or simply, the multiplication principle. The rule states that if an event can occur in $m$ different ways, following which another event can occur in $n$ different ways, then the total number of occurrences of the events in the given order is $m \times n$. You can think of it as a chain of choices. Each link in the chain represents a different step or event. To find the total number of ways the entire chain can be completed, you simply multiply the number of choices at each link together.

## Generalizing to Multiple Events

The multiplication principle does not stop at just two events. It can be easily extended to any finite number of events. For example, if you have three separate tasks to complete in a specific order, the total number of ways to do all three is the product of the individual choices. The principle is as follows: if an event can occur in $m$ different ways, following which another event can occur in $n$ different ways, following which a third event can occur in $p$ different ways, then the total number of occurrences of the events in the given order is $m \times n \times p$.

Let us look at a real-world scenario to see this in action. Imagine a student named Sabnam who is getting ready for school. She has 2 school bags, 3 tiffin boxes, and 2 water bottles. She needs to carry one of each item to school. First, she can choose a school bag in 2 different ways. After she has chosen a school bag, she can choose a tiffin box in 3 different ways. This means there are $2 \times 3 = 6$ different pairs of a school bag and a tiffin box.

Now, for each of these 6 pairs, she still needs to choose a water bottle. Since she has 2 water bottles to choose from, she has 2 different ways to make this final selection. To find the total number of different ways she can carry these items to school, we multiply the number of choices for each step together. We take the 6 pairs of bags and tiffin boxes and multiply them by the 2 choices for the water bottle. Hence, there are $6 \times 2 = 12$ different ways in which Sabnam can carry these items to school.

## Applying the Principle to Arrangements

The multiplication principle is not just useful for choosing items. It is also essential when we are arranging things. For instance, let us consider the problem of forming words out of a given set of letters. Suppose you are given the word ROSE, and you want to find out how many different 4-letter words, with or without meaning, you can form using these letters. You must keep in mind that the repetition of the letters is not allowed.

To solve this, we can think of the problem as filling in 4 vacant places: □ □ □ □. The first place can be filled in 4 different ways by any one of the 4 letters R, O, S, or E. Following which, the second place can be filled in by any of the remaining 3 letters in 3 different ways. Following which, the third place can be filled in 2 different ways. Following which, the fourth place can be filled in 1 way. Thus, the number of ways in which the 4 places can be filled, by the multiplication principle, is $4 \times 3 \times 2 \times 1 = 24$. Hence, the required number of words is 24.

It is also interesting to consider what happens if the repetition of the letters was allowed. In this case, each of the 4 vacant places can be filled in succession in 4 different ways. Hence, the required number of words would be $4 \times 4 \times 4 \times 4 = 256$. This shows how drastically the number of possibilities can change when the rules of the problem are altered.

## Worked example

Let us apply the multiplication principle to a new scenario. Imagine you are designing a simple password for a school locker. The password must be exactly 3 characters long. You are allowed to use any of the 26 letters of the English alphabet for each character. However, you are not allowed to repeat any letter within the same password. How many different passwords can you create?

First, we look at the first character of the password. Since there are 26 letters available, we have 26 different ways to fill the first position. Next, we move to the second character. Because we are not allowed to repeat letters, we only have 25 letters left to choose from. Therefore, there are 25 different ways to fill the second position. Finally, for the third character, we have 24 letters remaining. Following the multiplication principle, we multiply the number of choices for each position together. The total number of different passwords is $26 \times 25 \times 24 = 15,600$.

## Key points

*   The Fundamental Principle of Counting, also known as the multiplication principle, states that if one event can occur in $m$ ways and a second event can occur in $n$ ways, the total number of ways both events can occur in succession is $m \times n$.
*   This principle can be generalized to any finite number of events. For three events occurring in a specific order, the total number of occurrences is $m \times n \times p$.
*   When arranging items where repetition is not allowed, the number of choices decreases by one for each subsequent position; for example, forming 4-letter words from the 4 letters of ROSE gives $4 \times 3 \times 2 \times 1 = 24$.
*   When repetition is allowed, the number of choices for each position remains constant, and the total number of outcomes is the number of choices raised to the power of the number of positions.
*   The principle applies to any sequence of choices, whether you are selecting clothes, packing school items, or forming letter arrangements.