---
{
  "concept": "Work-Energy Theorem",
  "slug": "work-energy-theorem",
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
    "completion_tokens": 1392,
    "prompt_tokens": 4852,
    "total_tokens": 6244,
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
  "generated_at": "2026-10-19T00:41:56",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter5_015",
      "chapter": "chapter5",
      "section": "5.6 THE WORK-ENERGY THEOREM FOR A VARIABLE FORCE"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter5_007",
      "chapter": "chapter5",
      "section": "5.2 NOTIONS OF WORK AND KINETIC ENERGY: THE WORK-ENERGY THEOREM"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part1_chapter5_053",
      "chapter": "chapter5",
      "section": "5.6 Underline the correct alternative :"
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
    "explanatory_paragraphs_without_a_citation": 7,
    "words": 1072,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 3,
    "ok": false,
    "structural_problems": []
  },
  "terms": [
    "work-energy theorem",
    "kinetic energy",
    "net force",
    "variable force",
    "natural logarithm",
    "scalar equation",
    "vector equation",
    "newton's second law"
  ]
}
---

# Work-Energy Theorem

The work-energy theorem is a powerful principle in physics that connects the work done by a force on an object to the change in its kinetic energy. It tells us that the net work done on an object is exactly equal to the change in its kinetic energy. This theorem is incredibly useful for solving problems where the forces acting on an object might change over time or space, saving us from having to deal with complex acceleration calculations.

## The Basic Idea

To understand the theorem, we must first look at what we already know from our earlier studies. Work is defined as the product of the net force acting on an object and the displacement over which that force acts. Kinetic energy, on the other hand, is the energy an object possesses due to its motion. The work-energy theorem states that the change in kinetic energy of an object is equal to the work done on it by the net force.

For a constant force, this relationship can be derived from the equations of motion. If we consider an object moving under constant acceleration, we know that the difference between the square of its final speed and the square of its initial speed is equal to twice the acceleration multiplied by the displacement. By multiplying this equation by half the mass of the object, we arrive at a very useful relationship. The left side of the equation represents the change in kinetic energy, while the right side represents the work done by the net force. In symbols, for an object of mass $m$ with initial speed $v_i$ and final speed $v_f$, the equation $v_f^2 - v_i^2 = 2 a d$ becomes
$$ \frac{1}{2} m v_f^2 - \frac{1}{2} m v_i^2 = m a d = F d $$
that is,
$$ K_f - K_i = W $$
where $K = \frac{1}{2} m v^2$ is the kinetic energy and $W = F d$ is the work done by the net force. This is the fundamental equation of the work-energy theorem: the change in kinetic energy is equal to the net work done.

## The Theorem for Variable Forces

In many real-world situations, the force acting on an object is not constant. It might change depending on the object's position or velocity. To handle these cases, we need a more general form of the work-energy theorem. When the force is variable, we cannot simply multiply the force by the displacement. Instead, we must consider the work done over an infinitesimally small displacement and then integrate over the total distance.

The time rate of change of kinetic energy is equal to the product of the net force and the velocity of the object:
$$ \frac{\mathrm{d}K}{\mathrm{d}t} = F v $$
Since $v = \frac{\mathrm{d}x}{\mathrm{d}t}$, we can write $\mathrm{d}K = F \, \mathrm{d}x$. By integrating over the displacement from the initial position $x_i$ to the final position $x_f$, we find the total work done. This leads to the integral form of the work-energy theorem:
$$ K_f - K_i = \int_{x_i}^{x_f} F \, \mathrm{d}x $$

This integral form is particularly useful for solving problems where the force is a function of position. For example, if the force is inversely proportional to the position, the work done involves the natural logarithm, $\ln$, which is the logarithm to the base $e$.

## The Scalar Nature of the Theorem

One of the key features of the work-energy theorem is that it is a scalar equation. This means that work and kinetic energy are scalars: the direction of the force and displacement enter only through the work they do, and the direction of motion does not appear in the kinetic energy at all. In contrast, Newton's second law of motion is a vector equation, which means it considers both the magnitude and the direction of the force and the acceleration.

Because the work-energy theorem is a scalar equation, it does not provide the complete dynamical information that Newton's second law does. The temporal information, or the information about how the force and acceleration change over time, is integrated out and is not available explicitly. This means that if we want to know the instantaneous acceleration of an object at a particular moment, we must use Newton's second law. The work-energy theorem, on the other hand, is best used for finding the change in kinetic energy over a finite interval.

## Worked Example

To illustrate the application of the work-energy theorem for a variable force, let us consider a block of mass 1 kg moving on a horizontal surface with an initial speed of 2 m/s. The block enters a rough patch where the retarding force is inversely proportional to the position. The force is given by the equation $F_r = -\frac{k}{x}$, where $k$ is a constant equal to 0.5 J. The rough patch extends from $x = 0.10$ m to $x = 2.01$ m.

Using the work-energy theorem, we can find the final kinetic energy of the block as it crosses this patch. The change in kinetic energy is equal to the work done by the retarding force. We can calculate this work by integrating the force over the displacement from 0.10 m to 2.01 m. The integral of $-\frac{k}{x}$ with respect to $x$ is $-k \ln(x)$. Evaluating this integral at the limits of integration, we get $-k \ln(2.01) + k \ln(0.10)$. This simplifies to $-k \ln(20.1)$.

The initial kinetic energy of the block is $\frac{1}{2} m v_i^2 = \frac{1}{2} \times 1 \times 2^2 = 2$ J. The work done by the retarding force is $-0.5 \times \ln(20.1) \approx -1.5$ J. Therefore, the final kinetic energy is $2 - 1.5 = 0.5$ J. To find the final speed, we can use the formula $v_f = \sqrt{\frac{2 K_f}{m}} = \sqrt{\frac{2 \times 0.5}{1}} = 1$ m/s.

## Key points

* The work-energy theorem states that the change in kinetic energy of an object is equal to the net work done on it.
* For a constant force, the theorem can be derived from the equations of motion.
* For a variable force, the theorem is expressed in integral form, where the work done is the integral of the force over the displacement.
* The work-energy theorem is a scalar equation, whereas Newton's second law is a vector equation.
* The theorem does not provide the complete dynamical information of Newton's second law, as the temporal information is integrated out.
* For a variable force, $K_f - K_i = \int_{x_i}^{x_f} F \, \mathrm{d}x$, which is used when the force depends on position.