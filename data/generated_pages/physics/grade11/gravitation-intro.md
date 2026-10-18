---
{
  "concept": "Gravitation",
  "slug": "gravitation-intro",
  "grade": 11,
  "language": "en",
  "subject": "physics",
  "area": "Gravitation",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1422,
    "prompt_tokens": 8321,
    "total_tokens": 9743,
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
  "generated_at": "2026-10-19T00:41:36",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter7_009",
      "chapter": "chapter7",
      "section": "7.3 UNIVERSAL LAW OF GRAVITATION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part1_chapter7_014",
      "chapter": "chapter7",
      "section": "7.4 THE GRAVITATIONAL CONSTANT"
    },
    {
      "ref": "S3",
      "passage_id": "g11_physics_part1_chapter7_018",
      "chapter": "chapter7",
      "section": "7.5 ACCELERATION DUE TO GRAVITY OF THE EARTH"
    }
  ],
  "citation_check": {
    "cited": [],
    "invented_citations": [],
    "unused_sources": [
      "1",
      "2",
      "3"
    ],
    "explanatory_paragraphs_without_a_citation": 9,
    "words": 809,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 4,
    "ok": false,
    "structural_problems": [
      "sections: no 'key points' section",
      "repeats: 27% of this page is word for word the Grade 9 page"
    ]
  },
  "terms": [
    "gravitation",
    "universal law of gravitation",
    "gravitational constant",
    "vector form",
    "superposition",
    "spherical shell"
  ]
}
---

# Gravitation

Gravitation is the fundamental force of attraction that exists between any two bodies in the universe. It is a universal force, meaning it applies to everything, from tiny grains of sand to massive planets and stars. Without this force, the planets would not orbit the Sun, and the Moon would not orbit the Earth. This force is the reason we stay grounded on the ground and why objects fall when dropped.

## The Universal Law of Gravitation

The gravitational force between two objects depends on their masses and the distance between them. According to the universal law of gravitation, the force of attraction is directly proportional to the product of the masses of the two objects. If you have two heavy objects, they pull on each other much more strongly than two light objects do. 

At the same time, the force is inversely proportional to the square of the distance between the centres of the two objects. This is known as the inverse-square law. It means that if you double the distance between two objects, the gravitational pull becomes four times weaker. If you triple the distance, the pull becomes nine times weaker. 

Combining these two ideas gives us the formula for gravitational force:
$$ F = G \frac{m_1 m_2}{r^2} $$
where $F$ is the force of attraction, $m_1$ and $m_2$ are the masses of the two objects, $r$ is the distance between their centres, and $G$ is the universal gravitation constant.

## Vector Form and Superposition

The law can be expressed in vector form to show the direction of the force. The vector form is:
$$ \mathbf{F} = - G \frac{m_1 m_2}{|\mathbf{r}|^2} \hat{\mathbf{r}} $$
where $\mathbf{F}$ is the force on $m_2$ due to $m_1$, $\mathbf{r} = \mathbf{r}_2 - \mathbf{r}_1$ is the vector from $m_1$ to $m_2$ and $\hat{\mathbf{r}}$ is the unit vector in that direction. The negative sign indicates that the force is attractive, meaning it acts along $-\hat{\mathbf{r}}$, towards $m_1$. By Newton's third law, the force on $m_1$ due to $m_2$ is equal in magnitude and opposite in direction.

If we have a collection of point masses, the total force on any one of them is the vector sum of the gravitational forces exerted by the other point masses. For example, if we have three point masses $m_2$, $m_3$, and $m_4$ exerting forces on $m_1$, the total force on $m_1$ is the vector sum of the individual forces from $m_2$, $m_3$, and $m_4$.

## The Gravitational Constant

The constant $G$ is a fixed value that applies everywhere in the universe. Its value was first determined experimentally by the English scientist Henry Cavendish in 1798. Cavendish used a very sensitive balance to measure the tiny gravitational force between lead spheres. The currently accepted value is $G = 6.67 \times 10^{-11} \, \mathrm{N\,m^2\,kg^{-2}}$.

Because $G$ is so incredibly small, the gravitational force is usually only noticeable when at least one of the objects is extremely massive, like a planet or a star.

## Special Cases: Spherical Shells

For an extended object, like the Earth, we cannot directly apply the point mass formula. We have to add up the forces from all the point masses in the extended object. This is easily done using calculus. For two special cases, a simple law results when you do that:

1. The force of attraction between a hollow spherical shell of uniform density and a point mass situated outside is just as if the entire mass of the shell is concentrated at the centre of the shell.

2. The force of attraction due to a hollow spherical shell of uniform density, on a point mass situated inside it is zero.

## Worked Example: Vector Summation

Consider three equal masses of $m$ kg each fixed at the vertices of an equilateral triangle ABC, with a mass $2m$ placed at the centroid G. Let us take $\mathrm{AG} = \mathrm{BG} = \mathrm{CG} = 1\mathrm{m}$.

The individual forces in vector notation are:
$$ \mathbf{F}_{\mathrm{GA}} = \frac{G m (2m)}{1} \hat{\mathbf{j}} $$
$$ \mathbf{F}_{\mathrm{GB}} = \frac{G m (2m)}{1} \left(-\hat{\mathbf{i}} \cos 30^{\circ} - \hat{\mathbf{j}} \sin 30^{\circ}\right) $$
$$ \mathbf{F}_{\mathrm{GC}} = \frac{G m (2m)}{1} \left(+\hat{\mathbf{i}} \cos 30^{\circ} - \hat{\mathbf{j}} \sin 30^{\circ}\right) $$

From the principle of superposition and the law of vector addition, the resultant gravitational force $\mathbf{F}_R$ on $(2m)$ is:
$$ \mathbf{F}_R = \mathbf{F}_{\mathrm{GA}} + \mathbf{F}_{\mathrm{GB}} + \mathbf{F}_{\mathrm{GC}} $$
$$ \mathbf{F}_R = 2 G m^2 \hat{\mathbf{j}} + 2 G m^2 \left(-\hat{\mathbf{i}} \cos 30^{\circ} - \hat{\mathbf{j}} \sin 30^{\circ}\right) + 2 G m^2 \left(\hat{\mathbf{i}} \cos 30^{\circ} - \hat{\mathbf{j}} \sin 30^{\circ}\right) = 0 $$
Alternatively, one expects on the basis of symmetry that the resultant force ought to be zero.

## Worked Example: Asymmetric Configuration

Now if the mass at vertex A is doubled, then:
$$ \mathbf{F}_{GA}' = \frac{G 2m \cdot 2m}{1} \hat{\mathbf{j}} = 4 G m^2 \hat{\mathbf{j}} $$
$$ \mathbf{F}_{GB}' = \mathbf{F}_{GB} \text{ and } \mathbf{F}_{GC}' = \mathbf{F}_{GC} $$
$$ \mathbf{F}_R' = \mathbf{F}_{GA}' + \mathbf{F}_{GB}' + \mathbf{F}_{GC}' $$
$$ \mathbf{F}_R' = 2 G m^2 \hat{\mathbf{j}} $$

In the first configuration the three equal masses are arranged symmetrically around the centre, so their pulls cancel. When the mass at A is doubled, the symmetry is lost and the resultant force is $2 G m^2$ directed towards A, along $+\hat{\mathbf{j}}$.

## Key points

- The gravitational force between two point masses is attractive and equals $F = G \frac{m_1 m_2}{r^2}$.
- The force is proportional to the product of the masses and inversely proportional to the square of the distance between their centres.
- The universal gravitation constant is $G = 6.67 \times 10^{-11} \, \mathrm{N\,m^2\,kg^{-2}}$, first measured by Cavendish.
- The total force on a body due to several point masses is the vector sum of the individual forces (superposition).
- A uniform hollow spherical shell attracts an outside point mass as if all its mass were at its centre, and exerts no force on a point mass inside it.
