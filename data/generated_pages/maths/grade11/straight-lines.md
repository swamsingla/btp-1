---
{
  "concept": "Equation of a Straight Line",
  "slug": "straight-lines",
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
    "completion_tokens": 1371,
    "prompt_tokens": 5555,
    "total_tokens": 6926,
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
  "generated_at": "2026-10-18T20:21:46",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter9_014",
      "chapter": "chapter9",
      "section": "9.3 Various Forms of the Equation of a Line"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter9_003",
      "chapter": "chapter9",
      "section": "9.1 Introduction"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [
      "2"
    ],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 754,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 754 words, under 1050",
      "arithmetic: '1 = -2' -- 1 is 1, the page writes -2"
    ]
  },
  "terms": [
    "slope",
    "y-intercept",
    "x-intercept",
    "point-slope form",
    "two-point form",
    "slope-intercept form",
    "collinear",
    "ordinate"
  ]
}
---

# Equation of a Straight Line

A straight line in a plane contains infinitely many points. The relationship between a line and its points leads us to find a definite algebraic condition for the points lying on it. Suppose $P(x, y)$ is an arbitrary point in the XY-plane and $L$ is the given line. For the equation of $L$, we wish to construct a statement or condition for the point $P$ that is true when $P$ is on $L$, otherwise false. This condition is merely an algebraic equation involving the variables $x$ and $y$. Now, we will discuss the equation of a line under different conditions.

## Horizontal and Vertical Lines

A horizontal line $L$ at a distance $a$ from the $x$-axis has an ordinate of either $a$ or $-a$ for every point lying on the line. Therefore, the equation of the line $L$ is either $y = a$ or $y = -a$. The choice of sign will depend upon the position of the line according as the line is above or below the $x$-axis. Similarly, the equation of a vertical line at a distance $b$ from the $y$-axis is either $x = b$ or $x = -b$.

## Point-Slope Form

Suppose that $P_0(x_0, y_0)$ is a fixed point on a non-vertical line $L$, whose slope is $m$. Let $P(x, y)$ be an arbitrary point on $L$. Then, by the definition, the slope of $L$ is given by $m = \frac{y - y_0}{x - x_0}$, i.e., $y - y_0 = m(x - x_0)$. Since the point $P_0(x_0, y_0)$ along with all points $(x, y)$ on $L$ satisfies this equation and no other point in the plane satisfies it, $y - y_0 = m(x - x_0)$ is indeed the equation for the given line $L$.

## Two-Point Form

Let the line $L$ pass through two given points $P_1(x_1, y_1)$ and $P_2(x_2, y_2)$. Let $P(x, y)$ be a general point on $L$. The three points $P_1$, $P_2$, and $P$ are collinear, therefore, we have slope of $P_1P$ = slope of $P_1P_2$. i.e., $\frac{y - y_1}{x - x_1} = \frac{y_2 - y_1}{x_2 - x_1}$, or $y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$.

## Slope-Intercept Form

Sometimes a line is known to us with its slope and an intercept on one of the axes. 

Case I: Suppose a line $L$ with slope $m$ cuts the $y$-axis at a distance $c$ from the origin. The distance $c$ is called the $y$-intercept of the line $L$. Obviously, coordinates of the point where the line meets the $y$-axis are $(0, c)$. Thus, $L$ has slope $m$ and passes through a fixed point $(0, c)$. Therefore, by point-slope form, the equation of $L$ is $y - c = m(x - 0)$ or $y = mx + c$.

Case II: Suppose line $L$ with slope $m$ makes $x$-intercept $d$. Then equation of $L$ is $y = m(x - d)$.

## Worked Example

Find the equation of the line through the points $(4, -2)$ and $(6, 5)$.

Solution: Here the first point is $(4, -2)$ and the second point is $(6, 5)$. Using the two-point form for the equation of the line, we have $y - (-2) = \frac{5 - (-2)}{6 - 4} (x - 4)$. This simplifies to $y + 2 = \frac{7}{2} (x - 4)$. Multiplying by 2 to clear the fraction, we get $2y + 4 = 7x - 28$. Rearranging into standard form yields $7x - 2y - 32 = 0$, which is the required equation. As a check, the point $(6, 5)$ satisfies it: $7(6) - 2(5) - 32 = 42 - 10 - 32 = 0$.

Now find the equation of the line with slope $3$ and $y$-intercept $-2$. By the slope-intercept form, $y = 3x + (-2)$, that is $y = 3x - 2$, or $3x - y - 2 = 0$.

## General Form

Every equation of the form $Ax + By + C = 0$, with $A$ and $B$ not both zero, represents a straight line. If $B \neq 0$, we can write it as $y = -\frac{A}{B}x - \frac{C}{B}$, so the slope is $-\frac{A}{B}$ and the $y$-intercept is $-\frac{C}{B}$. For the line $7x - 2y - 32 = 0$ found above, the slope is $-\frac{7}{-2} = \frac{7}{2}$, which matches the slope we used.

## Key points

*   A horizontal line at a distance $a$ from the $x$-axis has the equation $y = a$ or $y = -a$.
*   A vertical line at a distance $b$ from the $y$-axis has the equation $x = b$ or $x = -b$.
*   The point-slope form of a non-vertical line with slope $m$ passing through $(x_0, y_0)$ is $y - y_0 = m(x - x_0)$.
*   The two-point form of a line passing through $(x_1, y_1)$ and $(x_2, y_2)$ is $y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$.
*   The slope-intercept form of a line with slope $m$ and $y$-intercept $c$ is $y = mx + c$.
*   The slope-intercept form of a line with slope $m$ and $x$-intercept $d$ is $y = m(x - d)$.