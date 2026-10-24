---
{
  "concept": "Second Order Derivative",
  "slug": "second-order-derivative",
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
    "completion_tokens": 741,
    "prompt_tokens": 5830,
    "total_tokens": 6571,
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
  "generated_at": "2026-10-19T04:05:42",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part1_chapter5_054",
      "chapter": "chapter5",
      "section": "5.7 Second Order Derivative"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part1_chapter5_049",
      "chapter": "chapter5",
      "section": "5.6 Derivatives of Functions in Parametric Forms"
    },
    {
      "ref": "S3",
      "passage_id": "g12_maths_part1_chapter5_032",
      "chapter": "chapter5",
      "section": "5.3.2 Derivatives of implicit functions"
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
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 434,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": false,
    "structural_problems": [
      "length: 434 words, under 1050"
    ]
  },
  "terms": [
    "second order derivative",
    "first order derivative",
    "concavity",
    "acceleration"
  ]
}
---

# Second Order Derivative

A second order derivative measures how the rate of change of a function is itself changing. If the first derivative tells us the slope of a curve at any point, the second derivative tells us how that slope is bending or accelerating. This concept is crucial in physics for understanding acceleration, and in mathematics for determining the concavity of a curve.

## Definition and Notation

If $y = f(x)$, the first order derivative is given by $\frac{dy}{dx} = f'(x)$. If $f'(x)$ is differentiable, we may differentiate it again w.r.t. $x$. Then, the left hand side becomes $\frac{d}{dx}\left(\frac{dy}{dx}\right)$ which is called the second order derivative of $y$ w.r.t. $x$ and is denoted by $\frac{d^2y}{dx^2}$. The second order derivative of $f(x)$ is denoted by $f''(x)$. It is also denoted by $D^2y$ or $y''$ or $y_2$ if $y = f(x)$.

## Physical Interpretation

The second order derivative has a direct physical interpretation in terms of motion. If $y$ represents the displacement of a particle at time $x$, then $\frac{dy}{dx}$ is the velocity of the particle. The second order derivative $\frac{d^2y}{dx^2}$ represents the acceleration of the particle. A positive second order derivative indicates that the velocity is increasing, while a negative value indicates that the velocity is decreasing. For example, if the displacement is $y = x^3 - 6x^2 + 9x$ at time $x$, then the velocity is $\frac{dy}{dx} = 3x^2 - 12x + 9$ and the acceleration is $\frac{d^2y}{dx^2} = 6x - 12$. At $x = 3$ the acceleration is $6 > 0$, and at $x = 1$ it is $-6 < 0$.

## Concavity of a Curve

In the context of geometry, the second order derivative indicates the concavity of a curve. If $\frac{d^2y}{dx^2} > 0$, the curve is concave upwards, meaning it opens upwards like a cup. If $\frac{d^2y}{dx^2} < 0$, the curve is concave downwards, meaning it opens downwards like a cap. For $y = x^2$, $\frac{d^2y}{dx^2} = 2 > 0$, and the parabola opens upwards; for $y = -x^2$, $\frac{d^2y}{dx^2} = -2 < 0$, and it opens downwards. At a point where the slope is zero, a positive second order derivative therefore means a local minimum and a negative one means a local maximum, which is how it helps determine the nature of turning points.

## Worked example

Find $\frac{d^2y}{dx^2}$, if $y = x^3 + \tan x$.

We have $y = x^{3} + \tan x$. Then

$$
\frac {d y}{d x} = 3 x ^ {2} + \sec^ {2} x
$$

$$
\begin{array}{r l} \frac {d ^ {2} y}{d x ^ {2}} & = \frac {d}{d x} \left(3 x ^ {2} + \sec^ {2} x\right) \\ & = 6 x + 2 \sec x. \sec x \tan x = 6 x + 2 \sec^ {2} x \tan x \end{array}
$$

## Key points

* The second order derivative is the derivative of the first order derivative.
* It is denoted by $\frac{d^2y}{dx^2}$, $f''(x)$, $D^2y$, or $y''$.
* It represents acceleration in physics.
* It determines the concavity of a curve.
* Higher order derivatives may be defined similarly.