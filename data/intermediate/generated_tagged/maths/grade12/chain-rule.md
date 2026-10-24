# Chain Rule

When you differentiate a function of a function, you are finding the rate of change of an outer function with respect to an inner function. This is the essence of the chain rule, a fundamental tool in calculus for finding the derivative of composite functions [S1]. It allows you to break down complex functions into simpler parts, making differentiation manageable.

## The Basic Rule

The chain rule states that if a function $f$ is a composite of two functions $u$ and $v$; i.e., $f = v \circ u$. If $t = u(x)$ and if both $\frac{dt}{dx}$ and $\frac{dv}{dt}$ exist, we have $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ [S1]. This rule can be extended to three functions, where if $f$ is a composite of $u, v$ and $w$; i.e., $f = (w \circ u) \circ v$. If $t = v(x)$ and $s = u(t)$, then $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$ provided all the derivatives in the statement exist [S1].

## The Power Rule for Composite Functions

A common application of the chain rule is differentiating powers of linear functions. Consider the function $f(x) = (2x + 1)^3$ [S1]. One way is to expand $(2x + 1)^3$ using binomial theorem and find the derivative as a polynomial function. However, the chain rule simplifies the calculation. We can write $f(x) = (h \circ g)(x)$ where $g(x) = 2x + 1$ and $h(x) = x^3$. Put $t = g(x) = 2x + 1$. Then $f(x) = h(t) = t^3$. The derivative is $\frac{df}{dx} = 6(2x + 1)^2 = 3(2x + 1)^2 \cdot 2 = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx}$ [S1]. The advantage with such observation is that it simplifies the calculation in finding the derivative of, say, $(2x + 1)^{100}$ [S1].

## The Trigonometric Chain Rule

The chain rule also applies to trigonometric functions. For example, to find the derivative of $f(x) = \sin(x^2)$ [S1]. Observe that the given function is a composite of two functions. Indeed, if $t = u(x) = x^2$ and $v(t) = \sin t$, then $f(x) = (v \circ u)(x) = v(u(x)) = v(x^2) = \sin x^2$ [S1]. Put $t = u(x) = x^2$. Observe that $\frac{dv}{dt} = \cos t$ and $\frac{dt}{dx} = 2x$ exist. Hence, by chain rule $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$ [S1]. It is normal practice to express the final result only in terms of $x$. Thus $\frac{df}{dx} = \cos t \cdot 2x = 2x \cos x^2$ [S1].

## The Inverse Relationship to Integration

The chain rule is also related to the properties of indefinite integrals. The process of differentiation and integration are inverses of each other in the sense of the following results [S2]. $\frac{d}{dx} \int f(x) dx = f(x)$ and $\int f'(x)dx = f(x) + C$, where $C$ is any arbitrary constant [S2]. This means that if you differentiate an integral, you get the original function back.

## Worked example

Let's apply the chain rule to a function that is a composite of three functions. Suppose $f(x) = (x^2 + 1)^3$. We can write this as $f(x) = (h \circ u)(t)$ where $t = g(x) = x^2 + 1$ and $u(t) = t^3$. Then $f(x) = (h \circ u)(g(x)) = (x^2 + 1)^3$. To find the derivative, we use the chain rule for three functions. First, $\frac{du}{dt} = 3t^2$. Second, $\frac{dt}{dx} = 2x$. Therefore, $\frac{df}{dx} = \frac{du}{dt} \cdot \frac{dt}{dx} = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$.

## Key points

* The chain rule is used to find the derivative of composite functions.
* The basic rule is $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ for two functions.
* The chain rule can be extended to three or more functions.
* The result of the chain rule is usually expressed in terms of the original variable $x$.
* The chain rule is the inverse of the process of integration.

<!-- TERMS: composite functions, derivative, chain rule, indefinite integral, differentiation, trigonometric functions, power rule -->