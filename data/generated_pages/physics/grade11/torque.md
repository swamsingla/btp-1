---
{
  "concept": "Torque and Moment of Force",
  "slug": "torque",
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
    "completion_tokens": 1312,
    "prompt_tokens": 3571,
    "total_tokens": 4883,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    850,
    1450
  ],
  "generated_at": "2026-10-19T00:25:19",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter6_042",
      "chapter": "chapter6",
      "section": "6.7.1 Moment of force (Torque)"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 894,
    "target_words": [
      850,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "torque",
    "moment of force",
    "couple",
    "position vector",
    "perpendicular distance",
    "right handed screw rule"
  ]
}
---

# Torque and Moment of Force

You already know that force is needed to change the translational state of a body, i.e. to produce linear acceleration. But what happens when you push a door open, or tighten a nut with a spanner? The door rotates, and the nut spins. This turning effect of force is the central idea of rotational motion. The rotational analogue of force in linear motion is moment of force. It is also referred to as torque or couple. We shall use the words moment of force and torque interchangeably.

## The Door and the Hinges

To understand why the position and direction of a force matter in rotation, consider the everyday situation of opening a door. A door is a rigid body which can rotate about a fixed vertical axis passing through the hinges. What makes the door rotate? It is clear that unless a force is applied the door does not rotate. But any force does not do the job. A force applied to the hinge line cannot produce any rotation at all, whereas a force of given magnitude applied at right angles to the door at its outer edge is most effective in producing rotation. It is not the force alone, but how and where the force is applied is important in rotational motion.

## The Vector Product

If a force acts on a single particle at a point P whose position with respect to the origin O is given by the position vector $\mathbf{r}$, the moment of the force acting on the particle with respect to the origin O is defined as the vector product

$$
\boldsymbol {\tau} = \mathbf {r} \times \mathbf {F}
$$

The moment of force (or torque) is a vector quantity. The symbol $\tau$ stands for the Greek letter tau. The magnitude of $\tau$ is

$$
\tau = r F \sin \theta
$$

where $r$ is the magnitude of the position vector $\mathbf{r}$, i.e. the length OP, $F$ is the magnitude of force $\mathbf{F}$ and $\theta$ is the angle between $\mathbf{r}$ and $\mathbf{F}$ as shown.

## Magnitude and Direction

The magnitude of the moment of force may be written

$$
\tau = (r \sin \theta) F = r _ {\perp} F
$$

or

$$
\tau = r F \sin \theta = r F _ {\perp}
$$

where $r_{\perp} = r\sin \theta$ is the perpendicular distance of the line of action of $\mathbf{F}$ from the origin and $F_{\perp}(= F\sin \theta)$ is the component of $\mathbf{F}$ in the direction perpendicular to $\mathbf{r}$.

The direction of $\boldsymbol{\tau}$ is perpendicular to the plane containing $\mathbf{r}$ and $\mathbf{F}$, and its direction is given by the right handed screw rule.

## Zero Torque

Note that $\tau = 0$ if $r = 0$, $F = 0$ or $\theta = 0^{\circ}$ or $180^{\circ}$. Thus, the moment of a force vanishes if either the magnitude of the force is zero, or if the line of action of the force passes through the origin. One may note that since $\mathbf{r} \times \mathbf{F}$ is a vector product, properties of a vector product of two vectors apply to it. If the direction of $\mathbf{F}$ is reversed, the direction of the moment of force is reversed. If directions of both $\mathbf{r}$ and $\mathbf{F}$ are reversed, the direction of the moment of force remains the same.

## Units and Dimensions

Moment of force has dimensions $M L^{2} T^{-2}$. Its dimensions are the same as those of work or energy. It is, however, a very different physical quantity than work. Moment of a force is a vector, while work is a scalar. The SI unit of moment of force is newton metre (N m).

## Worked example

Consider a spanner of length 40 cm, or 0.40 m, used to tighten a nut. A mechanic applies a force of 20 N at the very end of the spanner, pushing down at a right angle. The position vector $\mathbf{r}$ points from the centre of the nut to the mechanic's hand, and the force $\mathbf{F}$ points straight down. Because the angle $\theta$ between the position vector and the force is $90^{\circ}$, the perpendicular distance $r_{\perp}$ is simply the length of the spanner. The magnitude of the torque is therefore $\tau = (0.40) \times (20)$. This gives a torque of 8 N m. If the same 20 N force were instead applied directly at the centre of the nut, the perpendicular distance $r_{\perp}$ would be zero, and the torque would vanish.

## Key points

- The moment of force, or torque, is the rotational analogue of force in linear motion.
- It is defined by the vector product $\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}$.
- The magnitude is given by $\tau = r F \sin \theta$.
- It can also be written as $\tau = r_{\perp} F$, where $r_{\perp}$ is the perpendicular distance from the origin to the line of action of the force.
- The SI unit of moment of force is the newton metre (N m).
- The moment of force vanishes if the force is zero, the distance is zero, or the force acts along the line of the position vector.