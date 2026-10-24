# Second Order Derivative

एक second order derivative यह मापता है कि किसी फलन (function) के परिवर्तन की दर (rate of change) स्वयं कैसे बदल रही है। यदि first derivative हमें किसी भी बिंदु पर वक्र (curve) का ढलान (slope) बताता है, तो second derivative हमें बताता है कि वह ढलान कैसे मुड़ (bending) या त्वरित (accelerating) हो रहा है। यह अवधारणा भौतिकी में त्वरण (acceleration) को समझने के लिए और गणित में वक्र की concavity निर्धारित करने के लिए महत्वपूर्ण है।

## Definition and Notation

यदि $y = f(x)$, तो first order derivative $\frac{dy}{dx} = f'(x)$ द्वारा दिया जाता है [S1]। यदि $f'(x)$ अवकलनीय (differentiable) है, तो हम (1) को $x$ के सापेक्ष (w.r.t.) फिर से अवकलित (differentiate) कर सकते हैं। तब, बायां पक्ष $\frac{d}{dx}\left(\frac{dy}{dx}\right)$ बन जाता है जिसे $x$ के सापेक्ष $y$ का second order derivative कहा जाता है और इसे $\frac{d^2y}{dx^2}$ द्वारा दर्शाया जाता है। $f(x)$ के second order derivative को $f''(x)$ द्वारा दर्शाया जाता है। यदि $y = f(x)$ है, तो इसे $D^2y$, $y''$ या $y_2$ द्वारा भी दर्शाया जाता है [S1]।

## Physical Interpretation

गति (motion) के संदर्भ में second order derivative की सीधी भौतिक व्याख्या है। यदि $y$ समय $x$ पर किसी कण के विस्थापन (displacement) को दर्शाता है, तो $\frac{dy}{dx}$ उस कण का वेग (velocity) है। second order derivative $\frac{d^2y}{dx^2}$ उस कण के त्वरण (acceleration) को दर्शाता है। एक धनात्मक (positive) second order derivative यह दर्शाता है कि वेग बढ़ रहा है, जबकि एक ऋणात्मक (negative) मान यह दर्शाता है कि वेग घट रहा है।

## Concavity of a Curve

ज्यामिति (geometry) के संदर्भ में, second order derivative किसी वक्र की concavity को दर्शाता है। यदि $\frac{d^2y}{dx^2} > 0$ है, तो वक्र ऊपर की ओर अवतल (concave upwards) होता है, जिसका अर्थ है कि यह कप की तरह ऊपर की ओर खुलता है। यदि $\frac{d^2y}{dx^2} < 0$ है, तो वक्र नीचे की ओर अवतल (concave downwards) होता है, जिसका अर्थ है कि यह टोपी की तरह नीचे की ओर खुलता है। second order derivative ग्राफ के आकार का विश्लेषण करने और उसके टर्निंग पॉइंट्स (turning points) की प्रकृति निर्धारित करने के लिए एक शक्तिशाली उपकरण है।

## Worked example

उदाहरण 35: $\frac{d^2y}{dx^2}$ ज्ञात करें, यदि $y = x^3 + \tan x$ [S1]।

समाधान: दिया गया है कि $y = x^{3} + \tan x$ है। तब

$$
\frac {d y}{d x} = 3 x ^ {2} + \sec^ {2} x
$$

$$
\begin{array}{r l} \frac {d ^ {2} y}{d x ^ {2}} & = \frac {d}{d x} \left(3 x ^ {2} + \sec^ {2} x\right) \\ & = 6 x + 2 \sec x. \sec x \tan x = 6 x + 2 \sec^ {2} x \tan x \end{array}
$$

## Key points

* second order derivative, first order derivative का ही derivative होता है।
* इसे $\frac{d^2y}{dx^2}$, $f''(x)$, $D^2y$, या $y''$ द्वारा दर्शाया जाता है।
* यह भौतिकी में त्वरण (acceleration) को दर्शाता है।
* यह किसी वक्र की concavity निर्धारित करता है।
* Higher order derivatives को भी इसी प्रकार परिभाषित किया जा सकता है [S1]।