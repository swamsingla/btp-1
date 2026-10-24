# Modulus and Argument of a Complex Number

Complex numbers are a powerful tool in mathematics, allowing us to represent quantities that have both magnitude and direction. While standard arithmetic deals with simple real numbers, complex numbers introduce a new dimension to problem-solving. Understanding the size and orientation of these numbers is essential for higher-level mathematics and engineering applications.

## The Modulus

The modulus of a complex number represents its magnitude or absolute value. If we have a complex number $z = a + ib$, the modulus, denoted by $|z|$, is defined as the non-negative real number $\sqrt{a^2 + b^2}$, i.e., $|z| = \sqrt{a^2 + b^2}$ [S1]. This is derived from the Pythagorean theorem, treating the real part $a$ as the base and the imaginary part $b$ as the height.

For example, if we take the complex number $3 + i$, its modulus is calculated as $\left| 3 + i \right| = \sqrt{3^2 + 1^2} = \sqrt{10}$ [S1]. Similarly, for $2 - 5i$, the modulus is $\left| 2 - 5i \right| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$ [S1].

## The Argument

The argument of a complex number, denoted as $\arg(z)$, represents the angle that the line from the origin to the point $(a, b)$ makes with the positive real axis. It is calculated using the inverse tangent of the imaginary part divided by the real part, i.e., $\arg(z) = \tan^{-1}(b/a)$ [S1].

It is important to note that the argument depends on the quadrant in which the complex number lies. The formula $\tan^{-1}(b/a)$ gives the reference angle, but the actual angle must be adjusted based on the signs of $a$ and $b$.

## Polar Form

Complex numbers can be expressed in polar form, which is highly useful for multiplication and division. In polar form, a complex number is written as $z = r(\cos \theta + i \sin \theta)$, where $r$ is the modulus and $\theta$ is the argument.

This representation simplifies many complex calculations. For instance, multiplying two complex numbers in polar form involves multiplying their moduli and adding their arguments.

## Worked Example

Let us find the modulus and argument of the complex number $2 - 3i$.

First, we calculate the modulus:
$|2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$ [S1].

Next, we find the argument:
$\arg(2 - 3i) = \tan^{-1}(-3/2)$ [S1].

Since the complex number lies in the fourth quadrant (positive real part, negative imaginary part), the argument is negative or can be expressed as $2\pi - \tan^{-1}(3/2)$.

## Key points

* The modulus of a complex number $z = a + ib$ is $|z| = \sqrt{a^2 + b^2}$ [S1].
* The argument of $z$ is $\arg(z) = \tan^{-1}(b/a)$ [S1].
* The conjugate of $z$, denoted $\bar{z}$, is $a - ib$ [S1].
* The multiplicative inverse of a non-zero complex number $z$ is $z^{-1} = \frac{\bar{z}}{|z|^2}$ [S1].
* The standard equation of an ellipse with centre at the origin and major axis along the x-axis is $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ [S2].

<!-- TERMS: modulus, argument, complex number, modulus, conjugate, multiplicative inverse, polar form, ellipse, standard equation, major axis, minor axis, eccentricity, focus, vertex -->