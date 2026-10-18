---
{
  "concept": "Distance of a Point from a Line",
  "slug": "distance-point-to-line",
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
    "completion_tokens": 1327,
    "prompt_tokens": 4254,
    "total_tokens": 5581,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    925,
    1450
  ],
  "generated_at": "2026-10-18T20:19:52",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter9_020",
      "chapter": "chapter9",
      "section": "9.4 Distance of a Point From a Line"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter9_022",
      "chapter": "chapter9",
      "section": "9.4.1 Distance between two"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 813,
    "target_words": [
      925,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "perpendicular distance",
    "general form",
    "slope-intercept form",
    "parallel lines",
    "absolute value",
    "coefficient"
  ]
}
---

# Distance of a Point from a Line

The distance of a point from a line is the length of the perpendicular drawn from the point to the line. This concept is essential for understanding spatial relationships in coordinate geometry. Imagine you are standing at a specific location on a map and want to know the shortest distance to a straight road; this shortest distance is always measured at a 90-degree angle to the road.

## The General Formula

When a line is given in the general form $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$, we can find the shortest distance to any point $\mathrm{P}(x_1, y_1)$ using a specific mathematical rule. The perpendicular distance $d$ is calculated by taking the absolute value of the expression $A x_1 + B y_1 + C$ and dividing it by the square root of $A^2 + B^2$. 

This gives us the formula:
$$ d = \frac {\left| \mathrm{A} x _ {1} + \mathrm{B} y _ {1} + \mathrm{C} \right|}{\sqrt {\mathrm{A} ^ {2} + \mathrm{B} ^ {2}}} $$
The absolute value bars ensure that the distance is always a positive number, regardless of which side of the line the point lies on.

## Applying the Formula to a Line

To use this rule, you must first identify the coefficients $A$, $B$, and $C$ from the equation of the line, and the coordinates $x_1$ and $y_1$ of the point. Let us look at an everyday scenario to make this concrete. Suppose a delivery drone is flying above the point $(3, -5)$ and we want its shortest distance to a straight highway represented by the line $3x - 4y - 26 = 0$. 

By comparing the equation of the highway to the general form, we can see that $A = 3$, $B = -4$, and $C = -26$. Substituting these values into the distance formula, we get $d = \frac {|3(3) + (-4)(-5) - 26|}{\sqrt{3^2 + (-4)^2}}$. Simplifying the numerator gives us $|9 + 20 - 26| = |3|$, and the denominator gives us $\sqrt{9 + 16} = \sqrt{25} = 5$. Therefore, the shortest distance from the drone to the highway is $\frac{3}{5}$ units.

## Distance Between Two Parallel Lines

The concept of perpendicular distance is also crucial when determining the separation between two parallel lines. Parallel lines have equal slopes, which means they never intersect and maintain a constant distance from each other at all points. 

If you are given two parallel lines in the slope-intercept form, $y = mx + c_1$ and $y = mx + c_2$, the distance between them can be found by drawing a perpendicular from any point on the first line to the second line. The resulting formula for the distance $d$ is:
$$ d = \frac {\left| c _ {1} - c _ {2} \right|}{\sqrt {1 + m ^ {2}}} $$
To see why, write the second line as $mx - y + c_2 = 0$, so $A = m$, $B = -1$, $C = c_2$. The point $(0, c_1)$ lies on the first line, and its distance from the second line is $\frac{|m \cdot 0 - c_1 + c_2|}{\sqrt{m^2 + 1}} = \frac{|c_1 - c_2|}{\sqrt{1 + m^2}}$.

## Worked Example

Let us apply the general formula to a new problem to solidify our understanding. Imagine a straight riverbank represented by the line $4x + 3y - 30 = 0$, and a tree standing at the point $(3, 2)$. We want the shortest distance from the tree to the riverbank. 

First, we identify our values. Comparing $4x + 3y - 30 = 0$ to the general form $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$, we find that $A = 4$, $B = 3$, and $C = -30$. The tree's coordinates give us $x_1 = 3$ and $y_1 = 2$. 

Plugging these into the distance formula, we calculate the numerator: $|4(3) + 3(2) - 30| = |12 + 6 - 30| = |-12| = 12$. For the denominator, we calculate $\sqrt{4^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = 5$. Dividing the numerator by the denominator gives us $d = \frac{12}{5}$, meaning the tree is exactly 2.4 units away from the riverbank.

## Key points
- The shortest distance from a point to a line is the length of the perpendicular segment connecting them.
- For a line $\mathrm{Ax} + \mathrm{By} + \mathrm{C} = 0$ and a point $\mathrm{P}(x_1,y_1)$, the distance is $d = \frac {\left| \mathrm{A} x _ {1} + \mathrm{B} y _ {1} + \mathrm{C} \right|}{\sqrt {\mathrm{A} ^ {2} + \mathrm{B} ^ {2}}}$.
- The absolute value ensures the distance is always a positive scalar quantity.
- For two parallel lines $\mathrm{Ax} + \mathrm{By} + \mathrm{C}_1 = 0$ and $\mathrm{Ax} + \mathrm{By} + \mathrm{C}_2 = 0$, the distance is $d = \frac {|C_1 - C_2|}{\sqrt{A^2 + B^2}}$.