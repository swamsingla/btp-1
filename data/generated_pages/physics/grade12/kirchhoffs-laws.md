---
{
  "concept": "Kirchhoff's Laws",
  "slug": "kirchhoffs-laws",
  "grade": 12,
  "language": "en",
  "subject": "physics",
  "area": "Electricity and Magnetism",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 2437,
    "prompt_tokens": 5890,
    "total_tokens": 8327,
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
  "generated_at": "2026-10-19T21:08:57",
  "source_grade": 12,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g12_physics_part1_chapter3_037",
      "chapter": "chapter3",
      "section": "3.12 KIRCHHOFF'S RULES"
    },
    {
      "ref": "S2",
      "passage_id": "g12_physics_part1_chapter3_041",
      "chapter": "chapter3",
      "section": "3.13 WHEATSTONE BRIDGE"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 2,
    "words": 1542,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "kirchhoff's laws",
    "junction rule",
    "loop rule",
    "wheatstone bridge",
    "galvanometer",
    "balance condition",
    "potential difference",
    "internal resistance"
  ]
}
---

# Kirchhoff's Laws

Electric circuits generally consist of a number of resistors and cells interconnected sometimes in a complicated way. The formulae for series and parallel combinations of resistors are not always sufficient to determine all the currents and potential differences in the circuit. Two rules, called Kirchhoff's rules, are very useful for analysis of electric circuits.

## Labelling the Circuit

To apply Kirchhoff's rules, we must first understand how to label a circuit diagram. Given a circuit, we start by labelling currents in each resistor by a symbol, say $I$, and a directed arrow to indicate that a current $I$ flows along the resistor in the direction indicated. If ultimately $I$ is determined to be positive, the actual current in the resistor is in the direction of the arrow. If $I$ turns out to be negative, the current actually flows in a direction opposite to the arrow. Similarly, for each source (i.e., cell or some other source of electrical power), the positive and negative electrodes are labelled, as well as, a directed arrow with a symbol for the current flowing through the cell. This will tell us the potential difference, $V = V(P) - V(N) = \varepsilon - I r$ between the positive terminal P and the negative terminal N, where $I$ here is the current flowing from N to P through the cell. If, while labelling the current $I$ through the cell one goes from P to N, then of course $V = \varepsilon + I r$.

## The Junction Rule

The first of Kirchhoff's rules is the junction rule, which deals with the conservation of charge at any point in the circuit. At any junction, the sum of the currents entering the junction is equal to the sum of currents leaving the junction. This applies equally well if instead of a junction of several lines, we consider a point in a line.

The proof of this rule follows from the fact that when currents are steady, there is no accumulation of charges at any junction or at any point in a line. Thus, the total current flowing in, (which is the rate at which charge flows into the junction), must equal the total current flowing out.

### Example of the Junction Rule

Imagine a junction where three wires meet. Suppose a current of 3 Amperes flows into the junction through the first wire, and 2 Amperes flows into the junction through the second wire. To find the current leaving through the third wire, we apply the junction rule. The sum of the currents entering the junction is $3 + 2 = 5$ Amperes. Therefore, the current leaving the junction must be exactly 5 Amperes to ensure that the total current flowing in equals the total current flowing out.

## The Loop Rule

The second of Kirchhoff's rules is the loop rule, which deals with the conservation of energy around a closed path. The algebraic sum of changes in potential around any closed loop involving resistors and cells in the loop is zero.

This rule is also obvious, since electric potential is dependent on the location of the point. Thus starting with any point if we come back to the same point, the total change must be zero. In a closed loop, we do come back to the starting point and hence the rule.

### Example of the Loop Rule

Consider a simple closed loop with a 10-volt battery and two resistors. Suppose we travel around the loop in the direction of the current. As we pass through the battery from the negative to the positive terminal, the potential increases by 10 volts. As we pass through the first resistor, the potential drops by 4 volts, and as we pass through the second resistor, the potential drops by 6 volts. The algebraic sum of these changes is $10 - 4 - 6 = 0$ volts, which satisfies the loop rule.

## The Wheatstone Bridge

As an application of Kirchhoff's rules consider the Wheatstone bridge circuit. The bridge has four resistors $R_{1}$, $R_{2}$, $R_{3}$ and $R_{4}$. Across one pair of diagonally opposite points (A and C) a source is connected. This (i.e., AC) is called the battery arm. Between the other two vertices, B and D, a galvanometer G (which is a device to detect currents) is connected. This line, BD, is called the galvanometer arm.

For simplicity, we assume that the cell has no internal resistance. In general there will be currents flowing across all the resistors as well as a current $I_{g}$ through G. Of special interest, is the case of a balanced bridge where the resistors are such that $I_{g} = 0$.

### The Balance Condition

We can easily get the balance condition, such that there is no current through G. In this case, the Kirchhoff's junction rule applied to junctions D and B immediately gives us the relations $I_{1}=I_{3}$ and $I_{2}=I_{4}$. Next, we apply Kirchhoff's loop rule to closed loops ADBA and CBDC. The first loop gives $- I _ {1} R _ {1} + 0 + I _ {2} R _ {2} = 0 \qquad (I _ {\mathrm{g}} = 0)$ and the second loop gives, upon using $I_{3} = I_{1}$, $I_{4} = I_{2}$, $I _ {2} R _ {4} + 0 - I _ {1} R _ {3} = 0$.

From the first loop equation, we obtain, $\frac {I _ {1}}{I _ {2}} = \frac {R _ {2}}{R _ {1}}$ whereas from the second, we obtain, $\frac {I _ {1}}{I _ {2}} = \frac {R _ {4}}{R _ {3}}$. Hence, we obtain the condition $\frac {\mathrm{R} _ {2}}{\mathrm{R} _ {1}} = \frac {\mathrm{R} _ {4}}{\mathrm{R} _ {3}}$.

This last equation relating the four resistors is called the balance condition for the galvanometer to give zero or null deflection. The Wheatstone bridge and its balance condition provide a practical method for determination of an unknown resistance.

### Using the Balance Condition

Let us suppose we have an unknown resistance, which we insert in the fourth arm; $R_{4}$ is thus not known. Keeping known resistances $R_{1}$ and $R_{2}$ in the first and second arm of the bridge, we go on varying $R_{3}$ till the galvanometer shows a null deflection. The bridge then is balanced, and from the balance condition the value of the unknown resistance $R_{4}$ is given by, $R _ {4} = R _ {3} \frac {R _ {2}}{R _ {1}}$.

### Worked Example: Finding the Current in a Galvanometer

A galvanometer of $15\Omega$ resistance is connected across BD. Calculate the current through the galvanometer when a potential difference of 10 V is maintained across AC. The four arms of a Wheatstone bridge have the following resistances: $AB = 100 \Omega$, $BC = 10 \Omega$, $CD = 5 \Omega$, and $DA = 60 \Omega$.

Let $I_1$ be the current in arm AB and $I_2$ the current in arm AD. Then the current in BC is $I_1 - I_g$ and the current in DC is $I_2 + I_g$. Considering the mesh BADB, we have $100 I _ {1} + 15 I _ {g} - 60 I _ {2} = 0$ or $20 I _ {1} + 3 I _ {g} - 12 I _ {2} = 0$. Considering the mesh BCDB, we have $10 \left(I _ {1} - I _ {g}\right) - 15 I _ {g} - 5 \left(I _ {2} + I _ {g}\right) = 0$ $10 I _ {1} - 30 I _ {g} - 5 I _ {2} = 0$ $2 I _ {1} - 6 I _ {g} - I _ {2} = 0$. Considering the mesh through the battery, A to D to C and back through the 10 V source, $60I_2 + 5 (I_2 + I_g) = 10$ $65 I _ {2} + 5 I _ {g} = 10$ $13 I _ {2} + I _ {g} = 2$ (currents in amperes).

Multiplying the second mesh equation by 10 gives $20I_1 - 60I_g - 10I_2 = 0$. Subtracting this from the first mesh equation we have $63 I _ {g} - 2 I _ {2} = 0$ $I _ {2} = 31.5 I _ {g}$. Substituting this value of $I_{2}$ into the third equation, $13 I_2 + I_g = 2$, we get $13 \left(31.5 I _ {g}\right) + I _ {g} = 2$, so $410.5 I _ {g} = 2$ and $I _ {g} = 4.87 \times 10^{-3}\,\mathrm{A} = 4.87 \mathrm{mA}$. The current through the galvanometer is therefore about 4.9 mA.

## Key points

*   Kirchhoff's rules are used to analyze electric circuits that are too complicated for simple series and parallel formulas.
*   The junction rule states that the sum of currents entering a junction equals the sum of currents leaving it, based on the conservation of charge.
*   The loop rule states that the algebraic sum of potential changes around any closed loop is zero, based on the conservation of energy.
*   A Wheatstone bridge is a circuit used to measure an unknown resistance by balancing the potential differences across its arms.
*   The balance condition for a Wheatstone bridge is $\frac{R_2}{R_1} = \frac{R_4}{R_3}$, which results in zero current through the galvanometer.