# Implicit Differentiation

So far in your studies, you have mostly differentiated functions that are written in the form $y = f(x)$. However, it is not necessary that functions are always expressed in this form [S1]. There are many relationships between $x$ and $y$ that cannot be easily solved to isolate $y$. For instance, consider the equation $x + \sin(xy) - y = 0$ [S1]. In this case, it does not seem that there is an easy way to solve for $y$. Nevertheless, there is no doubt about the dependence of $y$ on $x$ in either of the cases. When a relationship between $x$ and $y$ is expressed in a way that it is easy to solve for $y$ and write $y = f(x)$, we say that $y$ is given as an explicit function of $x$. In the latter case, it is implicit that $y$ is a function of $x$ and we say that the relationship gives the function implicitly [S1].

## The Basic Idea

Implicit differentiation is the technique used to find $\frac{dy}{dx}$ when a relationship between $x$ and $y$ is given implicitly. Instead of solving for $y$ first, you differentiate the entire relationship directly with respect to $x$ [S1]. 

When you differentiate a term involving $y$, such as $y$ itself or $\sin(y)$, you must apply the chain rule. Since $y$ is a function of $x$, the derivative of $y$ with respect to $x$ is $\frac{dy}{dx}$. Therefore, the derivative of any term containing $y$ will be multiplied by $\frac{dy}{dx}$ [S1]. 

For example, if you differentiate $y$, you get $\frac{dy}{dx}$. If you differentiate $\sin(y)$, you get $\cos(y) \cdot \frac{dy}{dx}$. This is because the outer function is sine and the inner function is $y$, and the derivative of the inner function $y$ is $\frac{dy}{dx}$ [S1].

## Differentiating Constants

When you differentiate a relationship implicitly with respect to $x$, you treat every term as a function of $x$ [S1]. 

A constant is a function that takes a fixed value everywhere. For example, if you have the term $\pi$, it is a constant function taking the value $\pi$ everywhere with respect to $x$. The derivative of any constant is zero [S1]. 

So, if you have the equation $x - y = \pi$, and you differentiate both sides with respect to $x$, you get:
$$ \frac{d}{dx}(x - y) = \frac{d\pi}{dx} $$
This implies that:
$$ \frac{d}{dx}(x) - \frac{d}{dx}(y) = 0 $$
which further implies that:
$$ \frac{dy}{dx} = \frac{dx}{dx} = 1 $$
So, $\frac{dy}{dx} = 1$ [S1].

## Applying the Chain Rule

The chain rule is essential for implicit differentiation. When you differentiate a composite function, you multiply the derivative of the outer function by the derivative of the inner function [S1].

Consider the equation $y + \sin(y) = \cos(x)$. To find $\frac{dy}{dx}$, we differentiate the relationship directly with respect to $x$ [S1]. 

Differentiating the left side, we get:
$$ \frac{d}{dx}(y) + \frac{d}{dx}(\sin(y)) $$
Using the chain rule for the second term, we get:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} $$
Differentiating the right side, we get:
$$ \frac{d}{dx}(\cos(x)) = -\sin(x) $$
So, the equation becomes:
$$ \frac{dy}{dx} + \cos(y) \cdot \frac{dy}{dx} = -\sin(x) $$
Factoring out $\frac{dy}{dx}$, we get:
$$ \frac{dy}{dx} (1 + \cos(y)) = -\sin(x) $$
Solving for $\frac{dy}{dx}$, we get:
$$ \frac{dy}{dx} = -\frac{\sin(x)}{1 + \cos(y)} $$
This is valid where $y \neq (2n + 1)\pi$ [S1].

## Worked Example

Let us find $\frac{dy}{dx}$ for the equation $x^2 + xy + y^2 = 1$. 

First, we differentiate both sides with respect to $x$ [S1]. 

Differentiating $x^2$, we get $2x$. 

Differentiating $xy$, we use the product rule. The product rule states that the derivative of $uv$ is $u'v + uv'$, where $u$ and $v$ are functions of $x$. Here, $u = x$ and $v = y$. So, the derivative of $xy$ is:
$$ \frac{d}{dx}(x) \cdot y + x \cdot \frac{d}{dx}(y) = 1 \cdot y + x \cdot \frac{dy}{dx} = y + x\frac{dy}{dx} $$
Since $y$ is a function of $x$, the derivative of $y$ is $\frac{dy}{dx}$. 

Differentiating $y^2$, we use the chain rule. The derivative of $y^2$ is $2y \cdot \frac{dy}{dx}$ [S1]. 

Differentiating the constant $1$, we get $0$ [S1]. 

Putting it all together, we get:
$$ 2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0 $$
Now, we solve for $\frac{dy}{dx}$. Grouping the terms with $\frac{dy}{dx}$ on one side:
$$ x\frac{dy}{dx} + 2y\frac{dy}{dx} = -2x - y $$
Factoring out $\frac{dy}{dx}$:
$$ \frac{dy}{dx}(x + 2y) = -2x - y $$
Finally, solving for $\frac{dy}{dx}$:
$$ \frac{dy}{dx} = \frac{-2x - y}{x + 2y} $$

## Key points

*   Implicit differentiation is used when a relationship between $x$ and $y$ is given in a form that is not solved for $y$ [S1].
*   You differentiate the entire relationship directly with respect to $x$, treating $y$ as a function of $x$ [S1].
*   The derivative of any term containing $y$ is multiplied by $\frac{dy}{dx}$ due to the chain rule [S1].
*   The derivative of a constant is zero [S1].
*   When differentiating a product of $x$ and $y$, you must use the product rule, remembering that the derivative of $y$ is $\frac{dy}{dx}$ [S1].

<!-- TERMS: implicit differentiation, explicit function, chain rule, product rule, derivative, constant function, differential equation, continuous, differentiable, inverse trigonometric functions, exponential functions, logarithmic functions -->