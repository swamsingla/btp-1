# Slope of a Line

Imagine you are standing at the bottom of a hill. The steepness of the hill tells you how quickly your altitude changes as you walk forward. In coordinate geometry, this steepness is called the slope of a line. It is a fundamental property that tells us how a line tilts, rises, or falls across the coordinate plane. The slope is essential for understanding how lines behave, whether they are parallel, perpendicular, or intersecting at specific angles.

## Inclination of a Line

To understand the slope, we must first understand the inclination of a line. When a line is drawn on a coordinate plane, it forms two angles with the $x$-axis, which are supplementary. The angle, say $\theta$, made by the line $l$ with the positive direction of the $x$-axis and measured anti-clockwise is called the inclination of the line. Obviously, $0^{\circ} \leq \theta \leq 180^{\circ}$.

We observe that lines parallel to the $x$-axis, or coinciding with the $x$-axis, have an inclination of $0^{\circ}$. The inclination of a vertical line (parallel to or coinciding with the $y$-axis) is $90^{\circ}$.

## Definition of Slope

Definition 1: If $\theta$ is the inclination of a line $l$, then $\tan \theta$ is called the slope or gradient of the line $l$.

The slope of a line is denoted by $m$. Thus, $m = \tan \theta$, provided that $\theta \neq 90^{\circ}$.

It may be observed that the slope of the $x$-axis is zero and the slope of the $y$-axis is not defined. The slope of a line whose inclination is $90^{\circ}$ is not defined.

## Slope Using Two Points

We know that a line is completely determined when we are given two points on it. Hence, we proceed to find the slope of a line in terms of the coordinates of two points on the line.

Let $\mathrm{P}(x_{1}, y_{1})$ and $\mathrm{Q}(x_{2}, y_{2})$ be two points on a non-vertical line $l$ whose inclination is $\theta$. Obviously, $x_{1} \neq x_{2}$, otherwise the line will become perpendicular to the $x$-axis and its slope will not be defined.

Case 1: When angle $\theta$ is acute.
In this case, the slope of line $l$ is $m = \tan \theta = \frac{y_2 - y_1}{x_2 - x_1}$.

Case II: When angle $\theta$ is obtuse.
Here, $\theta = 180^{\circ} - \angle \mathrm{MPQ}$. The slope of the line $l$ is $m = \tan \theta = \tan (180^{\circ} - \angle \mathrm{MPQ}) = - \tan \angle \mathrm{MPQ} = - \frac{y_2 - y_1}{x_1 - x_2} = \frac{y_2 - y_1}{x_2 - x_1}$.

Consequently, we see that in both cases the slope $m$ of the line through the points $(x_{1},y_{1})$ and $(x_{2},y_{2})$ is given by
$$ m = \frac {y _ {2} - y _ {1}}{x _ {2} - x _ {1}}. $$

## Parallel and Perpendicular Lines

In a coordinate plane, suppose that non-vertical lines $l_{1}$ and $l_{2}$ have slopes $m_{1}$ and $m_{2}$, respectively.

Two non-vertical lines $l_{1}$ and $l_{2}$ are parallel if and only if their slopes are equal.
$$ m _ {1} = m _ {2}. $$

Two non-vertical lines are perpendicular to each other if and only if their slopes are negative reciprocals of each other, i.e.,
$$ m _ {2} = - \frac {1}{m _ {1}} \text{or,} m _ {1} m _ {2} = - 1. $$

## Angle Between Two Lines

Let $L_{1}$ and $L_{2}$ be two non-vertical lines with slopes $m_{1}$ and $m_{2}$, respectively. Let $\alpha_{1}$ and $\alpha_{2}$ be the inclinations of lines $L_{1}$ and $L_{2}$, respectively. Then
$$ m _ {1} = \tan \alpha_ {1} \text{and} m _ {2} = \tan \alpha_ {2}. $$

The acute angle (say $\theta$) between lines $L_{1}$ and $L_{2}$ with slopes $m_{1}$ and $m_{2}$, respectively, is given by
$$ \tan \theta = \left| \frac {m _ {2} - m _ {1}}{1 + m _ {1} m _ {2}} \right|, \text{as} 1 + m _ {1} m _ {2} \neq 0\tag{1} $$
The obtuse angle (say $\phi$) can be found by using $\phi = 180^{\circ} - \theta$.

## Worked example

Let us apply the rule for perpendicular lines. Suppose we have a line passing through the points $(3, -2)$ and $(3, 4)$, and another line passing through $(8, 12)$ and $(x, 24)$. We need to find the value of $x$ such that these two lines are perpendicular.

First, we find the slope of the line through $(3, -2)$ and $(3, 4)$.
$$ m _ {1} = \frac {4 - (- 2)}{3 - 3} = \frac {6}{0}, \text{which is not defined.} $$
Wait, let us choose a different pair of points to avoid a vertical line. Let us find the slope of a line passing through $(-2, 6)$ and $(4, 8)$.
$$ m _ {1} = \frac {8 - 6}{4 - (- 2)} = \frac {2}{6} = \frac {1}{3} $$

Now, let us consider the line passing through $(8, 12)$ and $(x, 24)$.
$$ m _ {2} = \frac {2 4 - 1 2}{x - 8} = \frac {1 2}{x - 8} $$

Since the two lines are perpendicular, the product of their slopes must be $-1$.
$$ m _ {1} m _ {2} = - 1 $$
$$ \frac {1}{3} \times \frac {1 2}{x - 8} = - 1 $$
$$ \frac {1 2}{3 (x - 8)} = - 1 $$
$$ 4 = - (x - 8) $$
$$ 4 = -x + 8 $$
$$ x = 4 $$

Thus, the value of $x$ is $4$.

## Key points

- The inclination $\theta$ of a line is the angle measured anti-clockwise from the positive $x$-axis, where $0^{\circ} \leq \theta \leq 180^{\circ}$.
- The slope $m$ of a line is defined as $m = \tan \theta$, provided the inclination is not $90^{\circ}$.
- The slope of a line passing through two points $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$ is calculated using the formula $m = \frac{y_{2} - y_{1}}{x_{2} - x_{1}}$.
- Two non-vertical lines are parallel if and only if their slopes are equal ($m_{1} = m_{2}$).
- Two non-vertical lines are perpendicular if and only if the product of their slopes is $-1$ ($m_{1} m_{2} = -1$).
- The acute angle $\theta$ between two lines with slopes $m_{1}$ and $m_{2}$ is given by $\tan \theta = \left| \frac{m_{2} - m_{1}}{1 + m_{1} m_{2}} \right|$, assuming $1 + m_{1} m_{2} \neq 0$.
- The slope of the $x$-axis is zero, while the slope of a vertical line (parallel to the $y$-axis) is not defined.
<!-- TERMS: slope, gradient, inclination, angle, x-axis, y-axis, tangent, non-vertical line, coordinate plane -->