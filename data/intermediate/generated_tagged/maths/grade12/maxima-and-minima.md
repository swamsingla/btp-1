# Maxima and Minima

Understanding the highest and lowest points of a curve is a fundamental skill in mathematics. In everyday life, we constantly seek to maximise profit or minimise cost. For instance, a farmer wants to know how many orange trees per acre will yield the highest profit, or an engineer wants to determine the minimum amount of material needed to build a container of a specific volume [S1]. To solve these practical problems, we use the tools of calculus to find the turning points of a graph, which are the points where the function reaches its highest or lowest local values.

## Absolute Maximum and Minimum

Before we discuss local turning points, we must understand the absolute maximum and absolute minimum values of a function. These are the highest and lowest values the function actually attains over its entire domain, not just in a small neighbourhood.

Definition 3 states that if $f$ is a function defined on an interval $I$, then $f$ is said to have a maximum value in $I$ if there exists a point $c$ in $I$ such that $f(c) > f(x)$ for all $x \in I$ [S1]. The number $f(c)$ is called the maximum value of $f$ in $I$, and the point $c$ is called a point of maximum value. Similarly, $f$ has a minimum value in $I$ if there exists a point $c$ in $I$ such that $f(c) < f(x)$ for all $x \in I$ [S1]. 

These extreme values are crucial for applied problems. For example, a ball thrown into the air from a building 60 metres high travels along a path $h(x) = 60 + x - \frac{x^2}{60}$, where $x$ is the horizontal distance from the building [S1]. Finding the absolute maximum height the ball will reach is a direct application of this concept.

## Critical Points

To find these turning points, we rely on the relationship between the slope of the tangent and the function's behaviour. A critical point is a point $c$ in the domain of a function $f$ at which either $f'(c) = 0$ or $f$ is not differentiable [S1]. 

Theorem 2 tells us that if $f$ has a local maxima or a local minima at $x = c$, then either $f'(c) = 0$ or $f$ is not differentiable at $c$ [S1]. However, the converse is not necessarily true. For instance, if $f(x) = x^3$, then $f'(x) = 3x^2$ and so $f'(0) = 0$. But $x = 0$ is neither a point of local maxima nor a point of local minima [S1]. 

This means that while a critical point is a necessary condition for a turning point, it is not sufficient on its own. We must test the critical point to determine its true nature.

## First Derivative Test

To classify a critical point as a local maximum, a local minimum, or neither, we use the First Derivative Test. This test examines how the sign of the derivative changes as $x$ increases through the critical point.

Theorem 3 states that let $f$ be a function defined on an open interval $I$. If $f'(x)$ changes sign from positive to negative as $x$ increases through $c$, then $c$ is a point of local maxima [S1]. If $f'(x)$ changes sign from negative to positive as $x$ increases through $c$, then $c$ is a point of local minima [S1]. If $f'(x)$ does not change sign as $x$ increases through $c$, then $c$ is neither a point of local maxima nor a point of local minima. Such a point is called a point of inflection [S1].

Geometrically, this makes sense. At a local maxima, the function is increasing (i.e., $f'(x) > 0$) to the left of $c$ and decreasing (i.e., $f'(x) < 0$) to the right of $c$ [S1]. Conversely, at a local minima, the function is decreasing to the left and increasing to the right [S1].

## Worked Example

Let's apply the First Derivative Test to a specific function. Consider $f(x) = x^3 - 3x + 3$. To find the critical points, we first find the derivative:
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$$
Setting the derivative to zero gives us $f'(x) = 0$ at $x = 1$ and $x = -1$ [S1]. 

To determine the nature of $x = 1$, we look at the sign of $f'(x)$ around this point. For values close to 1 and to the right of 1, $f'(x) > 0$, and for values close to 1 and to the left of 1, $f'(x) < 0$. Therefore, by the First Derivative Test, $x = 1$ is a point of local minima, and the local minimum value is $f(1) = 1$ [S1]. 

For $x = -1$, $f'(x) > 0$ for values close to and to the left of $-1$, and $f'(x) < 0$ for values close to and to the right of $-1$. Therefore, $x = -1$ is a point of local maxima, and the local maximum value is $f(-1) = 5$ [S1].

## Key points

*   Absolute maximum and minimum are the highest and lowest values a function attains over its entire domain [S1].
*   A critical point is where the derivative is zero or undefined [S1].
*   The First Derivative Test uses the sign change of $f'(x)$ to classify critical points [S1].
*   A positive-to-negative sign change indicates a local maxima [S1].
*   A negative-to-positive sign change indicates a local minima [S1].
*   No sign change indicates a point of inflection [S1].

<!-- TERMS: maxima, minima, extreme value, critical point, local maxima, local minima, point of inflection, first derivative test -->