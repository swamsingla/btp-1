---
{
  "concept": "Chemical Equilibrium",
  "slug": "chemical-equilibrium",
  "grade": 11,
  "language": "en",
  "subject": "chemistry",
  "area": "Chemical Reactions",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1144,
    "prompt_tokens": 7921,
    "total_tokens": 9065,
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
  "generated_at": "2026-10-18T21:59:41",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_chemistry_part1_chapter6_019",
      "chapter": "chapter6",
      "section": "6.3 LAW OF CHEMICAL EQUILIBRIUM AND EQUILIBRIUM CONSTANT"
    },
    {
      "ref": "S2",
      "passage_id": "g11_chemistry_part1_chapter6_049",
      "chapter": "chapter6",
      "section": "6.8.1 Effect of Concentration Change"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 715,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": [
      "length: 715 words, under 1050"
    ]
  },
  "terms": [
    "chemical equilibrium",
    "reversible reaction",
    "equilibrium mixture",
    "equilibrium constant",
    "law of chemical equilibrium",
    "le chatelier's principle",
    "concentration stress",
    "reaction quotient",
    "stoichiometry"
  ]
}
---

# Chemical Equilibrium

Chemical equilibrium is a state in a reversible reaction where the concentrations of reactants and products remain constant over time, even though both reactions continue to occur. This concept is crucial because it allows chemists to predict the composition of reaction mixtures and optimize conditions for the industrial synthesis of important chemicals like hydrogen, ammonia, and calcium oxide.

## Reversible Reactions and Equilibrium

A reversible reaction is one where the products can react to form the original reactants. When a mixture of reactants and products reaches a state where the concentrations no longer change, it is called an equilibrium mixture. In this state, the forward and reverse reactions proceed at the same rate, resulting in no net change in the amounts of substances, though the reactions themselves have not stopped.

## The Equilibrium Constant $K_c$

The Law of Chemical Equilibrium, proposed by Cato Maximilian Guldberg and Peter Waage in 1864, states that at a given temperature, the ratio of the product of the concentrations of the products to the product of the concentrations of the reactants, each raised to the power of their stoichiometric coefficients, is constant. This constant is denoted as $K_c$.

For a general reversible reaction:
$$ \mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D} $$
The equilibrium constant expression is:
$$ K_c = \frac{[\mathrm{C}][\mathrm{D}]}{[\mathrm{A}][\mathrm{B}]} $$

The subscript 'c' indicates that $K_c$ is expressed in molar concentrations (mol $L^{-1}$). When writing the expression for $K_c$, the concentrations are equilibrium values, and the symbols for phases (s, l, g) are generally ignored.

### Effect of Reversing and Scaling Reactions

If a reaction is reversed, the equilibrium constant for the reverse reaction is the inverse of the forward reaction's $K_c$. If the stoichiometric coefficients of a balanced equation are multiplied by a factor $n$, the equilibrium constant for the new reaction is equal to $K_c$ raised to the power of $n$.

For a more complex reaction such as the synthesis of ammonia, $\mathrm{N_2(g)} + 3\mathrm{H_2(g)} \rightleftharpoons 2\mathrm{NH_3(g)}$, the coefficients become exponents:
$$ K_c = \frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3} $$
A large value of $K_c$ means the equilibrium mixture contains mostly products, and a small value means it contains mostly reactants.

## The Reaction Quotient

The reaction quotient $Q_c$ has the same form as $K_c$, but it is calculated with the concentrations present at any moment, not only at equilibrium. Comparing $Q_c$ with $K_c$ tells us the direction in which a reaction mixture will move:

- If $Q_c < K_c$, the mixture has too many reactants, so the net reaction proceeds in the forward direction.
- If $Q_c > K_c$, the mixture has too many products, so the net reaction proceeds in the reverse direction.
- If $Q_c = K_c$, the mixture is at equilibrium and there is no net change.

## Le Chatelier's Principle

Le Chatelier's principle states that when the concentration of any reactant or product in a reaction at equilibrium is changed, the composition of the equilibrium mixture changes so as to minimize the effect of the concentration change.

### Effect of Concentration Changes

If a reactant is added to an equilibrium mixture, the equilibrium shifts in the direction that consumes the added substance, which is the forward direction. Conversely, if a product is removed, the equilibrium shifts in the direction that replenishes the removed substance, also favoring the forward direction.

This principle is widely applied in industrial processes. For instance, in the manufacture of ammonia, ammonia is liquefied and removed from the reaction mixture, driving the reaction to the right. Similarly, in the large-scale production of calcium oxide (CaO) from calcium carbonate ($CaCO_3$), the constant removal of carbon dioxide ($CO_2$) drives the reaction to completion.

### Effect of Pressure and Volume

Changing the pressure matters only for reactions involving gases in which the number of moles of gas changes. If the pressure is increased by reducing the volume, the equilibrium shifts towards the side with fewer moles of gas. In the ammonia reaction, 4 moles of gas ($1 + 3$) on the left become 2 moles on the right, so higher pressure favours the formation of ammonia. For $\mathrm{N_2(g)} + \mathrm{O_2(g)} \rightleftharpoons 2\mathrm{NO(g)}$ there are 2 moles of gas on each side, so a change of pressure does not shift the equilibrium.

### Effect of Temperature

Unlike a change of concentration or pressure, a change of temperature changes the value of $K_c$ itself. For an exothermic reaction, such as the formation of ammonia, raising the temperature shifts the equilibrium to the left and $K_c$ decreases. For an endothermic reaction, raising the temperature shifts the equilibrium to the right and $K_c$ increases. Cooling has the opposite effect in each case.

### Effect of a Catalyst

A catalyst increases the rates of the forward and reverse reactions by the same factor. It therefore helps the system reach equilibrium sooner, but it does not change the composition of the equilibrium mixture or the value of $K_c$.

## Worked Example

Consider the reaction:
$$ \mathrm{N} _ {2} (\mathrm{g}) + \mathrm{O} _ {2} (\mathrm{g}) \rightleftharpoons 2 \mathrm{NO} (\mathrm{g}) $$
At equilibrium at 800K, the concentrations are $[N_2] = 3.0 \times 10^{-3}M$, $[O_2] = 4.2 \times 10^{-3}M$, and $[NO] = 2.8 \times 10^{-3}M$.

To calculate $K_c$, we use the equilibrium constant expression:
$$ K_c = \frac{[\mathrm{NO}]^2}{[\mathrm{N}_2][\mathrm{O}_2]} $$
Substituting the given values:
$$ K_c = \frac{(2.8 \times 10^{-3})^2}{(3.0 \times 10^{-3})(4.2 \times 10^{-3})} = \frac{7.84 \times 10^{-6}}{12.6 \times 10^{-6}} = 0.622 $$

There are 2 moles of gas on each side, so the units cancel and $K_c$ has no units.

Now suppose a mixture of the same three gases at 800 K contains $[N_2] = 2.0 \times 10^{-3}\,M$, $[O_2] = 2.0 \times 10^{-3}\,M$ and $[NO] = 1.0 \times 10^{-3}\,M$. Is it at equilibrium? The reaction quotient is
$$ Q_c = \frac{(1.0 \times 10^{-3})^2}{(2.0 \times 10^{-3})(2.0 \times 10^{-3})} = \frac{1.0 \times 10^{-6}}{4.0 \times 10^{-6}} = 0.25 $$
Since $Q_c = 0.25$ is less than $K_c = 0.622$, the mixture is not at equilibrium. More NO will form until the quotient rises to 0.622.

## Key points

- Chemical equilibrium is a dynamic state where the concentrations of reactants and products remain constant because the forward and reverse reactions occur at the same rate.
- The equilibrium constant $K_c$ is calculated using the equilibrium concentrations of reactants and products, each raised to the power of their stoichiometric coefficients.
- Le Chatelier's principle predicts that if the concentration of a reactant is increased, the equilibrium shifts to the right; if a product is removed, the equilibrium also shifts to the right to replenish it.
- The value of $K_c$ is constant at a given temperature, regardless of the initial concentrations of reactants and products.
- The equilibrium constant for a reversed reaction is the inverse of the forward reaction's $K_c$, and for a scaled reaction, it is $K_c$ raised to the scaling factor.
- Comparing the reaction quotient $Q_c$ with $K_c$ shows the direction of the net reaction: forward if $Q_c < K_c$, reverse if $Q_c > K_c$.
- Pressure shifts the equilibrium towards the side with fewer moles of gas, temperature changes the value of $K_c$, and a catalyst changes neither the equilibrium position nor $K_c$.