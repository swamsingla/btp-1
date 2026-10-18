---
{
  "concept": "Centre of Mass",
  "slug": "centre-of-mass",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Mechanics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1645,
    "prompt_tokens": 6417,
    "total_tokens": 8062,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    1050,
    1450
  ],
  "generated_at": "2026-10-18T21:57:02",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter6_011",
      "chapter": "chapter6",
      "section": "6.2 CENTRE OF MASS"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter6_001",
      "chapter": "chapter6",
      "section": "6.1 INTRODUCTION"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 993,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "centre of mass",
    "rigid body",
    "system of particles",
    "mass-weighted mean",
    "position vector",
    "homogeneous body",
    "reflection symmetry",
    "geometric centre",
    "centre of mass frame"
  ]
}
---

# Centre of Mass

Imagine a large, heavy wooden crate being pushed across a rough floor. Even though the crate has many different parts, we can describe its overall motion by tracking a single, special point. This point is the centre of mass, and it acts as if all the mass of the object were concentrated at that exact spot. Understanding the centre of mass allows us to simplify the complex motion of extended bodies, treating them like single particles.

## Position of COM

The centre of mass is a specific point within a system of particles. To find its exact location, we calculate the mass-weighted mean of the positions of all the individual particles. For a simple two-particle system placed along the $x$-axis, the position $X$ of the centre of mass from an origin $O$ is given by the formula $X = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$. 

This rule extends to any number of particles. If we have $n$ particles of masses $m_1, m_2, \ldots, m_n$ along a straight line, the position is $X = \frac{\sum m_i x_i}{\sum m_i}$. For particles not lying in a straight line, we use coordinates in a plane or in space. In a plane, the centre of mass has coordinates $(X, Y)$ given by $X = \frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}$ and $Y = \frac{m_1 y_1 + m_2 y_2 + m_3 y_3}{m_1 + m_2 + m_3}$. 

These equations can be combined into a single vector expression $\mathbf{R} = \frac{\sum m_i \mathbf{r}_i}{M}$. Here, $\mathbf{r}_i$ is the position vector of the $i^{th}$ particle, $\mathbf{R}$ is the position vector of the centre of mass, and $M$ is the total mass of the system.

## Motion of COM

When we study the motion of extended bodies, the centre of mass is incredibly useful. A large class of problems involving extended bodies can be solved by treating them as rigid bodies, which are systems where the distances between all pairs of particles do not change. A rigid body is simply a very large number of particles, so the same equations for the centre of mass apply to it. 

For a continuous distribution of mass, like a solid steel rod, the discrete sum becomes an integral. The coordinates of the centre of mass are $X = \frac{1}{M} \int x \, dm$. If we choose the centre of mass as the origin of our coordinate system, the position vector $\mathbf{R}$ becomes zero. This means the mass-weighted integral of the position vector over the entire body is zero, or $\int \mathbf{r} \, dm = \mathbf{0}$.

When the particles move, the centre of mass moves too. Its velocity is $\mathbf{V} = \frac{\sum m_i \mathbf{v}_i}{M}$, so the total momentum of the system is $M\mathbf{V}$, the same as that of a single particle of mass $M$ moving with the centre of mass.

## COM Frame

The COM frame is a special frame of reference where the origin is located exactly at the centre of mass of the system. In this frame of reference, the mass-weighted sum of the position vectors of the particles is zero. Since the centre of mass is at rest in its own frame, the total momentum of the system is also zero there. 

For homogeneous bodies of regular shapes, we can use symmetry to locate the centre of mass easily. A homogeneous body is one with uniformly distributed mass. For a thin rod, a homogeneous ring, a disc, or a sphere, the centre of mass coincides with the geometric centre of the body. This happens because of symmetry about that centre. Taking the geometric centre as the origin, for every small element of mass at a point $(x, y, z)$ there is an element of the same mass at the point $(-x, -y, -z)$, causing the integral $\int \mathbf{r}\,dm$ to cancel out.

## System of Particles

A system of particles can be anything from a few isolated rocks to a massive rotating flywheel. The fundamental rule is that the total mass $M$ is the sum of all individual masses, $M = \sum m_i$. 

If the particles have equal mass, the centre of mass lies exactly at the geometric centroid of their arrangement. For example, if three particles of equal mass form a triangle, the centre of mass coincides with the centroid of that triangle. However, if the masses are unequal, the centre of mass shifts toward the heavier particles.

### Worked example

Consider three particles of masses $m_1 = 100$ g, $m_2 = 150$ g, and $m_3 = 200$ g located at the vertices of an equilateral triangle with a side length of $0.5$ m. Place $m_1$ at the origin with the side joining $m_1$ and $m_2$ along the $x$-axis. The coordinates of the particles are $(x_1, y_1) = (0, 0)$, $(x_2, y_2) = (0.5, 0)$, and $(x_3, y_3) = (0.25, 0.25\sqrt{3})$.

To find the $X$ coordinate of the centre of mass, we apply the rule $X = \frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{m_1 + m_2 + m_3}$. Substituting the values, we get $X = \frac{100(0) + 150(0.5) + 200(0.25)}{100 + 150 + 200} = \frac{75 + 50}{450} = \frac{125}{450} = \frac{5}{18}$ m.

To find the $Y$ coordinate, we use $Y = \frac{100(0) + 150(0) + 200(0.25\sqrt{3})}{450} = \frac{50\sqrt{3}}{450} = \frac{\sqrt{3}}{9}$ m. 

Thus, the centre of mass is located at $(\frac{5}{18}, \frac{\sqrt{3}}{9})$ m. Notice that because the masses are unequal, the centre of mass is not at the geometric centre of the triangle.

## Key points
- The centre of mass is the mass-weighted mean position of all the particles in a system.
- For a two-particle system, $X = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.
- For a system of $n$ particles in space, $\mathbf{R} = \frac{\sum m_i \mathbf{r}_i}{M}$.
- For a continuous mass distribution, the sum becomes an integral: $\mathbf{R} = \frac{1}{M} \int \mathbf{r} \, dm$.
- In the COM frame, the origin is at the centre of mass, and the mass-weighted sum of the position vectors is zero: $\int \mathbf{r} \, dm = \mathbf{0}$.
- The total momentum of a system is $M\mathbf{V}$, where $\mathbf{V}$ is the velocity of the centre of mass.
- For homogeneous bodies with regular shapes, the centre of mass lies at the geometric centre because of symmetry.