---
{
  "concept": "First Law of Thermodynamics",
  "slug": "first-law-of-thermodynamics",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Heat and Thermodynamics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1986,
    "prompt_tokens": 6099,
    "total_tokens": 8085,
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
  "generated_at": "2026-10-18T21:57:40",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter4_010",
      "chapter": "chapter4",
      "section": "11.4 HEAT, INTERNAL ENERGY AND WORK"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter4_014",
      "chapter": "chapter4",
      "section": "11.5 FIRST LAW OF THERMODYNAMICS"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter4_026",
      "chapter": "chapter4",
      "section": "11.8.2 Isothermal process"
    },
    {
      "ref": "S4",
      "passage_id": "g11_physics_part2_chapter4_027",
      "chapter": "chapter4",
      "section": "11.8.3 Adiabatic process"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 3,
    "words": 1454,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "internal energy",
    "heat",
    "work",
    "state variable",
    "isothermal process",
    "adiabatic process",
    "first law of thermodynamics",
    "latent heat",
    "atmospheric pressure"
  ]
}
---

# First Law of Thermodynamics

Energy is conserved. This means that energy cannot be created or destroyed; it can only change forms. The First Law of Thermodynamics takes this familiar idea and applies it specifically to heat and work. It tells us exactly how energy moves into and out of a system, like a gas in a cylinder. Understanding this law is essential because it explains how heat engines work and why energy transfers happen the way they do in the physical world.

## Internal Energy and the State of a System

To understand the First Law, we must first understand the internal energy of a system. A system is simply a specific portion of the universe we choose to study. The internal energy, denoted by $U$, is the total energy contained within that system. It is the sum of the kinetic and potential energies of all the molecules that make up the system, measured relative to the centre of mass of the system being at rest.

It is important to note what internal energy does not include. The kinetic energy of the system as a whole, such as a box of gas moving across the room, is not included. Internal energy only accounts for the random, disordered motion of the molecules inside the box. This includes translational motion from one point to another, as well as rotational and vibrational motion of the molecules.

A crucial property of internal energy is that it is a state variable. This means the value of $U$ depends only on the current state of the system, described by specific values of pressure, volume, and temperature. It does not depend on the path taken to reach that state.

## Heat and Work as Modes of Energy Transfer

The internal energy of a system can change through two distinct modes of energy transfer: heat and work. It is vital to distinguish between the internal energy of a system and the energy transferred to it. Heat is energy in transit. It is not a property of the system itself. A statement like 'a gas has a certain amount of heat' is meaningless. A gas does, however, have a certain amount of internal energy. Similarly, work is also energy in transit, not a property of the system. We can say 'a certain amount of heat is supplied' or 'a certain amount of work was done', but we cannot say the system *has* work or heat.

Heat is the energy transferred due to a temperature difference between the system and its surroundings. If a system is placed in contact with a body at a higher temperature, heat flows from the hotter body to the system, increasing the system's internal energy. Conversely, if the surroundings are at a lower temperature, heat flows from the system to the surroundings.

Work is energy transfer brought about by means that do not involve a temperature difference. For a gas in a cylinder, work is done when the piston is pushed down or pulled up. If the piston is pushed down, work is done on the system, increasing its internal energy. If the gas expands and pushes the piston up, the system does work on the surroundings, decreasing its internal energy.

## The First Law Equation

The First Law of Thermodynamics is simply the general law of conservation of energy applied to a thermodynamic system. It states that the heat supplied to a system goes partly into increasing the internal energy of the system and the rest into doing work on the environment.

Let $\Delta Q$ be the heat supplied to the system by the surroundings. Let $\Delta W$ be the work done by the system on the surroundings. Let $\Delta U$ be the change in internal energy of the system.

The general principle of conservation of energy then implies:
$$ \Delta Q = \Delta U + \Delta W $$

This equation can be rearranged into a more useful form:
$$ \Delta Q - \Delta W = \Delta U $$

In this equation, $\Delta Q - \Delta W$ is path independent, even though $\Delta Q$ and $\Delta W$ individually depend on the path taken. This is because $\Delta U$ depends only on the initial and final states of the system.

For a gas in a cylinder with a movable piston, the work done by the system against a constant pressure $P$ is given by the change in volume $\Delta V$. Thus, $\Delta W = P \Delta V$. Substituting this into the First Law gives:
$$ \Delta Q = \Delta U + P \Delta V $$

## Thermodynamic Processes

The First Law applies to any process, but it is particularly useful for analyzing specific thermodynamic processes. A thermodynamic process is a path taken by a system from an initial state to a final state.

### Isothermal Process

An isothermal process is one in which the temperature of the system remains constant. For an ideal gas, the internal energy depends only on temperature. Therefore, in an isothermal process, there is no change in internal energy, meaning $\Delta U = 0$.

From the First Law, $\Delta Q = \Delta W$. The heat supplied to the gas is used entirely by the gas in doing work on the environment. The work done by the gas during an isothermal expansion from volume $V_1$ to $V_2$ is given by the integral of pressure with respect to volume:
$$ W = \int_{V_1}^{V_2} P \, dV = \mu R T \ln \frac{V_2}{V_1} $$
where $\mu$ is the number of moles, $R$ is the gas constant, and $T$ is the temperature.

### Adiabatic Process

An adiabatic process is one in which the system is insulated from the surroundings, meaning no heat is absorbed or released, so $\Delta Q = 0$. From the First Law, this implies that work done by the gas results in a decrease in its internal energy, and hence its temperature for an ideal gas.

For an adiabatic process of an ideal gas, the relationship between pressure and volume is given by:
$$ P V^\gamma = \text{const} $$
where $\gamma$ is the ratio of specific heats at constant pressure and constant volume, $\gamma = \frac{C_p}{C_v}$.

The work done by the gas in an adiabatic process from state 1 to state 2 is:
$$ W = \frac{1}{1 - \gamma} \left[ P_2 V_2 - P_1 V_1 \right] = \frac{\mu R (T_1 - T_2)}{\gamma - 1} $$
If work is done by the gas ($W > 0$), the temperature of the gas decreases ($T_2 < T_1$). Conversely, if work is done on the gas ($W < 0$), the temperature of the gas rises ($T_2 > T_1$).

## Worked Example

Consider 1 gram of water changing from its liquid to vapour phase at atmospheric pressure. The measured latent heat of water is $2256$ J/g. Therefore, for 1 gram of water, $\Delta Q = 2256$ J.

At atmospheric pressure, 1 g of water has a volume of $1$ cm$^3$ in the liquid phase and $1671$ cm$^3$ in the vapour phase. The work done by the system is:
$$ \Delta W = P (V_g - V_l) = 1.013 \times 10^5 \times (1671 - 1) \times 10^{-6} = 169.2 \text{ J} $$

Using the First Law, the change in internal energy is:
$$ \Delta U = \Delta Q - \Delta W = 2256 - 169.2 = 2086.8 \text{ J} $$

This example shows that most of the heat supplied goes into increasing the internal energy of the water during the phase transition.

## Key points

- Internal energy $U$ is the sum of the kinetic and potential energies of the molecules in a system, measured relative to the centre of mass of the system being at rest.
- Internal energy is a state variable, meaning its value depends only on the current state of the system, not on the path taken to reach that state.
- Heat is energy in transit due to a temperature difference, while work is energy in transit brought about by means that do not involve a temperature difference.
- The First Law of Thermodynamics states that $\Delta Q = \Delta U + \Delta W$, or equivalently, $\Delta Q - \Delta W = \Delta U$.
- In an isothermal process, $\Delta U = 0$, so $\Delta Q = \Delta W$.
- In an adiabatic process, $\Delta Q = 0$, so $\Delta W = -\Delta U$.
- For a gas in a cylinder, the work done against a constant pressure $P$ is $\Delta W = P \Delta V$.