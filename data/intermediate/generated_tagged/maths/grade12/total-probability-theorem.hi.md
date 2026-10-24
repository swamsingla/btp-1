# Theorem of Total Probability

आप शायद पहले से ही जानते होंगे कि multiplication rule का उपयोग करके दो घटनाओं के एक साथ होने की प्रायिकता की गणना कैसे की जाती है। लेकिन क्या हो अगर कोई घटना कई अलग-अलग तरीकों से घटित हो सकती हो, और आप उसकी कुल प्रायिकता (total probability) ज्ञात करना चाहते हों? Theorem of Total Probability आपको ठीक ऐसा ही करने का एक व्यवस्थित तरीका देता है। यह एक शक्तिशाली उपकरण है जो आपको एक जटिल प्रायिकता को सरल, conditional probabilities के योग में तोड़ने की अनुमति देता है।

## The Rule

कल्पना करें कि आपके पास एक sample space $S$ है, जो किसी प्रयोग के सभी संभावित परिणामों का समुच्चय है। अब, मान लीजिए कि आप इस sample space को $n$ छोटी घटनाओं, $E_1, E_2, \dots, E_n$ में विभाजित करते हैं। इन छोटी घटनाओं को एक partition बनाना चाहिए। इसका मतलब है कि sample space का प्रत्येक परिणाम इनमें से ठीक एक घटना से संबंधित है, और कोई भी घटना एक-दूसरे के साथ ओवरलैप (overlap) नहीं करती है। गणितीय शब्दों में, sample space $S$ इन सभी घटनाओं का union है, और किन्हीं भी दो अलग-अलग घटनाओं का intersection खाली समुच्चय (empty set) है: $\mathrm{S} = \mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}$ और $\mathrm{E} _ {i} \cap \mathrm{E} _ {j} = \phi , i \neq j$ [S1]।

मान लीजिए कि $A$, $S$ से जुड़ी कोई अन्य घटना है। यह theorem कहता है कि $A$ की प्रायिकता, प्रत्येक partition के भीतर $A$ के होने की प्रायिकताओं का योग है, जिसे उस partition के घटित होने की प्रायिकता से गुणा (weight) किया जाता है। इसका सूत्र है:

$$
\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}
$$

इसे इस प्रकार भी लिखा जा सकता है $\mathrm{P(A)} = \mathrm {P(E_ {1}) P(A| E _ {1}) + P(E_ {2}) P(A| E_ {2}) + ...+ P(E_ {n}) P(A| E_ {n})}$ [S1]।

## How It Works

यह समझने के लिए कि यह सही क्यों है, घटना $A$ पर विचार करें। चूँकि $A$ sample space $S$ का हिस्सा है, हम $A$ को $A \cap S$ के रूप में लिख सकते हैं। चूँकि घटनाएँ $E_1, E_2, \dots, E_n$ sample space को partition करती हैं, हम $S$ के स्थान पर उनके union को रख सकते हैं:

$$
\mathrm{A} = \mathrm{A} \cap (\mathrm{E} _ {1} \cup \mathrm{E} _ {2} \cup \dots \cup \mathrm{E} _ {n}) = (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n})
$$

चूँकि घटनाएँ $E_i$ disjoint हैं, उपसमुच्चय $A \cap E_i$ और $A \cap E_j$ भी $i \neq j$ के लिए disjoint हैं। इसका मतलब है कि हम इन छोटे intersections की प्रायिकताओं को जोड़कर $A$ की कुल प्रायिकता ज्ञात कर सकते हैं:

$$
\mathrm{P(A)} = \mathrm{P} \left[ (\mathrm{A} \cap \mathrm{E} _ {1}) \cup (\mathrm{A} \cap \mathrm{E} _ {2}) \cup \dots \cup (\mathrm{A} \cap \mathrm{E} _ {n}) \right] = \sum_ {j = 1} ^ {n} \mathrm {P(A \cap E_ {j})}
$$

अंत में, प्रायिकता के multiplication rule का उपयोग करते हुए, हम जानते हैं कि $\mathrm{P} (\mathrm{A} \cap \mathrm{E} _ {i}) = \mathrm{P} (\mathrm{E} _ {i}) \mathrm{P} (\mathrm{A} | \mathrm{E} _ {i})$, बशर्ते कि $\mathrm{P} (\mathrm{E} _ {i}) \neq 0$ [S1]। इसे वापस हमारे योग में रखने पर हमें Theorem of Total Probability का अंतिम सूत्र प्राप्त होता है।

## Worked example

एक ऐसे परिदृश्य पर विचार करें जहाँ किसी व्यक्ति ने एक निर्माण का काम (construction job) लिया है। हड़ताल होने की प्रायिकता $0.65$ है। यदि कोई हड़ताल नहीं होती है, तो निर्माण का काम समय पर पूरा होने की प्रायिकता $0.80$ है। हालाँकि, यदि हड़ताल होती है, तो काम समय पर पूरा होने की प्रायिकता गिरकर $0.32$ हो जाती है [S1]।

मान लीजिए कि $A$ वह घटना है कि निर्माण का काम समय पर पूरा हो जाएगा, और $B$ वह घटना है कि हड़ताल होगी। हम $\mathrm{P(A)}$ ज्ञात करना चाहते हैं।

सबसे पहले, हमें $B$ के complement की प्रायिकता की आवश्यकता है, जो कि कोई हड़ताल न होने की प्रायिकता है:
$$
\mathrm {P(no strike) = P(B^{\prime}) = 1 - P(B) = 1-0.65 = 0.35}
$$

चूँकि $B$ और $B^{\prime}$ sample space का एक partition बनाते हैं, हम Theorem of Total Probability लागू कर सकते हैं:
$$
\begin{array}{r l} \mathrm{P(A)} & = \mathrm{P(B)} \mathrm {P(A|B) + P(B^ {\prime}) P(A| B ^ {\prime})} \\ & = 0. 6 5 \times 0. 3 2 + 0. 3 5 \times 0. 8 \\ & = 0. 2 0 8 + 0. 2 8 = 0. 4 8 8 \end{array}
$$

इस प्रकार, निर्माण का काम समय पर पूरा होने की प्रायिकता $0.488$ है [S1]।

## Key points

- Theorem of Total Probability केवल तभी लागू होता है जब घटनाएँ $E_1, E_2, \dots, E_n$ sample space का एक partition बनाती हैं, जिसका अर्थ है कि वे mutually exclusive और exhaustive हैं [S1]।
- सूत्र है $\mathrm{P(A)} = \sum_ {j = 1} ^ {n} \mathrm {P(E_ {j}) P(A| E_ {j})}$ [S1]।
- सूत्र के मान्य होने के लिए प्रत्येक घटना $E_j$ के घटित होने की प्रायिकता गैर-शून्य (non-zero) होनी चाहिए [S1]।
- इस theorem का उपयोग अक्सर Bayes' theorem को प्राप्त करने के लिए एक आधार (stepping stone) के रूप में किया जाता है, जो आपको अधिक साक्ष्य उपलब्ध होने पर किसी परिकल्पना (hypothesis) की प्रायिकता को अपडेट करने की अनुमति देता है [S1]।
- व्यावहारिक समस्याओं में, सूत्र लागू करने से पहले सही partition की पहचान करना सबसे महत्वपूर्ण कदम है।