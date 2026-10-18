---
{
  "concept": "Modulus and Argument of a Complex Number",
  "slug": "modulus-and-argument",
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
    "completion_tokens": 880,
    "prompt_tokens": 7054,
    "total_tokens": 7934,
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
  "generated_at": "2026-10-18T18:35:23",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter4_010",
      "chapter": "chapter4",
      "section": "4.4 The Modulus and the Conjugate of a Complex Number"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_018",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter4_005",
      "chapter": "chapter4",
      "section": "4.3 Algebra of Complex Numbers"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 521,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "structural_problems": [
      "length: 521 words, under 1050"
    ]
  },
  "terms": [
    "modulus",
    "argument",
    "complex number",
    "conjugate",
    "multiplicative inverse",
    "polar form",
    "ellipse",
    "standard equation",
    "major axis",
    "minor axis",
    "eccentricity",
    "focus",
    "vertex"
  ]
}
---

# Modulus and Argument of a Complex Number

Complex numbers are a powerful tool in mathematics, allowing us to represent quantities that have both magnitude and direction. While standard arithmetic deals with simple real numbers, complex numbers introduce a new dimension to problem-solving. Understanding the size and orientation of these numbers is essential for higher-level mathematics and engineering applications.

## The Modulus

The modulus of a complex number represents its magnitude or absolute value. If we have a complex number $z = a + ib$, the modulus, denoted by $|z|$, is defined as the non-negative real number $\sqrt{a^2 + b^2}$, i.e., $|z| = \sqrt{a^2 + b^2}$. This is derived from the Pythagorean theorem, treating the real part $a$ as the base and the imaginary part $b$ as the height.

For example, if we take the complex number $3 + i$, its modulus is calculated as $\left| 3 + i \right| = \sqrt{3^2 + 1^2} = \sqrt{10}$. Similarly, for $2 - 5i$, the modulus is $\left| 2 - 5i \right| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$.

## The Argument

The argument of a complex number, denoted as $\arg(z)$, represents the angle that the line from the origin to the point $(a, b)$ makes with the positive real axis. It satisfies $\tan\theta = \frac{b}{a}$ when $a \neq 0$, but this equation alone does not fix the angle, because two opposite directions have the same tangent. For example, $1 + i$ and $-1 - i$ both give $\frac{b}{a} = 1$, yet they lie on opposite sides of the origin.

So the argument depends on the quadrant in which the complex number lies. Let $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$, which is an acute angle called the reference angle. The argument is then found from the signs of $a$ and $b$:

* first quadrant ($a > 0, b > 0$): $\theta = \alpha$
* second quadrant ($a < 0, b > 0$): $\theta = \pi - \alpha$
* third quadrant ($a < 0, b < 0$): $\theta = -(\pi - \alpha)$
* fourth quadrant ($a > 0, b < 0$): $\theta = -\alpha$

The value of $\theta$ with $-\pi < \theta \leq \pi$ is called the principal argument. Any other argument differs from it by an integral multiple of $2\pi$. The number $0$ has modulus $0$ and no argument, because its direction is not defined.

## Conjugate and Inverse

The conjugate of $z = a + ib$ is $\bar{z} = a - ib$. Multiplying gives $z\bar{z} = a^2 + b^2 = |z|^2$. Dividing both sides by $|z|^2$, the multiplicative inverse of a non-zero $z$ is
$$
z^{-1} = \frac{\bar{z}}{|z|^2}
$$
For example, for $z = 3 + 4i$ we have $|z|^2 = 25$, so $z^{-1} = \frac{3 - 4i}{25}$. As a check, $(3 + 4i) \cdot \frac{3 - 4i}{25} = \frac{9 + 16}{25} = 1$.

## Polar Form

Complex numbers can be expressed in polar form, which is highly useful for multiplication and division. In polar form, a complex number is written as $z = r(\cos \theta + i \sin \theta)$, where $r$ is the modulus and $\theta$ is the argument.

This representation simplifies many complex calculations. For instance, multiplying two complex numbers in polar form involves multiplying their moduli and adding their arguments. That is, if $z_a = r_a(\cos\theta_a + i\sin\theta_a)$ and $z_b = r_b(\cos\theta_b + i\sin\theta_b)$, then $|z_a z_b| = r_a r_b$ and an argument of $z_a z_b$ is $\theta_a + \theta_b$.

To convert from the rectangular form to the polar form, find $r = \sqrt{a^2 + b^2}$ and then find $\theta$ using the quadrant rule above. To convert back, use $a = r\cos\theta$ and $b = r\sin\theta$.

## Worked Example

Let us find the modulus and argument of the complex number $2 - 3i$.

First, we calculate the modulus:
$|2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$.

Next, we find the argument. The reference angle is $\alpha = \tan^{-1}\left(\frac{3}{2}\right)$, which is about $0.98$ radian. Since the complex number lies in the fourth quadrant (positive real part, negative imaginary part), the principal argument is $\theta = -\tan^{-1}\left(\frac{3}{2}\right)$, about $-0.98$ radian. The same direction can also be described by the positive angle $2\pi - \tan^{-1}\left(\frac{3}{2}\right)$.

The polar form is $2 - 3i = \sqrt{13}\left(\cos\theta + i\sin\theta\right)$ with this value of $\theta$.

## Worked Example: A Number in the Second Quadrant

Let us find the modulus and principal argument of $z = -1 + i$. The modulus is $|z| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$. The real part is negative and the imaginary part is positive, so $z$ lies in the second quadrant. The reference angle is $\alpha = \tan^{-1}\left|\frac{1}{-1}\right| = \tan^{-1} 1 = \frac{\pi}{4}$, so $\theta = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$. The polar form is $z = \sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$. As a check, $\sqrt{2}\cos\frac{3\pi}{4} = \sqrt{2} \times \left(-\frac{\sqrt{2}}{2}\right) = -1$ and $\sqrt{2}\sin\frac{3\pi}{4} = \sqrt{2} \times \frac{\sqrt{2}}{2} = 1$.

## Worked Example: Multiplying in Polar Form

Let $z_p = 1 + i$ and $z_q = \sqrt{3} + i$. For $z_p$, the modulus is $\sqrt{2}$ and the argument is $\frac{\pi}{4}$. For $z_q$, the modulus is $\sqrt{3 + 1} = 2$ and the argument is $\frac{\pi}{6}$, because $\tan\theta = \frac{1}{\sqrt{3}}$ in the first quadrant. The product therefore has modulus $\sqrt{2} \times 2 = 2\sqrt{2}$ and argument $\frac{\pi}{4} + \frac{\pi}{6} = \frac{5\pi}{12}$.

We can verify the modulus by multiplying directly: $(1 + i)(\sqrt{3} + i) = (\sqrt{3} - 1) + i(\sqrt{3} + 1)$. Its modulus squared is $(\sqrt{3} - 1)^2 + (\sqrt{3} + 1)^2 = (4 - 2\sqrt{3}) + (4 + 2\sqrt{3}) = 8$, so the modulus is $\sqrt{8} = 2\sqrt{2}$, as predicted.

## Key points

* The modulus of a complex number $z = a + ib$ is $|z| = \sqrt{a^2 + b^2}$.
* The argument of $z = a + ib$ is the angle $\theta$ with the positive real axis; it satisfies $\tan\theta = \frac{b}{a}$, but the quadrant of $z$ must be used to choose the correct angle.
* The principal argument lies in $-\pi < \theta \leq \pi$.
* The conjugate of $z$, denoted $\bar{z}$, is $a - ib$, and $z\bar{z} = |z|^2$.
* The multiplicative inverse of a non-zero complex number $z$ is $z^{-1} = \frac{\bar{z}}{|z|^2}$.
* In polar form $z = r(\cos\theta + i\sin\theta)$, multiplying two complex numbers multiplies their moduli and adds their arguments.