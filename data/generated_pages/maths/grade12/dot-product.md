---
{
  "concept": "Dot (Scalar) Product",
  "slug": "dot-product",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Vectors",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1579,
    "prompt_tokens": 7624,
    "total_tokens": 9203,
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
  "generated_at": "2026-10-19T03:15:00",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_028",
      "chapter": "chapter4",
      "section": "10.6.1 Scalar (or dot) product of two vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter4_026",
      "chapter": "chapter4",
      "section": "10.6 Product of Two Vectors"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter4_033",
      "chapter": "chapter4",
      "section": "10.6.2 Projection of a vector on a line"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 996,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "sections: no 'key points' section"
    ]
  },
  "terms": [
    "scalar product",
    "dot product",
    "projection",
    "magnitude",
    "unit vector",
    "component",
    "direction cosines",
    "commutative",
    "distributive",
    "cauchy-schwarz inequality",
    "triangle inequality"
  ]
}
---

# Dot (Scalar) Product

The dot product is one of the two ways to multiply vectors together. The other way produces a vector, but the dot product produces a regular number, called a scalar. This is useful because it lets us measure how much two vectors point in the same direction. For example, if you push a box forward, the work you do depends on how much of your force points in the direction the box actually moves. The dot product captures exactly this idea of matching direction, giving you a single number that is easy to compare and use in calculations.

## The Definition

For any two nonzero vectors $\vec{a}$ and $\vec{b}$, the scalar product is defined as the product of their magnitudes and the cosine of the angle $\theta$ between them.

$$
\vec {a} \cdot \vec {b} = | \vec {a} | | \vec {b} | \cos \theta
$$

Here, $\theta$ is the angle between the vectors, measured from $0$ to $\pi$. If either vector is the zero vector, the angle is not defined, and we define the dot product to be $0$.

## Special Cases and Observations

When the angle between the vectors changes, the value of the dot product changes in predictable ways. If the angle is $0$, the vectors point in the same direction, and the dot product is simply the product of their lengths. If the angle is $\pi$, they point in exactly opposite directions, and the dot product is the negative of the product of their lengths.

A very important special case happens when the vectors are perpendicular to each other. In this situation, the angle is $\frac{\pi}{2}$, and the cosine of that angle is $0$. This means the dot product of two perpendicular vectors is exactly $0$. This gives us a quick way to check if two vectors are at right angles to each other.

For the standard unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ that point along the $x$, $y$, and $z$ axes, this rule gives us simple values. A unit vector dotted with itself is $1$ because the angle between a vector and itself is $0$. A unit vector dotted with a different unit vector is $0$ because they are perpendicular.

## Properties of the Dot Product

The dot product has several useful properties that make calculations easier. First, it is commutative, which means you can swap the order of the vectors without changing the result.

$$
\vec {a} \cdot \vec {b} = \vec {b} \cdot \vec {a}
$$

Second, the dot product distributes over vector addition. This means you can take the dot product of one vector with the sum of two others by finding the dot product with each one separately and adding the results.

$$
\vec {a} \cdot (\vec {b} + \vec {c}) = \vec {a} \cdot \vec {b} + \vec {a} \cdot \vec {c}
$$

Third, if you multiply a vector by a scalar, you can pull that scalar out to the front of the dot product.

$$
(\lambda \vec {a}) \cdot \vec {b} = \lambda (\vec {a} \cdot \vec {b}) = \vec {a} \cdot (\lambda \vec {b})
$$

## The Dot Product in Components

If $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$, multiplying out with the distributive property and the values of $\hat{i}\cdot\hat{i} = 1$, $\hat{i}\cdot\hat{j} = 0$ and so on, only the matching terms survive:

$$
\vec {a} \cdot \vec {b} = a_1 b_1 + a_2 b_2 + a_3 b_3
$$

In particular $\vec{a}\cdot\vec{a} = |\vec{a}|^2 = a_1^2 + a_2^2 + a_3^2$.

## Finding the Angle Between Vectors

Because the dot product depends on the angle between the vectors, we can rearrange the definition to solve for the angle. If we divide the dot product by the product of the magnitudes, we get the cosine of the angle.

$$
\cos \theta = \frac {\vec {a} \cdot \vec {b}}{| \vec {a} | | \vec {b} |}
$$

To find the angle itself, we take the inverse cosine of that fraction.

$$
\theta = \cos^ {- 1} \left(\frac {\vec {a} \cdot \vec {b}}{| \vec {a} | | \vec {b} |}\right)
$$

This is a very common calculation in physics and engineering when you need to know how two forces or directions relate to each other.

## Projection of a Vector

The dot product is also used to find the projection of a vector. The projection measures how much one vector extends in the direction of another vector. If you have a vector $\vec{a}$ and you want to know how much of it points along the direction of vector $\vec{b}$, you can use the dot product.

The formula for the projection of $\vec{a}$ onto $\vec{b}$ is the dot product of $\vec{a}$ and the unit vector in the direction of $\vec{b}$.

$$
\vec {a} \cdot \hat {b}, \quad \text{or} \quad \vec{a} \cdot \left(\frac {\vec {b}}{| \vec {b} |}\right), \text{or} \frac {1}{| \vec {b} |} (\vec {a} \cdot \vec {b})
$$

This gives you the length of the shadow that $\vec{a}$ would cast on a line pointing in the direction of $\vec{b}$. If the angle between them is $0$, the projection is just the length of $\vec{a}$ itself. If the angle is $\frac{\pi}{2}$, the projection is $0$ because there is no shadow.

## Worked example

Let us apply the component formula for the dot product to two vectors. Suppose we have $\vec{a} = 2\hat{i} + 3\hat{j} - \hat{k}$ and $\vec{b} = \hat{i} - 2\hat{j} + 4\hat{k}$.

Using the rule that $\vec{a} \cdot \vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$, we multiply the corresponding components and add them together.

$$
\vec {a} \cdot \vec {b} = (2 \times 1) + (3 \times -2) + (-1 \times 4) = 2 - 6 - 4 = -8
$$

Now, let us find the angle between them. First, we find the magnitude of each vector. The magnitude of $\vec{a}$ is $\sqrt{2^2 + 3^2 + (-1)^2} = \sqrt{14}$. The magnitude of $\vec{b}$ is $\sqrt{1^2 + (-2)^2 + 4^2} = \sqrt{21}$.

Using the angle formula, we get $\cos \theta = \frac{-8}{\sqrt{14}\sqrt{21}} = \frac{-8}{\sqrt{294}} = \frac{-8}{7\sqrt{6}} \approx -0.47$. Taking the inverse cosine gives $\theta \approx 118^\circ$. The angle is obtuse, which agrees with the negative dot product.

## Key points

*   The dot product of two vectors is a scalar: $\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta$, with $0 \le \theta \le \pi$.
*   It is commutative and distributes over vector addition, and scalars can be pulled out.
*   Two nonzero vectors are perpendicular exactly when $\vec{a}\cdot\vec{b} = 0$.
*   In components, $\vec{a}\cdot\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$.
*   The angle between two vectors is $\cos^{-1}\frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}$, and the projection of $\vec{a}$ on $\vec{b}$ is $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$.