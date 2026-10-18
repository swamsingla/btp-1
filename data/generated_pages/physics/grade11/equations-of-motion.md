---
{
  "concept": "Equations of Motion",
  "slug": "equations-of-motion",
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
    "completion_tokens": 1897,
    "prompt_tokens": 8054,
    "total_tokens": 9951,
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
  "generated_at": "2026-10-19T00:41:26",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter2_011",
      "chapter": "chapter2",
      "section": "2.4 KINEMATIC EQUATIONS FOR UNIFORMLY ACCELERATED MOTION"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1223,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "sections: no 'key points' section",
      "arithmetic: '0 = 25 + 20' -- 0 is 0, the page writes 25 + 20",
      "arithmetic: '0 = 25 + 20' -- 0 is 0, the page writes 25 + 20"
    ]
  },
  "terms": [
    "uniformly accelerated motion",
    "kinematic equations",
    "displacement",
    "initial velocity",
    "final velocity",
    "acceleration",
    "average velocity",
    "free fall",
    "reaction time"
  ]
}
---

# Equations of Motion

Equations of motion are mathematical formulas that connect displacement, time, initial velocity, final velocity, and acceleration for objects moving with uniform acceleration. These equations are essential tools in physics because they allow you to calculate the exact state of a moving object without having to draw a graph every time you need an answer. When an object moves along a straight line and its speed changes by the exact same amount every second, these three simple equations give you the exact distance covered, the final speed, or the time taken, making them incredibly powerful for solving real-world problems.

## Graphical Derivation of the Second Equation

One way to understand how these equations are built is by looking at the area under a velocity-time graph. For an object moving with uniform acceleration, the line on the graph is a straight line, and the area under this line represents the displacement. To find this area, you can split the shape into a triangle and a rectangle. The area of the rectangle is the base times the height, which is the initial velocity multiplied by the time, $v_{0} t$. The area of the triangle is one-half times the base times the height, which is $\frac{1}{2} a t^{2}$. Adding these two areas together gives the total displacement, $x = v_{0} t + \frac{1}{2} a t^{2}$.

## The Three Standard Equations

The set of equations that connect these five quantities $v_{0}$, $v$, $a$, $t$ and $x$ are the kinematic equations of rectilinear motion for constant acceleration. The first equation relates the final velocity to the initial velocity, acceleration, and time. It is written as $v = v_{0} + a t$. The second equation relates the displacement to the initial velocity, acceleration, and time. It is written as $x = v_{0} t + \frac{1}{2} a t^{2}$. The third equation relates the final velocity and the initial velocity directly to the acceleration and the displacement, completely eliminating the time variable. It is written as $v^{2} = v_{0}^{2} + 2 a x$.

## Average Velocity and the Third Equation

The second equation can also be written in a form that uses average velocity. The average velocity is the arithmetic mean of the initial and final velocities, $\overline{v} = \frac{v + v_{0}}{2}$, which is only true when acceleration is constant. Multiplying this average velocity by the time gives the displacement, $x = \frac{v + v_{0}}{2} t$. To get the third equation, you can substitute the expression for time from the first equation, $t = \frac{v - v_{0}}{a}$, into this average velocity equation. This gives $x = \frac{v + v_{0}}{2} \left(\frac{v - v_{0}}{a}\right)$. Simplifying the numerator gives $v^{2} - v_{0}^{2}$, leading to the third equation, $v^{2} = v_{0}^{2} + 2 a x$.

## General Equations with Initial Position

The standard equations are obtained by assuming that at $t=0$, the position of the particle, $x$ is 0. However, you can obtain a more general equation if you take the position coordinate at $t=0$ as a nonzero value, say $x_{0}$. In this case, the standard equations are modified by replacing $x$ with $x - x_{0}$. The general form of the second equation becomes $x = x_{0} + v_{0} t + \frac{1}{2} a t^{2}$. The general form of the third equation becomes $v^{2} = v_{0}^{2} + 2 a (x - x_{0})$.

## Application to Free Fall

Free fall is a specific case of motion with uniform acceleration where an object is released near the surface of the Earth and air resistance is neglected. The magnitude of the acceleration due to gravity is represented by $g$. If the height through which the object falls is small compared to the earth's radius, $g$ can be taken to be constant, equal to $9.8 \, m s^{-2}$. If you assume the motion is in the negative y-direction, the acceleration is $a = -g = -9.8 \, m s^{-2}$. If the object is released from rest at $y = 0$, then $v_{0} = 0$. The equations of motion for free fall become $v = -9.8 t$, $y = -4.9 t^{2}$, and $v^{2} = -19.6 y$.

## Stopping Distance of Vehicles

When brakes are applied to a moving vehicle, the distance it travels before stopping is called the stopping distance. This distance is an important factor for road safety and depends on the initial velocity and the deceleration caused by the braking. To derive an expression for the stopping distance, you can use the equation $v^{2} = v_{0}^{2} + 2 a x$ and note that the final velocity $v$ is 0. This gives the stopping distance as $d_{s} = \frac{-v_{0}^{2}}{2 a}$. Thus, the stopping distance is proportional to the square of the initial velocity. Doubling the initial velocity increases the stopping distance by a factor of 4 for the same deceleration.

## Reaction Time

Reaction time is the time a person takes to observe, think, and act in a situation that demands immediate action. You can measure your reaction time by a simple experiment using a ruler. When a person is driving and a situation suddenly demands action, the time elapsed before they slam the brakes of the car is the reaction time. The ruler drops under free fall, so the initial velocity $v_{o}$ is 0 and the acceleration $a$ is $-g = -9.8 \, m s^{-2}$. The distance $d$ travelled by the ruler (measured downwards) and the reaction time $t_{r}$ are related by the equation $d = \frac{1}{2} g t_{r}^{2}$. Solving for the reaction time gives $t_{r} = \sqrt{\frac{2 d}{g}}$.

## Worked Example

Imagine a ball is thrown vertically upwards with a velocity of $20 \, m s^{-1}$ from the top of a multistorey building. The height of the point from where the ball is thrown is $25.0 \, m$ from the ground. You want to find out how high the ball will rise and how long it will be before it hits the ground. Let us take the y-axis in the vertically upward direction with zero at the ground. The initial velocity is $v_{0} = +20 \, m s^{-1}$, the acceleration is $a = -g = -10 \, m s^{-2}$ (taking $g \approx 10 \, m s^{-2}$ for simplicity), and the final velocity at the highest point is $v = 0 \, m s^{-1}$. To find the maximum height, you can use the equation $v^{2} = v_{0}^{2} + 2 a (y - y_{0})$. Substituting the values gives $0 = (20)^{2} + 2 (-10) (y - y_{0})$. Solving this equation gives $(y - y_{0}) = 20 \, m$, so the ball rises 20 m above the top of the building, which is 45 m above the ground.

To find the total time before the ball hits the ground, you can use the second equation $y = y_{0} + v_{0} t + \frac{1}{2} a t^{2}$. The initial position is $y_{0} = 25 \, m$ and the final position is $y = 0 \, m$. Substituting these values gives $0 = 25 + 20 t + \frac{1}{2} (-10) t^{2}$. This simplifies to $0 = 25 + 20 t - 5 t^{2}$. Solving this quadratic equation for $t$ gives $t = 5 \, s$.

## Key points

- For motion in a straight line with constant acceleration, the five quantities $v_{0}$, $v$, $a$, $t$ and $x$ are connected by three equations.
- The first equation is $v = v_{0} + a t$, the second is $x = v_{0} t + \frac{1}{2} a t^{2}$, and the third is $v^{2} = v_{0}^{2} + 2 a x$.
- The area under a velocity-time graph gives the displacement, and the average velocity is $\frac{v + v_{0}}{2}$ when acceleration is constant.
- If the position at $t=0$ is $x_{0}$, replace $x$ by $x - x_{0}$ in the equations.
- Free fall near the Earth is motion with constant acceleration $g \approx 9.8 \, m s^{-2}$ directed downwards.
- The stopping distance of a vehicle is proportional to the square of its initial velocity.
