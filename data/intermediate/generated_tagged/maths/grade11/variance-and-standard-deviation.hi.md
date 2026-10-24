# Variance and Standard Deviation

जब आप संख्याओं के एक सेट का माध्य (mean) निकालते हैं, तो आपको एक केंद्रीय मान मिलता है। लेकिन उस माध्य के आसपास संख्याएँ कितनी फैली हुई हैं? कक्षा 11 के गणित में, आप पहले ही mean deviation के बारे में सीख चुके हैं, जो इस फैलाव को मापने के लिए निरपेक्ष मानों (absolute values) का उपयोग करता है। हालाँकि, एक और शक्तिशाली उपकरण है जिसे variance और standard deviation कहते हैं। ये अवधारणाएँ हमें माध्य से वर्ग दूरी (squared distances) के औसत को देखकर डेटासेट में फैलाव की सटीक डिग्री को समझने में मदद करती हैं।

## Why We Square the Deviations

याद करें कि माध्य के बारे में mean deviation की गणना करते समय, mean deviation को अर्थ देने के लिए विचलनों (deviations) के निरपेक्ष मान लिए गए थे, अन्यथा विचलन आपस में रद्द हो सकते हैं [S1]। विचलनों के चिह्नों के कारण उत्पन्न हुई इस कठिनाई को दूर करने का एक और तरीका सभी विचलनों के वर्ग (squares) लेना है। जाहिर है, विचलनों के ये सभी वर्ग गैर-ऋणात्मक (non-negative) होते हैं [S1]। 

मान लीजिए $x_{1}, x_{2}, x_{3}, \ldots, x_{n}$ $n$ अवलोकन हैं और $\overline{x}$ उनका माध्य है। यदि विचलनों के वर्गों का यह योग, $\sum_{i=1}^{n}(x_i - \bar{x})^2$, शून्य है, तो प्रत्येक $(x_{i} - \overline{x})$ को शून्य होना चाहिए। इसका अर्थ है कि बिल्कुल भी फैलाव नहीं है, क्योंकि सभी अवलोकन माध्य $\overline{x}$ के बराबर हैं [S1]। यदि योग छोटा है, तो अवलोकन माध्य के करीब हैं, जो फैलाव की कम डिग्री का संकेत देता है। इसके विपरीत, यदि यह योग बड़ा है, तो माध्य $\bar{x}$ से अवलोकनों का फैलाव अधिक है [S1]।

हालाँकि, माध्य से विचलनों के वर्गों का योग फैलाव का उचित माप नहीं है क्योंकि यह अवलोकनों की संख्या पर निर्भर करता है [S1]। इस कठिनाई को दूर करने के लिए, हम विचलनों के वर्गों का माध्य लेते हैं। यह संख्या, यानी माध्य से विचलनों के वर्गों का माध्य, variance कहलाती है और इसे $\sigma^2$ (सिग्मा स्क्वायर पढ़ा जाता है) द्वारा दर्शाया जाता है [S1]।

## The Formula for Variance

इस प्रकार, $n$ अवलोकनों $x_1, x_2, \ldots, x_n$ का variance इस सूत्र द्वारा दिया जाता है:
$$ \sigma^ {2} = \frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2} $$
यह सूत्र हमें माध्य से प्रत्येक डेटा बिंदु की औसत वर्ग दूरी बताता है, जिससे हमें यह मापने का एक मानकीकृत तरीका मिलता है कि डेटा कितना फैला हुआ है [S1]।

## The Need for Standard Deviation

variance की गणना में, हम पाते हैं कि व्यक्तिगत अवलोकनों $x_{i}$ की इकाइयाँ और उनके माध्य $\overline{x}$ की इकाई variance से अलग होती है, क्योंकि variance में $(x_{i} - \overline{x})$ के वर्गों का योग शामिल होता है [S1]। इस कारण से, अवलोकनों के एक सेट के माध्य के बारे में फैलाव का उचित माप variance के धनात्मक वर्गमूल (positive square-root) के रूप में व्यक्त किया जाता है और इसे standard deviation कहा जाता है [S1]।

इसलिए, standard deviation, जिसे आमतौर पर $\sigma$ द्वारा दर्शाया जाता है, इस प्रकार दिया जाता है:
$$ \sigma = \sqrt {\frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2}} $$
standard deviation इकाइयों को वापस डेटा के मूल पैमाने पर ले आता है, जिससे इसे समझना आसान हो जाता है [S1]।

## Variance and Standard Deviation for Frequency Distributions

### Discrete Frequency Distribution
एक discrete frequency distribution के लिए, मान लें कि दिए गए डेटा को इस प्रकार दर्शाया गया है:
$$ \left| \begin{array}{c c c c c} x: & x _ {1}, & x _ {2}, & x _ {3}, \dots , x _ {n} \\ & f: & f _ {1}, & f _ {2}, & f _ {3}, \dots , f _ {n} \end{array} \right| $$
इस मामले में, standard deviation $(\sigma) = \sqrt{\frac{1}{N}\sum_{i=1}^{n}f_{i}(x_{i} - \bar{x})^{2}}$ (2), जहाँ $N = \sum_{i=1}^{n} f_i$ [S1]।

### Continuous Frequency Distribution
दिए गए continuous frequency distribution को प्रत्येक वर्ग को उसके mid-point से बदलकर एक discrete frequency distribution के रूप में दर्शाया जा सकता है। फिर, standard deviation की गणना उस तकनीक द्वारा की जाती है जिसे discrete frequency distribution के मामले में अपनाया जाता है [S1]।

यदि $n$ वर्गों का एक frequency distribution है, जहाँ प्रत्येक वर्ग को उसके mid-point $x_{i}$ और frequency $f_{i}$ द्वारा परिभाषित किया गया है, तो standard deviation इस सूत्र द्वारा प्राप्त किया जाएगा:
$$ \sigma = \sqrt {\frac {1}{N} \sum_ {i = 1} ^ {n} f _ {i} (x _ {i} - \overline {{x}}) ^ {2}} $$
जहाँ $\bar{x}$ distribution का माध्य है और $N = \sum_{i=1}^{n} f_{i}$ [S1]।

### Shortcut Formula
standard deviation का एक और सूत्र variance सूत्र से प्राप्त किया जाता है। हम जानते हैं कि:
$$ \sigma^ {2} = \frac {1}{\mathrm{N}} \sum_ {i - 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\frac {\sum_ {i = 1} ^ {n} f _ {i} x _ {i}}{\mathrm{N}}\right) ^ {2} = \frac {1}{\mathrm{N} ^ {2}} \left[ \mathrm{N} \sum_ {i = 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\sum_{i=1}^{n}f_{i}x_{i}\right) ^ {2} \right] $$
इस प्रकार, standard deviation $(\sigma) = \frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$ [S1]।

## Worked Example

आइए ungrouped data के variance और standard deviation की गणना को स्पष्ट करने के लिए एक उदाहरण लेते हैं। निम्नलिखित डेटा का variance ज्ञात करें:
$$ 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 $$
दिए गए डेटा से, हम एक तालिका बना सकते हैं। माध्य की गणना step-deviation method द्वारा की जाती है, जिसमें 14 को assumed mean के रूप में लिया जाता है। अवलोकनों की संख्या $n = 10$ है।

Table 13.7

| $x_{i}$ | $d_{i} = \frac{x_{i} - 14}{2}$ | Deviations from mean$(x_{i} - \bar{x})$ | $(x_{i} - \bar{x})$ |
| --- | --- | --- | --- |
| 6 | -4 | -9 | 81 |
| 8 | -3 | -7 | 49 |
| 10 | -2 | -5 | 25 |
| 12 | -1 | -3 | 9 |
| 14 | 0 | -1 | 1 |
| 16 | 1 | 1 | 1 |
| 18 | 2 | 3 | 9 |
| 20 | 3 | 5 | 25 |
| 22 | 4 | 7 | 49 |
| 24 | 5 | 9 | 81 |
|  | 5 |  | 330 |

Mean $\bar {x} = \text{assumed mean} + \frac {\sum_ {i = 1} ^ {n} d _ {i}}{n} \times h = 1 4 + \frac {5}{1 0} \times 2 = 1 5$
और Variance $(\sigma^2) = \frac{1}{n}\sum_{i=1}^{10}(x_i - \overline{x})^2 = \frac{1}{10}\times 330 = 33$
इस प्रकार Standard deviation $(\sigma) = \sqrt{33} = 5.74$ [S1]।

## Key points
- Variance माध्य से विचलनों के वर्गों का माध्य है, जिसे $\sigma^2$ द्वारा दर्शाया जाता है [S1]।
- Standard deviation variance का धनात्मक वर्गमूल है, जिसे $\sigma$ द्वारा दर्शाया जाता है, और इसकी इकाइयाँ मूल डेटा के समान होती हैं [S1]।
- frequency distributions के लिए, सूत्र $n$ के बजाय $N = \sum_{i=1}^{n} f_i$ का उपयोग करते हैं [S1]।
- continuous frequency distributions को प्रत्येक वर्ग को उसके mid-point से बदलकर संभाला जा सकता है [S1]।
- standard deviation का shortcut formula $\frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$ है [S1]।