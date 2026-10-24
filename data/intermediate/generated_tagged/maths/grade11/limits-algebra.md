# Algebra of Limits

When you walk towards a wall, you get closer and closer, but you never quite touch it. In mathematics, we describe this "getting closer and closer" using limits. The algebra of limits gives us a powerful set of tools to evaluate these limits without having to guess or check every single value. Instead of calculating the limit for a complicated expression step by step, we can break it down into simpler parts using basic rules. This approach saves a lot of time and effort, making it much easier to solve complex problems.

## Sum and Difference of Limits

The first rule of the algebra of limits deals with addition and subtraction. If you have two functions, let's call them $f(x)$ and $g(x)$, and you want to find the limit of their sum or difference, you can simply find the limits of each function individually. The limit of the sum is the sum of the limits. The limit of the difference is the difference of the limits. These rules work as long as the individual limits exist. This means you can split a complex expression into smaller, more manageable pieces.

For example, if you want to find the limit of $x^3 - x^2 + 1$ as $x$ approaches 1, you can apply these rules. You find the limit of $x^3$, which is $1^3 = 1$. You find the limit of $x^2$, which is $1^2 = 1$. Then you subtract them and add 1. This gives you $1 - 1 + 1 = 1$. This method is much easier than trying to guess the limit by plugging in values very close to 1.

## Product and Quotient of Limits

The next rules deal with multiplication and division. The limit of a product is the product of the limits. The limit of a quotient is the quotient of the limits, provided the denominator is not zero. This means you can multiply or divide the individual limits to find the limit of the whole expression.

These rules are particularly useful when dealing with polynomials and rational functions. A polynomial is a sum of terms with non-negative integer exponents. For example, $a_0 + a_1 x + a_2 x^2 + \ldots + a_n x^n$. To find the limit of a polynomial as $x$ approaches $a$, you can apply the sum rule to each term. Then, for each term like $a_k x^k$, you can use the constant multiple rule and the power rule. This gives you $a_k \cdot a^k$. Adding all these up gives you $f(a)$, which is just the value of the polynomial at $a$.

For rational functions, which are ratios of polynomials, you can use the quotient rule. If the denominator is not zero at $x = a$, the limit is simply the ratio of the polynomial values at $a$. For example, the limit of $\frac{x^2 + 1}{x + 100}$ as $x$ approaches 1 is $\frac{1^2 + 1}{1 + 100} = \frac{2}{101}$.

## Handling Indeterminate Forms

Sometimes, when you apply the quotient rule, you get a situation where the denominator is zero. This is an indeterminate form, and you cannot simply say the limit does not exist. Instead, you need to do some algebraic manipulation. If you get $\frac{0}{0}$, you can try to factor the numerator and the denominator and cancel out the common factors.

For example, consider the limit of $\frac{x^3 - 4x^2 + 4x}{x^2 - 4}$ as $x$ approaches 2. If you plug in 2, you get $\frac{0}{0}$. You can factor the numerator as $x(x - 2)^2$ and the denominator as $(x + 2)(x - 2)$. Then you can cancel one $(x - 2)$ term, leaving you with $\frac{x(x - 2)}{x + 2}$. Now you can plug in 2, and you get $\frac{2(0)}{4} = 0$.

If the denominator is zero but the numerator is not, the limit does not exist. For example, the limit of $\frac{x^2 - 4}{x^3 - 4x^2 + 4x}$ as $x$ approaches 2 gives $\frac{0}{0}$, which simplifies to $\frac{4}{0}$, which is not defined.

## Worked example

Let's work through an example to see how these rules apply. Consider the limit of $\frac{x - 2}{x^2 - x} - \frac{1}{x^3 - 3x^2 + 2x}$ as $x$ approaches 1.

First, we rewrite the expression as a single rational function. The common denominator is $x(x - 1)(x - 2)$. Combining the fractions, we get $\frac{x^2 - 4x + 3}{x(x - 1)(x - 2)}$.

Now, if we plug in 1, we get $\frac{0}{0}$. We can factor the numerator as $(x - 3)(x - 1)$. Then we can cancel the $(x - 1)$ term, leaving us with $\frac{x - 3}{x(x - 2)}$.

Finally, we can plug in 1 to get $\frac{1 - 3}{1(1 - 2)} = \frac{-2}{-1} = 2$.

## Key points

*   The limit of a sum is the sum of the limits, and the limit of a difference is the difference of the limits [S1].
*   The limit of a product is the product of the limits, and the limit of a quotient is the quotient of the limits, provided the denominator is not zero [S1].
*   The limit of a constant multiple of a function is the constant multiple of the limit of the function [S2].
*   For polynomials, the limit as $x$ approaches $a$ is simply the value of the polynomial at $a$ [S3].
*   For rational functions, if the denominator is zero, you must factor and simplify the expression to find the limit [S4].
<!-- TERMS: limit, algebra of limits, polynomial, rational function, indeterminate form, sum rule, difference rule, product rule, quotient rule, constant multiple, limit of a polynomial, limit of a rational function -->