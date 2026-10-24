# Definite Integrals

A definite integral is a number that represents the signed area under a curve between two points on the x-axis. Unlike an indefinite integral, which gives a family of functions, a definite integral has a unique value [S3]. This concept matters because it allows us to calculate exact quantities, such as total distance traveled or total profit, by summing up infinitely many tiny pieces. The notation $\int_{a}^{b}f(x)dx$ tells us to evaluate the integral of $f(x)$ from the lower limit $a$ to the upper limit $b$ [S3].

## The Definition as a Limit of a Sum

The definite integral is formally introduced as the limit of a sum. Imagine dividing the interval $[a, b]$ into $n$ very small subintervals. In each subinterval, we calculate the area of a rectangle with width $\Delta x$ and height $f(x)$. We then add up all these rectangular areas and take the limit as the number of rectangles approaches infinity. This limit gives the exact area under the curve. While the formal proof of this limit is typically covered in higher grades, understanding that a definite integral is fundamentally a limit of a sum helps explain why it produces a specific, fixed number.

## The Fundamental Theorem of Calculus

If a function $f(x)$ has an antiderivative $F(x)$ on the interval $[a, b]$, we can find the value of the definite integral without directly computing the limit of a sum. The value is simply the difference between the values of the antiderivative at the upper and lower limits, specifically $F(b) - F(a)$ [S3]. This method is the most common way to evaluate definite integrals. It connects the concept of integration with differentiation, providing a powerful shortcut.

## Properties of Definite Integrals

Definite integrals follow several useful rules that make them easier to evaluate. These properties are especially helpful when dealing with complex functions or symmetrical intervals.

**Property P0:** The variable of integration is a dummy variable [S1]. This means we can replace $x$ with any other letter, such as $t$, without changing the value of the integral.

**Property P1:** Reversing the limits of integration changes the sign of the result [S1]. This means $\int_{a}^{b}f(x)dx = -\int_{b}^{a}f(x)dx$. A direct consequence of this is that if the upper and lower limits are the same, the integral is zero: $\int_{a}^{a}f(x)dx = 0$ [S1].

**Property P2:** The interval of integration can be split at any point $c$ between $a$ and $b$ [S1]. The integral from $a$ to $b$ is equal to the integral from $a$ to $c$ plus the integral from $c$ to $b$.

**Property P3:** This property is useful for integrals where the limits are symmetric around a central value. It states that $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(a + b - x)dx$ [S1].

**Property P4:** A specific case of P3 where the lower limit is 0 [S1]. It states that $\int_{0}^{a}f(x)dx = \int_{0}^{a}f(a - x)dx$.

**Property P7:** This property deals with integrals over symmetric intervals, specifically from $-a$ to $a$ [S1]. 
- If $f$ is an even function, meaning $f(-x) = f(x)$, then $\int_{-a}^{a}f(x)dx = 2\int_{0}^{a}f(x)dx$.
- If $f$ is an odd function, meaning $f(-x) = -f(x)$, then $\int_{-a}^{a}f(x)dx = 0$.

## Evaluation by Substitution

Substitution is a powerful method for evaluating definite integrals. The basic idea is to replace a complicated part of the integrand with a simpler variable, integrate, and then substitute back [S2]. There are two common ways to handle the limits during this process.

The first method involves finding the antiderivative in the new variable and then substituting the original limits back into the expression. For example, if we substitute $t = x^5 + 1$ in the integral $\int_{-1}^{1}5x^4\sqrt{x^5 + 1} dx$, we first find the antiderivative $\frac{2}{3}t^{3/2}$, which becomes $\frac{2}{3}(x^5 + 1)^{3/2}$. We then evaluate this at $x = 1$ and $x = -1$ to get the final answer [S2].

The second, often quicker method, involves changing the limits of integration to match the new variable [S2]. Using the same example, if $t = x^5 + 1$, then when $x = -1$, $t = 0$, and when $x = 1$, $t = 2$. We can then integrate directly with respect to $t$ from 0 to 2, which simplifies the calculation.

## Worked example

Let us apply Property P3 to evaluate the integral $\int_{0}^{\frac{\pi}{2}}\frac{\sin^4x}{\sin^4x + \cos^4x} dx$ [S1]. Let $I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x}{\sin^4 x + \cos^4 x} dx$. 

Using Property P4, we know that $I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 (\frac{\pi}{2} - x)}{\sin^4 (\frac{\pi}{2} - x) + \cos^4 (\frac{\pi}{2} - x)} dx$. This simplifies to $I = \int_{0}^{\frac{\pi}{2}}\frac{\cos^4 x}{\cos^4 x + \sin^4 x} dx$.

Now, if we add the original expression for $I$ and this new expression for $I$, we get:
$$ 2I = \int_{0}^{\frac{\pi}{2}}\frac{\sin^4 x + \cos^4 x}{\sin^4 x + \cos^4 x} dx $$
The fraction simplifies to 1, so:
$$ 2I = \int_{0}^{\frac{\pi}{2}} 1 \, dx = [x]_{0}^{\frac{\pi}{2}} = \frac{\pi}{2} $$
Dividing both sides by 2, we find that $I = \frac{\pi}{4}$.

## Key points

*   A definite integral $\int_{a}^{b}f(x)dx$ has a unique value representing the signed area under the curve from $a$ to $b$ [S3].
*   The variable of integration is a dummy variable, so $\int_{a}^{b}f(x)dx = \int_{a}^{b}f(t)dt$ [S1].
*   Reversing the limits of integration changes the sign: $\int_{a}^{b}f(x)dx = -\int_{b}^{a}f(x)dx$ [S1].
*   The interval can be split at any point $c$: $\int_{a}^{b}f(x)dx = \int_{a}^{c}f(x)dx + \int_{c}^{b}f(x)dx$ [S1].
*   Over symmetric intervals $[-a, a]$, even functions integrate to $2\int_{0}^{a}f(x)dx$, while odd functions integrate to $0$ [S1].
*   Substitution can be performed by either substituting the original limits back into the antiderivative or by changing the limits to match the new variable [S2].

<!-- TERMS: definite integral, antiderivative, limits of integration, lower limit, upper limit, limit of a sum, substitution, even function, odd function, dummy variable -->