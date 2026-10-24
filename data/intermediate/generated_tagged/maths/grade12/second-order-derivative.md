# Second Order Derivative

A second order derivative measures how the rate of change of a function is itself changing. If the first derivative tells us the slope of a curve at any point, the second derivative tells us how that slope is bending or accelerating. This concept is crucial in physics for understanding acceleration, and in mathematics for determining the concavity of a curve.

## Definition and Notation

If $y = f(x)$, the first order derivative is given by $\frac{dy}{dx} = f'(x)$ [S1]. If $f'(x)$ is differentiable, we may differentiate (1) again w.r.t. $x$. Then, the left hand side becomes $\frac{d}{dx}\left(\frac{dy}{dx}\right)$ which is called the second order derivative of $y$ w.r.t. $x$ and is denoted by $\frac{d^2y}{dx^2}$. The second order derivative of $f(x)$ is denoted by $f''(x)$. It is also denoted by $D^2y$ or $y''$ or $y_2$ if $y = f(x)$ [S1].

## Physical Interpretation

The second order derivative has a direct physical interpretation in terms of motion. If $y$ represents the displacement of a particle at time $x$, then $\frac{dy}{dx}$ is the velocity of the particle. The second order derivative $\frac{d^2y}{dx^2}$ represents the acceleration of the particle. A positive second order derivative indicates that the velocity is increasing, while a negative value indicates that the velocity is decreasing.

## Concavity of a Curve

In the context of geometry, the second order derivative indicates the concavity of a curve. If $\frac{d^2y}{dx^2} > 0$, the curve is concave upwards, meaning it opens upwards like a cup. If $\frac{d^2y}{dx^2} < 0$, the curve is concave downwards, meaning it opens downwards like a cap. The second order derivative is a powerful tool for analyzing the shape of a graph and determining the nature of its turning points.

## Worked example

Example 35 Find $\frac{d^2y}{dx^2}$, if $y = x^3 + \tan x$ [S1].

Solution Given that $y = x^{3} + \tan x$. Then

$$
\frac {d y}{d x} = 3 x ^ {2} + \sec^ {2} x
$$

$$
\begin{array}{r l} \frac {d ^ {2} y}{d x ^ {2}} & = \frac {d}{d x} \left(3 x ^ {2} + \sec^ {2} x\right) \\ & = 6 x + 2 \sec x. \sec x \tan x = 6 x + 2 \sec^ {2} x \tan x \end{array}
$$

## Key points

* The second order derivative is the derivative of the first order derivative.
* It is denoted by $\frac{d^2y}{dx^2}$, $f''(x)$, $D^2y$, or $y''$.
* It represents acceleration in physics.
* It determines the concavity of a curve.
* Higher order derivatives may be defined similarly [S1].

<!-- TERMS: second order derivative, first order derivative, concavity, acceleration -->