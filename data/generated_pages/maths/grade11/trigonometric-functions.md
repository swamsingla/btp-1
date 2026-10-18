---
{
  "concept": "Trigonometric Functions",
  "slug": "trigonometric-functions",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Trigonometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1873,
    "prompt_tokens": 6455,
    "total_tokens": 8328,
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
  "generated_at": "2026-10-18T18:34:41",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter3_013",
      "chapter": "chapter3",
      "section": "3.3 Trigonometric Functions"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1054,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "unit circle",
    "radian",
    "quadrantal angles",
    "periodic",
    "domain",
    "range",
    "period",
    "fundamental identity"
  ]
}
---

# Trigonometric Functions

In earlier classes, you studied trigonometric ratios for acute angles as the ratio of sides of a right angled triangle. We now extend the definition of trigonometric ratios to any angle in terms of radian measure and study them as trigonometric functions. This extension allows us to model periodic phenomena like the motion of a Ferris wheel or the oscillation of a spring. By understanding the domain, range, and period of these functions, you can predict their behaviour across all possible inputs, not just the small angles of a right triangle.

## The Unit Circle and Basic Definitions

Consider a unit circle with centre at the origin of the coordinate axes. Let $\mathrm{A}(1, 0)$ be the point where the circle meets the positive $x$-axis, and let $\mathrm{P}(a, b)$ be any point on the circle with angle $\mathrm{AOP} = x$ radian, i.e., length of arc $\mathrm{AP} = x$. We define $\cos x = a$ and $\sin x = b$. Let $\mathrm{M}$ be the foot of the perpendicular from $\mathrm{P}$ to the $x$-axis. Since $\Delta OMP$ is a right triangle, we have $\mathrm{OM}^2 + \mathrm{MP}^2 = \mathrm{OP}^2$ or $a^2 + b^2 = 1$. Thus, for every point on the unit circle, we have $a^2 + b^2 = 1$ or $\cos^2 x + \sin^2 x = 1$.

Let $\mathrm{B}$, $\mathrm{C}$ and $\mathrm{D}$ be the points where the circle meets the positive $y$-axis, the negative $x$-axis and the negative $y$-axis. Since one complete revolution subtends an angle of $2\pi$ radian at the centre of the circle, $\angle AOB = \frac{\pi}{2}$, $\angle \mathrm{AOC} = \pi$ and $\angle \mathrm{AOD} = \frac{3\pi}{2}$. All angles which are integral multiples of $\frac{\pi}{2}$ are called quadrantal angles. The coordinates of the points A, B, C and D are, respectively, (1, 0), (0, 1), (-1, 0) and (0, -1). Therefore, for quadrantal angles, we have $\cos 0 = 1$, $\sin 0 = 0$, $\cos \frac{\pi}{2} = 0$, $\sin \frac{\pi}{2} = 1$, $\cos \pi = -1$, $\sin \pi = 0$, $\cos \frac{3\pi}{2} = 0$, $\sin \frac{3\pi}{2} = -1$, and $\cos 2\pi = 1$, $\sin 2\pi = 0$.

We now define other trigonometric functions in terms of sine and cosine functions: $\csc x = \frac{1}{\sin x}, x \neq n\pi$, where $n$ is any integer. $\sec x = \frac{1}{\cos x}, x \neq (2n + 1)\frac{\pi}{2}$, where $n$ is any integer. $\tan x = \frac{\sin x}{\cos x}, x \neq (2n + 1)\frac{\pi}{2}$, where $n$ is any integer. $\operatorname{cot} x = \frac{\cos x}{\sin x}, x \neq n \pi$, where $n$ is any integer.

## Periodicity and Standard Values

Now, if we take one complete revolution from the point P, we again come back to the same point P. Thus, we also observe that if x increases (or decreases) by any integral multiple of $2\pi$, the values of sine and cosine functions do not change. Thus, $\sin (2 n \pi + x) = \sin x, n \in \mathbf {Z}, \cos (2 n \pi + x) = \cos x, n \in \mathbf {Z}$.

We have already seen that values of $\sin x$ and $\cos x$ repeats after an interval of $2\pi$. Hence, values of $\csc x$ and $\sec x$ will also repeat after an interval of $2\pi$. Moving by $\pi$ takes $P$ to the opposite point of the circle, which changes the signs of both coordinates, so $\tan (\pi + x) = \frac{-\sin x}{-\cos x} = \tan x$. Hence, values of $\tan x$ will repeat after an interval of $\pi$. Since $\cot x$ is reciprocal of $\tan x$, its values will also repeat after an interval of $\pi$.

Further, $\sin x = 0$, if $x = 0, \pm \pi, \pm 2\pi, \pm 3\pi, \dots$, i.e., when $x$ is an integral multiple of $\pi$ and $\cos x = 0$, if $x = \pm \frac{\pi}{2}, \pm \frac{3\pi}{2}, \pm \frac{5\pi}{2}, \dots$ i.e., $\cos x$ vanishes when $x$ is an odd multiple of $\frac{\pi}{2}$. Thus $\sin x = 0$ implies $x = n\pi$, where $n$ is any integer, $\cos x = 0$ implies $x = (2n + 1)\frac{\pi}{2}$, where $n$ is any integer.

In earlier classes, we have discussed the values of trigonometric ratios for $0^{\circ}$, $30^{\circ}$, $45^{\circ}$, $60^{\circ}$ and $90^{\circ}$. The values of trigonometric functions for these angles are same as that of trigonometric ratios studied in earlier classes.

## Signs in the Four Quadrants

Since $\cos x = a$ and $\sin x = b$ are the coordinates of $P$, the signs of the functions depend on the quadrant in which $P$ lies. In the first quadrant both $a$ and $b$ are positive, so all six functions are positive. In the second quadrant $a < 0$ and $b > 0$, so only $\sin x$ and $\csc x$ are positive. In the third quadrant both $a$ and $b$ are negative, so only $\tan x$ and $\cot x$ are positive. In the fourth quadrant $a > 0$ and $b < 0$, so only $\cos x$ and $\sec x$ are positive.

## Domain and Range

From the definition of sine and cosine functions, we observe that they are defined for all real numbers. Further, we observe that for each real number x, $-1 \leq \sin x \leq 1$ and $-1 \leq \cos x \leq 1$. Thus, domain of $y = \sin x$ and $y = \cos x$ is the set of all real numbers and range is the interval $[-1, 1]$, i.e., $-1 \leq y \leq 1$.

Since $\csc x = \frac{1}{\sin x}$, the domain of $y = \csc x$ is the set $\{x : x \in \mathbf{R}$ and $x \neq n\pi, n \in \mathbf{Z}\}$ and range is the set $\{y : y \in \mathbf{R}, y \geq 1$ or $y \leq -1\}$. Similarly, the domain of $y = \sec x$ is the set $\{x : x \in \mathbf{R}$ and $x \neq (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\}$ and range is the set $\{y : y \in \mathbf{R}, y \leq -1$ or $y \geq 1\}$. The domain of $y = \tan x$ is the set $\{x : x \in \mathbf{R}$ and $x \neq (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\}$ and range is the set of all real numbers. The domain of $y = \cot x$ is the set $\{x : x \in \mathbf{R}$ and $x \neq n\pi, n \in \mathbf{Z}\}$ and the range is the set of all real numbers.

## Worked example

Let us find the value of $\sin \frac{31\pi}{3}$. We know that values of $\sin x$ repeats after an interval of $2\pi$. Therefore, $\sin \frac{31\pi}{3} = \sin \left(10 \pi + \frac{\pi}{3}\right) = \sin \frac{\pi}{3} = \frac{\sqrt{3}}{2}$.

## Key points

- The sine and cosine functions are defined for all real numbers, while the tangent and cotangent functions are undefined at odd multiples of $\frac{\pi}{2}$ and integral multiples of $\pi$ respectively.
- The range of the sine and cosine functions is the closed interval from $-1$ to $1$, whereas the range of the tangent and cotangent functions is the set of all real numbers.
- The sine, cosine, secant, and cosecant functions all have a period of $2\pi$.
- The tangent and cotangent functions both have a period of $\pi$.
- The fundamental identity $\cos^2 x + \sin^2 x = 1$ holds for every real value of $x$.