# Distance of a Point from a Line

The distance of a point from a line is the length of the perpendicular drawn from the point to the line [S1]. This concept is essential for understanding spatial relationships in coordinate geometry, which is a core part of your Grade 11 maths curriculum. Imagine you are standing at a specific location on a map and want to know the shortest distance to a straight road; this shortest distance is always measured at a 90-degree angle to the road.

## The General Formula

When a line is given in the general form $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$, we can find the shortest distance to any point $\mathrm{P}(x_1, y_1)$ using a specific mathematical rule [S1]. The perpendicular distance $d$ is calculated by taking the absolute value of the expression $A x_1 + B y_1 + C$ and dividing it by the square root of $A^2 + B^2$. 

This gives us the formula:
$$ d = \frac {\left| \mathrm{A} x _ {1} + \mathrm{B} y _ {1} + \mathrm{C} \right|}{\sqrt {\mathrm{A} ^ {2} + \mathrm{B} ^ {2}}} $$
The absolute value bars ensure that the distance is always a positive number, regardless of which side of the line the point lies on.

## Applying the Formula to a Line

To use this rule, you must first identify the coefficients $A$, $B$, and $C$ from the equation of the line, and the coordinates $x_1$ and $y_1$ of the point [S1]. Let us look at an everyday scenario to make this concrete. Suppose a delivery drone is flying at the exact coordinates $(3, -5)$ and needs to drop a package exactly perpendicular to a straight highway represented by the line $3x - 4y - 26 = 0$. 

By comparing the equation of the highway to the general form, we can see that $A = 3$, $B = -4$, and $C = -26$ [S1]. Substituting these values into the distance formula, we get $d = \frac {|3(3) + (-4)(-5) - 26|}{\sqrt{3^2 + (-4)^2}}$. Simplifying the numerator gives us $|9 + 20 - 26| = |3|$, and the denominator gives us $\sqrt{9 + 16} = \sqrt{25} = 5$. Therefore, the shortest distance from the drone to the highway is $\frac{3}{5}$ units.

## Distance Between Two Parallel Lines

The concept of perpendicular distance is also crucial when determining the separation between two parallel lines [S2]. Parallel lines have equal slopes, which means they never intersect and maintain a constant distance from each other at all points. 

If you are given two parallel lines in the slope-intercept form, $y = mx + c_1$ and $y = mx + c_2$, the distance between them can be found by drawing a perpendicular from any point on the first line to the second line [S2]. The resulting formula for the distance $d$ is:
$$ d = \frac {\left| c _ {1} - c _ {2} \right|}{\sqrt {1 + m ^ {2}}} $$
This formula works because the difference in the y-intercepts ($c_1 - c_2$) represents the vertical gap between the lines, which is then adjusted by the angle of the slope $m$.

## Worked Example

Let us apply the general formula to a new problem to solidify our understanding. Imagine a straight railway track running perfectly parallel to a riverbank. The riverbank is represented by the line $4x + 3y - 30 = 0$, and a specific tree on the bank is located at the point $(3, 2)$ [S1]. 

First, we identify our values. Comparing $4x + 3y - 30 = 0$ to the general form $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$, we find that $A = 4$, $B = 3$, and $C = -30$ [S1]. The tree's coordinates give us $x_1 = 3$ and $y_1 = 2$. 

Plugging these into the distance formula, we calculate the numerator: $|4(3) + 3(2) - 30| = |12 + 6 - 30| = |-12| = 12$. For the denominator, we calculate $\sqrt{4^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = 5$. Dividing the numerator by the denominator gives us $d = \frac{12}{5}$, meaning the tree is exactly 2.4 units away from the railway track.

## Key points
- The shortest distance from a point to a line is the length of the perpendicular segment connecting them.
- For a line $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$ and a point $\mathrm{P}(x_1,y_1)$, the distance is $d = \frac {\left| \mathrm{A} x _ {1} + \mathrm{B} y _ {1} + \mathrm{C} \right|}{\sqrt {\mathrm{A} ^ {2} + \mathrm{B} ^ {2}}}$.
- The absolute value ensures the distance is always a positive scalar quantity.
- For two parallel lines $\mathrm{Ax} + \mathrm{By} + \mathrm{C}_1 = 0$ and $\mathrm{Ax} + \mathrm{By} + \mathrm{C}_2 = 0$, the distance is $d = \frac {|C_1 - C_2|}{\sqrt{A^2 + B^2}}$.

<!-- TERMS: perpendicular distance, general form, slope-intercept form, parallel lines, absolute value, coefficient -->