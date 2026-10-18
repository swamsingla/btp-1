---
{
  "concept": "Newton's Second Law of Motion",
  "slug": "newtons-second-law",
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
    "completion_tokens": 2180,
    "prompt_tokens": 8163,
    "total_tokens": 10343,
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
  "generated_at": "2026-10-19T00:23:56",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_physics_part1_chapter4_018",
      "chapter": "chapter4",
      "section": "4.5 NEWTON'S SECOND LAW OF MOTION"
    },
    {
      "ref": "S2",
      "passage_id": "g11_physics_part2_chapter6_021",
      "chapter": "chapter6",
      "section": "13.6 FORCE LAW FOR SIMPLE HARMONIC MOTION"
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
    "words": 1439,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 1,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "momentum",
    "impulse",
    "newton",
    "vector law",
    "differential coefficient",
    "simple harmonic motion"
  ]
}
---

# Newton's Second Law of Motion

Newton's Second Law of Motion explains exactly how a force changes the motion of an object. It tells us that when a net external force acts on a body, the body accelerates. This law connects the push or pull on an object to how heavy the object is and how quickly it changes its speed. It is the foundation of classical mechanics because it allows us to calculate the exact forces acting on everything from a cricket ball to a motorcar.

## The Concept of Momentum

Before we look at the law itself, we need to understand a quantity called momentum. Momentum of a body is defined as the product of its mass $m$ and velocity $\mathbf{v}$, and is denoted by $\mathbf{p}$:
$$
\mathbf{p} = m \mathbf{v}
$$
Momentum is a vector quantity. The importance of momentum becomes clear when we compare everyday objects. For example, suppose a light-weight vehicle and a heavy weight vehicle are parked on a horizontal road. A much greater force is needed to push the heavy truck than the light car to bring them to the same speed in the same time. Similarly, a greater opposing force is needed to stop a heavy body than a light body in the same time, if they are moving with the same speed. If two stones, one light and the other heavy, are dropped from the top of a building, a person on the ground will find it easier to catch the light stone than the heavy stone. The mass of a body is thus an important parameter that determines the effect of force on its motion. Speed is another important parameter. A bullet fired by a gun can easily pierce human tissue before it stops, resulting in casualty. The same bullet fired with moderate speed will not cause much damage. Thus, for a given mass, the greater the speed, the greater is the opposing force needed to stop the body in a certain time. Taken together, the product of mass and velocity, that is momentum, is evidently a relevant variable of motion.

## The Second Law of Motion

These qualitative observations lead to the second law of motion expressed by Newton. The rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts. Thus, if under the action of a force $\mathbf{F}$ for time interval $\Delta t$, the velocity of a body of mass $m$ changes from $\mathbf{v}$ to $\mathbf{v} + \Delta \mathbf{v}$, its initial momentum $\mathbf{p} = m\mathbf{v}$ changes by $\Delta \mathbf{p} = m\Delta \mathbf{v}$. According to the Second Law,
$$
\mathbf{F} \propto \frac{\Delta \mathbf{p}}{\Delta t} \text{ or } \mathbf{F} = k \frac{\Delta \mathbf{p}}{\Delta t}
$$
where $k$ is a constant of proportionality. Taking the limit $\Delta t\to 0$, the term $\frac{\Delta\mathbf{p}}{\Delta t}$ becomes the derivative or differential coefficient of $\mathbf{p}$ with respect to $t$, denoted by $\frac{\mathrm{d}\mathbf{p}}{\mathrm{d}t}$. Thus
$$
\mathbf{F} = k \frac{\mathrm{d}\mathbf{p}}{\mathrm{d}t}
$$
For a body of fixed mass $m$,
$$
\frac{\mathrm{d}\mathbf{p}}{\mathrm{d}t} = \frac{\mathrm{d}}{\mathrm{d}t} (m \mathbf{v}) = m \frac{\mathrm{d}\mathbf{v}}{\mathrm{d}t} = m \mathbf{a}
$$
i.e. the Second Law can also be written as
$$
\mathbf{F} = k m \mathbf{a}
$$
which shows that force is proportional to the product of mass $m$ and acceleration $\mathbf{a}$. The unit of force has not been defined so far. In fact, we use this relation to define the unit of force. We, therefore, have the liberty to choose any constant value for $k$. For simplicity, we choose $k = 1$. The second law then is
$$
\mathbf{F} = \frac{\mathrm{d} \mathbf{p}}{\mathrm{d} t} = m \mathbf{a}
$$
In SI unit force is one that causes an acceleration of $1 \, \text{m} \, \text{s}^{-2}$ to a mass of $1 \, \text{kg}$. This unit is known as newton: $1 \, \text{N} = 1 \, \text{kg} \, \text{m} \, \text{s}^{-2}$.

You may already know that a force can change the direction of a moving object without changing its speed. Consider the case of a stone rotated with uniform speed in a horizontal plane by means of a string. The magnitude of momentum is fixed, but its direction changes. A force is needed to cause this change in momentum vector. Experience suggests that our hand needs to exert a greater force if the stone is rotated at greater speed or in a circle of smaller radius, or both. This corresponds to greater acceleration or equivalently a greater rate of change in momentum vector. This suggests that the greater the rate of change of momentum vector the greater is the force applied.

## The Vector Nature of the Law

The second law of motion is a vector law. It is equivalent to three equations, one for each component of the vectors:
$$
F_x = \frac{\mathrm{d}p_x}{\mathrm{d}t} = m a_x \\
F_y = \frac{\mathrm{d}p_y}{\mathrm{d}t} = m a_y \\
F_z = \frac{\mathrm{d}p_z}{\mathrm{d}t} = m a_z
$$
This means that if a force is not parallel to the velocity of the body, but makes some angle with it, it changes only the component of velocity along the direction of force. The component of velocity normal to the force remains unchanged. For example, in the motion of a projectile under the vertical gravitational force, the horizontal component of velocity remains unchanged. The second law is a local relation which means that force $\mathbf{F}$ at a point in space (location of the particle) at a certain instant of time is related to $\mathbf{a}$ at that point at that instant. Acceleration here and now is determined by the force here and now, not by any history of the motion of the particle.

## Impulse

We sometimes encounter examples where a large force acts for a very short duration producing a finite change in momentum of the body. For example, when a ball hits a wall and bounces back, the force on the ball by the wall acts for a very short time when the two are in contact, yet the force is large enough to reverse the momentum of the ball. Often, in these situations, the force and the time duration are difficult to ascertain separately. However, the product of force and time, which is the change in momentum of the body remains a measurable quantity. This product is called impulse:
$$
\text{Impulse} = \text{Force} \times \text{time duration} = \text{Change in momentum}
$$
A large force acting for a short time to produce a finite change in momentum is called an impulsive force. In the history of science, impulsive forces were put in a conceptually different category from ordinary forces. Newtonian mechanics has no such distinction. Impulsive force is like any other force – except that it is large and acts for a short time.

## Worked Example

A batsman hits back a ball straight in the direction of the bowler without changing its initial speed of $12 \, \text{m} \, \text{s}^{-1}$. If the mass of the ball is $0.15 \, \text{kg}$, determine the impulse imparted to the ball. We assume linear motion of the ball.

The initial momentum of the ball is $0.15 \times 12 = 1.8 \, \text{kg} \, \text{m} \, \text{s}^{-1}$ in the direction from the bowler to the batsman. After being hit back, the ball moves with the same speed but in the opposite direction. The final momentum is $0.15 \times (-12) = -1.8 \, \text{kg} \, \text{m} \, \text{s}^{-1}$. The change in momentum is the final momentum minus the initial momentum:
$$
\text{Change in momentum} = 0.15 \times (-12) - 0.15 \times 12 = -3.6 \, \text{kg} \, \text{m} \, \text{s}^{-1}
$$
The negative sign means the change is opposite to the original direction of motion. The impulse imparted to the ball is equal to the change in momentum. Therefore, the impulse is $3.6 \, \text{N} \, \text{s}$ in the direction from the batsman to the bowler.

## Key points
- The second law of motion states that the rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts.
- The mathematical formula is $\mathbf{F} = \frac{\mathrm{d}\mathbf{p}}{\mathrm{d}t} = m \mathbf{a}$, where $\mathbf{F}$ is force, $m$ is mass, and $\mathbf{a}$ is acceleration.
- The unit of force is the newton (N), which is equal to $1 \, \text{kg} \, \text{m} \, \text{s}^{-2}$.
- A force is necessary for changing the direction of momentum, even if its magnitude is constant.
- Impulse is the product of force and time duration, and it is equal to the change in momentum.