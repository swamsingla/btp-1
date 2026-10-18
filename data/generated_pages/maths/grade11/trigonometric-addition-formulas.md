---
{
  "concept": "Sum and Difference Formulas",
  "slug": "trigonometric-addition-formulas",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Trigonometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1551,
    "prompt_tokens": 7340,
    "total_tokens": 8891,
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
  "generated_at": "2026-10-18T18:34:53",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter3_025",
      "chapter": "chapter3",
      "section": "3.4 Trigonometric Functions of Sum and Difference of Two Angles"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 975,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "trigonometric identities",
    "sum and difference formulas",
    "cosine of a sum",
    "cosine of a difference",
    "sine of a sum",
    "sine of a difference",
    "tangent of a sum",
    "cotangent of a sum",
    "double-angle identity",
    "sum-to-product identity"
  ]
}
---

# Sum and Difference Formulas

In Grade 11 mathematics, you are introduced to a powerful set of tools called trigonometric identities. These identities allow you to break down complex angles into simpler ones, making it easier to evaluate exact values or simplify expressions. Understanding these formulas is essential because they form the foundation for solving advanced problems in trigonometry, calculus, and physics, bridging the gap between basic angle measures and real-world wave mechanics.

## Cosine of a Sum and Difference

The cosine of a sum and difference of two angles is one of the most fundamental identities in trigonometry. It expresses the cosine of a combined angle in terms of the sines and cosines of the individual angles. For the sum of two angles, the identity is $\cos (x + y) = \cos x\cos y - \sin x\sin y$. This identity is proven by considering the unit circle with centre at the origin and using the distance formula on congruent triangles. For the difference of two angles, the identity is $\cos (x - y) = \cos x\cos y + \sin x\sin y$, which is derived by replacing $y$ with $-y$ in the sum identity. These formulas are crucial for calculating the cosine of angles that are not standard, such as $\frac{\pi}{12}$ or $15^{\circ}$, by expressing them as the sum or difference of standard angles like $30^{\circ}$ and $45^{\circ}$.

## Sine of a Sum and Difference

Just as we have identities for cosine, we also have corresponding identities for the sine function. The sine of a sum of two angles is given by $\sin (x + y) = \sin x\cos y + \cos x\sin y$. This identity is derived by using the cosine difference identity and the co-function identities, such as $\cos \left(\frac {\pi}{2} - x\right) = \sin x$. Similarly, the sine of a difference of two angles is $\sin (x - y) = \sin x\cos y - \cos x\sin y$, which is obtained by replacing $y$ with $-y$ in the sum identity. These identities are particularly useful for solving equations involving the sine of a sum or difference, and for deriving other identities, such as the double-angle identity for sine, which is $\sin 2x = 2\sin x\cos x$.

## Tangent and Cotangent of a Sum and Difference

The tangent and cotangent functions also have sum and difference identities, which are derived from their definitions in terms of sine and cosine. The tangent of a sum of two angles is given by $\tan (x + y) = \frac {\tan x + \tan y}{1 - \tan x \tan y}$, provided that none of the angles $x, y$ and $(x + y)$ is an odd multiple of $\frac{\pi}{2}$. This identity is derived by dividing the numerator and denominator of the sine and cosine sum identities by $\cos x\cos y$. The tangent of a difference of two angles is $\tan (x - y) = \frac {\tan x - \tan y}{1 + \tan x \tan y}$, which is obtained by replacing $y$ with $-y$ in the sum identity. Similarly, the cotangent of a sum of two angles is $\cot (x + y) = \frac {\cot x \cot y - 1}{\cot y + \cot x}$, provided that none of the angles $x, y$ and $(x + y)$ is a multiple of $\pi$. These identities are essential for solving problems involving the tangent and cotangent of combined angles, and for deriving the double-angle identity for tangent, which is $\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$.

## Double-Angle and Sum-to-Product Identities

Putting $y = x$ in the sum identities gives the double-angle identities. From the cosine sum identity, $\cos 2x = \cos^2 x - \sin^2 x$. Using $\sin^2 x + \cos^2 x = 1$, this can also be written as $\cos 2x = 2\cos^2 x - 1$ or $\cos 2x = 1 - 2\sin^2 x$. Together with $\sin 2x = 2\sin x\cos x$ and $\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$, these give the double-angle identities for all three functions.

Adding and subtracting the sum and difference identities gives the sum-to-product identities:

$$
\cos x + \cos y = 2\cos \frac{x + y}{2}\cos \frac{x - y}{2}, \quad \cos x - \cos y = -2\sin \frac{x + y}{2}\sin \frac{x - y}{2}
$$
$$
\sin x + \sin y = 2\sin \frac{x + y}{2}\cos \frac{x - y}{2}, \quad \sin x - \sin y = 2\cos \frac{x + y}{2}\sin \frac{x - y}{2}
$$

## Worked Example

To illustrate the practical application of these identities, let us consider a specific problem. Suppose we want to find the exact value of $\cos 75^{\circ}$. We can express $75^{\circ}$ as the sum of $45^{\circ}$ and $30^{\circ}$, so $x = 45^{\circ}$ and $y = 30^{\circ}$. Using the cosine sum identity $\cos (x + y) = \cos x\cos y - \sin x\sin y$, we have $\cos 75^{\circ} = \cos 45^{\circ}\cos 30^{\circ} - \sin 45^{\circ}\sin 30^{\circ}$. Substituting the known values, $\cos 45^{\circ} = \frac{\sqrt{2}}{2}$, $\cos 30^{\circ} = \frac{\sqrt{3}}{2}$, $\sin 45^{\circ} = \frac{\sqrt{2}}{2}$, and $\sin 30^{\circ} = \frac{1}{2}$, we get $\cos 75^{\circ} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$. This example demonstrates how the sum identity for cosine can be used to find the exact value of a non-standard angle.

As a second example, let us find $\sin 15^{\circ}$. We write $15^{\circ} = 45^{\circ} - 30^{\circ}$ and use the difference identity $\sin (x - y) = \sin x\cos y - \cos x\sin y$. Then $\sin 15^{\circ} = \sin 45^{\circ}\cos 30^{\circ} - \cos 45^{\circ}\sin 30^{\circ} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$. As a check, $\sin 15^{\circ} = \cos 75^{\circ}$, and this is the same value we found above.

## Key points

- The cosine of a sum of two angles is $\cos (x + y) = \cos x\cos y - \sin x\sin y$.
- The cosine of a difference of two angles is $\cos (x - y) = \cos x\cos y + \sin x\sin y$.
- The sine of a sum of two angles is $\sin (x + y) = \sin x\cos y + \cos x\sin y$.
- The sine of a difference of two angles is $\sin (x - y) = \sin x\cos y - \cos x\sin y$.
- The tangent of a sum of two angles is $\tan (x + y) = \frac {\tan x + \tan y}{1 - \tan x \tan y}$, provided that none of the angles $x, y$ and $(x + y)$ is an odd multiple of $\frac{\pi}{2}$.
- The cotangent of a sum of two angles is $\cot (x + y) = \frac {\cot x \cot y - 1}{\cot y + \cot x}$, provided that none of the angles $x, y$ and $(x + y)$ is a multiple of $\pi$.
- The double-angle identities for cosine, sine, and tangent are derived from the sum identities by putting $y = x$; for example, $\cos 2x = \cos^2 x - \sin^2 x$.
- The sum-to-product identities are derived from the sum and difference identities.