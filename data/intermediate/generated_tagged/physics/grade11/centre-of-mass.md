# Centre of Mass

Imagine a large, heavy wooden crate being pushed across a rough floor. Even though the crate has many different parts, we can describe its overall motion by tracking a single, special point. This point is the centre of mass, and it acts as if all the mass of the object were concentrated at that exact spot. Understanding the centre of mass allows us to simplify the complex motion of extended bodies, treating them like single particles.

## Position of COM

The centre of mass is a specific point within a system of particles. To find its exact location, we calculate the mass-weighted mean of the positions of all the individual particles. For a simple two-particle system placed along the $x$-axis, the position $X$ of the centre of mass from an origin $O$ is given by the formula $X = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$ [S1]. 

This rule extends to any number of particles. If we have $n$ particles of masses $m_1, m_2, \ldots, m_n$ along a straight line, the position is $X = \frac{\sum m_i x_i}{\sum m_i}$ [S1]. For particles not lying in a straight line, we use coordinates in a plane or in space. In a plane, the centre of mass has coordinates $(X, Y)$ given by $X = \frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}$ and $Y = \frac{m_1 y_1 + m_2 y_2 + m_3 y_3}{m_1 + m_2 + m_3}$ [S1]. 

These equations can be combined into a single vector expression $\mathbf{R} = \frac{\sum m_i \mathbf{r}_i}{M}$ [S1]. Here, $\mathbf{r}_i$ is the position vector of the $i^{th}$ particle, $\mathbf{R}$ is the position vector of the centre of mass, and $M$ is the total mass of the system.

## Motion of COM

When we study the motion of extended bodies, the centre of mass is incredibly useful. A large class of problems involving extended bodies can be solved by treating them as rigid bodies, which are systems where the distances between all pairs of particles do not change. Because of this, the equations for the centre of mass apply to rigid bodies as well [S2]. 

For a continuous distribution of mass, like a solid steel rod, the discrete sum becomes an integral. The coordinates of the centre of mass are $X = \frac{1}{M} \int x \, dm$ [S1]. If we choose the centre of mass as the origin of our coordinate system, the position vector $\mathbf{R}$ becomes zero. This means the integral of the position vector over the entire mass is zero, or $\int \mathbf{r} \, dm = \mathbf{0}$ [S1].

## COM Frame

The COM frame is a special frame of reference where the origin is located exactly at the centre of mass of the system. In this frame of reference, the total momentum of the system is zero because the position vectors of the particles relative to the centre of mass sum to zero. 

For homogeneous bodies of regular shapes, we can use symmetry to locate the centre of mass easily. A homogeneous body is one with uniformly distributed mass. For a thin rod, a homogeneous ring, a disc, or a sphere, the centre of mass coincides with the geometric centre of the body. This happens because of reflection symmetry. For every small element of mass at a point $(x, y, z)$, there is an element of the same mass at the point $(-x, -y, -z)$, causing the integrals to cancel out [S1].

## System of Particles

A system of particles can be anything from a few isolated rocks to a massive rotating flywheel. The fundamental rule is that the total mass $M$ is the sum of all individual masses, $M = \sum m_i$ [S1]. 

If the particles have equal mass, the centre of mass lies exactly at the geometric centroid of their arrangement. For example, if three particles of equal mass form a triangle, the centre of mass coincides with the centroid of that triangle [S1]. However, if the masses are unequal, the centre of mass shifts toward the heavier particles.

### Worked example

Consider three particles of masses $m_1 = 100$ g, $m_2 = 150$ g, and $m_3 = 200$ g located at the vertices of an equilateral triangle with a side length of $0.5$ m [S1]. Using the coordinate axes as shown in the standard reference, the coordinates of the particles are $(x_1, y_1) = (0, 0)$, $(x_2, y_2) = (0.5, 0)$, and $(x_3, y_3) = (0.25, 0.25\sqrt{3})$.

To find the $X$ coordinate of the centre of mass, we apply the rule $X = \frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}$. Substituting the values, we get $X = \frac{100(0) + 150(0.5) + 200(0.25)}{100 + 150 + 200} = \frac{75 + 50}{450} = \frac{125}{450} = \frac{5}{18}$ m [S1].

To find the $Y$ coordinate, we use $Y = \frac{100(0) + 150(0) + 200(0.25\sqrt{3})}{450} = \frac{50\sqrt{3}}{450} = \frac{\sqrt{3}}{9}$ m [S1]. 

Thus, the centre of mass is located at $(\frac{5}{18}, \frac{\sqrt{3}}{9})$ m. Notice that because the masses are unequal, the centre of mass is not at the geometric centre of the triangle.

## Key points
- The centre of mass is the mass-weighted mean position of all the particles in a system.
- For a two-particle system, $X = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$ [S1].
- For a system of $n$ particles in space, $\mathbf{R} = \frac{\sum m_i \mathbf{r}_i}{M}$ [S1].
- For a continuous mass distribution, the sum becomes an integral: $\mathbf{R} = \frac{1}{M} \int \mathbf{r} \, dm$ [S1].
- In the COM frame, the origin is at the centre of mass, and the vector sum of the position vectors is zero: $\int \mathbf{r} \, dm = \mathbf{0}$ [S1].
- For homogeneous bodies with regular shapes, the centre of mass lies at the geometric centre due to reflection symmetry [S1].

<!-- TERMS: centre of mass, rigid body, system of particles, mass-weighted mean, position vector, homogeneous body, reflection symmetry, geometric centre, centre of mass frame -->