---
{
  "concept": "Bohr's Atomic Model",
  "slug": "bohrs-model-chemistry",
  "grade": 11,
  "language": "en",
  "subject": "chemistry",
  "area": "Atomic Structure",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2595,
    "prompt_tokens": 6709,
    "total_tokens": 9304,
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
  "generated_at": "2026-10-18T21:58:18",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_chemistry_part1_chapter2_054",
      "chapter": "chapter2",
      "section": "2.4.2 Limitations of Bohr's Model"
    },
    {
      "ref": "S2",
      "passage_id": "g11_chemistry_part1_chapter2_044",
      "chapter": "chapter2",
      "section": "2.4 BOHR'S MODEL FOR HYDROGEN ATOM"
    },
    {
      "ref": "S3",
      "passage_id": "g11_chemistry_part1_chapter2_021",
      "chapter": "chapter2",
      "section": "2.3 DEVELOPMENTS LEADING TO THE BOHR'S MODEL OF ATOM"
    },
    {
      "ref": "S4",
      "passage_id": "g11_chemistry_part1_chapter2_050",
      "chapter": "chapter2",
      "section": "2.4.1 Explanation of Line Spectrum of Hydrogen"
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
    "words": 1455,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "angular momentum",
    "bohr orbit",
    "ground state",
    "hydrogen-like species",
    "line spectrum",
    "principal quantum number",
    "quantised",
    "stationary state",
    "zeeman effect",
    "stark effect"
  ]
}
---

# Bohr's Atomic Model

In 1913, Niels Bohr proposed a new model of the atom to explain why atoms do not collapse and why they emit light at specific colors. Before Bohr, scientists knew that atoms could absorb or emit electromagnetic radiation, which is energy in the form of light. Bohr used the idea that energy comes in discrete packets, or quanta, and applied it to the electron moving around the nucleus. This model successfully explained the line spectra of hydrogen and similar ions, and it introduced the concept of quantised energy levels.

## Quantised Energy Levels

According to Bohr's model, the electron in a hydrogen atom moves around the nucleus in a circular path of fixed radius and energy. These paths are called orbits, stationary states, or allowed energy states. The energy of an electron in a given orbit does not change with time. However, the electron will move from a lower stationary state to a higher stationary state when it absorbs a specific amount of energy, or it emits energy when it moves from a higher stationary state to a lower one.

A crucial rule in this model is that the angular momentum of the electron is quantised. In a given stationary state, the angular momentum can be expressed as $m_e v r = n \frac{h}{2\pi}$, where $n = 1, 2, 3, \dots$. This means the electron can move only in those orbits for which its angular momentum is an integral multiple of $h / 2\pi$. Therefore, only certain fixed orbits are allowed.

The stationary states for the electron are numbered $n = 1, 2, 3, \dots$. These integral numbers are known as Principal quantum numbers. The radii of these stationary states are expressed as $r_n = n^2 a_0$. The constant $a_0$ is $52.9$ pm. Thus, the radius of the first stationary state, called the Bohr orbit, is $52.9$ pm. As $n$ increases, the value of $r$ increases, meaning the electron will be present away from the nucleus.

The most important property associated with the electron is the energy of its stationary state. It is given by the expression $E_n = -R_H \left(\frac{1}{n^2}\right)$, where $n = 1, 2, 3, \dots$. The energy of the lowest state, also called the ground state, is $E_1 = -2.18 \times 10^{-18} \left( \frac{1}{1^2} \right) = -2.18 \times 10^{-18}$ J. The energy of the stationary state for $n = 2$ is $E_2 = -2.18 \times 10^{-18}$ J $\left( \frac{1}{2^2} \right) = -0.545 \times 10^{-18}$ J.

## The Negative Electronic Energy

The energy of the electron in a hydrogen atom has a negative sign for all possible orbits. This negative sign means that the energy of the electron in the atom is lower than the energy of a free electron at rest. A free electron at rest is an electron that is infinitely far away from the nucleus and is assigned the energy value of zero. Mathematically, this corresponds to setting $n$ equal to infinity in the equation so that $E_{\infty}=0$.

As the electron gets closer to the nucleus (as $n$ decreases), $E_n$ becomes larger in absolute value and more and more negative. The most negative energy value is given by $n=1$, which corresponds to the most stable orbit. We call this the ground state. The presence of the negative sign in the equation depicts its stability relative to the reference state of zero energy and $n = \infty$.

## Line Spectra of Hydrogen

The line spectrum observed in the case of the hydrogen atom can be explained quantitatively using Bohr's model. According to the model, radiation (energy) is absorbed if the electron moves from an orbit of a smaller Principal quantum number to an orbit of a higher Principal quantum number, whereas radiation (energy) is emitted if the electron moves from a higher orbit to a lower orbit.

The energy gap between the two orbits is given by $\Delta E = E_f - E_i$. Combining this with the energy equation for stationary states, we get $\Delta E = R_H \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) = 2.18 \times 10^{-18} \text{ J} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right)$.

The frequency ($\nu$) associated with the absorption and emission of the photon can be evaluated by using the expression $\nu = \frac{\Delta E}{h} = \frac{R_H}{h} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right)$. Substituting the values, $\nu = \frac{2.18 \times 10^{-18} \text{ J}}{6.626 \times 10^{-34} \text{ Js}} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) = 3.29 \times 10^{15} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) \text{ Hz}$.

In terms of wavenumbers ($\overline{\nu}$), the expression is $\overline{\nu} = \frac{R_H}{h c} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) = \frac{3.29 \times 10^{15} \text{ s}^{-1}}{3 \times 10^8 \text{ ms}^{-1}} \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) = 1.09677 \times 10^7 \left(\frac{1}{n_i^2} - \frac{1}{n_f^2}\right) \text{ m}^{-1}$.

In case of an absorption spectrum, $n_f > n_i$ and the term in the parenthesis is positive, and energy is absorbed. On the other hand, in case of an emission spectrum, $n_i > n_f$, $\Delta E$ is negative, and energy is released. Further, each spectral line, whether in absorption or emission spectrum, can be associated with a particular transition in the hydrogen atom.

## Application to Hydrogen-Like Species

Bohr's theory can also be applied to ions containing only one electron, similar to that present in the hydrogen atom. For example, $\mathrm{He^+}$, $\mathrm{Li^{2+}}$, $\mathrm{Be^{3+}}$, and so on. These are also known as hydrogen-like species. The energies of the stationary states associated with these kinds of ions are given by the expression $E_n = -2.18 \times 10^{-18} \left(\frac{Z^2}{n^2}\right) \text{ J}$, where $Z$ is the atomic number.

The radii are given by the expression $r_n = \frac{52.9 (n^2)}{Z} \text{ pm}$. From the above equations, it is evident that the value of energy becomes more negative and that of radius becomes smaller with an increase of $Z$. This means that the electron will be tightly bound to the nucleus.

## Worked Example

Let us calculate the frequency and wavelength of a photon emitted during a transition from $n = 5$ state to the $n = 2$ state in the hydrogen atom.

Since $n_i=5$ and $n_f=2$, this transition gives rise to a spectral line in the visible region of the Balmer series. From the expression for $\Delta E$ given above,
$$ \begin{array}{c} \Delta E = 2.18 \times 10^{-18} \text{ J} \left[ \frac{1}{5^2} - \frac{1}{2^2} \right] \\ = -4.58 \times 10^{-19} \text{ J} \end{array} $$
It is an emission energy. The frequency of the photon (taking energy in terms of magnitude) is given by $\nu = \frac{\Delta E}{h}$.
$$ \nu = \frac{4.58 \times 10^{-19} \text{ J}}{6.626 \times 10^{-34} \text{ Js}} = 6.91 \times 10^{14} \text{ Hz} $$
$$ \lambda = \frac{c}{\nu} = \frac{3.0 \times 10^8 \text{ ms}^{-1}}{6.91 \times 10^{14} \text{ Hz}} = 434 \text{ nm} $$

## Limitations of Bohr's Model

Bohr's model of the hydrogen atom was an improvement over Rutherford's nuclear model, as it could account for the stability and line spectra of the hydrogen atom and hydrogen-like ions. However, Bohr's model was too simple to account for the following points.

i) It fails to account for the finer details (doublet, that is two closely spaced lines) of the hydrogen atom spectrum observed by using sophisticated spectroscopic techniques. This model is also unable to explain the spectrum of atoms other than hydrogen, for example, helium atom which possesses only two electrons. Further, Bohr's theory was also unable to explain the splitting of spectral lines in the presence of a magnetic field (Zeeman effect) or an electric field (Stark effect).

ii) It could not explain the ability of atoms to form molecules by chemical bonds.

In other words, taking into account the points mentioned above, one needs a better theory which can explain the salient features of the structure of complex atoms.

## Key points

*   The electron in a hydrogen atom can move around the nucleus in a circular path of fixed radius and energy called orbits or stationary states.
*   The angular momentum of an electron is quantised, expressed as $m_e v r = n \frac{h}{2\pi}$ where $n$ is the Principal quantum number.
*   The radii of the stationary states are given by $r_n = n^2 a_0$ and the energies by $E_n = -R_H \left(\frac{1}{n^2}\right)$.
*   The negative sign of the electronic energy means the electron is bound to the nucleus, with $E_{\infty}=0$ representing a free electron.
*   The model successfully explains the line spectra of hydrogen and can be applied to hydrogen-like ions such as $\mathrm{He^+}$ and $\mathrm{Li^{2+}}$.
*   The model has limitations: it cannot explain the fine structure of spectra, the spectra of multi-electron atoms, the Zeeman and Stark effects, or chemical bonding.