---
{
  "concept": "Complex Numbers",
  "slug": "complex-numbers",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Algebra",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2208,
    "prompt_tokens": 5753,
    "total_tokens": 7961,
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
  "generated_at": "2026-10-18T18:35:07",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter4_002",
      "chapter": "chapter4",
      "section": "4.2 Complex Numbers"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter4_005",
      "chapter": "chapter4",
      "section": "4.3 Algebra of Complex Numbers"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter4_010",
      "chapter": "chapter4",
      "section": "4.4 The Modulus and the Conjugate of a Complex Number"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 8,
    "words": 1261,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 2,
    "ok": false,
    "structural_problems": [
      "arithmetic: '1 = 4 + 2' -- 1 is 1, the page writes 4 + 2",
      "arithmetic: '2 = 1 + 3' -- 2 is 2, the page writes 1 + 3",
      "arithmetic: '(12 + 2) = -2 + 14' -- (12 + 2) is 14, the page writes -2 + 14"
    ]
  },
  "terms": [
    "complex number",
    "real part",
    "imaginary part",
    "additive identity",
    "additive inverse",
    "multiplicative identity",
    "multiplicative inverse",
    "distributive law",
    "modulus",
    "conjugate"
  ]
}
---

# Complex Numbers

When you solve a quadratic equation like $x^2 + 4 = 0$, you might notice that the answer involves the square root of a negative number. In the world of real numbers, this is impossible, because the square of any real number is always positive or zero. To handle this, mathematicians introduced a new number, $i$, which is defined as $\sqrt{-1}$. This allows us to solve equations that were previously impossible and opens up a whole new area of mathematics. Complex numbers are numbers of the form $a + ib$, where $a$ and $b$ are real numbers.

## What is a Complex Number

A complex number is a number that combines a real part and an imaginary part. We define $i$ as $\sqrt{-1}$, which means that $i^2 = -1$. This definition makes $i$ a solution to the equation $x^2 + 1 = 0$. A number of the form $a + ib$, where $a$ and $b$ are real numbers, is defined to be a complex number. For example, $2 + i3$, $(-1) + i\sqrt{3}$, and $4 + i\left(\frac{-1}{11}\right)$ are complex numbers.

For the complex number $z = a + ib$, $a$ is called the real part, denoted by Re z, and $b$ is called the imaginary part denoted by Im z of the complex number $z$. For example, if $z = 2 + i5$, then Re z = 2 and Im z = 5.

Two complex numbers $z_{1} = a + ib$ and $z_{2} = c + id$ are equal if $a = c$ and $b = d$.

## Algebra of Complex Numbers

We can perform the four basic operations on complex numbers, just like we do with real numbers. The rules for these operations are straightforward and follow the same laws.

### Addition

Let $z_{1} = a + ib$ and $z_{2} = c + id$ be any two complex numbers. Then, the sum $z_{1} + z_{2}$ is defined as follows:

$z_{1} + z_{2} = (a + c) + i(b + d)$, which is again a complex number.

For example, $(2 + i3) + (-6 + i5) = (2 - 6) + i(3 + 5) = -4 + i8$.

The addition of complex numbers satisfy the following properties:

(i) The closure law. The sum of two complex numbers is a complex number, i.e., $z_{1} + z_{2}$ is a complex number for all complex numbers $z_{1}$ and $z_{2}$.
(ii) The commutative law. For any two complex numbers $z_{1}$ and $z_{2}$, $z_{1} + z_{2} = z_{2} + z_{1}$.
(iii) The associative law. For any three complex numbers $z_{1}, z_{2}, z_{3}$, $(z_{1} + z_{2}) + z_{3} = z_{1} + (z_{2} + z_{3})$.
(iv) The existence of additive identity. There exists the complex number $0 + i0$ (denoted as 0), called the additive identity or the zero complex number, such that, for every complex number $z, z + 0 = z$.
(v) The existence of additive inverse. To every complex number $z = a + ib$, we have the complex number $-a + i(-b)$ (denoted as $-z$), called the additive inverse or negative of $z$. We observe that $z + (-z) = 0$ (the additive identity).

### Difference

Given any two complex numbers $z_{1}$ and $z_{2}$, the difference $z_{1} - z_{2}$ is defined as follows:

$z _ {1} - z _ {2} = z _ {1} + (- z _ {2})$.

For example, $(6 + 3 i) - (2 - i) = (6 + 3 i) + (- 2 + i) = 4 + 4 i$ and $(2 - i) - (6 + 3 i) = (2 - i) + (- 6 - 3 i) = - 4 - 4 i$.

### Multiplication

Let $z_{1} = a + ib$ and $z_{2} = c + id$ be any two complex numbers. Then, the product $z_{1}z_{2}$ is defined as follows:

$z _ {1} z _ {2} = (a c - b d) + i (a d + b c)$.

For example, $(3 + i5)(2 + i6) = (3\times 2 - 5\times 6) + i(3\times 6 + 5\times 2) = -24 + i28$.

The multiplication of complex numbers possesses the following properties, which we state without proofs:

(i) The closure law. The product of two complex numbers is a complex number, the product $z_{1}z_{2}$ is a complex number for all complex numbers $z_{1}$ and $z_{2}$.
(ii) The commutative law. For any two complex numbers $z_{1}$ and $z_{2}$, $z _ {1} z _ {2} = z _ {2} z _ {1}$.
(iii) The associative law. For any three complex numbers $z_{1}, z_{2}, z_{3}$, $(z _ {1} z _ {2}) z _ {3} = z _ {1} (z _ {2} z _ {3})$.
(iv) The existence of multiplicative identity. There exists the complex number $1 + i0$ (denoted as 1), called the multiplicative identity such that $z.1 = z$, for every complex number $z$.
(v) The existence of multiplicative inverse. For every non-zero complex number $z = a + ib$ (that is, $a$ and $b$ are not both zero), we have the complex number $\frac{a}{a^2 + b^2} + i\frac{-b}{a^2 + b^2}$ (denoted by $\frac{1}{z}$ or $z^{-1}$), called the multiplicative inverse of $z$ such that $z.\frac{1}{z}=1$ (the multiplicative identity).
(vi) The distributive law. For any three complex numbers $z_{1}, z_{2}, z_{3}$, (a) $z_{1}(z_{2} + z_{3}) = z_{1}z_{2} + z_{1}z_{3}$ (b) $(z_{1} + z_{2})z_{3} = z_{1}z_{3} + z_{2}z_{3}$.

### Division

Given any two complex numbers $z_{1}$ and $z_{2}$, where $z_{2} \neq 0$, the quotient $\frac{z_1}{z_2}$ is defined by:

$\frac {z _ {1}}{z _ {2}} = z _ {1} \frac {1}{z _ {2}}$.

For example, let $z_{1} = 6 + 3i$ and $z_{2} = 2 - i$. Then

$\frac {z _ {1}}{z _ {2}} = \left((6 + 3 i) \times \frac {1}{2 - i}\right) = (6 + 3 i) \left(\frac {2}{2 ^ {2} + (- 1) ^ {2}} + i \frac {- (- 1)}{2 ^ {2} + (- 1) ^ {2}}\right) = (6 + 3 i) \left(\frac {2 + i}{5}\right) = \frac {1}{5} [ 1 2 - 3 + i (6 + 6) ] = \frac {1}{5} (9 + 1 2 i)$.

## Worked example

Let's apply the rule for multiplication to a new problem. Suppose we want to multiply $u = 4 + 2i$ and $v = 1 + 3i$. Here $a = 4$, $b = 2$, $c = 1$ and $d = 3$. Using the formula $(a + ib)(c + id) = (a c - b d) + i (a d + b c)$, we get:

The real part is $ac - bd = 4 \times 1 - 2 \times 3 = 4 - 6 = -2$. The imaginary part is $ad + bc = 4 \times 3 + 2 \times 1 = 12 + 2 = 14$. So $uv = -2 + 14i$.

We can check this by expanding the brackets directly and using $i^2 = -1$: $(4 + 2i)(1 + 3i) = 4 + 12i + 2i + 6i^2 = 4 + 14i - 6 = -2 + 14i$. Both methods give the same answer.

## Key points

* A complex number is a number of the form $a + ib$, where $a$ and $b$ are real numbers.
* The real part of $z = a + ib$ is $a$, and the imaginary part is $b$.
* Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal.
* The sum of two complex numbers $z_1 = a + ib$ and $z_2 = c + id$ is $(a + c) + i(b + d)$.
* The product of two complex numbers $z_1 = a + ib$ and $z_2 = c + id$ is $(ac - bd) + i(ad + bc)$.
* Division of a complex number $z_1$ by $z_2$ (where $z_2 \neq 0$) is defined as $z_1 \times \frac{1}{z_2}$.