---
{
  "concept": "Interference of Light",
  "slug": "wave-optics-interference",
  "grade": 12,
  "language": "en",
  "subject": "physics",
  "area": "Optics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1426,
    "prompt_tokens": 6544,
    "total_tokens": 7970,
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
  "generated_at": "2026-10-19T21:08:43",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part2_chapter2_022",
      "chapter": "chapter2",
      "section": "10.5 INTERFERENCE OF LIGHT WAVES AND YOUNG'S EXPERIMENT"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part2_chapter2_024",
      "chapter": "chapter2",
      "section": "10.6.1 The single slit"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part2_chapter2_020",
      "chapter": "chapter2",
      "section": "10.4 COHERENT AND INCOHERENT ADDITION OF WAVES"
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
    "words": 990,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 5,
    "ok": false,
    "structural_problems": []
  },
  "terms": [
    "interference of light",
    "young's double slit experiment",
    "fringe width",
    "coherent sources",
    "incoherent sources",
    "sodium lamps",
    "phase relationship",
    "constructive interference",
    "destructive interference",
    "bright fringes",
    "dark fringes",
    "diffraction pattern",
    "single slit",
    "wavelength",
    "path difference",
    "thomas young",
    "superposition principle"
  ]
}
---

# Interference of Light

Light is a wave, and like all waves, it can interfere with itself when two or more waves meet. Interference is the phenomenon where waves combine to form a new wave pattern, creating regions of maximum brightness and regions of complete darkness. This effect is crucial because it provides direct evidence of the wave nature of light, which is a fundamental concept in physics.

## The Problem of Incoherence

If you place two separate sodium lamps in front of two pinholes, you will not see any interference pattern on a screen. Instead, the light from the two lamps simply adds up to create an even illumination. This happens because the light emitted from an ordinary source undergoes abrupt phase changes in times of the order of $10^{-10}$ seconds. Consequently, the light waves coming from two independent sources of light do not have any fixed phase relationship and are incoherent. When two incoherent sources illuminate a screen, the intensities simply add up, and no interference fringes are observed.

## Creating Coherent Sources

To observe interference, the sources of light must maintain a constant phase relationship. The British physicist Thomas Young used an ingenious technique to "lock" the phases of the waves emanating from two pinholes, $S_1$ and $S_2$. He made two pinholes on an opaque screen and illuminated them with a single, bright source. Light waves spread out from the original source and fall on both $S_1$ and $S_2$. Because both pinholes are illuminated by the same original source, any abrupt phase change in the original source will manifest in exactly similar phase changes in the light coming out from $S_1$ and $S_2$. Thus, the two sources $S_1$ and $S_2$ will be locked in phase; i.e., they will be coherent, just as two needles dipping into water and vibrating together produce waves with a fixed phase relationship.

## Constructive and Destructive Interference

When coherent waves meet, they produce interference fringes on a screen. Consider a point P on the screen at a distance $x$ from the centre, where the screen is at a distance $D$ from the slits and the slits are a distance $d$ apart. For $x$ and $d$ much smaller than $D$, the path difference between the waves from $S_2$ and $S_1$ reaching P is approximately $xd/D$. We will have constructive interference resulting in a bright region when $\frac{xd}{D} = n\lambda$. That is,

$$
x = x _ {n} = \frac {n \lambda D}{d}; \mathrm{n} = 0, \pm 1, \pm 2, \dots
$$

On the other hand, we will have destructive interference resulting in a dark region when $\frac{xd}{D}=(n+\frac{1}{2})\lambda$ that is

$$
x = x _ {\mathrm{n}} = \left(n + \frac {1}{2}\right) \frac {\lambda D}{d}; n = 0, \pm 1, \pm 2, \dots
$$

Thus dark and bright bands appear on the screen. Such bands are called fringes. These two results show that dark and bright fringes are equally spaced. If the two waves have equal intensity $I_0$ and a phase difference $\phi$, the resultant intensity is $I = 4I_0 \cos^2(\phi/2)$, which is a maximum of $4I_0$ when $\phi = 0, \pm 2\pi, \dots$ and zero when $\phi = \pm\pi, \pm 3\pi, \dots$.

## The Single Slit

When the double slit in Young's experiment is replaced by a single narrow slit of width $a$ illuminated by a monochromatic source, a broad pattern with a central bright region is seen. On both sides, there are alternate dark and bright regions, the intensity becoming weaker away from the centre. The basic idea is to divide the slit into much smaller parts, and add their contributions at a point with the proper phase differences. We are treating different parts of the wavefront at the slit as secondary sources. Because the incoming wavefront is parallel to the plane of the slit, these sources are in phase.

It is observed that the intensity has a central maximum at $\theta = 0$ and other secondary maxima at $\theta \approx (n + 1 / 2)\lambda /a$, which go on becoming weaker and weaker with increasing $n$. The minima (zero intensity) are at $\theta \approx n\lambda /a$, $n = \pm 1, \pm 2, \pm 3, \dots$.

## Fringe Width

The distance between two consecutive bright or dark fringes is called the fringe width. From the equations for constructive and destructive interference, we can derive the formula for fringe width. The fringe width is given by $\beta = \frac{\lambda D}{d}$, where $\lambda$ is the wavelength of the light, $D$ is the distance between the slits and the screen, and $d$ is the distance between the two slits. This formula shows that the fringe width is directly proportional to the wavelength of the light and the distance between the slits and the screen, and inversely proportional to the distance between the two slits.

## Worked Example

Let us consider a Young's double slit experiment where the distance between the two slits is $d = 0.025 \, \text{mm} = 2.5 \times 10^{-5}\,\text{m}$, the distance between the slits and the screen is $D = 5 \, \text{cm} = 0.05\,\text{m}$, and the wavelength of the light is $\lambda = 500\,\text{nm} = 5 \times 10^{-7} \, \text{m}$. We want to find the position of the third bright fringe and the fringe width.

Using the formula for constructive interference, we have $x = x_n = \frac{n \lambda D}{d}$. For the third bright fringe, $n = 3$. Substituting the given values, we get $x_3 = \frac{3 \times 5 \times 10^{-7} \times 0.05}{2.5 \times 10^{-5}} = 3 \times 10^{-3} \, \text{m} = 0.3\,\text{cm}$. The fringe width is $\beta = \frac{\lambda D}{d} = \frac{5 \times 10^{-7} \times 0.05}{2.5 \times 10^{-5}} = 1 \times 10^{-3}\,\text{m} = 0.1\,\text{cm}$, so the third bright fringe lies three fringe widths from the centre, as expected.

## Key points

- Ordinary light sources like sodium lamps are incoherent because they undergo abrupt phase changes in times of the order of $10^{-10}$ seconds.
- Coherent sources are created by illuminating two pinholes with a single, bright source, which locks their phases together.
- Constructive interference occurs when the path difference is an integer multiple of the wavelength, resulting in bright fringes.
- Destructive interference occurs when the path difference is a half-integer multiple of the wavelength, resulting in dark fringes.
- The fringe width is given by $\beta = \frac{\lambda D}{d}$, where $\lambda$ is the wavelength, $D$ is the distance to the screen, and $d$ is the distance between the slits.
- For equal intensities, $I = 4I_0\cos^2(\phi/2)$, so bright fringes have four times the intensity of one source alone.
- A single narrow slit produces a diffraction pattern with a central bright maximum and weaker secondary maxima.