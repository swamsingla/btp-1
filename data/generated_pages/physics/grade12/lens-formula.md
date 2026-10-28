---
{
  "concept": "Lens Formula and Magnification",
  "slug": "lens-formula",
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
    "completion_tokens": 1399,
    "prompt_tokens": 6152,
    "total_tokens": 7551,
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
  "generated_at": "2026-10-19T21:06:43",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part2_chapter1_021",
      "chapter": "chapter1",
      "section": "9.5 REFRACTION AT SPHERICAL SURFACES AND BY LENSES"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part2_chapter1_024",
      "chapter": "chapter1",
      "section": "9.5.2 Refraction by a lens"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 901,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "repeats: 33% of this page is word for word the Grade 10 page"
    ]
  },
  "terms": [
    "refraction",
    "normal",
    "angle of incidence",
    "refractive index"
  ]
}
---

# Lens Formula and Magnification

When you look through a magnifying glass to read tiny print, or when your eye doctor checks your vision with a lens, you are using the principles of refraction and magnification. Lenses are transparent objects with curved surfaces that bend light rays to form images. Understanding how a lens forms an image, where that image appears, and how large it looks is essential for designing cameras, telescopes, and eyeglasses. The relationship between the object's position, the image's position, and the lens's focal length is described by the lens formula, while the relative size of the image compared to the object is described by magnification.

## The Thin Lens Formula

The thin lens formula, $\frac {1}{v} - \frac {1}{u} = \frac {1}{f}$, is derived by applying the formula for image formation by a single spherical surface successively at the two surfaces of a lens. For a thin lens, the first refracting surface forms an image $I_{1}$ of the object O, and this image acts as a virtual object for the second surface. When the two single-surface results are added, the terms containing the position of the intermediate image cancel, and the lens formula remains.

To use the formula you must apply the New Cartesian Sign Convention. All distances are measured from the optical centre of the lens, and distances measured in the direction of the incident light are positive, while those measured against it are negative. For an object placed to the left of the lens, the object distance $u$ is therefore negative. The focal length $f$ is positive for a convex lens and negative for a concave lens.

The focal length of a lens depends on its shape and on the material it is made of. For a thin lens of refractive index $n_2$ in a medium of refractive index $n_1$, with radii of curvature $R_1$ and $R_2$ of its two surfaces, the lens-maker's formula is
$$\frac{1}{f} = \left(\frac{n_2}{n_1} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$$

## Ray Tracing and Image Formation

To find the image of an object by a lens, we can, in principle, take any two rays emanating from a point on an object; trace their paths using the laws of refraction and find the point where the refracted rays meet (or appear to meet). In practice, however, it is convenient to choose any two of the following rays. A ray emanating from the object parallel to the principal axis of the lens after refraction passes through the second principal focus $F'$ (in a convex lens) or appears to diverge (in a concave lens) from the first principal focus F. A ray of light, passing through the optical centre of the lens, emerges without any deviation after refraction. A ray of light passing through the first principal focus of a convex lens emerges parallel to the principal axis after refraction.

## Magnification

Magnification (m) produced by a lens is defined, like that for a mirror, as the ratio of the size of the image to that of the object. Proceeding in the same way as for spherical mirrors, it is easily seen that for a lens
$$
\mathrm{m} = \frac {h ^ {\prime}}{h} = \frac {v}{u}
$$
When we apply the sign convention, we see that, for erect (and virtual) image formed by a convex or concave lens, m is positive, while for an inverted (and real) image, m is negative.

## Power of a Lens

The power of a lens is defined as the reciprocal of its focal length, $P = \frac {1}{f}$. The SI unit of power of a lens is the dioptre, denoted by the letter D. If $f$ is expressed in metres, then power is expressed in dioptres. Thus, $1 \, \mathrm{D} = 1 \, \mathrm{m}^{-1}$. The power of a convex lens is positive and that of a concave lens is negative.

## Lenses in Contact

If two thin lenses of focal lengths $f_1$ and $f_2$ are placed in contact, they behave as a single lens of focal length $f$, where
$$\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$$
Equivalently, the powers add: $P = P_1 + P_2$. The total magnification is the product of the magnifications of the individual lenses, $m = m_1 m_2$.

## Worked example

Consider a convex lens with a focal length of $20 \, \mathrm{cm}$ and an object placed $60 \, \mathrm{cm}$ from the lens. We want to find the image distance, the magnification, and the power of the lens.

First, we use the lens formula to find the image-distance $v$:
$$ \frac {1}{v} - \frac {1}{u} = \frac {1}{f} $$
$$ \frac {1}{v} - \frac {1}{(- 6 0)} = \frac {1}{2 0} $$
$$ \frac {1}{v} + \frac {1}{6 0} = \frac {1}{2 0} $$
$$ \frac {1}{v} = \frac {1}{2 0} - \frac {1}{6 0} = \frac {3 - 1}{6 0} = \frac {2}{6 0} $$
$$ v = 3 0 \, \mathrm{cm} $$
The image distance is $30 \, \mathrm{cm}$, which is positive, indicating a real image on the opposite side of the lens.

Next, we calculate the magnification $m$ using the relationship between $v$ and $u$:
$$ m = \frac {v}{u} $$
$$ m = \frac {3 0 \, \mathrm{cm}}{- 6 0 \, \mathrm{cm}} = - \frac {1}{2} $$
The negative sign shows that the image is inverted and real, and its size is half the size of the object.

Finally, we calculate the power of the lens in dioptres:
$$ P = \frac {1}{f} = \frac {1}{0. 2 0 \, \mathrm{m}} = 5 \, \mathrm{D} $$
The power of the lens is $5 \, \mathrm{D}$.

## A Second Worked Example: Lens-Maker's Formula and Lenses in Contact

First, a double convex lens made of glass of refractive index $n_2 = 1.5$ is used in air, so $n_1 = 1$. Its two surfaces have the same radius of curvature, $20 \, \mathrm{cm}$. By the sign convention, $R_1 = +20 \, \mathrm{cm}$ for the first surface (its centre of curvature lies on the right) and $R_2 = -20 \, \mathrm{cm}$ for the second surface (its centre of curvature lies on the left). The lens-maker's formula gives

$$
\frac{1}{f} = \left(1.5 - 1\right)\left(\frac{1}{20} - \frac{1}{-20}\right) = 0.5 \times \frac{2}{20} = 0.05 \, \mathrm{cm^{-1}}
$$

so $f = +20 \, \mathrm{cm}$, which is positive, as it must be for a convex lens. Its power is $P = \frac{100}{20} = +5 \, \mathrm{D}$.

Second, a convex lens of focal length $f_1 = +30 \, \mathrm{cm}$ is placed in contact with a concave lens of focal length $f_2 = -20 \, \mathrm{cm}$. The combination has

$$
\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} = \frac{1}{30} - \frac{1}{20} = \frac{2 - 3}{60} = -\frac{1}{60}
$$

so $f = -60 \, \mathrm{cm}$, and the combination behaves as a diverging lens. The same result follows from the powers: $P_1 = \frac{100}{30} = +3.33 \, \mathrm{D}$ and $P_2 = \frac{100}{-20} = -5 \, \mathrm{D}$, so $P = P_1 + P_2 = -1.67 \, \mathrm{D}$, and $f = \frac{100}{-1.67} \approx -60 \, \mathrm{cm}$.

## Key points

*   The thin lens formula relates the object-distance $(u)$, image-distance $(v)$, and focal length $(f)$ of a spherical lens as $\frac {1}{v} - \frac {1}{u} = \frac {1}{f}$.
*   Magnification ($m$) is the ratio of the height of the image to the height of the object, $m = \frac{h'}{h}$.
*   Magnification is also the ratio of the image-distance to the object-distance, $m = \frac{v}{u}$.
*   The power of a lens is the reciprocal of its focal length, $P = \frac {1}{f}$, measured in dioptres (D).
*   The lens formula is valid for any thin spherical lens, convex or concave, provided the New Cartesian Sign Convention is applied.
*   For two thin lenses in contact, $P = P_1 + P_2$ and $m = m_1 m_2$.
*   The lens-maker's formula $\frac{1}{f} = \left(\frac{n_2}{n_1} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ gives the focal length from the shape and the material of the lens.