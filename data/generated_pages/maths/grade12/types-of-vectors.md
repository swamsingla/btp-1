---
{
  "concept": "Types of Vectors",
  "slug": "types-of-vectors",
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
    "completion_tokens": 1478,
    "prompt_tokens": 7832,
    "total_tokens": 9310,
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
  "generated_at": "2026-10-19T04:07:11",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter4_004",
      "chapter": "chapter4",
      "section": "10.3 Types of Vectors"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter4_040",
      "chapter": "chapter4",
      "section": "10.6.3 Vector (or cross) product of two vectors"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter4_026",
      "chapter": "chapter4",
      "section": "10.6 Product of Two Vectors"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 5,
    "words": 1144,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "zero vector",
    "null vector",
    "unit vector",
    "equal vectors",
    "negative of a vector",
    "coinitial vectors",
    "collinear vectors",
    "coplanar vectors",
    "free vectors"
  ]
}
---

# Types of Vectors

Vectors are the building blocks of physics and engineering. They describe quantities that have both magnitude and direction, such as velocity, force, and displacement. Understanding the specific classifications of vectors is essential because it allows us to manipulate and solve complex problems in mechanics and geometry. In this section, we will explore the various types of vectors you will encounter, from the simplest to the more complex, and see how they interact with one another.

## Zero Vector

The zero vector is the most fundamental type of vector, and it plays a unique role in vector mathematics. A zero vector, also known as a null vector, is defined as a vector whose initial and terminal points coincide. It is denoted by the symbol $\vec{0}$. Because its initial and terminal points are the same point, the zero vector has a magnitude of zero. Consequently, it cannot be assigned a definite direction. Alternatively, it may be regarded as having any direction.

In practical terms, if you were to walk 0 meters, your displacement would be a zero vector. It has no length and no specific orientation in space. When you add a zero vector to any other vector, the resulting vector is simply the original vector itself, as the zero vector contributes no magnitude or direction.

## Unit Vector

A unit vector is another crucial concept that simplifies the analysis of vectors. A unit vector is defined as a vector whose magnitude is unity, meaning its magnitude is exactly 1 unit. Unit vectors are incredibly useful because they allow us to specify a direction without worrying about the magnitude of the vector.

If you have a given vector $\vec{a}$, you can find the unit vector in its direction by dividing the vector by its magnitude. This unit vector is denoted by the symbol $\hat{a}$, so $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$. For example, for a displacement of 50 km east, the unit vector is simply "east", a vector of magnitude 1 with no scale attached, and the displacement is $50$ times that unit vector. It tells you the direction of the original vector without its size.

## Equal Vectors

Equal vectors are vectors that share the same magnitude and the same direction, regardless of where they are located in space. If two vectors $\vec{a}$ and $\vec{b}$ have the same magnitude and direction, they are said to be equal, and we write $\vec{a} = \vec{b}$.

This means that you can slide an equal vector anywhere in space, and as long as it maintains its magnitude and direction, it remains equal to the original vector. For instance, if you have two arrows representing forces, and both arrows are 10 Newtons pointing north, they are equal vectors even if one starts at the origin and the other starts at a different point.

## Negative of a Vector

The negative of a vector is a vector that has the same magnitude as the original vector but points in the exact opposite direction. If we have a given vector $\overrightarrow{AB}$, its negative is denoted as $-\overrightarrow{AB}$.

For example, if you have a vector pointing from point A to point B, the negative of that vector would be a vector of the same length pointing from point B back to point A. In other words, vector $\overline{BA}$ is the negative of the vector $\overline{AB}$, and we write $\overline{BA} = -\overline{AB}$. This concept is essential for vector subtraction, as subtracting a vector is the same as adding its negative.

## Coinitial Vectors

Coinitial vectors are vectors that share the same initial point. If you have two or more vectors that start at the exact same point, they are called coinitial vectors.

Imagine standing at a specific point on a map. If you draw multiple arrows starting from that exact spot, each pointing in a different direction, those arrows are coinitial vectors. This classification is particularly useful when you are adding vectors using the parallelogram law or the triangle law, as it helps to visualize how the vectors combine.

## Collinear Vectors

Collinear vectors are vectors that are parallel to the same line, regardless of their magnitudes and directions. If two or more vectors are said to be collinear, it means they all lie on the same line or on parallel lines.

For example, if you have two vectors pointing along the same east-west line, they are collinear. They might be pointing in the same direction or in opposite directions, and they might have different lengths, but as long as they are parallel to the same line, they are collinear. This classification is vital in physics, especially when dealing with forces or velocities that act along the same line of action.

## Coplanar Vectors

Coplanar vectors are vectors that lie in the same plane. If you have three or more vectors, and you can draw a single flat surface that contains all of them, then those vectors are coplanar.

For instance, if you have three vectors on a flat sheet of paper, they are coplanar because the paper represents a plane. However, if you have a vector pointing straight up out of the paper, it is not coplanar with the other two vectors because it does not lie on the same flat surface. Understanding coplanarity is crucial when you are calculating the resultant of multiple forces or velocities, as it determines whether you can resolve them into a single plane.

## Worked example

Consider a scenario where a particle moves in a straight line. Let vector $\overrightarrow{AB}$ represent a displacement of 10 meters east. Since the particle is moving in a straight line, the vector $\overrightarrow{BC}$ representing the next displacement is also along the same line. Therefore, $\overrightarrow{AB}$ and $\overrightarrow{BC}$ are collinear vectors.

Furthermore, if $\overrightarrow{BC}$ is a displacement of 5 meters in the same direction (east), the total displacement from A to C is 15 meters east. If $\overrightarrow{BC}$ pointed west instead, the vectors would still be collinear, but the total displacement would be only 5 meters east. If we define a unit vector $\hat{u}$ in the direction of $\overrightarrow{AB}$, then the unit vector in the direction of the eastward $\overrightarrow{BC}$ is also $\hat{u}$, because they share the same direction.

## Key points

* A zero vector has zero magnitude and no definite direction.
* A unit vector has a magnitude of exactly 1 unit.
* Equal vectors have the same magnitude and direction, regardless of their initial points.
* The negative of a vector has the same magnitude but the opposite direction.
* Coinitial vectors share the same initial point.
* Collinear vectors are parallel to the same line.
* Coplanar vectors lie in the same plane.
* The vectors defined above are free vectors, meaning they can be subject to parallel displacement without changing their magnitude and direction.