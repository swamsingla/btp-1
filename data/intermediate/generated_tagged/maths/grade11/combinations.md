# Combinations

A combination is a selection of items from a larger set where the order in which the items are chosen does not matter. This concept is essential in probability, statistics, and everyday decision-making. For example, if you are choosing a team of players, the team consisting of X and Y is exactly the same as the team consisting of Y and X. We use combinations to count the number of ways to form such groups without caring about the sequence.

## The Formula for Combinations

The number of ways to select $r$ objects from a group of $n$ different objects is denoted by $^{n}\mathrm{C}_r$ and is calculated using the formula $^n\mathrm{C}_r = \frac{n!}{r!(n-r)!}$. This formula holds true for $0 \leq r \leq n$. The factorial notation $n!$ represents the product of the first $n$ natural numbers, i.e., $1 \times 2 \times 3 \times \ldots \times n$. By definition, $0! = 1$. The formula can be derived from the relationship between permutations and combinations. Specifically, the number of permutations of $n$ different objects taken $r$ at a time is $^{n}\mathrm{P}_r = \frac{n!}{(n-r)!}$. Since each combination can be arranged in $r!$ different ways, we have $^{n}\mathrm{P}_r = ^ {n}\mathrm{C} _ {r} \times r!$, which simplifies to $^{n}\mathrm{C}_r = \frac{n!}{r!(n-r)!}$.

## Special Cases of Combinations

There are specific values of $r$ for which the combinations have special properties. If $r = n$, then $^{n}\mathrm{C}_n = \frac{n!}{n! 0!} = 1$. We also define $^n\mathrm{C}_0 = 1$, which represents the number of ways to select nothing at all from a set of $n$ objects. Selecting nothing is the same as leaving behind all the objects, and there is only one way to do so. The formula $^{n}\mathrm{C}_r=\frac{n!}{r!(n-r)!}$ is applicable for $r=0$ as well. Another important property is that $^{n}\mathrm{C}_{n-r}=\frac{n!}{(n-r)!(n-(n-r))!}=\frac{n!}{(n-r)!r!}=^{n}\mathrm{C}_r$. This means that selecting $r$ objects out of $n$ objects is the same as rejecting $(n - r)$ objects.

## Pascal's Identity

Pascal's identity is a fundamental theorem in combinatorics that relates combinations of different sizes. The theorem states that $^{n}\mathrm{C}_{r} + ^{n}\mathrm{C}_{r - 1} = ^{n + 1}\mathrm{C}_{r}$. This identity can be proven algebraically by expressing the combinations in terms of factorials and simplifying the expression. The proof involves combining the two terms over a common denominator and simplifying the resulting expression to show that it equals $^{n + 1}\mathrm{C}_r$.

## Applications of Combinations

Combinations are used in various real-world scenarios. For instance, if twelve persons meet in a room and each shakes hands with all the others, the number of handshakes is equal to the number of combinations of 12 different things taken 2 at a time. Similarly, if seven points lie on a circle, the number of chords that can be drawn by joining these points pairwise is equal to the number of combinations of 7 different things taken 2 at a time. These examples illustrate how combinations are used to count the number of ways to form groups or pairs without considering the order.

## Worked example

Consider a committee of 3 persons to be constituted from a group of 2 men and 3 women. The order does not matter, so we need to count combinations. There will be as many committees as there are combinations of 5 different persons taken 3 at a time. Hence, the required number of ways is $^{5}\mathrm{C}_{3} = \frac{5!}{3!2!} = \frac{4\times 5}{2} = 10$. Now, 1 man can be selected from 2 men in $^{2}\mathrm{C}_{1}$ ways and 2 women can be selected from 3 women in $^{3}\mathrm{C}_{2}$ ways. Therefore, the required number of committees is $^{2}\mathrm{C}_{1} \times ^{3}\mathrm{C}_{2} = \frac{2!}{1!1!} \times \frac{3!}{2!1!} = 6$.

## Key points

*   A combination is a selection of items where the order does not matter.
*   The formula for combinations is $^n\mathrm{C}_r = \frac{n!}{r!(n-r)!}$.
*   $^{n}\mathrm{C}_n = 1$ and $^{n}\mathrm{C}_0 = 1$.
*   $^{n}\mathrm{C}_{n-r} = ^{n}\mathrm{C}_r$.
*   $^{n}\mathrm{C}_{r} + ^{n}\mathrm{C}_{r - 1} = ^{n + 1}\mathrm{C}_{r}$

<!-- TERMS: combinations, factorial notation, permutations, Pascal's identity, committee selection -->