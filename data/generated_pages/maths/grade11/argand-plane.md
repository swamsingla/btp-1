---
{
  "concept": "Argand Plane and Polar Representation",
  "slug": "argand-plane",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1107,
    "prompt_tokens": 4441,
    "total_tokens": 5548,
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
  "generated_at": "2026-10-18T18:35:15",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter4_014",
      "chapter": "chapter4",
      "section": "4.5 Argand Plane and Polar Representation"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter4_012",
      "chapter": "chapter4",
      "section": "4.4 The Modulus and the Conjugate of a Complex Number"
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
    "words": 688,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 688 words, under 1050"
    ]
  },
  "terms": [
    "argand plane",
    "complex plane",
    "complex number",
    "ordered pair",
    "real axis",
    "imaginary axis",
    "modulus",
    "conjugate",
    "origin"
  ]
}
---

# Argand Plane and Polar Representation

You may already know how to plot points on the Cartesian plane using ordered pairs like $(x, y)$. In Grade 11, we take this idea and use it to understand complex numbers. Every complex number of the form $x + iy$ can be mapped to a unique point $P(x, y)$ in a plane. This geometric representation is extremely useful because it allows us to visualize complex numbers, understand their magnitude, and see how they interact with one another in a two-dimensional space.

## The Argand Plane

The complex number $x + iy$, which corresponds to the ordered pair $(x,y)$, can be represented geometrically as the unique point $\mathrm{P}(x,y)$ in the XY-plane. The plane having a complex number assigned to each of its point is called the complex plane or the Argand plane.

Just like the standard XY-plane, the Argand plane has two mutually perpendicular lines. The $x$-axis is called the real axis, and the $y$-axis is called the imaginary axis. The points on the $x$-axis correspond to the complex numbers of the form $a + i0$, while the points on the $y$-axis correspond to the complex numbers of the form $0 + ib$.

To see how this works, consider a few specific complex numbers. The number $2 + 4i$ corresponds to the ordered pair $(2, 4)$ and is represented by a point. Similarly, $-2 + 3i$ corresponds to $(-2, 3)$, $0 + 1i$ corresponds to $(0, 1)$, $2 + 0i$ corresponds to $(2, 0)$, $-5 - 2i$ corresponds to $(-5, -2)$, and $1 - 2i$ corresponds to $(1, -2)$. The quadrant of the point shows the signs of the two parts: $2 + 4i$ lies in the first quadrant, $-2 + 3i$ in the second, $-5 - 2i$ in the third and $1 - 2i$ in the fourth. The number $0 + 1i$ lies on the imaginary axis and $2 + 0i$ lies on the real axis.

## The Modulus

The modulus of a complex number is simply its distance from the origin. For a complex number $x + iy$, the modulus is defined as $\sqrt{x^2 + y^2}$. In the Argand plane, this is the distance between the point $\mathrm{P}(x,y)$ and the origin $O(0, 0)$.

For example, if we have the complex number $3 + i$, its modulus is calculated as $\sqrt{3^2 + 1^2} = \sqrt{10}$. Similarly, for $2 - 5i$, the modulus is $\sqrt{2^2 + (-5)^2} = \sqrt{29}$.

## The Conjugate

The conjugate of a complex number is another complex number that has the same real part but an opposite imaginary part. If $z = a + ib$, then the conjugate of $z$, denoted as $\bar{z}$, is $a - ib$.

Geometrically, the representation of a complex number $z = x + iy$ and its conjugate $\bar{z} = x - iy$ in the Argand plane are, respectively, the points $P(x, y)$ and $Q(x, -y)$. The point $(x, -y)$ is the mirror image of the point $(x, y)$ on the real axis.

For instance, the conjugate of $3 + i$ is $3 - i$, and the conjugate of $2 - 5i$ is $2 + 5i$.

A conjugate has two useful properties. First, $z$ and $\bar{z}$ have the same modulus, $|z| = |\bar{z}|$, because the points $(x, y)$ and $(x, -y)$ are at the same distance from the origin. Second, the product of a complex number and its conjugate is a real number equal to the square of the modulus: $z\bar{z} = (x + iy)(x - iy) = x^2 - i^2y^2 = x^2 + y^2 = |z|^2$. For example, $(3 + 4i)(3 - 4i) = 9 + 16 = 25$, and $|3 + 4i|^2 = 3^2 + 4^2 = 25$.

## Polar Representation

A point $\mathrm{P}(x, y)$ in the Argand plane can also be described by its distance $r$ from the origin and the angle $\theta$ that the line $OP$ makes with the positive real axis, measured anticlockwise. Here $r = |z| = \sqrt{x^2 + y^2}$ is the modulus, and $\theta$ is called the argument of $z$. From the right triangle formed by $P$, the origin and the foot of the perpendicular on the real axis, we get $x = r\cos\theta$ and $y = r\sin\theta$. Therefore the number $z = x + iy$ can be written as
$$
z = r(\cos\theta + i\sin\theta)
$$
which is called the polar form of $z$.

For example, take $z = 1 + i\sqrt{3}$. Its modulus is $r = \sqrt{1 + 3} = 2$. The point $(1, \sqrt{3})$ lies in the first quadrant and $\tan\theta = \frac{\sqrt{3}}{1} = \sqrt{3}$, so $\theta = \frac{\pi}{3}$. The polar form is $z = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$. As a check, $2\cos\frac{\pi}{3} = 2 \times \frac{1}{2} = 1$ and $2\sin\frac{\pi}{3} = 2 \times \frac{\sqrt{3}}{2} = \sqrt{3}$, which are the real and imaginary parts of $z$.

## Worked example

Let's find the modulus and conjugate of the complex number $z = 5 - 12i$. 

First, we find the modulus. Using the definition of the modulus, we calculate $|z| = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = \sqrt{169} = 13$. 

Next, we find the conjugate. The conjugate of $z$ is $\bar{z} = 5 + 12i$. 

This shows that the point representing $z$ is $(5, -12)$, and the point representing $\bar{z}$ is $(5, 12)$.

## Key points

*   A complex number $x + iy$ corresponds to a unique ordered pair $(x, y)$ and can be represented as a point $P(x, y)$ in the Argand plane.
*   The plane having a complex number assigned to each of its point is called the complex plane or the Argand plane.
*   The modulus of a complex number $x + iy$, denoted by $|z|$, is $\sqrt{x^2 + y^2}$.
*   The conjugate of a complex number $z = a + ib$ is $\bar{z} = a - ib$.
*   The conjugate of a complex number is the mirror image of the complex number on the real axis.
*   The $x$-axis is the real axis, and the $y$-axis is the imaginary axis.
*   $|z| = |\bar{z}|$ and $z\bar{z} = |z|^2$.
*   The polar form of $z$ is $r(\cos\theta + i\sin\theta)$, where $r = |z|$ and $\theta$ is the argument of $z$.