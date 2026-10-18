---
{
  "concept": "Linear Inequalities",
  "slug": "linear-inequalities",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1746,
    "prompt_tokens": 6279,
    "total_tokens": 8025,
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
  "generated_at": "2026-10-18T18:35:34",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter5_008",
      "chapter": "chapter5",
      "section": "5.3 Algebraic Solutions of Linear Inequalities in One Variable and their Graphical Representation"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter5_004",
      "chapter": "chapter5",
      "section": "5.2 Inequalities"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter5_001",
      "chapter": "chapter5",
      "section": "5.1 Introduction"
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
    "words": 1151,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "linear inequality",
    "strict inequality",
    "slack inequality",
    "solution set",
    "natural numbers",
    "integers",
    "real numbers",
    "number line",
    "open circle",
    "closed circle",
    "variable",
    "constant"
  ]
}
---

# Linear Inequalities

Linear inequalities are mathematical statements that compare two values using symbols like less than, greater than, or equal to. They are very useful in everyday life because they help us describe situations where quantities are not exactly equal but have a range of possible values. For example, when you go to the market with a fixed amount of money to buy items, the total cost must be less than or equal to the money you have. Unlike equations, which find a single exact value, inequalities describe a whole set of possible solutions. This page focuses on solving and graphing linear inequalities in one and two variables, which are fundamental tools in fields like economics, science, and statistics.

## Understanding Linear Inequalities

A linear inequality is formed when two real numbers or algebraic expressions are related by the symbols ‘<’, ‘>’, ‘≤’, or ‘≥’. For instance, $3 < 5$ and $7 > 5$ are examples of numerical inequalities, while $x < 5$, $y > 2$, $x \geq 3$, and $y \leq 4$ are examples of literal inequalities. 

Inequalities can be categorized as strict or slack. Strict inequalities use the symbols ‘<’ or ‘>’, meaning the two sides are not equal. Slack inequalities use the symbols ‘≤’ or ‘≥’, meaning the two sides can be equal. 

When dealing with linear inequalities in one variable, such as $ax + b < 0$ or $ax + b > 0$, the variable has a power of 1. Similarly, linear inequalities in two variables, like $ax + by < c$, involve two different variables. It is important to note that inequalities like $ax^2 + bx + c \leq 0$ are quadratic inequalities, not linear, and are not covered on this page.

## Rules for Solving Inequalities

To solve linear inequalities systematically, we follow specific rules. These rules are very similar to those used for solving linear equations, with one crucial exception regarding multiplication and division by negative numbers.

Rule 1 states that equal numbers may be added to (or subtracted from) both sides of an inequality without affecting the sign of the inequality. 

Rule 2 states that both sides of an inequality can be multiplied (or divided) by the same positive number. However, if both sides are multiplied or divided by a negative number, then the sign of the inequality is reversed. For example, $3 > 2$ while $-3 < -2$, and $-8 < -7$ while $(-8)(-2) > (-7)(-2)$.

## Solving Inequalities in One Variable

When solving inequalities in one variable, we isolate the variable to find the range of possible values. Let us consider the inequality $30x < 200$, where $x$ denotes the number of packets of rice. 

To solve this, we divide both sides by 30. Since 30 is a positive number, we do not reverse the inequality sign. This gives us $x < \frac{200}{30}$, which simplifies to $x < \frac{20}{3}$. 

The solution set depends on the type of numbers allowed for $x$. If $x$ is a natural number, the solution set is $\{1, 2, 3, 4, 5, 6\}$. If $x$ is an integer, the solution set includes all integers less than $\frac{20}{3}$, which is $\{\dots, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6\}$. 

For a more complex example, let us solve $5x - 3 < 3x + 1$. First, we add 3 to both sides to get $5x < 3x + 4$. Then, we subtract $3x$ from both sides to get $2x < 4$. Finally, we divide by 2 to find $x < 2$. If $x$ is a real number, the solution set is $x \in (-\infty, 2)$.

## Graphing Solutions on a Number Line

Graphical representation helps visualize the solution set of an inequality. To graph a solution on a number line, we use an open circle for strict inequalities ($<$ or $>$) and a closed circle for slack inequalities ($\leq$ or $\geq$).

Consider the inequality $7x + 3 < 5x + 9$. Solving this, we get $2x < 6$, which simplifies to $x < 3$. To graph this, we place an open circle at 3 on the number line and shade all numbers to the left of 3.

For another example, let us solve $\frac{3x - 4}{2} \geq \frac{x + 1}{4} - 1$. This simplifies to $x \geq 1$. To graph this, we place a closed circle at 1 and shade all numbers to the right of 1 on the number line.

## Inequalities in Two Variables

The solution of a linear inequality in two variables, such as $ax + by < c$, is not a point on a line but a region of the plane, called a half-plane. The line $ax + by = c$ divides the plane into two half-planes, and the solutions of the inequality are the points of one of them. To find which one, we draw the line, then test a point that is not on the line. The origin $(0, 0)$ is the easiest point to test, as long as the line does not pass through it. If the inequality is strict, the points on the line are not solutions, so the line is drawn dashed. If the inequality is slack, the line is part of the solution and is drawn solid.

For example, let us graph $3x + 2y \geq 6$. The line $3x + 2y = 6$ meets the axes at $(2, 0)$ and $(0, 3)$. Testing the origin gives $3(0) + 2(0) = 0$, and $0 \geq 6$ is false, so the origin is not in the solution region. The solution is therefore the half-plane on the other side of the line from the origin, including the line itself.

## Real-World Applications

Inequalities are not just abstract mathematical concepts; they are used to solve practical problems. For example, if a student scored 62 and 48 in two terminal examinations, we can find the minimum marks needed in the annual examination to achieve an average of at least 60. Let $x$ be the marks in the annual examination. The inequality is $\frac{62 + 48 + x}{3} \geq 60$, which simplifies to $x \geq 70$.

Another example involves finding pairs of consecutive odd natural numbers greater than 10 whose sum is less than 40. Let $x$ be the smaller number, so the other is $x + 2$. The inequalities are $x > 10$ and $x + (x + 2) < 40$. Solving the second inequality gives $x < 19$. Combining these, we get $10 < x < 19$. Since $x$ must be an odd number, the possible values are 11, 13, 15, and 17, giving the pairs (11, 13), (13, 15), (15, 17), and (17, 19).

## Worked example

Let us solve the inequality $4x + 3 < 6x + 7$. First, we subtract $6x$ from both sides to get $-2x < 4$. Then, we divide both sides by -2. Since we are dividing by a negative number, we must reverse the inequality sign. This gives us $x > -2$. The solution set is all real numbers greater than -2, which is $(-2, \infty)$.

## Key points

- A linear inequality is a mathematical statement comparing two values using ‘<’, ‘>’, ‘≤’, or ‘≥’.
- Strict inequalities use ‘<’ or ‘>’, while slack inequalities use ‘≤’ or ‘≥’.
- Rule 1: Equal numbers may be added to (or subtracted from) both sides of an inequality without changing the sign.
- Rule 2: Both sides can be multiplied or divided by the same positive number. If multiplied or divided by a negative number, the inequality sign must be reversed.
- The solution set of an inequality is the set of all values that make the inequality true.
- Inequalities can be solved in the set of natural numbers, integers, or real numbers, with real numbers being the default unless specified otherwise.