---
{
  "concept": "Thermal Expansion",
  "slug": "thermal-expansion",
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
    "completion_tokens": 1503,
    "prompt_tokens": 6522,
    "total_tokens": 8025,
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
  "generated_at": "2026-10-19T00:25:09",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter3_010",
      "chapter": "chapter3",
      "section": "10.5 THERMAL EXPANSION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter4_016",
      "chapter": "chapter4",
      "section": "11.5 FIRST LAW OF THERMODYNAMICS"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1024,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "thermal expansion",
    "linear expansion",
    "area expansion",
    "volume expansion",
    "coefficient of linear expansion",
    "coefficient of volume expansion",
    "thermal stress",
    "anomalous expansion of water",
    "ideal gas"
  ]
}
---

# Thermal Expansion

Heating a substance usually makes it grow larger, while cooling makes it shrink. This change in a body's dimensions caused by a change in its temperature is called thermal expansion. Understanding this idea is important because it explains everyday events like a metallic jar lid loosening in hot water, or why bridges have expansion gaps. It also explains why water in lakes freezes from the top down, which saves aquatic life.

## Linear Expansion

When a substance is in the form of a long rod, the fractional change in its length is directly proportional to the change in temperature. The increase in length is called linear expansion. We define the coefficient of linear expansion, $\alpha_1$, as the constant of proportionality in this relationship, and it is characteristic of the material of the rod. For small changes, the fractional change in length, $\Delta l/l$, equals $\alpha_1$ multiplied by the change in temperature, $\Delta T$.

For example, if you take a steel rod and heat it, it will get longer. The exact amount of stretching depends on the material. If you compare copper and glass, copper expands about five times more than glass for the same rise in temperature.

## Area and Volume Expansion

The increase in the area of a body due to heating is called area expansion. If a rectangular sheet of length $a$ and breadth $b$ is heated, both $a$ and $b$ increase. The increase in area is given by $\Delta A = a \Delta b + b \Delta a + (\Delta a)(\Delta b)$. Since $\alpha_{1}\Delta T$ is very small, the term $(\Delta a)(\Delta b)$ is usually neglected. This leaves the fractional change in area divided by the change in temperature equal to $2\alpha_1$.

The increase in the volume of a body is called volume expansion. We define the coefficient of volume expansion, $\alpha_v$, as the fractional change in volume divided by the change in temperature. For most solids and liquids, this value is rather small. For instance, pyrex glass and invar have particularly low values of $\alpha_v$, while alcohol expands much more than mercury for the same temperature rise.

## Anomalous Expansion of Water

Water exhibits an anomalous behaviour compared to most other substances. It contracts on heating between $0\ °C$ and $4\ °C$. The volume of a given amount of water decreases as it is cooled from room temperature until its temperature reaches $4\ °C$. Below $4\ °C$, the volume increases, and therefore, the density decreases. This means that water has the maximum density at $4^{\circ}$ C.

This property has an important environmental effect. As a lake cools toward $4\ °C$, water near the surface loses energy to the atmosphere, becomes denser, and sinks. The warmer, less dense water near the bottom rises. However, once the colder water on top reaches a temperature below $4\ °C$, it becomes less dense and remains at the surface, where it freezes. If water did not have this property, lakes and ponds would freeze from the bottom up, which would destroy much of their animal and plant life.

## Expansion of Gases

Gases, at ordinary temperatures, expand more than solids and liquids. For liquids, the coefficient of volume expansion is relatively independent of the temperature. However, for gases it is dependent on temperature. For an ideal gas at constant pressure, the coefficient of volume expansion can be found from the ideal gas equation $PV = \mu RT$. This gives $\alpha_v = \frac{1}{T}$ for an ideal gas. At $0\ °C$, $\alpha_{v}=3.7\times10^{-3}\;K^{-1}$, which is much larger than that for solids and liquids. For a gas at room temperature and constant pressure, $\alpha_{v}$ is about $3300\times10^{-6}K^{-1}$, about two orders of magnitude larger than the coefficient of volume expansion of typical liquids.

## Thermal Stress

What happens if you prevent a rod from expanding by fixing its ends rigidly? The rod acquires a compressive strain due to the external forces provided by the rigid support at the ends. The corresponding stress set up in the rod is called thermal stress. The thermal stress developed is equal to Young's modulus multiplied by the compressive strain $\frac{\Delta l}{l} = \alpha_{l} \Delta T$.

## Worked example

A blacksmith needs to fit an iron ring onto the rim of a wooden wheel. The diameter of the rim is 5.243 m and the diameter of the iron ring is 5.231 m at a temperature of 27 °C. The coefficient of linear expansion for iron is $1.2 \times 10^{-5} \text{ K}^{-1}$. We can calculate the temperature the ring must be heated to so it fits.

The final length is given by $L_{T2} = L_{T1} [1 + \alpha_1 (T_2 - T_1)]$. Substituting the values:
$5.243 \text{ m} = 5.231 \text{ m} [1 + 1.20 \times 10^{-5} \text{ K}^{-1} (T_2 - 27^{\circ} \text{C})]$.
Solving for $T_2$ gives $T_2 = 218^{\circ} \text{C}$. Therefore, the blacksmith must heat the iron ring to 218 °C to make it fit the wooden wheel.

## Key points

*   Most substances expand on heating and contract on cooling, causing a change in their dimensions.
*   The fractional change in length, $\Delta l/l$, is directly proportional to the change in temperature, $\Delta T$, with the constant of proportionality being the coefficient of linear expansion, $\alpha_1$.
*   The fractional change in area divided by the change in temperature is approximately twice the linear expansivity, $2\alpha_1$.
*   The coefficient of volume expansion, $\alpha_v$, is characteristic of the substance but is not strictly a constant; it depends in general on temperature.
*   Water contracts on heating between $0\ °C$ and $4\ °C$, reaching its maximum density at $4^{\circ}$ C, which causes lakes to freeze from the top down.
*   For an ideal gas, the coefficient of volume expansion at constant pressure is $\alpha_v = \frac{1}{T}$.
*   If a rod is prevented from expanding, thermal stress is developed in the rod, given by the product of Young's modulus and the thermal strain.