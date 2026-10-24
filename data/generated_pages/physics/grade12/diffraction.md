---
{
  "concept": "Diffraction of Light",
  "slug": "diffraction",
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
    "completion_tokens": 1216,
    "prompt_tokens": 4017,
    "total_tokens": 5233,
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
  "generated_at": "2026-10-08T08:30:09",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part2_chapter2_026",
      "chapter": "chapter2",
      "section": "10.6.2 Seeing the single slit diffraction pattern"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part2_chapter2_023",
      "chapter": "chapter2",
      "section": "10.6 DIFFRACTION"
    },
    {
      "ref": "S3",
      "passage_id": "g12_physics_part2_chapter2_024",
      "chapter": "chapter2",
      "section": "10.6.1 The single slit"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 974,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [],
    "grounding": {
      "cited_sentences": 8,
      "checked": 8,
      "not_judgeable_mostly_maths": 0,
      "cites_a_source_never_given": 0,
      "unsupported": [
        {
          "claim": "Do not try direct sunlight – it can damage the eye and will not give fringes anyway .",
          "cites": [
            "S1"
          ],
          "support_probability": 0.23
        },
        {
          "claim": "There is no gain or loss of energy, which is consistent with the principle of conservation of energy .",
          "cites": [
            "S1"
          ],
          "support_probability": 0.121
        }
      ],
      "unsupported_fraction": 0.25,
      "threshold": 0.5,
      "max_unsupported_fraction": 0.34
    },
    "verification": {
      "verdict": "ok",
      "checks": 1,
      "tokens": 9436
    }
  },
  "terms": [
    "diffraction",
    "wavelength",
    "single slit",
    "minima",
    "central maximum",
    "conservation of energy",
    "young's experiment",
    "secondary sources",
    "phase differences"
  ]
}
---

# Diffraction of Light

Diffraction is the bending of light around obstacles, allowing it to enter regions where a simple shadow would be expected. It is a general characteristic exhibited by all types of waves, including sound, water, and matter waves. Because the wavelength of light is much smaller than the dimensions of most everyday obstacles, we do not encounter diffraction effects in ordinary life. However, the finite resolution of our eye or of optical instruments such as telescopes or microscopes is limited due to this phenomenon. The colours that you see when a CD is viewed is also due to diffraction effects.

## Everyday Examples and Experiments

If we look clearly at the shadow cast by an opaque object, close to the region of geometrical shadow, there are alternate dark and bright regions just like in interference. This happens due to the phenomenon of diffraction. It is surprisingly easy to see the single-slit diffraction pattern for oneself. The equipment needed can be found in most homes — two razor blades and one clear glass electric bulb preferably with a straight filament. One has to hold the two blades so that the edges are parallel and have a narrow slit in between. This is easily done with the thumb and forefingers.

Keep the slit parallel to the filament, right in front of the eye. Use spectacles if you normally do. With slight adjustment of the width of the slit and the parallelism of the edges, the pattern should be seen with its bright and dark bands. Since the position of all the bands (except the central one) depends on wavelength, they will show some colours. Using a filter for red or blue will make the fringes clearer. With both filters available, the wider fringes for red compared to blue can be seen. In this experiment, the filament plays the role of the first slit. The lens of the eye focuses the pattern on the screen (the retina of the eye). With some effort, one can cut a double slit in an aluminium foil with a blade. The bulb filament can be viewed as before to repeat Young's experiment. In daytime, there is another suitable bright source subtending a small angle at the eye. This is the reflection of the Sun in any shiny convex surface (e.g., a cycle bell). Do not try direct sunlight – it can damage the eye and will not give fringes anyway.

## Understanding the Single Slit Pattern

When the double slit in Young's experiment is replaced by a single narrow slit (illuminated by a monochromatic source), a broad pattern with a central bright region is seen. On both sides, there are alternate dark and bright regions, the intensity becoming weaker away from the centre. To understand this, imagine a parallel beam of light falling normally on a single slit. The basic idea is to divide the slit into much smaller parts, and add their contributions at a point on the screen with the proper phase differences. We are treating different parts of the wavefront at the slit as secondary sources. Because the incoming wavefront is parallel to the plane of the slit, these sources are in phase.

It is observed that the intensity has a central maximum at zero angle and other secondary maxima at angles approximately equal to $(n + 1/2)\lambda / a$, which go on becoming weaker and weaker with increasing $n$. The minima (zero intensity) are at angles approximately equal to $n\lambda / a$, where $n = \pm 1, \pm 2, \pm 3, \dots$.

There has been prolonged discussion about the difference between interference and diffraction among scientists since the discovery of these phenomena. No one has ever been able to define the difference between interference and diffraction satisfactorily. It is just a question of usage, and there is no specific, important physical difference between them. The best we can do is, roughly speaking, to say that when there are only a few sources, say two interfering sources, then the result is usually called interference, but if there is a large number of them, it seems that the word diffraction is more often used. In the double-slit experiment, we must note that the pattern on the screen is actually a superposition of single-slit diffraction from each slit or hole, and the double-slit interference pattern.

## Energy Conservation

In interference and diffraction, light energy is redistributed. If it reduces in one region, producing a dark fringe, it increases in another region, producing a bright fringe. There is no gain or loss of energy, which is consistent with the principle of conservation of energy.

## Worked Example

Imagine a single slit of width $a$ illuminated by light of wavelength $\lambda = 600$ nanometres. To find the angle at which the first dark fringe appears, we use the rule that the minima (zero intensity) occur at angles approximately equal to $n\lambda / a$. For the first dark fringe, we take $n = 1$. If the slit width is $a = 3$ micrometres, the angle is calculated as $\theta = \frac{600 \times 10^{-9}}{3 \times 10^{-6}} = 0.2$ radians. This is about $11.5^\circ$. If the slit is ten times wider, $a = 30$ micrometres, the first minimum moves to $0.02$ radians. This shows that the narrower the slit, the more the light spreads out.

## Key points

* Diffraction is the bending of light around obstacles, a general characteristic of all wave types.
* In a single slit, the pattern consists of a central bright maximum with weaker secondary maxima on either side.
* The minima (dark bands) occur at angles approximately equal to $n\lambda / a$.
* In interference and diffraction, energy is redistributed, not lost or gained.
* The distinction between interference and diffraction is largely a matter of terminology.