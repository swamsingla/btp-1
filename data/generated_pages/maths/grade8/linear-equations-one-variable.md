---
{
  "concept": "Linear Equations in One Variable",
  "slug": "linear-equations-one-variable",
  "grade": 8,
  "language": "en",
  "hand_edited": "2026-10-13: definition now says the unknown is to the first power (was missing what 'linear' means) + grammar; 'clearly' removed; transposition example linked to the rule; worked-example goal reworded; final check line was wrong ('same as the Left Hand Side') -> both sides equal. Arithmetic checked by hand: all correct. NOTE: built from Grade 9 text (source_grade 9); verifier verdict 'spiralled'.",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1101,
    "prompt_tokens": 6890,
    "total_tokens": 7991,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    950,
    1300
  ],
  "generated_at": "2026-10-13T22:56:53",
  "source_grade": 9,
  "grade_delta": 1,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g9_maths_chapter4_003",
      "chapter": "chapter4",
      "section": "4.2 Linear Equations"
    },
    {
      "ref": "S2",
      "passage_id": "g9_maths_chapter4_006",
      "chapter": "chapter4",
      "section": "4.3 Solution of a Linear Equation"
    },
    {
      "ref": "S3",
      "passage_id": "g9_maths_chapter4_001",
      "chapter": "chapter4",
      "section": "4.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 837,
    "target_words": [
      950,
      1300
    ],
    "untraceable_sections": 1,
    "ok": true,
    "structural_problems": [],
    "verification": {
      "verdict": "spiralled",
      "checks": 1,
      "tokens": 9314
    }
  },
  "terms": [
    "algebraic expression",
    "unknown",
    "variable",
    "left hand side",
    "right hand side",
    "equation",
    "solution",
    "root",
    "properties of equality",
    "transposition",
    "isolate the variable"
  ]
}
---

# Linear Equations in One Variable

Simple equations in one variable can be solved when the unknown is on one side of the equals sign. But what if the equation looks a little different and the unknown appears on both sides? This is a very common situation, and solving it is an important step in your maths journey. A linear equation in one variable is a statement of equality between two algebraic expressions that contain exactly one unknown quantity, usually written as a letter, and in which the unknown appears only to the first power (it is never squared or cubed).

## Why We Need to Move Terms

When an equation has the unknown on both sides, we cannot simply divide by the number in front of the variable right away. We must first get all the terms with the unknown on the same side of the equals sign. This makes the equation much easier to solve. To do this, we use the properties of equality. If the Left Hand Side and the Right Hand Side of an equation have the same value, performing the same operation on both sides does not change their equality. This means we can subtract or add terms to both sides without breaking the balance of the equation.

## The Rule of Transposition

The easiest way to move a term from one side of the equation to the other is by using the rule of transposition. When we move a term across the equals sign, we change its sign. If a term is positive on the Left Hand Side, it becomes negative on the Right Hand Side, and vice versa. This works because adding the same number to both sides keeps the equation balanced, and subtracting it does the same thing. For example, if we have the equation $7x = 4x + 21$, we want to get all the $x$ terms together. We can subtract $4x$ from both sides. This gives us $7x - 4x = 21$, which simplifies to $3x = 21$. Subtracting $4x$ from both sides has the same effect as moving $4x$ across the equals sign and changing its sign.

## Solving the Equation

Once all the unknown terms are on one side, we simply isolate the variable. If the variable has a number multiplied by it, we divide both sides by that number. If the variable has a number added to it, we subtract that number from both sides. Let us look at an example with the unknown on both sides. Consider the equation $9a - 7 = 4a + 18$. First we move the term $4a$ to the Left Hand Side by subtracting $4a$ from both sides, which gives $5a - 7 = 18$. Next we move the number $-7$ to the Right Hand Side by adding $7$ to both sides, which gives $5a = 25$. Finally we divide both sides by $5$, which gives $a = 5$.

## Checking Your Solution

After finding the value of the unknown, it is always a good practice to check your answer. You do this by substituting the value back into the original equation. If the Left Hand Side equals the Right Hand Side, your answer is correct. Let us check the previous example. We substitute $a = 5$ back into the original equation: the Left Hand Side is $9(5) - 7 = 45 - 7 = 38$ and the Right Hand Side is $4(5) + 18 = 20 + 18 = 38$. Both sides are equal, which confirms that $a = 5$ is the correct solution.

## Equations with Brackets and Fractions

Many equations do not look linear at first, but they become linear once we remove the brackets or the fractions. To remove brackets, we multiply each term inside the bracket by the number outside. Consider $3(x + 4) = 2(x + 9)$. Multiplying out gives $3x + 12 = 2x + 18$. Subtracting $2x$ from both sides gives $x + 12 = 18$, and subtracting $12$ from both sides gives $x = 6$. Check: $3(6 + 4) = 30$ and $2(6 + 9) = 30$.

To remove fractions, we multiply both sides by the least common multiple (LCM) of all the denominators. Consider $\frac{x}{3} + 2 = \frac{x}{2} - 1$. The LCM of $3$ and $2$ is $6$, so we multiply every term by $6$: $2x + 12 = 3x - 6$. Moving the terms gives $12 + 6 = 3x - 2x$, so $x = 18$. Check: $\frac{18}{3} + 2 = 8$ and $\frac{18}{2} - 1 = 8$.

## Forming Equations from Word Problems

Linear equations are most useful when a problem is given in words. The steps are to choose a letter for the unknown, write the facts of the problem as an equation, solve it, and check the answer against the words of the problem.

Example 1: the sum of three consecutive numbers is $87$. Find the numbers. Let the smallest number be $n$. The three numbers are $n$, $n + 1$ and $n + 2$, so $n + (n + 1) + (n + 2) = 87$. This gives $3n + 3 = 87$, so $3n = 84$ and $n = 28$. The numbers are $28$, $29$ and $30$, and their sum is $87$.

Example 2: Ravi is $4$ years older than twice Meena's age, and the sum of their ages is $31$ years. Let Meena's age be $m$ years. Then Ravi's age is $(2m + 4)$ years, so $m + (2m + 4) = 31$. This gives $3m = 27$ and $m = 9$. Meena is $9$ years old and Ravi is $2(9) + 4 = 22$ years old. Check: $9 + 22 = 31$.

## Worked example

Let us apply the systematic method to solve the equation $5x + 12 = 3x + 20$. To collect the unknown terms on the Left Hand Side, we need to remove the term $3x$ from the Right Hand Side. We can do this by subtracting $3x$ from both sides. The equation becomes $5x - 3x + 12 = 20$, which simplifies to $2x + 12 = 20$. Next, we need to remove the term $12$. We can do this by subtracting $12$ from both sides. The equation becomes $2x = 8$. We can directly find the value of $x$ by dividing both sides by $2$, which gives $x = 4$. We can check this solution by substituting $x = 4$ back into the original equation: $5(4) + 12 = 20 + 12 = 32$ and $3(4) + 20 = 12 + 20 = 32$, so the Left Hand Side and the Right Hand Side are equal, and $x = 4$ is the correct solution.

## Key points

*   A linear equation in one variable is a statement of equality between two algebraic expressions containing exactly one unknown that appears only to the first power.
*   When an equation has variables on both sides, bring all unknown terms to one side before isolating the variable.
*   The rule of transposition allows us to move a term across the equals sign by changing its sign.
*   The solution of a linear equation is not affected when the same number is added to or subtracted from both sides, or when both sides are multiplied or divided by the same non-zero number.
*   Equations with brackets are solved by multiplying out the brackets first; equations with fractions are solved by multiplying both sides by the LCM of the denominators.
*   To solve a word problem, choose a letter for the unknown, write an equation from the facts, solve it, and check the answer against the problem.
*   Always check your solution by substituting the value back into the original equation to ensure the LHS equals the RHS.