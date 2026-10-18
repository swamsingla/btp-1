---
{
  "concept": "Measures of Dispersion",
  "slug": "measures-of-dispersion",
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
    "completion_tokens": 1711,
    "prompt_tokens": 4534,
    "total_tokens": 6245,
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
  "generated_at": "2026-10-18T20:21:04",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter13_003",
      "chapter": "chapter13",
      "section": "13.2 Measures of Dispersion"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter13_004",
      "chapter": "chapter13",
      "section": "13.3 Range"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter13_005",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
    },
    {
      "ref": "S4",
      "passage_id": "g11_maths_chapter13_006",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
    },
    {
      "ref": "S5",
      "passage_id": "g11_maths_chapter13_007",
      "chapter": "chapter13",
      "section": "13.4 Mean Deviation"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3",
      "4"
    ],
    "invented_citations": [],
    "unused_sources": [
      "5"
    ],
    "explanatory_paragraphs_without_a_citation": 4,
    "words": 1131,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "measures of dispersion",
    "range",
    "mean deviation",
    "standard deviation",
    "variance",
    "central tendency",
    "observations",
    "ungrouped data",
    "mean deviation about mean",
    "mean deviation about median",
    "absolute values",
    "deviations",
    "maximum value",
    "minimum value",
    "mean",
    "median",
    "central value",
    "scatter"
  ]
}
---

# Measures of Dispersion

When you look at a set of numbers, like the runs scored by two batsmen in a cricket match, you might notice that some players score very high and very low numbers, while others score numbers that are all clustered closely together. This difference in how spread out the numbers are is called dispersion, or scatter. In this section, we will explore the main ways to measure how much the values in a data set are spread out. These measures help us understand the variability in the data beyond just knowing the average.

## Range

The simplest way to measure the spread of a set of numbers is to look at the two extremes: the smallest value and the largest value. The difference between these two numbers gives us a single number that tells us the total spread. This difference is called the 'Range' of the data.

To find the range, you simply subtract the minimum value from the maximum value. For example, if one batsman has a minimum score of 0 and a maximum score of 117, the range is 117. If another batsman has a minimum score of 46 and a maximum score of 60, the range is 14. Because 117 is much larger than 14, we can see that the first batsman's scores are much more spread out than the second batsman's scores.

However, the range only gives us a rough idea of the variability. It does not tell us how the individual numbers are dispersed around a central value, like the mean. For that, we need to look at the deviations from the center.

## Mean Deviation

To get a better sense of how the values are scattered, we can look at how far each value is from a central tendency. The deviation of an observation $x$ from a fixed value $a$ is the difference $x - a$. 

If we try to find the average of these deviations, we run into a problem. Because a central value like the mean lies between the maximum and the minimum values, some of the deviations will be negative and some will be positive. If we add them all up, the sum of the deviations from the mean $\bar{x}$ is zero.

$$
\text{Mean of deviations} = \frac {\text{Sum of deviations}}{\text{Number of observations}} = \frac {0}{n} = 0
$$

Since the average deviation is zero, it does not help us measure the scatter. To solve this, we take the absolute value of each deviation. The absolute value gives us the distance between the numbers on a number line, ignoring the direction. We then find the mean of these absolute values. This is called the 'mean deviation'.

The mean deviation about a central value $a$ is the mean of the absolute values of the deviations of the observations from $a$. It is denoted as M.D. $(a)$.

$$
\text{M.D.} (a) = \frac {\text{Sum of absolute values of deviations from 'a'}}{\text{Number of observations}}
$$

### Calculating Mean Deviation

To calculate the mean deviation about the mean or the median for ungrouped data, we follow a simple step-by-step process. Let there be $n$ observations $x_{1}, x_{2}, x_{3}, \ldots, x_{n}$.

Step 1: Calculate the measure of central tendency, which we will call $a$.
Step 2: Find the deviation of each $x_{i}$ from $a$, which is $x_{i} - a$.
Step 3: Find the absolute values of the deviations by dropping any minus signs.
Step 4: Find the mean of these absolute values.

This gives us the formula:

$$
\text{M.D.} (a) = \frac {\sum_ {i = 1} ^ {n} \left| x _ {i} - a \right|}{n}
$$

We commonly use the mean deviation from the mean or the median. The formulas are:

$$
\text{M.D.} (\bar {x}) = \frac {1}{n} \sum_ {i = 1} ^ {n} \left| x _ {i} - \bar {x} \right|, \text{where} \bar {x} = \text{Mean}
$$

and

$$
\text{M.D. (M)} = \frac {1}{n} \sum_ {i = 1} ^ {n} \left| x _ {i} - \mathrm{M} \right|, \text{where M = Median}
$$

### Worked Example

Let us apply this to a set of ungrouped data. Consider the following observations: $6, 7, 10, 12, 13, 4, 8, 12$. We will find the mean deviation about the mean.

Step 1: Calculate the mean of the data.
$$
\overline {{x}} = \frac {6 + 7 + 10 + 12 + 13 + 4 + 8 + 12}{8} = \frac {72}{8} = 9
$$

Step 2: Find the deviations of each observation from the mean, $x_{i} - \overline{x}$.
$$
6 - 9, 7 - 9, 10 - 9, 12 - 9, 13 - 9, 4 - 9, 8 - 9, 12 - 9
$$
which gives us:
$$
-3, -2, 1, 3, 4, -5, -1, 3
$$

Step 3: Find the absolute values of the deviations.
$$
3, 2, 1, 3, 4, 5, 1, 3
$$

Step 4: Calculate the mean of these absolute values to find the mean deviation about the mean.
$$
\text{M.D.} (\bar {x}) = \frac {3 + 2 + 1 + 3 + 4 + 5 + 1 + 3}{8} = \frac {22}{8} = 2.75
$$

Thus, the mean deviation about the mean for this data set is 2.75.

## Variance and Standard Deviation

While the range gives a rough idea and the mean deviation gives a better idea, we often need a measure that gives more weight to larger deviations. This is where variance and standard deviation come in. These measures depend upon the deviations of the observations from a central tendency, just like the mean deviation.

Variance is the average of the squared deviations from the mean. Standard deviation is simply the square root of the variance. Because the values are squared, larger deviations have a much bigger impact on the final number. This makes the standard deviation a very useful measure of how spread out the data is.

For $n$ observations $x_{1}, x_{2}, \ldots, x_{n}$ with mean $\bar{x}$, the variance and standard deviation are

$$
\sigma^{2} = \frac{1}{n} \sum_{i=1}^{n} (x_{i} - \bar{x})^{2}, \qquad \sigma = \sqrt{\sigma^{2}}
$$

For the data in the worked example above, the squared deviations are $9, 4, 1, 9, 16, 25, 1, 9$, which add up to $74$. So the variance is $\frac{74}{8} = 9.25$ and the standard deviation is $\sqrt{9.25} \approx 3.04$.

## Key points

*   The range is the simplest measure of dispersion, calculated as the maximum value minus the minimum value.
*   The mean deviation is the mean of the absolute values of the deviations from a central value, such as the mean or the median.
*   The sum of the deviations from the mean is always zero, which is why we use absolute values in the mean deviation.
*   The variance is $\sigma^{2} = \frac{1}{n} \sum (x_{i} - \bar{x})^{2}$, and the standard deviation is its square root; both depend on the squared deviations from the mean.