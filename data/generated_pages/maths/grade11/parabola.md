---
{
  "concept": "Parabola",
  "slug": "parabola",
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
    "completion_tokens": 1389,
    "prompt_tokens": 6870,
    "total_tokens": 8259,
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
  "generated_at": "2026-10-18T20:21:12",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter10_008",
      "chapter": "chapter10",
      "section": "10.4 Parabola"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter10_011",
      "chapter": "chapter10",
      "section": "10.4.2 Latus rectum"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter10_021",
      "chapter": "chapter10",
      "section": "10.5.4 Latus rectum"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter10_031",
      "chapter": "chapter10",
      "section": "10.6.3 Latus rectum"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3",
      "4"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 939,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "parabola",
    "focus",
    "directrix",
    "vertex",
    "axis",
    "latus rectum",
    "degenerate case",
    "conic sections",
    "standard equation"
  ]
}
---

# Parabola

Imagine you are throwing a cricket ball at an angle into the air on a level field. The path the ball traces through the sky is a parabola. In mathematics, a parabola is a smooth, mirror-symmetrical plane curve that resembles the outline of a cup. It is a fundamental shape in the study of conic sections, and understanding its properties helps us describe the paths of projectiles, the shape of satellite dishes, and the reflective surfaces of car headlights.

## Definition and Key Components

A parabola is defined as the set of all points in a plane that are equidistant from a fixed line and a fixed point (not on the line) in the plane. The fixed line is called the directrix of the parabola, and the fixed point $F$ is called the focus. If the fixed point lies on the fixed line, the resulting shape is a straight line through the fixed point and perpendicular to the fixed line, which is known as a degenerate case of the parabola.

A line through the focus and perpendicular to the directrix is called the axis of the parabola. The point of intersection of the parabola with the axis is called the vertex of the parabola. The equation of a parabola is simplest if the vertex is at the origin and the axis of symmetry is along the $x$-axis or $y$-axis.

## The Standard Equation $y^2 = 4ax$

We can derive the standard equation of a parabola by placing the vertex at the origin. Let the focus be at $(a, 0)$ where $a > 0$, and the directrix be the line $x = -a$. Let $P(x, y)$ be any point on the parabola. By the definition of a parabola, the distance from the focus to the point is equal to the perpendicular distance from the point to the directrix.

Using the distance formula, the distance from $P$ to the focus $F$ is $\sqrt{(x - a)^2 + y^2}$, and the perpendicular distance from $P$ to the directrix $x = -a$ is $\sqrt{(x + a)^2}$. Setting these distances equal gives $\sqrt{(x - a)^2 + y^2} = \sqrt{(x + a)^2}$. Squaring both sides and simplifying yields $(x - a)^2 + y^2 = (x + a)^2$, which expands to $x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2$. Canceling the $x^2$ and $a^2$ terms, we get $y^2 = 4ax$.

Conversely, if a point $(x, y)$ satisfies the equation $y^2 = 4ax$, then substituting this into the distance formula for the focus shows that the distance to the focus equals the distance to the directrix, proving the point lies on the parabola.

## Orientation and Symmetry

The standard equations of parabolas have the focus on one of the coordinate axes, the vertex at the origin, and the directrix parallel to the other coordinate axis. From the standard equations, we can observe the following:

1. Parabola is symmetric with respect to the axis of the parabola. If the equation has a $y^2$ term, then the axis of symmetry is along the $x$-axis, and if the equation has an $x^2$ term, then the axis of symmetry is along the $y$-axis.
2. When the axis of symmetry is along the $x$-axis, the parabola opens to the right if the coefficient of $x$ is positive, and opens to the left if the coefficient of $x$ is negative.
3. When the axis of symmetry is along the $y$-axis, the parabola opens upwards if the coefficient of $y$ is positive, and opens downwards if the coefficient of $y$ is negative.

So there are four standard forms: $y^2 = 4ax$ (opens right), $y^2 = -4ax$ (opens left), $x^2 = 4ay$ (opens upwards) and $x^2 = -4ay$ (opens downwards), where $a > 0$. For $x^2 = 4ay$ the focus is $(0, a)$ and the directrix is $y = -a$; for $x^2 = -4ay$ the focus is $(0, -a)$ and the directrix is $y = a$.

## The Latus Rectum

The latus rectum of a parabola is a line segment perpendicular to the axis of the parabola, passing through the focus, and whose endpoints lie on the parabola. To find the length of the latus rectum of the parabola $y^2 = 4ax$, note that the latus rectum lies on the line $x = a$ through the focus $(a, 0)$. Putting $x = a$ in $y^2 = 4ax$ gives $y^2 = 4a^2$, so $y = \pm 2a$. The endpoints are $(a, 2a)$ and $(a, -2a)$, so the distance from the focus to each endpoint is $2a$, and the total length is $4a$.

## Worked example

Consider the parabola $y^2 = 12x$. We can compare this to the standard equation $y^2 = 4ax$ to find that $4a = 12$, so $a = 3$. Since the equation involves $y^2$ and the coefficient of $x$ is positive, the axis of symmetry is along the $x$-axis, and the parabola opens to the right.

The focus of the parabola is at $(a, 0)$, which is $(3, 0)$. The equation of the directrix is $x = -a$, which is $x = -3$. The length of the latus rectum is $4a$, which is $4 \times 3 = 12$.

Now consider $x^2 = -8y$. Comparing with $x^2 = -4ay$ gives $4a = 8$, so $a = 2$. The axis is the $y$-axis and the parabola opens downwards. The focus is $(0, -2)$, the directrix is $y = 2$, and the length of the latus rectum is $4a = 8$.

## Key points

- A parabola is the set of all points equidistant from a fixed point (focus) and a fixed line (directrix).
- The standard equation $y^2 = 4ax$ has its vertex at the origin and focus at $(a, 0)$ with directrix $x = -a$.
- If the equation has a $y^2$ term, the axis of symmetry is the $x$-axis; if it has an $x^2$ term, the axis of symmetry is the $y$-axis.
- The latus rectum is a line segment perpendicular to the axis through the focus, with length $4a$ for $y^2 = 4ax$.
- The parabola is symmetric with respect to its axis of symmetry.