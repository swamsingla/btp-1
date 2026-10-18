---
{
  "concept": "Simple Harmonic Motion",
  "slug": "simple-harmonic-motion",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Oscillations",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1998,
    "prompt_tokens": 6721,
    "total_tokens": 8719,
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
  "generated_at": "2026-10-19T00:24:59",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter6_015",
      "chapter": "chapter6",
      "section": "13.4 SIMPLE HARMONIC MOTION AND UNIFORM CIRCULAR MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter6_018",
      "chapter": "chapter6",
      "section": "13.5 VELOCITY AND ACCELERATION IN SIMPLE HARMONIC MOTION"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter6_010",
      "chapter": "chapter6",
      "section": "13.3 SIMPLE HARMONIC MOTION"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 8,
    "words": 1241,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "simple harmonic motion",
    "amplitude",
    "angular frequency",
    "phase constant",
    "reference particle",
    "reference circle",
    "displacement",
    "velocity",
    "acceleration",
    "period",
    "uniform circular motion"
  ]
}
---

# Simple Harmonic Motion

Simple harmonic motion is a specific type of periodic oscillation where the restoring force is directly proportional to the displacement from the equilibrium position. This motion is fundamental in physics, describing everything from a mass on a spring to the vibration of molecules in a crystal lattice. The defining characteristic of simple harmonic motion is that the displacement of the oscillating particle varies sinusoidally with time, making it a predictable and mathematically elegant motion to analyze.

## Defining Simple Harmonic Motion

To understand simple harmonic motion, consider a particle oscillating back and forth about the origin of an x-axis between the limits +A and -A. This oscillatory motion is said to be simple harmonic if the displacement $x$ of the particle from the origin varies with time as:

$$ x (t) = A \cos (\omega t + \phi) $$

where $A$, $\omega$ and $\phi$ are constants. 

Simple harmonic motion (SHM) is not any periodic motion but one in which displacement is a sinusoidal function of time. The quantities $A$, $\omega$ and $\phi$ which characterize a given SHM have standard names. The amplitude $A$ of SHM is the magnitude of maximum displacement of the particle. The angular frequency $\omega$ can be seen to be related to the period of motion $T$ by the equation:

$$ \omega = 2 \pi / T $$

$\omega$ is called the angular frequency of SHM. Its S.I. unit is radians per second. Since the frequency of oscillations is simply $1/T$, $\omega$ is $2\pi$ times the frequency of oscillation. The phase of the motion is given by the time-dependent quantity $(\omega t + \phi)$. The value of phase at $t = 0$ is $\phi$ and is called the phase constant (or phase angle). If the amplitude is known, $\phi$ can be determined from the displacement at $t = 0$.

## SHM as Projection of Uniform Circular Motion

A powerful way to visualize and understand simple harmonic motion is to consider the projection of uniform circular motion. Suppose a particle $P$ is moving uniformly on a circle of radius $A$ with angular speed $\omega$. The sense of rotation is anticlockwise. The initial position vector of the particle, i.e., the vector $\overline{OP}$ at $t = 0$ makes an angle of $\phi$ with the positive direction of x-axis. In time $t$, it will cover a further angle $\omega t$ and its position vector will make an angle of $\omega t + \phi$ with the +ve x-axis. Next, consider the projection of the position vector $\overline{OP}$ on the x-axis. This will be $OP'$. The position of $P'$ on the x-axis, as the particle $P$ moves on the circle, is given by:

$$ x (t) = A \cos (\omega t + \phi) $$

which is the defining equation of SHM. This shows that if $P$ moves uniformly on a circle, its projection $P'$ on a diameter of the circle executes SHM. The particle $P$ and the circle on which it moves are sometimes referred to as the reference particle and the reference circle, respectively. We can take projection of the motion of $P$ on any diameter, say the y-axis. In that case, the displacement $y(t)$ of $P'$ on the y-axis is given by:

$$ y = A \sin (\omega t + \phi) $$

which is also an SHM of the same amplitude as that of the projection on x-axis, but differing by a phase of $\pi /2$. 

## Velocity and Acceleration in SHM

The speed of a particle $v$ in uniform circular motion is its angular speed $\omega$ times the radius of the circle $A$.

$$ v = \omega A $$

The direction of velocity $\overline{\mathbf{v}}$ at a time $t$ is along the tangent to the circle at the point where the particle is located at that instant. From the geometry of the projection, it is clear that the velocity of the projection particle $P'$ at time $t$ is:

$$ v (t) = - \omega A \sin (\omega t + \phi) $$

where the negative sign shows that, whenever $\sin(\omega t + \phi)$ is positive, the velocity points opposite to the positive direction of the x-axis. This equation gives the instantaneous velocity of a particle executing SHM with displacement $x(t) = A \cos (\omega t + \phi)$. We can, of course, obtain it without using the geometrical argument, directly by differentiating $x(t)$ with respect to $t$:

$$ v (t) = \frac {\mathrm{d}}{\mathrm{d} t} x (t) = - \omega A \sin (\omega t + \phi) $$

The method of reference circle can be similarly used for obtaining instantaneous acceleration of a particle undergoing SHM. We know that the centripetal acceleration of a particle $P$ in uniform circular motion has a magnitude $v^{2}/A$ or $\omega^{2}A$, and it is directed towards the centre i.e., the direction is along $PO$. The instantaneous acceleration of the projection particle $P'$ is then:

$$ a (t) = - \omega^ {2} A \cos (\omega t + \phi) = - \omega^ {2} x (t) $$

This gives the acceleration of a particle in SHM. The same result can again be obtained directly by differentiating the velocity $v(t)$ with respect to time:

$$ a (t) = \frac {\mathrm{d}}{\mathrm{d} t} v (t) = - \omega^ {2} A \cos (\omega t + \phi) $$

We note the important property that the acceleration of a particle in SHM is proportional to its displacement and opposite in direction to it. For $x(t) > 0$, $a(t) < 0$ and for $x(t) < 0$, $a(t) > 0$. Thus, whatever the value of $x$ between $-A$ and $A$, the acceleration $a(t)$ is always directed towards the centre.

## Worked Example

A body oscillates with SHM according to the equation $x = 5 \cos [2\pi t + \pi / 4]$. At $t = 1.5$ s, we can calculate the displacement, speed, and acceleration of the body. 

The angular frequency $\omega$ of the body is $2\pi$ s$^{-1}$ and its time period $T = 1$ s. 

(a) The displacement is given directly by the equation:
$$ x = 5 \cos [2\pi \times 1.5 + \pi / 4] $$
$$ x = 5 \cos [3\pi + \pi / 4] $$
$$ x = 5 \times (-0.707) = -3.535 \text{ m} $$

(b) Using the velocity equation $v(t) = -\omega A \sin (\omega t + \phi)$:
$$ v(t) = -(5.0\text{m})(2\pi \text{s}^{-1})\sin [(2\pi \text{s}^{-1})\times 1.5 \text{s} + \pi /4] $$
$$ v(t) = -(10\pi) \sin [3\pi + \pi / 4] \text{ ms}^{-1} $$
$$ v(t) = -10\pi \times (-0.707) \text{ ms}^{-1} = 22 \text{ ms}^{-1} $$

(c) Using the acceleration equation $a(t) = -\omega^2 \times \text{displacement}$:
$$ a(t) = - (2 \pi \text{s}^{-1})^2 \times (-3.535 \text{m}) $$
$$ a(t) = - (4\pi^2) \times (-3.535) \text{ ms}^{-2} $$
$$ a(t) = 140 \text{ ms}^{-2} $$

## Key points

*   Simple harmonic motion is defined by the displacement $x(t) = A \cos (\omega t + \phi)$, where $A$ is amplitude, $\omega$ is angular frequency, and $\phi$ is the phase constant.
*   SHM can be visualized as the projection of a particle moving uniformly on a circle onto a diameter of that circle.
*   The velocity of a particle in SHM is given by $v(t) = -\omega A \sin (\omega t + \phi)$.
*   The acceleration of a particle in SHM is given by $a(t) = -\omega^2 A \cos (\omega t + \phi)$, and is always directed towards the equilibrium position.
*   The angular frequency $\omega$ is related to the period $T$ by $\omega = 2\pi / T$.