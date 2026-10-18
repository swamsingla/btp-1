---
{
  "concept": "Wave Motion",
  "slug": "wave-motion",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Waves and Sound",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1723,
    "prompt_tokens": 6470,
    "total_tokens": 8193,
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
  "generated_at": "2026-10-19T00:41:47",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part2_chapter7_008",
      "chapter": "chapter7",
      "section": "14.2 TRANSVERSE AND LONGITUDINAL WAVES"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter7_019",
      "chapter": "chapter7",
      "section": "14.4 THE SPEED OF A TRAVELLING WAVE"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part2_chapter6_004",
      "chapter": "chapter6",
      "section": "13.2 PERIODIC AND OSCILLATORY MOTIONS"
    },
    {
      "ref": "S4",
      "passage_id": "g11_physics_part2_chapter7_016",
      "chapter": "chapter7",
      "section": "14.3.3 Period, Angular Frequency and Frequency"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 1222,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "repetition: 'Key points' has 9 bullets, asked for 3-5"
    ]
  },
  "terms": [
    "wave motion",
    "mechanical wave",
    "electromagnetic wave",
    "transverse wave",
    "longitudinal wave",
    "medium",
    "shearing stress",
    "equilibrium position",
    "sinusoidal wave",
    "condensations",
    "rarefactions",
    "period",
    "angular frequency",
    "frequency",
    "wavelength",
    "amplitude",
    "speed",
    "displacement function",
    "hertz"
  ]
}
---

# Wave Motion

Have you ever watched a stadium crowd perform the "wave" or felt the ground shake during an earthquake? These are everyday examples of wave motion. In physics, a wave is a disturbance that travels through a medium, transferring energy from one point to another without the medium itself moving as a whole. Understanding how waves behave is crucial for explaining everything from the sound of a sitar to the propagation of seismic vibrations.

## Types of Waves

Mechanical waves require a material medium to travel, such as a stretched string, a column of air, or a body of water. In contrast, electromagnetic waves, like visible light and radio waves, can travel through a vacuum. Regardless of their type, mechanical waves can be classified based on how the particles of the medium oscillate relative to the direction of the wave's travel.

If the constituents of the medium oscillate perpendicular to the direction of wave propagation, we call the wave a transverse wave. If they oscillate along the direction of wave propagation, we call the wave a longitudinal wave.

A classic example of a transverse wave is the motion of a harmonic wave travelling along a stretched string. When you give one end of the string a continuous periodic up and down jerk, a sinusoidal wave is generated. The elements of the string oscillate about their equilibrium position, moving up and down as the wave moves horizontally. Because the particle motion is normal to the direction of propagation, transverse waves can only be propagated in media that can sustain shearing stress, such as solids.

On the other hand, consider a long pipe filled with air with a piston at one end. A single sudden push forward and pull back of the piston generates a pulse of condensations (higher density) and rarefactions (lower density) in the medium. If the push-pull of the piston is continuous and periodic, a sinusoidal wave will be generated propagating in the air along the length of the pipe. In this longitudinal wave, a volume element of air oscillates in the direction parallel to the direction of wave propagation.

It is important to distinguish a travelling wave from the bulk motion of a medium. A stream constitutes motion of water as a whole, but in a water wave, it is the disturbance that moves, not the water as a whole. Likewise, a wind is the motion of air as a whole, and should not be confused with a sound wave, which is a propagation of disturbance in pressure and density without the motion of the air medium as a whole.

## Properties of Mechanical Waves

The speed of a mechanical wave is determined by the inertial and elastic properties of the medium. The medium determines the speed, and this speed relates the wavelength to the frequency. Generally, transverse and longitudinal waves travel with different speeds in the same medium.

To understand these properties, we can look at a wave in two ways. We can fix an instant of time and picture the shape of the wave in space at a given instant. Alternatively, we can fix a location, say at $x = 0$, and monitor the oscillatory motion of a particular element of the medium in time.

The period of oscillation of the wave is the time it takes for an element to complete one full oscillation. The angular frequency $\omega$ of the wave is related to the period $T$ by the relation $\omega = \frac{2 \pi}{T}$. The frequency $\nu$ is the number of oscillations per second, and is related to the angular frequency by $\nu = \frac{1}{T} = \frac{\omega}{2 \pi}$. The frequency is usually measured in hertz.

For a transverse wave, the displacement of an element of string at a fixed location oscillates in time with amplitude $a$ and period $T$ as the wave passes over it. For a longitudinal wave, the displacement function is written as $s(x, t) = a \sin (k x - \omega t + \phi)$, where $s(x, t)$ is the displacement of an element of the medium in the direction of propagation of the wave.

The spatial shape of a harmonic wave is described by the angular wave number $k = \frac{2 \pi}{\lambda}$, where $\lambda$ is the wavelength, the distance between two successive points in the same phase. A wave travelling in the positive $x$ direction is then written $y(x, t) = a \sin (k x - \omega t + \phi)$, where $a$ is the amplitude and $\phi$ is the initial phase. Since $v = \lambda \nu$, the speed can also be written $v = \frac{\omega}{k}$.

The speed of a travelling wave can be determined by fixing our attention on any particular point on the wave, such as the crest, and seeing how that point moves in time. If the crest moves a distance $\Delta x$ in time $\Delta t$, the speed of the wave is $\Delta x / \Delta t$. For a harmonic wave, this gives the general relation $v = \lambda \nu = \frac{\lambda}{T}$. This equation shows that in the time required for one full oscillation by any constituent of the medium, the wave pattern travels a distance equal to the wavelength of the wave.

## Worked Example

Let us apply the rules for wave speed to a specific scenario. Suppose a wave travelling along a string is described by the displacement equation $y(x, t) = 0.005 \sin (80.0 x - 3.0 t)$, where the numerical constants are in SI units.

First, we compare this equation with the general form $y(x, t) = a \sin (k x - \omega t)$. By direct comparison, the amplitude $a$ is $0.005 \mathrm{m}$, or $5 \mathrm{mm}$.

Next, we find the wavelength $\lambda$. The angular wave number $k$ is $80.0 \mathrm{m}^{-1}$. We relate the wavelength to $k$ through the equation $\lambda = 2 \pi / k$. Substituting the value, we get $\lambda = \frac{2 \pi}{80.0 \mathrm{m}^{-1}} = 7.85 \mathrm{cm}$.

Finally, we calculate the period $T$ and frequency $\nu$. We relate $T$ to the angular frequency $\omega$ using the relation $T = 2 \pi / \omega$. Substituting $\omega = 3.0 \mathrm{s}^{-1}$, we get $T = \frac{2 \pi}{3.0 \mathrm{s}^{-1}} = 2.09 \mathrm{s}$. The frequency is the reciprocal of the period, $\nu = 1 / T = 0.48 \mathrm{Hz}$.

We can also calculate the displacement $y$ at a specific location and time. For instance, at $x = 30.0 \, \mathrm{cm}$ and $t = 20 \, \mathrm{s}$, the displacement is given by $y = (0.005 \mathrm{m}) \sin (80.0 \times 0.3 - 3.0 \times 20)$. The phase is $24 - 60 = -36$ rad, which differs from $1.699$ rad by $12\pi$, so this evaluates to $y = (0.005 \mathrm{m}) \sin (1.699) \simeq 5 \mathrm{mm}$. The wave speed is $v = \omega / k = 3.0 / 80.0 \approx 0.0375 \, \mathrm{m\,s^{-1}}$.

## Key points

- A wave is a disturbance that transfers energy through a medium without the medium moving as a whole; mechanical waves need a material medium, while electromagnetic waves do not.
- In a transverse wave the particles of the medium oscillate perpendicular to the direction of propagation, and in a longitudinal wave they oscillate parallel to it.
- Transverse waves can only travel in media that can sustain shearing stress, such as solids, while longitudinal waves can travel in all elastic media, including fluids.
- The speed of a mechanical wave is determined by the inertial and elastic properties of the medium.
- For a harmonic wave, $v = \lambda \nu = \frac{\lambda}{T}$, with $\omega = \frac{2 \pi}{T}$ and $\nu = \frac{\omega}{2 \pi}$.
