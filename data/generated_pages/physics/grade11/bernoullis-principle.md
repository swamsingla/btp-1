---
{
  "concept": "Bernoulli's Principle",
  "slug": "bernoullis-principle",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Fluid Mechanics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1429,
    "prompt_tokens": 5663,
    "total_tokens": 7092,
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
  "generated_at": "2026-10-18T21:56:50",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter2_021",
      "chapter": "chapter2",
      "section": "9.4 BERNOULLI'S PRINCIPLE"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter2_034",
      "chapter": "chapter2",
      "section": "9.5.1 Stokes' Law"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter2_006",
      "chapter": "chapter2",
      "section": "9.2.1 Pascal's Law"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 5,
    "words": 1009,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": []
  },
  "terms": [
    "bernoulli's principle",
    "venturi meter",
    "airplane lift",
    "incompressible fluid",
    "steady flow",
    "streamline",
    "pressure",
    "velocity",
    "height",
    "density",
    "kinetic energy",
    "potential energy",
    "viscosity",
    "equation of continuity",
    "work-energy theorem"
  ]
}
---

# Bernoulli's Principle

Bernoulli's Principle is a fundamental concept in fluid dynamics that describes the relationship between the pressure, velocity, and height of a moving fluid. Developed by the Swiss physicist Daniel Bernoulli in 1738, this principle is derived from the conservation of energy applied to fluids. It is a cornerstone of physics because it helps explain how fluids behave when they move through pipes or over surfaces, forming the basis for many real-world technologies.

## The Equation and Its Terms

Bernoulli's equation is a general expression that relates the pressure difference between two points in a pipe to both velocity changes and elevation changes. The equation is written as:

$P + \frac{1}{2} \rho v^2 + \rho g h = \text{constant}$

Here, $P$ represents the pressure of the fluid, $\rho$ is the density of the fluid, $v$ is the velocity of the fluid, $g$ is the acceleration due to gravity, and $h$ is the height of the fluid column. The equation states that as we move along a streamline, the sum of the pressure, the kinetic energy per unit volume $\frac{\rho v^2}{2}$, and the potential energy per unit volume $\rho gh$ remains a constant.

## The Assumption of Ideal Fluid

For Bernoulli's equation to hold true, certain conditions must be met. The equation assumes that the fluid is incompressible and that there is no energy lost due to friction. In reality, when fluids flow, some energy does get lost due to internal friction, a property called viscosity. The lost kinetic energy of the fluid gets converted into heat energy. Thus, Bernoulli's equation ideally applies to fluids with zero viscosity or non-viscous fluids. Another restriction is that the fluids must be incompressible, as the elastic energy of the fluid is also not taken into consideration. Bernoulli's equation also does not hold for non-steady or turbulent flows, because in that situation velocity and pressure are constantly fluctuating in time.

## The Venturi Meter

A practical application of Bernoulli's principle is the Venturi meter, which is used to measure the flow rate of a fluid. The Venturi meter consists of a pipe with a varying cross-sectional area. According to the equation of continuity, the velocity of the fluid must change as the cross-sectional area changes. A force is required to produce this acceleration, which is caused by the fluid surrounding it, and the pressure must be different in different regions. In the narrower section of the Venturi meter, the velocity of the fluid is higher, and the pressure is lower. This pressure difference can be measured and used to calculate the flow rate of the fluid.

## Airplane Lift

Another important application of Bernoulli's principle is the generation of lift on an airplane wing. The shape of an airplane wing is designed to be curved on the top and flatter on the bottom. When the airplane moves through the air, the wing is tilted slightly upward and its curved top surface makes the streamlines crowd together above the wing. As a result, the velocity of the air over the top of the wing is higher than the velocity of the air under the bottom. The air does not need to take the same time to travel over the top and the bottom; the faster flow above is a result of the wing's shape and tilt. According to Bernoulli's equation, the higher velocity of the air over the top of the wing results in a lower pressure. This pressure difference between the top and bottom of the wing creates an upward force, which is the lift that keeps the airplane in the air.

## Worked Example

Consider a fluid flowing through a pipe of varying cross-sectional area. Let the pipe be at varying heights. Suppose an incompressible fluid is flowing through the pipe in a steady flow. The velocity of the fluid must change as a consequence of the equation of continuity. A force is required to produce this acceleration, which is caused by the fluid surrounding it, and the pressure must be different in different regions.

Let us consider the flow at two regions, 1 and 2. Let $v_1$ be the speed at region 1 and $v_2$ be the speed at region 2. Let $h_1$ be the height at region 1 and $h_2$ be the height at region 2. Let $P_1$ be the pressure at region 1 and $P_2$ be the pressure at region 2. Let $\rho$ be the density of the fluid.

The work done on the fluid at region 1 is $W_1 = P_1 \Delta V$. The work done by the fluid at region 2 is $W_2 = P_2 \Delta V$. So the total work done on the fluid is $W_1 - W_2 = (P_1 - P_2) \Delta V$.

Part of this work goes into changing the kinetic energy of the fluid, and part goes into changing the gravitational potential energy. The change in gravitational potential energy is $\Delta U = \rho g \Delta V (h_2 - h_1)$. The change in its kinetic energy is $\Delta K = \frac{1}{2} \rho \Delta V (v_2^2 - v_1^2)$.

We can employ the work-energy theorem to this volume of the fluid and this yields:

$(P_1 - P_2) \Delta V = \frac{1}{2} \rho \Delta V (v_2^2 - v_1^2) + \rho g \Delta V (h_2 - h_1)$

We now divide each term by $\Delta V$ to obtain:

$(P_1 - P_2) = \frac{1}{2} \rho (v_2^2 - v_1^2) + \rho g (h_2 - h_1)$

We can rearrange the above terms to obtain:

$P_1 + \frac{1}{2} \rho v_1^2 + \rho g h_1 = P_2 + \frac{1}{2} \rho v_2^2 + \rho g h_2$

This is Bernoulli's equation.

### Numerical example

Water of density $\rho = 1000\ \mathrm{kg\,m^{-3}}$ flows through a horizontal pipe. In the wide section the speed is $v_1 = 2\ \mathrm{m\,s^{-1}}$ and the pressure is $P_1 = 2.0 \times 10^{5}\ \mathrm{Pa}$. The pipe narrows to one quarter of its area. By the equation of continuity $A_1 v_1 = A_2 v_2$, so $v_2 = 4 v_1 = 8\ \mathrm{m\,s^{-1}}$. The pipe is horizontal, so $h_1 = h_2$ and the height terms cancel:

$$ P_2 = P_1 + \frac{1}{2}\rho\left(v_1^2 - v_2^2\right) = 2.0 \times 10^{5} + \frac{1}{2}(1000)(4 - 64) = 2.0 \times 10^{5} - 3.0 \times 10^{4} = 1.7 \times 10^{5}\ \mathrm{Pa} $$

The pressure drops in the narrow section where the water moves faster, as the Venturi meter requires.

## Key points

- Bernoulli's principle relates the pressure, velocity, and height of a moving fluid.
- The equation is $P + \frac{1}{2} \rho v^2 + \rho g h = \text{constant}$.
- The equation assumes that the fluid is incompressible and that there is no energy lost due to friction.
- The Venturi meter is a practical application of Bernoulli's principle.
- The shape of an airplane wing is designed to generate lift.