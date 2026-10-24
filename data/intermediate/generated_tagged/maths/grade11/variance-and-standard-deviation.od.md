# Variance (variance) ଏବଂ Standard Deviation (standard deviation)

ଯେତେବେଳେ ଆପଣ ଏକ ସେଟ୍ ସଂଖ୍ୟାର ମିନ୍ (mean) ହିସାବ କରନ୍ତି, ଆପଣ ଏକ କେନ୍ଦ୍ରୀୟ ମୂଲ୍ୟ ପାଆନ୍ତି। କିନ୍ତୁ ସେହି ମିନ୍ ଚାରିପାଖରେ ସଂଖ୍ୟାଗୁଡ଼ିକ କେତେ ବ୍ୟାପ୍ତ? ଗ୍ରେଡ୍ 11 ଗଣିତରେ, ଆପଣ ପୂର୍ବରୁ mean deviation (mean deviation) ବିଷୟରେ ଶିଖିଛନ୍ତି, ଯାହା ଏହି ବ୍ୟାପ୍ତତାକୁ ମାପିବା ପାଇଁ absolute values (absolute values) ବ୍ୟବହାର କରେ। ତଥାପି, variance (variance) ଏବଂ standard deviation (standard deviation) ନାମକ ଅନ୍ୟ ଏକ ଶକ୍ତିଶାଳୀ ଉପକରଣ ଅଛି। ଏହି ଧାରଣାଗୁଡ଼ିକ ମିନ୍ ଠାରୁ ବର୍ଗ ଦୂରତାର ହାରାହାରି (average) ଦେଖି ଏକ ଡାଟାସେଟରେ ଥିବା ସଠିକ୍ ବ୍ୟାପ୍ତତାକୁ ବୁଝିବାରେ ଆମକୁ ସାହାଯ୍ୟ କରେ।

## ଆମେ କାହିଁକି Deviations (deviations) କୁ ବର୍ଗ (Square) କରୁ

ମନେରଖନ୍ତୁ ଯେ ମିନ୍ ବିଷୟରେ mean deviation ହିସାବ କରିବା ସମୟରେ, mean deviation କୁ ଅର୍ଥପୂର୍ଣ୍ଣ କରିବା ପାଇଁ deviations ର absolute values ନିଆଯାଇଥିଲା, ନଚେତ୍ deviations ଗୁଡ଼ିକ ନିଜ ଭିତରେ କଟିଯାଇପାରେ [S1]। Deviations ର ଚିହ୍ନ ଯୋଗୁଁ ଉପୁଜିଥିବା ଏହି ଅସୁବିଧାକୁ ଦୂର କରିବାର ଅନ୍ୟ ଏକ ଉପାୟ ହେଉଛି ସମସ୍ତ deviations ର ବର୍ଗ (squares) ନେବା। ସ୍ପଷ୍ଟ ଭାବରେ, deviations ର ଏହି ସମସ୍ତ ବର୍ଗଗୁଡ଼ିକ ଅଣ-ଋଣାତ୍ମକ (non-negative) ଅଟେ [S1]। 

ଧରାଯାଉ $x_{1}, x_{2}, x_{3}, \ldots, x_{n}$ ହେଉଛି $n$ ପର୍ଯ୍ୟବେକ୍ଷଣ ଏବଂ $\overline{x}$ ହେଉଛି ସେମାନଙ୍କର ମିନ୍। ଯଦି ବର୍ଗ ବିଚ୍ୟୁତିର ଏହି ସମଷ୍ଟି, $\sum_{i=1}^{n}(x_i - \bar{x})^2$, ଶୂନ ହୁଏ, ତେବେ ପ୍ରତ୍ୟେକ $(x_{i} - \overline{x})$ ଶୂନ ହେବା ଆବଶ୍ୟକ। ଏହାର ଅର୍ଥ ହେଉଛି ଯେ କୌଣସି ବ୍ୟାପ୍ତତା ନାହିଁ, କାରଣ ସମସ୍ତ ପର୍ଯ୍ୟବେକ୍ଷଣ ମିନ୍ $\overline{x}$ ସହିତ ସମାନ ଅଟେ [S1]। ଯଦି ସମଷ୍ଟି ଛୋଟ ହୁଏ, ତେବେ ପର୍ଯ୍ୟବେକ୍ଷଣଗୁଡ଼ିକ ମିନ୍ ର ନିକଟତର ହୁଏ, ଯାହା କମ୍ ବ୍ୟାପ୍ତତାକୁ ସୂଚାଏ। ଏହାର ବିପରୀତରେ, ଯଦି ଏହି ସମଷ୍ଟି ବଡ଼ ହୁଏ, ତେବେ ମିନ୍ $\bar{x}$ ରୁ ପର୍ଯ୍ୟବେକ୍ଷଣଗୁଡ଼ିକର ଅଧିକ ବ୍ୟାପ୍ତତା ଥାଏ [S1]।

ତଥାପି, ମିନ୍ ରୁ deviations ର ବର୍ଗଗୁଡ଼ିକର ସମଷ୍ଟି ବ୍ୟାପ୍ତତାର ଏକ ସଠିକ୍ ମାପ ନୁହେଁ କାରଣ ଏହା ପର୍ଯ୍ୟବେକ୍ଷଣ ସଂଖ୍ୟା ଉପରେ ନିର୍ଭର କରେ [S1]। ଏହି ଅସୁବିଧାକୁ ଦୂର କରିବା ପାଇଁ, ଆମେ deviations ର ବର୍ଗଗୁଡ଼ିକର ମିନ୍ ନେଉ। ଏହି ସଂଖ୍ୟା, ଅର୍ଥାତ୍ ମିନ୍ ରୁ deviations ର ବର୍ଗଗୁଡ଼ିକର ମିନ୍, କୁ variance କୁହାଯାଏ ଏବଂ ଏହାକୁ $\sigma^2$ (ସିଗମା ବର୍ଗ ଭାବରେ ପଢ଼ାଯାଏ) ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ [S1]।

## Variance ପାଇଁ ସୂତ୍ର (The Formula for Variance)

ତେଣୁ, $n$ ପର୍ଯ୍ୟବେକ୍ଷଣ $x_1, x_2, \ldots, x_n$ ର variance ଏହି ସୂତ୍ର ଦ୍ୱାରା ଦିଆଯାଏ:
$$ \sigma^ {2} = \frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2} $$
ଏହି ସୂତ୍ର ଆମକୁ ମିନ୍ ଠାରୁ ପ୍ରତ୍ୟେକ ଡାଟା ପଏଣ୍ଟର ହାରାହାରି ବର୍ଗ ଦୂରତା କହିଥାଏ, ଯାହା ଡାଟା କେତେ ବ୍ୟାପ୍ତ ତାହା ଜାଣିବାର ଏକ ମାନକ ମାପ ପ୍ରଦାନ କରେ [S1]।

## Standard Deviation ର ଆବଶ୍ୟକତା

Variance ହିସାବ କରିବାରେ, ଆମେ ଦେଖୁ ଯେ ବ୍ୟକ୍ତିଗତ ପର୍ଯ୍ୟବେକ୍ଷଣ $x_{i}$ ର ଏକକ ଏବଂ ସେମାନଙ୍କର ମିନ୍ $\overline{x}$ ର ଏକକ variance ଠାରୁ ଭିନ୍ନ ଅଟେ, କାରଣ variance ରେ $(x_{i} - \overline{x})$ ର ବର୍ଗଗୁଡ଼ିକର ସମଷ୍ଟି ଅନ୍ତର୍ଭୁକ୍ତ ଥାଏ [S1]। ଏହି କାରଣରୁ, ପର୍ଯ୍ୟବେକ୍ଷଣଗୁଡ଼ିକର ଏକ ସେଟ୍ ର ମିନ୍ ବିଷୟରେ ବ୍ୟାପ୍ତତାର ସଠିକ୍ ମାପକୁ variance ର ଯୁକ୍ତାତ୍ମକ ବର୍ଗମୂଳ (positive square-root) ଭାବରେ ପ୍ରକାଶ କରାଯାଏ ଏବଂ ଏହାକୁ standard deviation କୁହାଯାଏ [S1]।

ତେଣୁ, standard deviation, ଯାହା ସାଧାରଣତଃ $\sigma$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ, ଏହିପରି ଦିଆଯାଏ:
$$ \sigma = \sqrt {\frac {1}{n} \sum_ {i = 1} ^ {n} (x _ {i} - \bar {x}) ^ {2}} $$
Standard deviation ଏକକଗୁଡ଼ିକୁ ଡାଟାର ମୂଳ ସ୍କେଲକୁ ଫେରାଇ ଆଣେ, ଯାହା ଏହାକୁ ବୁଝିବା ସହଜ କରେ [S1]।

## Frequency Distributions (frequency distributions) ପାଇଁ Variance ଏବଂ Standard Deviation

### Discrete Frequency Distribution (ବିଚ୍ଛିନ୍ନ ଫ୍ରିକ୍ୱେନ୍ସି ବିତରଣ)
ଏକ discrete frequency distribution ପାଇଁ, ଧରାଯାଉ ଦିଆଯାଇଥିବା ଡାଟାକୁ ଏହିପରି ଉପସ୍ଥାପନ କରାଯାଇଛି:
$$ \left| \begin{array}{c c c c c} x: & x _ {1}, & x _ {2}, & x _ {3}, \dots , x _ {n} \\ & f: & f _ {1}, & f _ {2}, & f _ {3}, \dots , f _ {n} \end{array} \right| $$
ଏହି କ୍ଷେତ୍ରରେ, standard deviation $(\sigma) = \sqrt{\frac{1}{N}\sum_{i=1}^{n}f_{i}(x_{i} - \bar{x})^{2}}$ (2), ଯେଉଁଠାରେ $N = \sum_{i=1}^{n} f_i$ [S1]।

### Continuous Frequency Distribution (ନିରନ୍ତର ଫ୍ରିକ୍ୱେନ୍ସି ବିତରଣ)
ଦିଆଯାଇଥିବା continuous frequency distribution କୁ ପ୍ରତ୍ୟେକ କ୍ଲାସ୍ କୁ ଏହାର mid-point (ମଧ୍ୟବିନ୍ଦୁ) ଦ୍ୱାରା ବଦଳାଇ ଏକ discrete frequency distribution ଭାବରେ ଉପସ୍ଥାପନ କରାଯାଇପାରିବ। ତାପରେ, ଏକ discrete frequency distribution କ୍ଷେତ୍ରରେ ଗ୍ରହଣ କରାଯାଇଥିବା କୌଶଳ ଦ୍ୱାରା standard deviation ହିସାବ କରାଯାଏ [S1]।

ଯଦି $n$ କ୍ଲାସ୍ ର ଏକ frequency distribution ଥାଏ ଯେଉଁଠାରେ ପ୍ରତ୍ୟେକ କ୍ଲାସ୍ ଏହାର mid-point $x_{i}$ ଏବଂ ଫ୍ରିକ୍ୱେନ୍ସି $f_{i}$ ଦ୍ୱାରା ବ୍ୟାଖ୍ୟା କରାଯାଇଥାଏ, ତେବେ standard deviation ଏହି ସୂତ୍ର ଦ୍ୱାରା ପ୍ରାପ୍ତ ହେବ:
$$ \sigma = \sqrt {\frac {1}{N} \sum_ {i = 1} ^ {n} f _ {i} (x _ {i} - \overline {{x}}) ^ {2}} $$
ଯେଉଁଠାରେ $\bar{x}$ ହେଉଛି ବିତରଣର ମିନ୍ ଏବଂ $N = \sum_{i=1}^{n} f_{i}$ [S1]।

### Shortcut Formula (ସର୍ଟକଟ୍ ସୂତ୍ର)
Standard deviation ପାଇଁ ଅନ୍ୟ ଏକ ସୂତ୍ର variance ସୂତ୍ରରୁ ବାହାର କରାଯାଇଛି। ଆମେ ଜାଣୁ ଯେ:
$$ \sigma^ {2} = \frac {1}{\mathrm{N}} \sum_ {i - 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\frac {\sum_ {i = 1} ^ {n} f _ {i} x _ {i}}{\mathrm{N}}\right) ^ {2} = \frac {1}{\mathrm{N} ^ {2}} \left[ \mathrm{N} \sum_ {i = 1} ^ {n} f _ {i} x _ {i} ^ {2} - \left(\sum_{i=1}^{n}f_{i}x_{i}\right) ^ {2} \right] $$
ତେଣୁ, standard deviation $(\sigma) = \frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$ [S1]।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ (Worked Example)

ଅସଂଗଠିତ ଡାଟାର variance ଏବଂ standard deviation ର ହିସାବକୁ ବୁଝାଇବା ପାଇଁ ଆସନ୍ତୁ ଏକ ଉଦାହରଣ ନେବା। ନିମ୍ନଲିଖିତ ଡାଟାର variance ବାହାର କରନ୍ତୁ:
$$ 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 $$
ଦିଆଯାଇଥିବା ଡାଟାରୁ, ଆମେ ଏକ ଟେବୁଲ୍ ତିଆରି କରିପାରିବା। 14 କୁ ଅନୁମାନିତ ମିନ୍ (assumed mean) ଭାବରେ ନେଇ step-deviation method ଦ୍ୱାରା ମିନ୍ ହିସାବ କରାଯାଏ। ପର୍ଯ୍ୟବେକ୍ଷଣ ସଂଖ୍ୟା ହେଉଛି $n = 10$।

ଟେବୁଲ୍ 13.7

| $x_{i}$ | $d_{i} = \frac{x_{i} - 14}{2}$ | ମିନ୍ ରୁ Deviations (mean$(x_{i} - \bar{x})$) | $(x_{i} - \bar{x})$ |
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

ମିନ୍ $\bar {x} = \text{assumed mean} + \frac {\sum_ {i = 1} ^ {n} d _ {i}}{n} \times h = 1 4 + \frac {5}{1 0} \times 2 = 1 5$
ଏବଂ Variance $(\sigma^2) = \frac{1}{n}\sum_{i=1}^{10}(x_i - \overline{x})^2 = \frac{1}{10}\times 330 = 33$
ତେଣୁ Standard deviation $(\sigma) = \sqrt{33} = 5.74$ [S1]।

## ମୁଖ୍ୟ ବିନ୍ଦୁ (Key points)
- Variance ହେଉଛି ମିନ୍ ରୁ deviations ର ବର୍ଗଗୁଡ଼ିକର ମିନ୍, ଯାହାକୁ $\sigma^2$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ [S1]।
- Standard deviation ହେଉଛି variance ର ଯୁକ୍ତାତ୍ମକ ବର୍ଗମୂଳ, ଯାହାକୁ $\sigma$ ଦ୍ୱାରା ସୂଚିତ କରାଯାଏ, ଏବଂ ଏହାର ଏକକ ମୂଳ ଡାଟା ସହିତ ସମାନ ଥାଏ [S1]।
- Frequency distributions ପାଇଁ, ସୂତ୍ରଗୁଡ଼ିକ $n$ ବଦଳରେ $N = \sum_{i=1}^{n} f_i$ ବ୍ୟବହାର କରେ [S1]।
- Continuous frequency distributions କୁ ପ୍ରତ୍ୟେକ କ୍ଲାସ୍ କୁ ଏହାର mid-point ସହିତ ବଦଳାଇ ପରିଚାଳନା କରାଯାଇପାରିବ [S1]।
- Standard deviation ପାଇଁ ସର୍ଟକଟ୍ ସୂତ୍ର ହେଉଛି $\frac{1}{N}\sqrt{N\sum_{i=1}^{n}f_{i}x_{i}^{2}-\left(\sum_{i=1}^{n}f_{i}x_{i}\right)^{2}}$ [S1]।