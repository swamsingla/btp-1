# Fundamental Theorem of Calculus

The Fundamental Theorem of Calculus is the bridge that connects the two main branches of calculus: differentiation and integration. Before this theorem, finding the area under a curve required tedious calculations involving the limits of sums. The theorem provides a powerful shortcut, allowing you to evaluate the area under a curve simply by finding an antiderivative of the function. This is why it matters: it transforms a complex, time-consuming process into a straightforward algebraic evaluation.

## The First Fundamental Theorem

The First Fundamental Theorem of Calculus establishes the direct relationship between differentiation and integration. It states that if a function $f$ is continuous on a closed interval $[a, b]$, and $A(x)$ represents the area function, then the derivative of $A(x)$ is equal to $f(x)$ for all $x$ in the interval [S1]. In simpler terms, this theorem tells us that the process of finding the rate of change of an accumulated area is exactly the same as the original function. This means that integration and differentiation are essentially inverse operations.

## The Second Fundamental Theorem

While the First Fundamental Theorem connects the concepts, the Second Fundamental Theorem gives us a practical method for calculating definite integrals. It states that if $f$ is a continuous function defined on the closed interval $[a, b]$, and $F$ is an antiderivative of $f$, then the definite integral of $f$ from $a$ to $b$ is equal to $F(b) - F(a)$ [S2]. In words, the theorem tells us that $\int_{a}^{b}f(x)dx$ is equal to the value of the antiderivative $F$ of $f$ at the upper limit $b$ minus the value of the same antiderivative at the lower limit $a$ [S2].

## Evaluating Definite Integrals

The crucial operation in evaluating a definite integral is finding a function whose derivative is equal to the integrand. This process is known as finding the antiderivative. Because of the Second Fundamental Theorem, we do not need to calculate the limit of a sum to find the area. Instead, we simply find the antiderivative and evaluate it at the bounds.

When finding the antiderivative, you might be tempted to add the constant of integration, $C$. However, this is unnecessary. If you consider $F(x) + C$ instead of $F(x)$, you get $\int_{a}^{b} f(x) dx = [F(x) + C]_{a}^{b} = [F(b) + C] - [F(a) + C] = F(b) - F(a)$. Thus, the arbitrary constant disappears in evaluating the value of the definite integral [S2].

## Worked example

Let's apply the Second Fundamental Theorem to a simple integral. Consider the integral $\int_{2}^{3} x^2 dx$. To evaluate this, we first find the antiderivative of the integrand. The antiderivative of $x^2$ is $\frac{x^3}{3}$. Let this be $F(x)$ [S2].

Next, we evaluate $F(b) - F(a)$. In this case, $b = 3$ and $a = 2$. So, we calculate $F(3) - F(2) = \frac{3^3}{3} - \frac{2^3}{3} = \frac{27}{3} - \frac{8}{3} = \frac{19}{3}$. Therefore, the value of $\int_{2}^{3} x^2 dx$ is $\frac{19}{3}$ [S2].

## Key points

*   The First Fundamental Theorem of Calculus states that if $f$ is continuous on $[a, b]$ and $A(x)$ is the area function, then $A'(x) = f(x)$ [S1].
*   The Second Fundamental Theorem of Calculus states that $\int_{a}^{b} f(x) dx = [\mathbf{F}(x)]_a^b = \mathbf{F}(b) - \mathbf{F}(a)$, where $F$ is an antiderivative of $f$ [S2].
*   The function $f$ needs to be well defined and continuous in $[a,b]$ for the theorem to apply [S2].
*   There is no need to keep the integration constant $C$ when evaluating a definite integral, as it cancels out [S2].
*   The arbitrary constant disappears in evaluating the value of the definite integral [S2].

<!-- TERMS: antiderivative, definite integral, continuous function, closed interval, integrand, limit of a sum -->