---
{
  "concept": "Addition of Vectors",
  "slug": "vector-addition",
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
    "completion_tokens": 1514,
    "prompt_tokens": 5287,
    "total_tokens": 6801,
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
  "generated_at": "2026-10-19T04:07:34",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_009",
      "chapter": "chapter4",
      "section": "10.4 Addition of Vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter3_022",
      "chapter": "chapter3",
      "section": "3.4.3 Properties of matrix addition"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter5_001",
      "chapter": "chapter5",
      "section": "11.1 Introduction"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1005,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "vector",
    "displacement",
    "magnitude",
    "direction",
    "triangle law",
    "parallelogram law",
    "resultant",
    "commutative property",
    "associative property",
    "additive identity",
    "additive inverse",
    "zero vector"
  ]
}
---

# Addition of Vectors

Vectors are mathematical objects that describe quantities having both magnitude and direction. In Grade 12 mathematics, understanding how to combine these quantities is fundamental. When a girl moves from point A to point B and then from point B to point C, the net displacement made by the girl from point A to point C is given by the vector $\overline{AC}$, expressed as $\overrightarrow {\mathrm{AC}} = \overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}}$. This concept of combining displacements is the foundation of vector addition, which is crucial for solving problems in physics, such as determining the resultant velocity of a boat in a river.

## Triangle Law of Vector Addition

The triangle law of vector addition states that if we have two vectors $\vec{a}$ and $\vec{b}$, they are positioned so that the initial point of one coincides with the terminal point of the other. For example, in a triangle ABC, if $\overrightarrow {\mathrm{AB}} = \vec{a}$ and $\overrightarrow {\mathrm{BC}} = \vec{b}$, then the sum $\vec{a} + \vec{b}$ is represented by the third side AC. This gives us the equation $\overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}} = \overrightarrow {\mathrm{AC}}$. 

This law is particularly useful when dealing with sequential displacements. For instance, if you walk 5 km east and then 3 km north, the total displacement is not simply 8 km, but a vector that points northeast. The two displacements are at right angles, so the resultant has magnitude $\sqrt{5^2 + 3^2} = \sqrt{34} \approx 5.83$ km, in a direction $\tan^{-1}\frac{3}{5} \approx 31^\circ$ north of east.

## Parallelogram Law of Vector Addition

The parallelogram law of vector addition provides another way to find the sum of two vectors. If two vectors $\vec{a}$ and $\vec{b}$ are represented by the two adjacent sides of a parallelogram in magnitude and direction, then their sum $\vec{a} + \vec{b}$ is represented in magnitude and direction by the diagonal of the parallelogram through their common point. 

This law is especially helpful in real-world scenarios. Consider a boat in a river going from one bank to the other perpendicular to the flow. The boat is acted upon by two velocity vectors: the velocity imparted by its engine and the velocity of the river water. The boat travels with a different velocity under the simultaneous influence of these two vectors. The parallelogram law helps determine this effective speed and direction, known as the resultant velocity. For example, if the engine drives the boat straight across at 4 m/s and the river flows at 3 m/s, the parallelogram is a rectangle and the diagonal has length $\sqrt{4^2 + 3^2} = 5$ m/s, pointing downstream at an angle $\tan^{-1}\frac{3}{4}$ from the direction of the engine. 

## Properties of Vector Addition

Vector addition follows specific mathematical rules, known as properties, which make calculations predictable and consistent.

### Commutative Property

The commutative property of vector addition states that for any two vectors $\vec{a}$ and $\vec{b}$, the order of addition does not matter: $\vec {a} + \vec {b} = \vec {b} + \vec {a}$. This means that if you add vector $\vec{a}$ and then vector $\vec{b}$, the result is the same as adding $\vec{b}$ first and then $\vec{a}$. 

### Associative Property

The associative property allows us to group vectors in any order when adding three or more vectors. For any three vectors $a, b$ and $c$, the equation $(\vec {a} + \vec {b}) + \vec {c} = \vec {a} + (\vec {b} + \vec {c})$ holds true. This property is useful because it enables us to write the sum of three vectors $\vec{a}, \vec{b}, \vec{c}$ as $\vec{a} + \vec{b} + \vec{c}$ without using brackets.

### Additive Identity

Every vector has an additive identity, which is the zero vector, denoted by $\vec{0}$. For any vector $a$, adding the zero vector does not change the original vector: $\vec {a} + \vec {0} = \vec {0} + \vec {a} = \vec {a}$. The zero vector represents a displacement of zero magnitude and no specific direction.

### Additive Inverse

The additive inverse of a vector is the vector that, when added to the original vector, results in the zero vector. For any vector $\vec{a}$, its additive inverse is $-\vec{a}$. This concept is similar to the additive inverse in matrix addition, where $-\mathrm{A}$ is the negative of matrix $\mathrm{A}$ such that $\mathrm{A} + (-\mathrm{A}) = \mathrm{O}$.

## Worked Example

Let's apply the triangle law to a practical scenario. A girl walks from point A to point B, 6 m east, and then from B to C, 8 m north. The displacements are $\overrightarrow{\mathrm{AB}}$ and $\overrightarrow{\mathrm{BC}}$, and the net displacement from A to C is $\overrightarrow{\mathrm{AC}}$. 

Using the triangle law, we can express this as $\overrightarrow {\mathrm{AC}} = \overrightarrow {\mathrm{AB}} + \overrightarrow {\mathrm{BC}}$. Since $\overrightarrow{\mathrm{AB}}$ and $\overrightarrow{\mathrm{BC}}$ are perpendicular, triangle ABC is right-angled at B, so $|\overrightarrow{\mathrm{AC}}| = \sqrt{6^2 + 8^2} = 10$ m. The direction is $\tan^{-1}\frac{8}{6} \approx 53^\circ$ north of east. Although she walked $6 + 8 = 14$ m, her net displacement is only 10 m, because the sum of two vectors is a third vector that completes the triangle.

## Key points

*   A vector $\overline{AB}$ represents the displacement from point A to point B, and its magnitude and direction are preserved during addition.
*   The triangle law of vector addition states that if the initial point of one vector coincides with the terminal point of another, the sum is the vector connecting the initial point of the first to the terminal point of the second.
*   The parallelogram law of vector addition states that the sum of two vectors is represented by the diagonal of the parallelogram formed by the two vectors.
*   Vector addition is commutative, meaning $\vec {a} + \vec {b} = \vec {b} + \vec {a}$.
*   Vector addition is associative, meaning $(\vec {a} + \vec {b}) + \vec {c} = \vec {a} + (\vec {b} + \vec {c})$.
*   The zero vector $\vec{0}$ is the additive identity, such that $\vec {a} + \vec {0} = \vec {a}$.
*   The additive inverse of a vector $\vec{a}$ is $-\vec{a}$, such that $\vec{a} + (-\vec{a}) = \vec{0}$.