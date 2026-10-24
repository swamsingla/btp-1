---
{
  "concept": "Area Under Curves",
  "slug": "area-under-curves",
  "grade": 12,
  "language": "en",
  "subject": "maths",
  "area": "Calculus",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1733,
    "prompt_tokens": 5207,
    "total_tokens": 6940,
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
  "generated_at": "2026-10-19T03:13:31",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter2_002",
      "chapter": "chapter2",
      "section": "8.2 Area under Simple Curves"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_058",
      "chapter": "chapter1",
      "section": "7.8.1 Area function"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part2_chapter2_001",
      "chapter": "chapter2",
      "section": "8.1 Introduction"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1105,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "definite integral",
    "limit of a sum",
    "fundamental theorem of calculus",
    "ordinates",
    "elementary area",
    "absolute value"
  ]
}
---

# Area Under Curves

The definite integral is the limit of a sum, and it can be evaluated using the Fundamental Theorem of Calculus. Now, we apply this powerful tool to a very practical problem: finding the area bounded by a curve. In geometry, there are formulas for the areas of triangles, rectangles, and circles. However, these elementary formulas are inadequate for calculating the areas enclosed by curves. To solve this, we need the concepts of Integral Calculus.

## The Idea of Elementary Strips

Imagine you want to find the area under a curve, specifically the region bounded by the curve $y = f(x)$, the x-axis, and the vertical lines $x = a$ and $x = b$. You can think of this area as being composed of a very large number of extremely thin vertical strips.

Consider an arbitrary vertical strip located somewhere within this region. This strip has a height of $y$ and a very small width of $dx$. The area of this tiny, elementary strip is the product of its height and its width. Symbolically, this elementary area is denoted by $dA$, and it is calculated as:
$$dA = y \, dx$$
Since the height of the strip is determined by the curve, we can write $y = f(x)$. Therefore, the elementary area is:
$$dA = f(x) \, dx$$

## Summing the Strips with Definite Integrals

The total area $A$ of the entire region is found by adding up the elementary areas of all these thin vertical strips across the region from $x = a$ to $x = b$. We express this summation using a definite integral. Symbolically, we write:
$$A = \int_a^b dA = \int_a^b y \, dx = \int_a^b f(x) \, dx$$
This formula gives us the area under the curve $y = f(x)$ between the ordinates $x = a$ and $x = b$.

Sometimes, it is easier to use horizontal strips to find the area. In this case, we consider the area bounded by the curve $x = g(y)$, the y-axis, and the horizontal lines $y = c$ and $y = d$. By thinking in terms of horizontal strips, the area is given by:
$$A = \int_c^d x \, dy = \int_c^d g(y) \, dy$$

## Handling Curves Below the x-axis

When a curve lies entirely below the x-axis between $x = a$ and $x = b$, the function values are negative ($f(x) < 0$). Because of this, the definite integral $\int_a^b f(x) \, dx$ will come out as a negative value. However, area is a physical quantity and cannot be negative. We are only interested in the numerical value of the area. Therefore, if the integral evaluates to a negative number, we take its absolute value:
$$\text{Area} = \left| \int_a^b f(x) \, dx \right|$$

## Areas Crossing the x-axis

Generally, a curve might cross the x-axis, meaning some portions lie above the x-axis and some lie below it. When this happens, the definite integral naturally splits into parts. The area below the x-axis is counted as a negative value (let's call it $A_1$), and the area above the x-axis is positive (let's call it $A_2$). 

To find the total bounded area, you must take the absolute value of the negative portion and add it to the positive portion:
$$A = |A_1| + A_2$$
This ensures that all physical area is counted as a positive quantity, regardless of where the curve is positioned relative to the x-axis.

## Worked Example: Area of a Circle

Let us apply these rules to find the area enclosed by a circle with the equation $x^2 + y^2 = a^2$. Because the circle is symmetrical about both the x-axis and the y-axis, we can find the area of just one small section and multiply it by four.

Let us focus on the region in the first quadrant bounded by the curve, the x-axis, and the ordinates $x = 0$ and $x = a$. Call this region AOBA, where O is the origin, A is $(a, 0)$ and B is $(0, a)$. To find its area, we use vertical strips. First, we rearrange the circle's equation to express $y$ in terms of $x$:
$$y = \pm \sqrt{a^2 - x^2}$$
Since the region AOBA lies entirely in the first quadrant, $y$ must be positive. Therefore, we use the positive root:
$$y = \sqrt{a^2 - x^2}$$
The area of the region AOBA is:
$$\text{Area}_{AOBA} = \int_0^a \sqrt{a^2 - x^2} \, dx$$
To find the total area of the circle, we multiply this by four:
$$\text{Total Area} = 4 \int_0^a \sqrt{a^2 - x^2} \, dx$$
Using the standard integral $\int \sqrt{a^2 - x^2}\, dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a}$, we get
$$\int_0^a \sqrt{a^2 - x^2}\, dx = \left[\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a}\right]_0^a = \frac{a^2}{2}\cdot\frac{\pi}{2} = \frac{\pi a^2}{4}$$
So the total area of the circle is $4 \times \frac{\pi a^2}{4} = \pi a^2$.

## Worked Example: Area of an Ellipse

Now let us find the area enclosed by an ellipse given by the equation $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. Just like the circle, the ellipse is symmetrical about both the x-axis and the y-axis. Therefore, we can calculate the area of the region in the first quadrant and multiply the result by four.

Again, we use vertical strips and rearrange the ellipse equation to solve for $y$:
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \implies y = \pm \frac{b}{a}\sqrt{a^2 - x^2}$$
Since the region in the first quadrant requires positive $y$-values, we take the positive root:
$$y = \frac{b}{a}\sqrt{a^2 - x^2}$$
The area of the region in the first quadrant is:
$$\text{Area}_{quadrant} = \int_0^a \frac{b}{a}\sqrt{a^2 - x^2} \, dx$$
Multiplying by four to get the total area of the ellipse:
$$\text{Total Area} = 4 \int_0^a \frac{b}{a}\sqrt{a^2 - x^2} \, dx$$
Carrying out the integration and evaluating the limits from 0 to $a$ gives
$$\text{Area}_{quadrant} = \frac{b}{a} \times \frac{\pi a^2}{4} = \frac{\pi a b}{4}$$
so the total area of the ellipse is $4 \times \frac{\pi a b}{4} = \pi a b$. For $a = b$ this reduces to the area $\pi a^2$ of a circle.

## Key points
*   The area under a curve $y = f(x)$ between $x = a$ and $x = b$ is calculated using the definite integral $\int_a^b f(x) \, dx$.
*   If the curve lies below the x-axis, the definite integral yields a negative value, so the physical area is the absolute value of the integral.
*   If the curve crosses the x-axis, the total area is found by taking the absolute value of the negative portions and adding them to the positive portions.
*   For symmetrical shapes like circles and ellipses, the total area can be found by calculating the area of one quadrant and multiplying by four.
*   Horizontal strips can also be used to find areas, which requires integrating with respect to $y$ using the formula $\int_c^d g(y) \, dy$.