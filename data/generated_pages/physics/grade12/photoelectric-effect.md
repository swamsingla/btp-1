---
{
  "concept": "Photoelectric Effect",
  "slug": "photoelectric-effect",
  "grade": 12,
  "language": "en",
  "subject": "physics",
  "area": "Modern Physics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1612,
    "prompt_tokens": 5581,
    "total_tokens": 7193,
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
  "generated_at": "2026-10-19T21:07:27",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part2_chapter3_015",
      "chapter": "chapter3",
      "section": "11.5 PHOTOELECTRIC EFFECT AND WAVE THEORY OF LIGHT"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part2_chapter3_011",
      "chapter": "chapter3",
      "section": "11.4.2 Effect of potential on photoelectric current"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part2_chapter3_007",
      "chapter": "chapter3",
      "section": "11.4 EXPERIMENTAL STUDY OF PHOTOELECTRIC EFFECT"
    },
    {
      "ref": "S4",
      "passage_id": "g12_physics_part2_chapter3_019",
      "chapter": "chapter3",
      "section": "11.6 EINSTEIN'S PHOTOELECTRIC EQUATION: ENERGY QUANTUM OF RADIATION"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1118,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "photoelectric effect",
    "threshold frequency",
    "stopping potential",
    "work function",
    "photon",
    "planck's constant",
    "saturation current",
    "retarding potential",
    "cut-off potential"
  ]
}
---

# Photoelectric Effect

When light shines on certain metal surfaces, it can knock electrons out of the metal. This phenomenon is called the photoelectric effect. The ejected electrons are called photoelectrons, and the current they create is the photoelectric current. This effect is the physical principle behind modern solar panels, which convert sunlight into electrical energy. Understanding the photoelectric effect was a major step in discovering that light and matter both have wave-like and particle-like properties.

## The Failure of Wave Theory

Before the twentieth century, physicists believed that light was purely a wave. According to the wave picture of light, light is an electromagnetic wave consisting of electric and magnetic fields with continuous distribution of energy over the region of space over which the wave is extended. According to this picture, the free electrons at the surface of the metal absorb the radiant energy continuously. The greater the intensity of radiation, the greater are the amplitude of electric and magnetic fields. Consequently, the greater the intensity, the greater should be the energy absorbed by each electron.

This wave theory made two main predictions that directly contradict experimental observations. First, it predicted that the maximum kinetic energy of the photoelectrons should increase with the intensity of the light. However, experiments show that the maximum kinetic energy is independent of intensity. Second, wave theory predicted that a threshold frequency should not exist, because a sufficiently intense beam of radiation should eventually give electrons enough energy to escape, no matter the frequency.

Furthermore, wave theory suggested that energy absorption is continuous across the entire wavefront. Calculations estimated that it could take hours or more for a single electron to pick up sufficient energy to overcome the work function and escape. This conclusion is in striking contrast to observation that photoelectric emission is instantaneous.

## Einstein's Explanation

In 1905, Albert Einstein proposed a radically new picture of electromagnetic radiation. He suggested that radiation energy is built up of discrete units, called quanta of energy of radiation. Each quantum of radiant energy has energy $h\nu$, where $h$ is Planck's constant and $\nu$ is the frequency of light.

In the photoelectric effect, an electron absorbs a single quantum of energy ($h\nu$) from the radiation. If this quantum of energy exceeds the minimum energy needed for the electron to escape from the metal surface, which is called the work function $\phi_0$, the electron is emitted with maximum kinetic energy.

Einstein's photoelectric equation is:
$$ K _ {\mathrm{max}} = h \nu - \phi_ {0} $$

The intensity of light of a given frequency is determined by the number of photons incident per second. Increasing the intensity increases the number of emitted electrons per second, but the maximum kinetic energy of the emitted photoelectrons depends only on the energy of each photon, not the intensity.

## Threshold Frequency and Stopping Potential

Because the maximum kinetic energy cannot be negative, photoelectric emission is only possible if $h \nu > \phi_0$. This implies that there exists a minimum or threshold frequency $\nu_0$ needed to emit photoelectrons. The threshold frequency is given by:
$$ \nu _ {0} = \frac {\phi_ {0}}{h} $$
The greater the work function $\phi_0$, the higher the threshold frequency $\nu_0$.

To measure the kinetic energy of the emitted electrons, an experiment uses an evacuated tube with two metal plates. The photosensitive plate C emits electrons, and the collector plate A collects them. By applying a retarding potential (a negative potential to plate A), only the most energetic electrons can reach the collector. The minimum negative potential $V_0$ given to the plate A for which the photocurrent stops is called the cut-off or stopping potential.

The maximum kinetic energy of the most energetic photoelectrons is related to the stopping potential by:
$$ K _ {\mathrm{max}} = e V _ {0} $$
where $e$ is the charge of an electron.

## The Experimental Setup

The experimental arrangement consists of an evacuated glass/quartz tube having a thin photosensitive plate C and another metal plate A. Monochromatic light from a source passes through a window and falls on the photosensitive plate C (emitter). The electrons are emitted by the plate C and collected by the plate A (collector) by the electric field created by the battery.

When the collector plate A is positive with respect to the emitter plate C, the electrons are attracted to it, causing a flow of electric current in the circuit. The potential difference between the plates is measured by a voltmeter, and the resulting photoelectric current is measured by a microammeter.

By varying the potential of collector plate A with respect to the emitter plate C, the photoelectric current can be increased or decreased. The intensity and frequency of the incident light can also be varied.

## Worked Example

Let us apply Einstein's equation to a practical scenario. Suppose a metal has a work function of $3.0 \times 10^{-19}$ Joules. If light of frequency $1.0 \times 10^{15}$ Hertz is incident on the metal, we can calculate the maximum kinetic energy of the emitted photoelectrons.

Using Einstein's photoelectric equation:
$$ K _ {\mathrm{max}} = h \nu - \phi_ {0} $$
We know that Planck's constant $h = 6.626 \times 10^{-34}$ Joule-seconds.

First, calculate the energy of one photon:
$$ h \nu = (6.626 \times 10^{-34} \, \text{J s}) \times (1.0 \times 10^{15} \, \text{Hz}) = 6.626 \times 10^{-19} \, \text{J} $$

Next, subtract the work function:
$$ K _ {\mathrm{max}} = 6.626 \times 10^{-19} \, \text{J} - 3.0 \times 10^{-19} \, \text{J} = 3.626 \times 10^{-19} \, \text{J} $$

Since this value is positive, photoelectrons will be emitted. The maximum kinetic energy is $3.626 \times 10^{-19}$ Joules.

## Key points

*   The photoelectric effect occurs when light of sufficient frequency ejects electrons from a metal surface.
*   Einstein's equation $K_{\text{max}} = h \nu - \phi_0$ relates the maximum kinetic energy of emitted electrons to the frequency of incident light and the work function of the metal.
*   There exists a threshold frequency $\nu_0 = \phi_0 / h$, below which no photoelectric emission occurs regardless of the light's intensity.
*   The stopping potential $V_0$ is the minimum negative potential required to stop the photocurrent, and it is related to the maximum kinetic energy by $K_{\text{max}} = e V_0$.
*   For a given frequency, the stopping potential is independent of the intensity of the incident radiation.
*   The photoelectric current is proportional to the intensity of the incident radiation when the frequency is above the threshold.