---
{
  "concept": "Maxima and Minima",
  "slug": "maxima-and-minima",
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
    "completion_tokens": 1384,
    "prompt_tokens": 6316,
    "total_tokens": 7700,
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
  "generated_at": "2026-10-19T04:05:35",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter6_028",
      "chapter": "chapter6",
      "section": "6.4 Maxima and Minima"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 3,
    "words": 926,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "arithmetic: '(-1) = 5   .' -- (-1) is -1, the page writes 5"
    ]
  },
  "terms": [
    "maxima",
    "minima",
    "extreme value",
    "critical point",
    "local maxima",
    "local minima",
    "point of inflection",
    "first derivative test"
  ]
}
---

# Maxima and Minima

Understanding the highest and lowest points of a curve is a fundamental skill in mathematics. In everyday life, we constantly seek to maximise profit or minimise cost. For instance, a farmer wants to know how many orange trees per acre will yield the highest profit, or an engineer wants to determine the minimum amount of material needed to build a container of a specific volume. To solve these practical problems, we use the tools of calculus to find the turning points of a graph, which are the points where the function reaches its highest or lowest local values.

## Absolute Maximum and Minimum

Before we discuss local turning points, we must understand the absolute maximum and absolute minimum values of a function. These are the highest and lowest values the function actually attains over its entire domain, not just in a small neighbourhood.

If $f$ is a function defined on an interval $I$, then $f$ is said to have a maximum value in $I$ if there exists a point $c$ in $I$ such that $f(c) \geq f(x)$ for all $x \in I$. The number $f(c)$ is called the maximum value of $f$ in $I$, and the point $c$ is called a point of maximum value. Similarly, $f$ has a minimum value in $I$ if there exists a point $c$ in $I$ such that $f(c) \leq f(x)$ for all $x \in I$. A point $c$ is a point of local maxima if $f(c) \geq f(x)$ for all $x$ in some small interval around $c$, and a point of local minima if $f(c) \leq f(x)$ there; these are the turning points of the graph. 

These extreme values are crucial for applied problems. For example, a ball thrown into the air from a building 60 metres high travels along a path $h(x) = 60 + x - \frac{x^2}{60}$, where $x$ is the horizontal distance from the building. Finding the absolute maximum height the ball will reach is a direct application of this concept. Here $h'(x) = 1 - \frac{x}{30}$, which is zero at $x = 30$, and $h(30) = 60 + 30 - 15 = 75$, so the ball reaches a maximum height of 75 metres, 30 metres out from the building.

## Critical Points

To find these turning points, we rely on the relationship between the slope of the tangent and the function's behaviour. A critical point is a point $c$ in the domain of a function $f$ at which either $f'(c) = 0$ or $f$ is not differentiable. 

It can be shown that if $f$ has a local maxima or a local minima at $x = c$, then either $f'(c) = 0$ or $f$ is not differentiable at $c$. However, the converse is not necessarily true. For instance, if $f(x) = x^3$, then $f'(x) = 3x^2$ and so $f'(0) = 0$. But $x = 0$ is neither a point of local maxima nor a point of local minima. 

This means that while a critical point is a necessary condition for a turning point, it is not sufficient on its own. We must test the critical point to determine its true nature.

## First Derivative Test

To classify a critical point as a local maximum, a local minimum, or neither, we use the First Derivative Test. This test examines how the sign of the derivative changes as $x$ increases through the critical point.

Let $f$ be a function defined on an open interval $I$ and continuous at a critical point $c$ in $I$. If $f'(x)$ changes sign from positive to negative as $x$ increases through $c$, then $c$ is a point of local maxima. If $f'(x)$ changes sign from negative to positive as $x$ increases through $c$, then $c$ is a point of local minima. If $f'(x)$ does not change sign as $x$ increases through $c$, then $c$ is neither a point of local maxima nor a point of local minima. For example, $x = 0$ for $f(x) = x^3$ is such a point, because $f'(x) = 3x^2 \geq 0$ on both sides.

Geometrically, this makes sense. At a local maxima, the function is increasing (i.e., $f'(x) > 0$) to the left of $c$ and decreasing (i.e., $f'(x) < 0$) to the right of $c$. Conversely, at a local minima, the function is decreasing to the left and increasing to the right.

## Worked Example

Let's apply the First Derivative Test to a specific function. Consider $f(x) = x^3 - 3x + 3$. To find the critical points, we first find the derivative:
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$$
Setting the derivative to zero gives us $f'(x) = 0$ at $x = 1$ and $x = -1$. 

To determine the nature of $x = 1$, we look at the sign of $f'(x)$ around this point. For values close to 1 and to the right of 1, $f'(x) > 0$, and for values close to 1 and to the left of 1, $f'(x) < 0$. Therefore, by the First Derivative Test, $x = 1$ is a point of local minima, and the local minimum value is $f(1) = 1$. 

For $x = -1$, $f'(x) > 0$ for values close to and to the left of $-1$, and $f'(x) < 0$ for values close to and to the right of $-1$. Therefore, $x = -1$ is a point of local maxima, and the local maximum value is $f(-1) = 5$.

## Key points

*   Absolute maximum and minimum are the highest and lowest values a function attains over its entire domain.
*   A critical point is where the derivative is zero or undefined.
*   The First Derivative Test uses the sign change of $f'(x)$ to classify critical points.
*   A positive-to-negative sign change indicates a local maxima.
*   A negative-to-positive sign change indicates a local minima.
*   No sign change means the critical point is neither a local maxima nor a local minima.