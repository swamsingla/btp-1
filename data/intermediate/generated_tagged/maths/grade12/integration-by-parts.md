# Integration by Parts

Integration by parts is a powerful technique used to evaluate integrals of the form $\int f(x) g(x) \, dx$, where $f$ and $g$ are functions of $x$ [S1]. This method is particularly useful when the integrand is a product of two functions and direct integration is not straightforward. The fundamental formula for integration by parts is derived from the product rule of differentiation [S2].

## Deriving the Formula

To understand how the formula works, consider two differentiable functions, $u$ and $v$, of a single variable $x$ [S1]. By the product rule of differentiation, the derivative of their product is given by $\frac{d}{dx} (u v) = u \frac{d v}{d x} + v \frac{d u}{d x}$. Integrating both sides with respect to $x$, we obtain $u v = \int u \frac{d v}{d x} d x + \int v \frac{d u}{d x} d x$ [S1]. Rearranging this equation gives us the core integration by parts formula: $\int u \frac{d v}{d x} d x = u v - \int v \frac{d u}{d x} d x$ [S1].

This can be written more compactly as $\int u \, dv = u v - \int v \, du$ [S1]. In this notation, $u$ is the first function and $\frac{d v}{d x} = g(x)$ is the second function. We can also express the rule in terms of $f(x)$ and $g(x)$. If $u = f(x)$ and $\frac{d v}{d x} = g(x)$, then $\frac{d u}{d x} = f'(x)$ and $v = \int g(x) d x$ [S1]. Substituting these into the formula, we get the integral of the product of two functions as the first function times the integral of the second function minus the integral of the product of the derivative of the first function and the integral of the second function [S1].

## The LIATE Rule

A critical aspect of applying integration by parts is choosing which function to assign as $u$. A standard guideline is the LIATE rule, which stands for Logarithmic, Inverse trigonometric, Algebraic, Trigonometric, and Exponential functions. The rule suggests that the first function, $u$, should be chosen from the category that appears first in the acronym [S1].

This means that if an integrand contains an inverse trigonometric or logarithmic function, it should be chosen as the first function $u$ [S1]. Conversely, if the integrand contains a polynomial, it is typically chosen as the first function [S1]. For instance, if the integrand is $x \cos x$, we choose $u = x$ because it is an algebraic function, and $dv = \cos x \, dx$ because it is a trigonometric function [S1].

## Special Case: $\int e^{x}[f(x) + f'(x)]dx$

There is a specific and highly useful form of integration by parts for integrals involving the exponential function $e^x$ multiplied by the sum of a function and its derivative [S1]. If we have an integral of the form $\int e^{x}[f(x) + f'(x)]dx$, we can solve it directly without applying the standard integration by parts formula twice.

To see why this works, let $I = \int e^{x}[f(x) + f'(x)]dx$ [S1]. This can be split into two integrals: $I = \int e^{x} f(x) d x + \int e^{x} f'(x) d x$. By applying the standard integration by parts formula to the first integral, where $u = f(x)$ and $dv = e^x \, dx$, we get $\int e^{x} f(x) d x = f(x)e^x - \int f'(x)e^xdx$ [S1]. Substituting this back into the expression for $I$, the two remaining integrals cancel each other out, leaving $I = e^x f(x) + C$ [S1].

## Worked Example

Let us find the integral $\int \log x \, dx$ [S1]. We cannot directly guess a function whose derivative is $\log x$, so we must use integration by parts [S1]. According to the LIATE rule, the logarithmic function $\log x$ should be chosen as the first function $u$, and the constant function $1$ should be chosen as the second function [S1].

The integral of the second function $1$ is simply $x$ [S1]. Applying the formula, we get $\int (\log x \cdot 1) \, dx = \log x \int 1 \, dx - \int \left[ \frac{d}{d x} (\log x) \int 1 \, dx \right] d x$ [S1]. This simplifies to $(\log x) \cdot x - \int \frac{1}{x} x \, dx$ [S1]. Evaluating the remaining integral gives $x \log x - \int 1 \, dx = x \log x - x + C$ [S1].

## Key points

- Integration by parts is used to integrate products of functions, specifically when $\int u \, dv = uv - \int v \, du$ [S1].
- The LIATE rule helps determine the first function $u$: choose Logarithmic, then Inverse trigonometric, then Algebraic, then Trigonometric, then Exponential [S1].
- In the formula, the integral of the second function is found without adding a constant of integration, as it is superfluous to the final result [S1].
- The special case $\int e^{x}[f(x) + f'(x)]dx$ evaluates directly to $e^x f(x) + C$ [S1].
- The arbitrary constant $C$ represents the family of all possible anti-derivatives of a given function [S2].

<!-- TERMS: integration by parts, product rule, LIATE rule, algebraic function, trigonometric function, exponential function, logarithmic function, inverse trigonometric function, arbitrary constant, anti-derivative, indefinite integral, differential coefficient, primitive, constant of integration, integrand, variable of integration -->