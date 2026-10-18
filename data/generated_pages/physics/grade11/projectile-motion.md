---
{
  "concept": "Projectile Motion",
  "slug": "projectile-motion",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Mechanics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1864,
    "prompt_tokens": 6727,
    "total_tokens": 8591,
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
  "generated_at": "2026-10-18T21:58:04",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter3_033",
      "chapter": "chapter3",
      "section": "3.9 PROJECTILE MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter3_020",
      "chapter": "chapter3",
      "section": "3.7 MOTION IN A PLANE"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part1_chapter3_029",
      "chapter": "chapter3",
      "section": "3.8 MOTION IN A PLANE WITH CONSTANT ACCELERATION"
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
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1037,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "projectile",
    "time of flight",
    "maximum height",
    "horizontal range",
    "parabolic path",
    "acceleration due to gravity"
  ]
}
---

# Projectile Motion

Projectile motion is the motion of an object that has been thrown or projected into the air and is in flight due to the force of gravity. A cricket ball, a football, or a baseball are all common examples of objects in projectile motion. The motion of a projectile is the result of two separate, simultaneously occurring components of motions. One component is along a horizontal direction without any acceleration, and the other is along the vertical direction with constant acceleration due to the force of gravity. In our discussion, we shall assume that the air resistance has negligible effect on the motion of the projectile.

## Breaking Down the Motion

When a projectile is launched with velocity $v_{o}$ that makes an angle $\theta_{o}$ with the x-axis, the motion can be split into horizontal and vertical parts. After the object has been projected, the acceleration acting on it is that due to gravity, which is directed vertically downward. This means the horizontal acceleration $a_{x} = 0$, and the vertical acceleration $a_{y} = - g$. 

The components of the initial velocity $\mathbf{v}_{\mathrm{o}}$ are $v_{o x} = v_{o} \cos \theta_{o}$ and $v_{o y} = v_{o} \sin \theta_{o}$. If we take the initial position to be the origin, the position of the projectile at time $t$ is given by $x = v_{o x} t$ and $y = (v_{o} \sin \theta_{o}) t - (1 / 2) g t ^ {2}$. 

The components of velocity at time $t$ can be obtained using the equations $v_{x} = v_{o} \cos \theta_{o}$ and $v_{y} = v_{o} \sin \theta_{o} - g t$. Notice that the choice of mutually perpendicular x- and y-directions for the analysis of the projectile motion has resulted in a simplification. One of the components of velocity, i.e. x-component remains constant throughout the motion and only the y-component changes, like an object in free fall in vertical direction.

## The Parabolic Path

What is the shape of the path followed by the projectile? This can be seen by eliminating the time between the expressions for $x$ and $y$ given above. We obtain: $y = \left(\tan \theta_ {\mathrm{o}}\right) x - \frac {g}{2 \left(v _ {\mathrm{o}} \cos \theta_ {\mathrm{o}}\right) ^ {2}} x ^ {2}$. 

Now, since $g$, $\theta_{\mathrm{o}}$ and $v_{\mathrm{o}}$ are constants, this equation is of the form $y = ax + bx^2$, in which $a$ and $b$ are constants. This is the equation of a parabola, i.e. the path of the projectile is a parabola.

## Time of Flight and Maximum Height

How much time does the projectile take to reach the maximum height? Let this time be denoted by $t_{m}$. Since at this point, $v_{y}=0$, we have from the expression for $v_{y}$: $v_{y} = v_{o} \sin \theta_{o} - g t_{m} = 0$, which gives $t_{m} = v_{o} \sin \theta_{o} / g$. The total time $T_{f}$ during which the projectile is in flight can be obtained by putting $y = 0$ in the expression for $y$. We get: $T_{f} = 2 \left(v_{o} \sin \theta_{o}\right) / g$. $T_{f}$ is known as the time of flight of the projectile. We note that $T_{f} = 2 t_{m}$, which is expected because of the symmetry of the parabolic path.

The maximum height $h_{m}$ reached by the projectile can be calculated by substituting $t = t_{m}$ in the expression for $y$: $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g}$.

## Horizontal Range

The horizontal distance travelled by a projectile from its initial position $(x=y=0)$ to the position where it passes $y=0$ during its fall is called the horizontal range, $R$. It is the distance travelled during the time of flight $T_{f}$. Therefore, the range $R$ is $R = (v_{o} \cos \theta_{o}) (T_{f}) = (v_{o} \cos \theta_{o}) (2 v_{o} \sin \theta_{o}) / g = \frac {v _ {0} ^ {2} \sin 2 \theta_ {0}}{g}$. 

The expression for $R$ shows that for a given projection velocity $v_{o}$, R is maximum when $\sin 2\theta_{0}$ is maximum, i.e., when $\theta_{0}=45^{0}$. The maximum horizontal range is, therefore, $R_{m} = \frac {v _ {0} ^ {2}}{g}$.

## Worked Example

A cricket ball is thrown at a speed of $28\mathrm{ms}^{-1}$ in a direction $30$ degrees above the horizontal. We can calculate the maximum height, the time taken by the ball to return to the same level, and the distance from the thrower to the point where the ball returns to the same level. 

(a) The maximum height is given by $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g} = \frac {\left(2 8 \sin 3 0 ^ {\circ}\right) ^ {2}}{2 (9 . 8)} \mathrm{m} = \frac {1 4 \times 1 4}{2 \times 9 . 8} = 1 0. 0 \mathrm{m}$.

(b) The time taken to return to the same level is $T_{f} = (2 v_{\mathrm{o}} \sin \theta_{\mathrm{o}}) / g = (2 \times 28 \sin 30^{\circ}) / 9.8 = 28 / 9.8 \, \mathrm{s} \approx 2.9 \, \mathrm{s}$.

(c) The distance from the thrower to the point where the ball returns to the same level is $R = \frac {\left(v _ {\mathrm{o}} ^ {2} \sin 2 \theta_ {\mathrm{o}}\right)}{g} = \frac {2 8 \times 2 8 \times \sin 6 0 ^ {\circ}}{9 . 8} = 6 9 \mathrm{m}$.

## Key points
- A projectile is an object in flight after being thrown or projected, and its motion can be thought of as two separate, simultaneously occurring components of motions.
- The horizontal component of velocity remains constant, while the vertical component changes due to the constant acceleration due to gravity.
- The path of a projectile is a parabola, described by the equation $y = \left(\tan \theta_ {\mathrm{o}}\right) x - \frac {g}{2 \left(v _ {\mathrm{o}} \cos \theta_ {\mathrm{o}}\right) ^ {2}} x ^ {2}$.
- The time of flight is $T_{f} = 2 \left(v_{o} \sin \theta_{o}\right) / g$, and the maximum height is $h_{m} = \frac {\left(v_{0} \sin \theta_{0}\right) ^ {2}}{2 g}$.
- The horizontal range is $R = \frac {v _ {0} ^ {2} \sin 2 \theta_ {0}}{g}$, and it is maximum when the angle of projection is $45^{\circ}$.