---
{
  "concept": "Integration by Substitution",
  "slug": "integration-by-substitution",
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
    "completion_tokens": 1250,
    "prompt_tokens": 7262,
    "total_tokens": 8512,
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
  "generated_at": "2026-10-19T03:34:57",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_maths_part2_chapter1_016",
      "chapter": "chapter1",
      "section": "7.3.1 Integration by substitution"
    },
    {
      "ref": "S2",
      "passage_id": "g12_maths_part2_chapter1_006",
      "chapter": "chapter1",
      "section": "7.2 Integration as an Inverse Process of Differentiation"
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
    "explanatory_paragraphs_without_a_citation": 1,
    "words": 791,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 791 words, under 1050"
    ]
  },
  "terms": [
    "integration by substitution",
    "change of variable formula",
    "independent variable",
    "integrand",
    "standard integral",
    "arbitrary constant",
    "trigonometric functions",
    "inverse process of differentiation",
    "anti derivative",
    "chain rule"
  ]
}
---

# Integration by Substitution

Integration by substitution is a powerful technique used to transform a complex integral into a simpler, more manageable form. Instead of integrating a complicated function directly, we change the independent variable to simplify the expression inside the integral. This method is particularly useful when the integrand contains a function and its derivative. By carefully choosing a substitution, we can reduce the problem to a standard integral that can be solved directly.

## The Change of Variable Formula

The core idea behind integration by substitution is the change of variable formula. Consider the integral $\int f(x)dx$. We can transform this integral by changing the independent variable $x$ to $t$ by substituting $x = g(t)$. 

To see how this works, let us put $x = g(t)$ so that $\frac{dx}{dt} = g'(t)$. We can then write $dx = g'(t)dt$. Substituting these into our original integral, we get $\int f(x)dx = \int f(g(t))g'(t)dt$. This change of variable formula is one of the important tools available to us in the name of integration by substitution.

## Choosing the Right Substitution

Usually, we make a substitution for a function whose derivative also occurs in the integrand. This is the key to making the substitution work effectively. When we look at an integral, we should try to identify a function $g(x)$ inside the integrand such that its derivative $g'(x)$ is also present, possibly as a multiplicative factor.

For example, consider the integral of $\sin(mx)$. We know that the derivative of $mx$ is $m$. Thus, we make the substitution $mx = t$ so that $m\,dx = dt$. This allows us to rewrite the integral in terms of $t$, which is much easier to integrate:
$$\int \sin(mx)\,dx = \frac{1}{m}\int \sin t\,dt = -\frac{1}{m}\cos t + C = -\frac{1}{m}\cos(mx) + C$$
Here $m$ is a nonzero constant.

## Worked Example

Let us apply this rule to a specific integral. Consider the function $2x\sin(x^2 + 1)$. We want to integrate this with respect to $x$.

First, we look for a function inside the integrand whose derivative is also present. The function $x^2 + 1$ is a good candidate because its derivative is $2x$. We use the substitution $x^2 + 1 = t$ so that $2x \, dx = dt$.

Substituting these into the integral, we get:
$\int 2x \sin (x^{2} + 1) \, dx = \int \sin t \, dt$

This is a standard integral. We know that $\int \sin t \, dt = -\cos t + C$. Substituting back for $t$, we get:
$-\cos (x^{2} + 1) + C$

Thus, the integral of $2x\sin(x^2 + 1)$ is $-\cos(x^2 + 1) + C$.

## Multiple Substitutions

Sometimes, an integral may require more than one substitution. This happens when the integrand contains multiple nested functions. In such cases, we can use the substitution method repeatedly until the integral is simplified to a standard form.

Consider the integral $\int \frac{\tan^4\sqrt{x}\sec^2\sqrt{x}}{\sqrt{x}} dx$. The derivative of $\sqrt{x}$ is $\frac{1}{2} x^{-\frac{1}{2}} = \frac{1}{2\sqrt{x}}$. Thus, we use the substitution $\sqrt{x} = t$ so that $\frac{1}{2\sqrt{x}} dx = dt$ giving $dx = 2t dt$.

Substituting these into the integral, we get:
$\int \frac{2t\tan^4t\sec^2t dt}{t} = 2\int \tan^4 t\sec^2 t dt$

This integral still contains a function and its derivative. We can make another substitution $\tan t = u$ so that $\sec^2 t dt = du$.

Substituting this into the integral, we get:
$2 \int u ^ {4} d u = 2 \frac {u ^ {5}}{5} + C$

Substituting back for $u$ and $t$, we get:
$\frac {2}{5} \tan^ {5} \sqrt {x} + C$

## Important Standard Integrals

The substitution technique is also used to derive some important standard integrals involving trigonometric functions. These standard integrals will be used later without reference.

For example, to integrate $\int \tan x dx$, we can write $\int \tan x dx = \int \frac{\sin x}{\cos x} dx$. We put $\cos x = t$ so that $\sin x dx = -dt$. This gives us $\int \tan x dx = - \int \frac {d t}{t} = - \log | \cos x | + C$, which can also be written as $\log | \sec x | + C$.

Similarly, we can derive the integrals of $\cot x$, $\sec x$, and $\csc x$ using substitution.

## Key points

* Integration by substitution transforms a complex integral into a simpler one by changing the independent variable.
* The change of variable formula is $\int f(x)dx = \int f(g(t))g'(t)dt$.
* We usually substitute a function whose derivative also occurs in the integrand.
* Some integrals may require multiple substitutions to reach a standard form.
* The substitution method is also used to derive important standard integrals of trigonometric functions.