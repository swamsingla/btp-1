---
{
  "concept": "Ionic Equilibrium",
  "slug": "ionic-equilibrium",
  "grade": 11,
  "language": "en",
  "subject": "chemistry",
  "area": "Solutions",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1806,
    "prompt_tokens": 6536,
    "total_tokens": 8342,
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
  "generated_at": "2026-10-18T22:04:59",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_chemistry_part1_chapter6_112",
      "chapter": "chapter6",
      "section": "6.13.2 Common Ion Effect on Solubility of Ionic Salts"
    },
    {
      "ref": "S2",
      "passage_id": "g11_chemistry_part1_chapter6_071",
      "chapter": "chapter6",
      "section": "6.11.1 The Ionization Constant of Water and its Ionic Product"
    },
    {
      "ref": "S3",
      "passage_id": "g11_chemistry_part1_chapter6_101",
      "chapter": "chapter6",
      "section": "6.12.1 Designing Buffer Solution"
    },
    {
      "ref": "S4",
      "passage_id": "g11_chemistry_part1_chapter6_103",
      "chapter": "chapter6",
      "section": "6.13 SOLUBILITY EQUILIBRIA OF SPARINGLY SOLUBLE SALTS"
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
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 1009,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "ionic equilibrium",
    "solubility product",
    "common ion effect",
    "ionic product of water",
    "henderson-hasselbalch equation",
    "buffer solution",
    "sparingly soluble salts"
  ]
}
---

# Ionic Equilibrium

Ionic equilibrium is the state in a solution where the forward and reverse rates of a reversible ionic reaction are exactly equal, meaning the concentrations of ions remain constant over time. This concept is the foundation for understanding how salts dissolve in water, how acid-base reactions behave in biological and industrial systems, and how we can control the solubility of substances. It matters because many processes in chemistry, from purifying table salt to designing life-saving medicines, rely on shifting these delicate balances to produce a specific outcome.

## The Solubility Product Constant

When an ionic solid, such as silver chloride, is placed in water, it reaches a dynamic equilibrium where it continuously dissolves and re-precipitates. The equilibrium constant for this specific process is called the solubility product, denoted as $K_{\mathrm{sp}}$. The solubility product constant, $K_{\mathrm{sp}}$, is the product of the molar concentrations of the constituent ions of a sparingly soluble ionic compound, each raised to the power of its stoichiometric coefficient in the dissolution equation. For a generic salt $M_nX_m$, the dissolution reaction is $\mathrm{M}_n\mathrm{X}_m(s) \rightleftharpoons n \mathrm{M}^{m+}(aq) + m \mathrm{X}^{n-}(aq)$, and the equilibrium expression is $K_{\mathrm{sp}} = [\mathrm{M}^{m+}]^n [\mathrm{X}^{n-}]^m$. The value of $K_{\mathrm{sp}}$ is a fixed constant at a given temperature, meaning it does not change as long as the temperature remains the same.

## Common Ion Effect

The common ion effect is a direct application of Le Chatelier's principle to solubility equilibria. If the concentration of any one of the ions in a saturated solution is increased by adding an external source, the equilibrium will shift to the left, causing some of the salt to precipitate out of the solution until the ionic product ($Q_{\mathrm{sp}}$) once again equals the solubility product ($K_{\mathrm{sp}}$). Conversely, if the concentration of an ion is decreased, more salt will dissolve to restore the balance. For example, silver chloride is less soluble in a sodium chloride solution than in pure water, because the chloride ion from the sodium chloride is a common ion.

## Solubility of Salts of Weak Acids

The solubility of certain salts is highly dependent on the pH of the solution. Specifically, the solubility of salts of weak acids, such as phosphates, increases at lower pH values. This occurs because at lower pH, the concentration of the anion decreases due to protonation. As the anion is removed from the solution, the equilibrium shifts to the right, causing more of the salt to dissolve until $K_{\mathrm{sp}} = Q_{\mathrm{sp}}$ is re-established. To calculate this, we must satisfy two simultaneous equilibria: the solubility product and the acid dissociation constant.

## Designing Buffer Solutions

A buffer solution is a mixture of a weak acid and its conjugate base, or a weak base and its conjugate acid, that resists changes in pH when small amounts of acid or base are added. To prepare a buffer of a specific pH, we use the Henderson-Hasselbalch equation, which relates the pH, the acid dissociation constant ($K_a$), and the ratio of the concentrations of the conjugate base and the weak acid. The Henderson-Hasselbalch equation is derived from the acid dissociation constant expression: $\mathrm{pH} = \mathrm{p}K_a + \log \frac{[\mathrm{A}^-]}{[\mathrm{HA}]}$. If the molar concentration of the acid and its salt are equal, the pH of the buffer solution will be equal to the $\mathrm{p}K_a$ of the acid.

## Ionic Product of Water

Water is a unique substance because it can act as both an acid and a base. In pure water, one water molecule donates a proton to another, acting as an acid, while the second molecule accepts the proton, acting as a base. This self-ionization equilibrium is represented as $\mathrm{H}_2\mathrm{O}(l) + \mathrm{H}_2\mathrm{O}(l) \rightleftharpoons \mathrm{H}_3\mathrm{O}^+(aq) + \mathrm{OH}^-(aq)$. The equilibrium constant for this reaction is $K = \frac{[\mathrm{H}_3\mathrm{O}^+][\mathrm{OH}^-]}{[\mathrm{H}_2\mathrm{O}]^2}$. Since water is a pure liquid, its concentration is constant and is incorporated into the equilibrium constant to give the ionic product of water, $K_{\mathrm{w}} = [\mathrm{H}^+][\mathrm{OH}^-]$. At 298 K, the concentration of $\mathrm{H}^+$ and $\mathrm{OH}^-$ ions in pure water is $1.0 \times 10^{-7}$ M, making the value of $K_{\mathrm{w}}$ equal to $1 \times 10^{-14} \mathrm{M}^2$.

## Worked example

Consider the dissolution of a sparingly soluble salt, $\mathrm{Ni(OH)}_2$, in a solution that already contains 0.10 M NaOH. The solubility product of $\mathrm{Ni(OH)}_2$ is given as $K_{\mathrm{sp}} = 2.0 \times 10^{-15}$. Let the solubility of $\mathrm{Ni(OH)}_2$ be equal to $S$. The dissolution of $S$ mol/L of $\mathrm{Ni(OH)}_2$ provides $S$ mol/L of $\mathrm{Ni}^{2+}$ and $2S$ mol/L of $\mathrm{OH}^-$. However, the total concentration of $\mathrm{OH}^-$ is $(0.10 + 2S)$ mol/L because the solution already contains 0.10 mol/L of $\mathrm{OH}^-$ from the NaOH. The solubility product expression is $K_{\mathrm{sp}} = 2.0 \times 10^{-15} = [\mathrm{Ni}^{2+}][\mathrm{OH}^-]^2 = (S)(0.10 + 2S)^2$. Because $K_{\mathrm{sp}}$ is very small, the contribution of $2S$ to the total $\mathrm{OH}^-$ concentration is negligible compared to 0.10, so we can approximate $(0.10 + 2S) \approx 0.10$. Substituting this into the equation gives $2.0 \times 10^{-15} = S(0.10)^2$. Solving for $S$ yields $S = 2.0 \times 10^{-13}$ M. Therefore, the molar solubility of $\mathrm{Ni(OH)}_2$ in 0.10 M NaOH is $2.0 \times 10^{-13}$ M.

## Key points

*   The solubility product constant ($K_{\mathrm{sp}}$) is the equilibrium constant for the dissolution of a sparingly soluble ionic compound.
*   The common ion effect states that increasing the concentration of an ion in a saturated solution will decrease the solubility of the salt.
*   Salts of weak acids become more soluble at lower pH because the anion is protonated, shifting the equilibrium.
*   The Henderson-Hasselbalch equation, $\mathrm{pH} = \mathrm{p}K_a + \log \frac{[\mathrm{A}^-]}{[\mathrm{HA}]}$, is used to calculate the pH of a buffer solution.
*   The ionic product of water ($K_{\mathrm{w}}$) is $1 \times 10^{-14} \mathrm{M}^2$ at 298 K, and it is temperature dependent.