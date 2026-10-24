# Derivatives — First Principles

The derivative of a function at a point measures the rate at which the function's output is changing with respect to its input. This concept is crucial in real-world scenarios such as predicting when a reservoir will overflow based on water depth or determining the precise velocity of a satellite [S1]. The derivative at a point quantifies the change in the function at that specific point [S1].

## The First Principle Definition

The first principle of a derivative provides the formal mathematical definition for finding the rate of change of a function at any given point. According to the definition, if $f$ is a real-valued function and $a$ is a point in its domain, the derivative of $f$ at $a$ is defined by the limit of the difference quotient as $h$ approaches zero [S1]:

$$
\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}
$$

provided this limit exists. The derivative of $f(x)$ at $a$ is denoted by $f'(a)$ [S1]. When we generalize this to find the derivative at any point $x$, the definition becomes:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

This definition is also referred to as the first principle of the derivative [S1].

## Geometric Interpretation

Geometrically, the derivative of a function at a point corresponds to the slope of the tangent line to the curve at that point. Consider a function $y = f(x)$ and two points $P = (a, f(a))$ and $Q = (a + h, f(a + h))$ on the graph. The ratio $\frac{f(a+h)-f(a)}{h}$ represents the slope of the chord connecting $P$ and $Q$ [S1]. As $h$ approaches zero, the point $Q$ moves infinitely close to $P$, and the chord PQ approaches the tangent at $P$ [S1]. Therefore, the limit of the slope of the chord as $h \to 0$ gives the slope of the tangent at point $P$, which is exactly $f'(a)$ [S1].

## Notation and Terminology

There are several standard notations used to represent the derivative of a function. The derivative of $f(x)$ is often denoted by $f'(x)$, or using Leibniz's notation as $\frac{d}{dx}\big(f(x)\big)$. If $y = f(x)$, the derivative is denoted by $\frac{dy}{dx}$ [S1]. This notation represents the derivative of $f(x)$ or $y$ with respect to $x$ [S1]. Additionally, the derivative of $f$ at $x = a$ can be denoted by $\frac{d}{dx}f(x)\bigg|_a$, $\frac{df}{dx}\bigg|_a$, or even $\left(\frac{df}{dx}\right)_{x=a}$ [S1].

## Worked Example

Let us find the derivative of the function $f(x) = x^2$ using the first principle. We start by substituting $f(x) = x^2$ into the definition of the derivative:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}
$$

Substituting the function gives:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {(x + h) ^ {2} - (x) ^ {2}}{h}
$$

Expanding the numerator $(x + h)^2 - x^2 = 2xh + h^2$, we get:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} \frac {2 x h + h ^ {2}}{h}
$$

Factoring out $h$ from the numerator:

$$
f ^ {\prime} (x) = \lim _ {h \to 0} (2 x + h)
$$

Taking the limit as $h$ approaches zero, the $h$ term vanishes, leaving us with:

$$
f ^ {\prime} (x) = 2 x
$$

Thus, the derivative of $f(x) = x^2$ is $2x$.

## Key points

- The derivative of a function at a point $a$ is defined as $\lim _ {h \to 0} \frac {f (a + h) - f (a)}{h}$ provided this limit exists [S1].
- The derivative $f'(a)$ quantifies the change in $f(x)$ at $a$ with respect to $x$ [S1].
- The first principle of a derivative is the definition $f ^ {\prime} (x) = \lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$ [S1].
- The derivative of a function can be denoted by $f'(x)$, $\frac{d}{dx}\big(f(x)\big)$, or $\frac{dy}{dx}$ if $y = f(x)$ [S1].
- The domain of the derivative $f'(x)$ is wherever the limit $\lim _ {h \to 0} \frac {f (x + h) - f (x)}{h}$ exists [S1].

<!-- TERMS: derivative, first principle, limit, difference quotient, tangent, slope, Leibniz notation, Leibniz rule -->