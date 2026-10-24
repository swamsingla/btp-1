---
{
  "concept": "Electrode Potential",
  "slug": "electrode-potential",
  "grade": 12,
  "language": "en",
  "subject": "chemistry",
  "area": "Electrochemistry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1894,
    "prompt_tokens": 8689,
    "total_tokens": 10583,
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
  "generated_at": "2026-10-19T19:30:36",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_chemistry_part1_chapter2_013",
      "chapter": "chapter2",
      "section": "2.3 Nernst Equation"
    }
  ],
  "citation_check": {
    "cited": [
      "1"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 898,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "electrode potential",
    "standard electrode potential",
    "electrochemical series",
    "nernst equation",
    "gibbs energy",
    "equilibrium constant",
    "redox couple",
    "reaction quotient",
    "standard hydrogen electrode",
    "faraday constant",
    "gas constant",
    "oxidation",
    "reduction",
    "cell potential",
    "daniell cell"
  ]
}
---

# Electrode Potential

Electrode potential is a measure of the ability of a chemical species to gain or lose electrons at an electrode. It is fundamental to electrochemistry because it determines the direction and voltage of spontaneous redox reactions, which power batteries and drive industrial electrolysis. A higher electrode potential indicates a stronger tendency to be reduced, while a lower potential indicates a stronger tendency to be oxidised.

## Standard Electrode Potential

Standard electrode potential, denoted as $E^{\mathrm{o}}$, is the electrode potential measured under standard conditions, specifically when the concentration of all aqueous species is unity, gases are at one atmosphere pressure, and the temperature is 298 K. It is measured with respect to the standard hydrogen electrode, which is assigned a potential of exactly $0.00\ \mathrm{V}$. 

The value of $E^{\mathrm{o}}$ tells us about the relative strength of a redox couple compared to the $\mathrm{H^{+}/H_{2}}$ couple. A positive $E^{\mathrm{o}}$ means that the redox couple is a weaker reducing agent than the $\mathrm{H^{+}/H_{2}}$ couple. Conversely, a negative $E^{\mathrm{o}}$ means that the redox couple is a stronger reducing agent than the $\mathrm{H^{+}/H_{2}}$ couple. For example, the standard electrode potential for the $\mathrm{Zn^{2+}/Zn}$ couple is $-0.76\ \mathrm{V}$, indicating that zinc is a much stronger reducing agent than hydrogen.

## The Electrochemical Series

The electrochemical series is a list of redox couples arranged in order of decreasing standard electrode potentials. It is a powerful tool for predicting the spontaneity of redox reactions without needing to calculate the cell potential. If you have two half-reactions, the one with the higher (more positive) $E^{\mathrm{o}}$ value will act as the cathode (reduction occurs), and the one with the lower (more negative) $E^{\mathrm{o}}$ value will act as the anode (oxidation occurs). 

To find the standard cell potential, $E^{\mathrm{o}}_{\mathrm{(cell)}}$, you subtract the anode's potential from the cathode's potential. For instance, in a Daniell cell, the reaction is $\mathrm{Zn(s)} + \mathrm{Cu^{2+}(aq)} \rightarrow \mathrm{Zn^{2+}(aq)} + \mathrm{Cu(s)}$. Using the standard electrode potentials $E^{\mathrm{o}}(\mathrm{Cu^{2+}/Cu}) = +0.34\ \mathrm{V}$ and $E^{\mathrm{o}}(\mathrm{Zn^{2+}/Zn}) = -0.76\ \mathrm{V}$, $E^{\mathrm{o}}_{\mathrm{(cell)}} = 0.34\ \mathrm{V} - (-0.76\ \mathrm{V}) = 1.10\ \mathrm{V}$.

## The Nernst Equation

The Nernst equation describes how the electrode potential changes when the concentrations of the reactants and products are not at standard conditions. The general form of the Nernst equation for a cell reaction $\mathrm{aA} + \mathrm{bB} \xrightarrow{ne^-} \mathrm{cC} + \mathrm{dD}$ is:

$$ E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{RT}{nF} \ln Q $$

where $R$ is the gas constant, $T$ is the temperature in Kelvin, $F$ is the Faraday constant, $n$ is the number of moles of electrons transferred, and $Q$ is the reaction quotient. 

At $298\ \mathrm{K}$, this equation simplifies to:

$$ E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{0.059\ \mathrm{V}}{n} \log Q $$

This equation shows that the cell potential depends on the concentrations of the ions. For example, in a Daniell cell, the potential increases with an increase in the concentration of $\mathrm{Cu^{2+}}$ ions and a decrease in the concentration of $\mathrm{Zn^{2+}}$ ions.

## Gibbs Energy and Equilibrium

The standard Gibbs energy of a reaction, $\Delta_{\mathrm{r}}G^{\mathrm{o}}$, is directly related to the standard cell potential. The relationship is given by:

$$ \Delta_{\mathrm{r}}G^{\mathrm{o}} = -nFE_{\text{(cell)}}^{\mathrm{o}} $$

This equation allows us to calculate the maximum electrical work that can be obtained from a galvanic cell. For example, for the Daniell cell with $E^{\mathrm{o}}_{\mathrm{(cell)}} = 1.1\ \mathrm{V}$ and $n = 2$, the standard Gibbs energy is $-2 \times 1.1\ \mathrm{V} \times 96487\ \mathrm{C\ mol^{-1}} = -212.27\ \mathrm{kJ\ mol^{-1}}$.

At equilibrium, the cell potential $E_{\text{(cell)}}$ is zero. By setting $E_{\text{(cell)}} = 0$ in the Nernst equation, we can derive a relationship between the standard cell potential and the equilibrium constant $K_c$:

$$ E_{\text{(cell)}}^{\mathrm{o}} = \frac{0.059\ \mathrm{V}}{n} \log K_c $$

This allows us to calculate equilibrium constants for reactions that are difficult to measure directly. For example, for the reaction $\mathrm{Cu(s)} + 2\mathrm{Ag^{+}(aq)} \rightarrow \mathrm{Cu^{2+}(aq)} + 2\mathrm{Ag(s)}$ with $E^{\mathrm{o}}_{\mathrm{(cell)}} = 0.46\ \mathrm{V}$, the equilibrium constant is $3.92 \times 10^{15}$.

## Worked Example

Consider the reaction $\mathrm{Mg(s)} + 2\mathrm{Ag^{+}(0.0001\ M)} \rightarrow \mathrm{Mg^{2+}(0.130\ M)} + 2\mathrm{Ag(s)}$. The standard cell potential for this reaction is $E^{\mathrm{o}}_{\mathrm{(cell)}} = 3.17\ \mathrm{V}$. 

We can calculate the cell potential at these non-standard concentrations using the Nernst equation. The reaction quotient $Q$ is $\frac{[\mathrm{Mg^{2+}}]}{[\mathrm{Ag^{+}}]^2} = \frac{0.130}{(0.0001)^2} = 1.3 \times 10^{7}$.

Using the simplified Nernst equation at $298\ \mathrm{K}$:

$$ E_{\text{(cell)}} = 3.17\ \mathrm{V} - \frac{0.059\ \mathrm{V}}{2} \log (1.3 \times 10^{7}) $$

$$ E_{\text{(cell)}} = 3.17\ \mathrm{V} - 0.0295\ \mathrm{V} \times 7.11 \approx 3.17\ \mathrm{V} - 0.21\ \mathrm{V} = 2.96\ \mathrm{V} $$

Thus, the cell potential is $2.96\ \mathrm{V}$ under these conditions.

## Key points
* Standard electrode potential ($E^{\mathrm{o}}$) is measured under standard conditions (1 M concentration, 1 atm pressure, 298 K) with respect to the standard hydrogen electrode.
* A positive $E^{\mathrm{o}}$ indicates a weaker reducing agent than the $\mathrm{H^{+}/H_{2}}$ couple, while a negative $E^{\mathrm{o}}$ indicates a stronger reducing agent.
* The electrochemical series arranges redox couples by decreasing $E^{\mathrm{o}}$ values, allowing prediction of spontaneous reactions.
* The Nernst equation relates cell potential to standard potential, temperature, and the reaction quotient: $E_{\text{(cell)}} = E_{\text{(cell)}}^{\mathrm{o}} - \frac{0.059\ \mathrm{V}}{n} \log Q$.
* Standard Gibbs energy is calculated from standard cell potential using $\Delta_{\mathrm{r}}G^{\mathrm{o}} = -nFE_{\text{(cell)}}^{\mathrm{o}}$.
* The equilibrium constant $K_c$ can be found from standard potential using $E_{\text{(cell)}}^{\mathrm{o}} = \frac{0.059\ \mathrm{V}}{n} \log K_c$.