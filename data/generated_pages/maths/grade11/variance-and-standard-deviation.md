---
{
  "concept": "Variance and Standard Deviation",
  "slug": "variance-and-standard-deviation",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Statistics",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2052,
    "prompt_tokens": 7634,
    "total_tokens": 9686,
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
  "generated_at": "2026-10-18T20:22:01",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter13_029",
      "chapter": "chapter13",
      "section": "13.5 Variance and Standard Deviation"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1140,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "variance",
    "standard deviation",
    "frequency distribution",
    "mid-point",
    "mean deviation"
  ]
}
---

# Variance and Standard Deviation

When you calculate the mean of a set of numbers, you get a central value. But how spread out are the numbers around that mean? You have already learned about mean deviation, which uses absolute values to measure this spread. However, there is another powerful tool called variance and standard deviation. These concepts help us understand the exact degree of dispersion in a dataset by looking at the average of the squared distances from the mean.

## Why We Square the Deviations

Recall that while calculating mean deviation about the mean, the absolute values of the deviations were taken to give meaning to the mean deviation, otherwise the deviations may cancel among themselves. Another way to overcome this difficulty, which arose due to the signs of deviations, is to take squares of all the deviations. Obviously, all these squares of deviations are non-negative. 

Let $x_{1}, x_{2}, x_{3}, \ldots, x_{n}$ be $n$ observations and $\overline{x}$ be their mean. If this sum of squared deviations, $\sum_{i=1}^{n}(x_i - \bar{x})^2$, is zero, then each $(x_{i} - \overline{x})$ has to be zero. This implies that there is no dispersion at all, as all observations are equal to the mean $\overline{x}$. If the sum is small, the observations are close to the mean, indicating a lower degree of dispersion. On the contrary, if this sum is large, there is a higher degree of dispersion of the observations from the mean $\bar{x}$.

However, the sum of squares of deviations from the mean is not a proper measure of dispersion because it depends on the number of observations. To overcome this difficulty, we take the mean of the squares of the deviations. This number, i.e., the mean of the squares of the deviations from the mean, is called the variance and is denoted by $\sigma^2$ (read as sigma square).

## The Formula for Variance

Thus, the variance of $n$ observations $x_1, x_2, \ldots, x_n$ is given by the formula:
$$ \sigma^ {2} = \frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2} $$
This formula tells us the average squared distance of each data point from the mean, giving us a standardized measure of how spread out the data is.

## The Need for Standard Deviation

In the calculation of variance, we find that the units of individual observations $x_{i}$ and the unit of their mean $\overline{x}$ are different from that of variance, since variance involves the sum of squares of $(x_{i} - \overline{x})$. For this reason, the proper measure of dispersion about the mean of a set of observations is expressed as the positive square-root of the variance and is called standard deviation.

Therefore, the standard deviation, usually denoted by $\sigma$, is given by:
$$ \sigma = \sqrt {\frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2}} $$
The standard deviation brings the units back to the original scale of the data, making it easier to interpret.

## Variance and Standard Deviation for Frequency Distributions

### Discrete Frequency Distribution
For a discrete frequency distribution, let the given data be represented as:
$$ \left| \begin{array}{c c c c c} x: & x _ {1}, & x _ {2}, & x _ {3}, \dots , x _ {n} \\ & f: & f _ {1}, & f _ {2}, & f _ {3}, \dots , f _ {n} \end{array} \right| $$
In this case, standard deviation $(\sigma) = \sqrt{\frac{1}{N}\sum_{i=1}^{n}f_{i}(x_{i} - \bar{x})^{2}}$, where $N = \sum_{i=1}^{n} f_i$.

### Continuous Frequency Distribution
The given continuous frequency distribution can be represented as a discrete frequency distribution by replacing each class by its mid-point. Then, the standard deviation is calculated by the technique adopted in the case of a discrete frequency distribution.

If there is a frequency distribution of $n$ classes each class defined by its mid-point $x_{i}$ with frequency $f_{i}$, the standard deviation will be obtained by the formula:
$$ \sigma = \sqrt {\frac {1}{N} \sum_ {i = 1} ^ {n} f _ {i} (x _ {i} - \overline {{x}}) ^ {2}} $$
where $\bar{x}$ is the mean of the distribution and $N = \sum_{i=1}^{n} f_{i}$.

### Shortcut Formula
Another formula for standard deviation is derived from the variance formula. We know that:
$$ \sigma^ {2} = \frac {1}{\mathrm{N}} \sum_ {i = 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\frac {\sum_ {i = 1} ^ {n} f _ {i} x _ {i}}{\mathrm{N}}\right) ^ {2} = \frac {1}{\mathrm{N} ^ {2}} \left[ \mathrm{N} \sum_ {i = 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\sum_{i=1}^{n}f_{i}x_{i}\right) ^ {2} \right] $$
Thus, standard deviation $(\sigma) = \frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$.

## Worked Example

Let us take an example to illustrate the calculation of variance and standard deviation of ungrouped data. Find the variance of the following data:
$$ 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 $$
From the given data, we can form a table. The mean is calculated by step-deviation method taking 14 as assumed mean. The number of observations is $n = 10$.

| $x_{i}$ | $d_{i} = \frac{x_{i} - 14}{2}$ | Deviations from mean$(x_{i} - \bar{x})$ | $(x_{i} - \bar{x})^{2}$ |
| --- | --- | --- | --- |
| 6 | -4 | -9 | 81 |
| 8 | -3 | -7 | 49 |
| 10 | -2 | -5 | 25 |
| 12 | -1 | -3 | 9 |
| 14 | 0 | -1 | 1 |
| 16 | 1 | 1 | 1 |
| 18 | 2 | 3 | 9 |
| 20 | 3 | 5 | 25 |
| 22 | 4 | 7 | 49 |
| 24 | 5 | 9 | 81 |
|  | 5 |  | 330 |

Mean $\bar {x} = \text{assumed mean} + \frac {\sum_ {i = 1} ^ {n} d _ {i}}{n} \times h = 1 4 + \frac {5}{1 0} \times 2 = 1 5$
and Variance $(\sigma^2) = \frac{1}{n}\sum_{i=1}^{10}(x_i - \overline{x})^2 = \frac{1}{10}\times 330 = 33$
Thus Standard deviation $(\sigma) = \sqrt{33} = 5.74$.

Now a small frequency distribution: $x = 2, 4, 6$ with frequencies $f = 1, 2, 1$. Here $N = 4$ and $\sum f_i x_i = 2 + 8 + 6 = 16$, so $\bar{x} = \frac{16}{4} = 4$. The squared deviations weighted by frequency are $1 \times 4 + 2 \times 0 + 1 \times 4 = 8$, so $\sigma^2 = \frac{8}{4} = 2$ and $\sigma = \sqrt{2} \approx 1.41$. The shortcut formula agrees: $\sum f_i x_i^2 = 4 + 32 + 36 = 72$, so $\sigma = \frac{1}{4}\sqrt{4 \times 72 - 16^2} = \frac{\sqrt{32}}{4} \approx 1.41$.

## Key points
- Variance is the mean of the squares of the deviations from the mean, denoted by $\sigma^2$.
- Standard deviation is the positive square-root of the variance, denoted by $\sigma$, and has the same units as the original data.
- For frequency distributions, the formulas use $N = \sum_{i=1}^{n} f_i$ instead of $n$.
- Continuous frequency distributions can be handled by replacing each class with its mid-point.
- The shortcut formula for standard deviation is $\frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$.