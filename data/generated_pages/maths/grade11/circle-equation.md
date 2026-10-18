---
{
  "concept": "Equation of a Circle",
  "slug": "circle-equation",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1118,
    "prompt_tokens": 6881,
    "total_tokens": 7999,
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
  "generated_at": "2026-10-18T20:19:18",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter10_005",
      "chapter": "chapter10",
      "section": "10.3 Circle"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_017",
      "chapter": "chapter10",
      "section": "10.5.2 Eccentricity"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter10_027",
      "chapter": "chapter10",
      "section": "10.6.1 Eccentricity"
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
    "explanatory_paragraphs_without_a_citation": 6,
    "words": 765,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": false,
    "structural_problems": [
      "length: 765 words, under 1050"
    ]
  },
  "terms": [
    "circle",
    "centre",
    "radius",
    "standard form",
    "general form",
    "completing the square"
  ]
}
---

# Equation of a Circle

A circle is a fundamental shape in coordinate geometry, and understanding its equation allows you to describe the exact location and size of a circle on a graph. This concept is essential for solving various mathematical problems, from finding the distance between two points to analyzing complex geometric figures. By mastering the equation of a circle, you gain the ability to model real-world scenarios, such as the path of a satellite or the design of a circular garden, using precise mathematical language.

## Definition and Standard Form

A circle is defined as the set of all points in a plane that are equidistant from a fixed point in the plane. The fixed point is called the centre of the circle and the distance from the centre to a point on the circle is called the radius of the circle. 

The equation of the circle is simplest if the centre of the circle is at the origin. However, we derive below the equation of the circle with a given centre and radius. 

Let $C(h, k)$ be the centre and $r$ the radius of the circle, and let $P(x, y)$ be any point on the circle. Then, by the definition, $CP = r$. By the distance formula, we have

$$\sqrt{(x - h)^{2} + (y - k)^{2}} = r$$

Squaring both sides gives

$$(x - h)^{2} + (y - k)^{2} = r^{2}$$

This is the required equation of the circle with centre at $(h,k)$ and radius $r$.

## Equation with Centre at Origin

If the centre of the circle is at the origin, then $h = k = 0$. Substituting these values into the standard form equation, we get $x^{2} + y^{2} = r^{2}$. This is a special case of the standard equation where the circle is centred at the origin.

For example, the circle $x^{2} + y^{2} = 25$ has centre $(0, 0)$ and radius $5$. The point $(3, 4)$ lies on it, because $9 + 16 = 25$.

## General Form

The general form of the equation of a circle is $x^{2} + y^{2} + 2gx + 2fy + c = 0$. To find the centre and radius from the general form, we need to complete the square. Doing this in general shows that the centre is $(-g, -f)$ and the radius is $\sqrt{g^{2} + f^{2} - c}$.

Example: Find the centre and the radius of the circle $x^{2} + y^{2} + 8x + 10y - 8 = 0$

Solution: The given equation is

$$ (x ^ {2} + 8 x) + (y ^ {2} + 1 0 y) = 8 $$

Now, completing the squares within the parenthesis, we get

$$ (x ^ {2} + 8 x + 1 6) + (y ^ {2} + 1 0 y + 2 5) = 8 + 1 6 + 2 5 $$

i.e.

$$ (x + 4) ^ {2} + (y + 5) ^ {2} = 4 9 $$

i.e.

$$ \{x - (- 4) \} ^ {2} + \{y - (- 5) \} ^ {2} = 7 ^ {2} $$

Therefore, the given circle has centre at $(-4, -5)$ and radius 7.

## Worked Example

Let's consider a circle with centre at $(-3, 2)$ and radius 4. To find the equation of this circle, we use the standard form equation $(x - h)^{2} + (y - k)^{2} = r^{2}$.

Substituting the given values, we have $h = -3$, $k = 2$ and $r = 4$. Therefore, the equation of the required circle is

$$ (x + 3) ^ {2} + (y - 2) ^ {2} = 1 6 $$

This equation represents all the points $(x, y)$ that are exactly 4 units away from the centre $(-3, 2)$.

## Key points

* A circle is the set of all points in a plane that are equidistant from a fixed point in the plane.
* The fixed point is called the centre of the circle and the distance from the centre to a point on the circle is called the radius of the circle.
* The standard form of the equation of a circle with centre at $(h, k)$ and radius $r$ is $(x - h)^{2} + (y - k)^{2} = r^{2}$.
* The general form of the equation of a circle is $x^{2} + y^{2} + 2gx + 2fy + c = 0$.
* To find the centre and radius from the general form, complete the square: the centre is $(-g, -f)$ and the radius is $\sqrt{g^{2} + f^{2} - c}$.