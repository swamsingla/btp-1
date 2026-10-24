# ମୌଳିକ ଅବକଳନ ନିୟମ

କଳ୍ପନା କରନ୍ତୁ ଯେ ଆପଣ ଏକ ବଡ଼ ଜଳଭଣ୍ଡାରରେ ଜଳସ୍ତରକୁ ଟ୍ରାକ୍ କରୁଛନ୍ତି। ବିଭିନ୍ନ ସମୟରେ ଜଳର ଗଭୀରତା ଜାଣିବା ଲାଭଦାୟକ, କିନ୍ତୁ ଜଳସ୍ତର କେତେ ଶୀଘ୍ର ବଢ଼ୁଛି କିମ୍ବା କମୁଛି ତାହା ସଠିକ୍ ଭାବରେ ଜାଣିବା ଜଳoverflow କୁ ରୋକିବା ପାଇଁ ଅତ୍ୟନ୍ତ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ [S1]। ପରିବର୍ତ୍ତନର ଏହି ହାରକୁ ଗଣିତରେ ଅବକଳନ ମାପିଥାଏ। ଯଦିଓ ଆମେ first principle ବ୍ୟବହାର କରି ପରିବର୍ତ୍ତନର ହାର ପାଇପାରିବା, ଯେଉଁଥିରେ ଏକ limit ଅନ୍ତର୍ଭୁକ୍ତ, ପ୍ରତ୍ୟେକ function ପାଇଁ ଏପରି କରିବା ଧୀର ଏବଂ କଷ୍ଟଦାୟକ ଅଟେ। ମୌଳିକ ଅବକଳନ ନିୟମ ଆମକୁ ଏକ function ର derivative ଶୀଘ୍ର ଏବଂ ଦକ୍ଷତାର ସହିତ ଖୋଜିବା ପାଇଁ ସର୍ଟକଟ୍ ଦେଇଥାଏ। ଏହି ନିୟମଗୁଡ଼ିକ ଆମକୁ ଜଟିଳ function ଗୁଡ଼ିକୁ ସରଳ ଖଣ୍ଡରେ ବିଭକ୍ତ କରିବାକୁ ଏବଂ ସେମାନଙ୍କର ପରିବର୍ତ୍ତନର ହାର ସହଜରେ ଖୋଜିବାକୁ ଅନୁମତି ଦିଏ [S1]।

## ପାୱାର ରୁଲ୍ (The Power Rule)

ଅବକଳନର ସବୁଠାରୁ ମୌଳିକ ନିୟମଗୁଡ଼ିକ ମଧ୍ୟରୁ ଗୋଟିଏ ହେଉଛି power rule। ଏହା ଆମକୁ କହିଥାଏ ଯେ ଏକ function ର derivative କିପରି ଖୋଜିବେ ଯେଉଁଠାରେ variable ଏକ ପାୱାର (ଘାତ) କୁ ବୃଦ୍ଧି ପାଇଥାଏ। ଯଦି ଆପଣଙ୍କ ପାଖରେ $f(x) = x^n$ ଆକାରର ଏକ function ଅଛି, ଯେଉଁଠାରେ $n$ ଏକ ଧନାତ୍ମକ ପୂର୍ଣ୍ଣସଂଖ୍ୟା, ତେବେ derivative ହେଉଛି $nx^{n-1}$। ଏହାର ଅର୍ଥ ହେଉଛି ଆପଣ କେବଳ coefficient କୁ power ଦ୍ୱାରା ଗୁଣନ କରନ୍ତୁ ଏବଂ ତାପରେ power କୁ ଏକ କମ୍ କରନ୍ତୁ।

$f(x) = x^2$ function କୁ ବିଚାର କରନ୍ତୁ। power rule ବ୍ୟବହାର କରି, derivative ହେଉଛି $2x^{2-1}$, ଯାହା ସରଳ ହୋଇ $2x$ ହୁଏ [S1]। polynomial ପଦଗୁଡ଼ିକୁ ପରିଚାଳନା କରିବା ପାଇଁ ଏହି ନିୟମ ଅତ୍ୟନ୍ତ ଉପଯୋଗୀ।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ**
ଆସନ୍ତୁ $f(x) = 5x^3$ function ର derivative ଖୋଜିବା।
power rule ବ୍ୟବହାର କରି, ଆମେ 15 ପାଇବା ପାଇଁ coefficient 5 କୁ power 3 ଦ୍ୱାରା ଗୁଣନ କରୁ। ତାପରେ ଆମେ power କୁ ଏକ କମ୍ କରୁ, ଯାହା $x^{3-1}$ ଛାଡିଥାଏ, ଯାହା ହେଉଛି $x^2$। ତେଣୁ, $5x^3$ ର derivative ହେଉଛି $15x^2$।

## କନଷ୍ଟାଣ୍ଟ ମଲ୍ଟିପଲ୍ ରୁଲ୍ (The Constant Multiple Rule)

ଯେତେବେଳେ ଏକ function କୁ ଏକ constant ଦ୍ୱାରା ଗୁଣନ କରାଯାଏ, constant multiple rule ପ୍ରଯୁଜ୍ୟ ହୁଏ। ଏହି ନିୟମ ଦର୍ଶାଏ ଯେ ଏକ constant ସହିତ ଏକ function ର ଗୁଣଫଳର derivative କେବଳ constant ସହିତ function ର derivative ର ଗୁଣଫଳ ଅଟେ। ଯଦି ଆପଣଙ୍କ ପାଖରେ $f(x) = c \cdot g(x)$ ଅଛି, ଯେଉଁଠାରେ $c$ ଏକ constant, ତେବେ $f'(x) = c \cdot g'(x)$।

ଉଦାହରଣ ସ୍ୱରୂପ, ଯଦି $f(x) = 10x$, ଆମେ ଏହାକୁ $10 \cdot x$ ଭାବରେ ଭାବିପାରିବା। $x$ ର derivative ହେଉଛି $1$, ତେଣୁ constant multiple rule ପ୍ରୟୋଗ କରି, $10x$ ର derivative ହେଉଛି $10 \cdot 1 = 10$ [S1]। ଏହି ନିୟମ coefficient ଥିବା function ଗୁଡ଼ିକୁ ଅବକଳନ କରିବାର ପ୍ରକ୍ରିୟାକୁ ସରଳ କରିଥାଏ।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ**
ଆସନ୍ତୁ $f(x) = 8x^4$ function କୁ ଅବକଳନ କରିବା।
ଏଠାରେ, constant ହେଉଛି 8 ଏବଂ function ହେଉଛି $x^4$। power rule ବ୍ୟବହାର କରି $x^4$ ର derivative ହେଉଛି $4x^3$। constant ଦ୍ୱାରା ଗୁଣନ କରି, $8x^4$ ର derivative ହେଉଛି $8 \cdot 4x^3 = 32x^3$।

## ଯୋଗ ଏବଂ ବିୟୋଗ ନିୟମ (The Sum and Difference Rules)

ଯୋଗ ଏବଂ ବିୟୋଗ ନିୟମ ଆମକୁ ଏକାଠି ଯୋଗ କିମ୍ବା ବିୟୋଗ କରାଯାଇଥିବା function ଗୁଡ଼ିକୁ ଅବକଳନ କରିବାକୁ ଅନୁମତି ଦିଏ। sum rule ଦର୍ଶାଏ ଯେ function ଗୁଡ଼ିକର ଯୋଗଫଳର derivative ହେଉଛି ସେମାନଙ୍କର derivative ଗୁଡ଼ିକର ଯୋଗଫଳ। ସେହିପରି, difference rule ଦର୍ଶାଏ ଯେ function ଗୁଡ଼ିକର ପାର୍ଥକ୍ୟର derivative ହେଉଛି ସେମାନଙ୍କର derivative ଗୁଡ଼ିକର ପାର୍ଥକ୍ୟ।

ଯଦି $f(x) = g(x) + h(x)$, ତେବେ $f'(x) = g'(x) + h'(x)$। ଯଦି $f(x) = g(x) - h(x)$, ତେବେ $f'(x) = g'(x) - h'(x)$।

$f(x) = 2x^2 + 3x - 5$ function କୁ ବିଚାର କରନ୍ତୁ। sum ଏବଂ difference ନିୟମ ବ୍ୟବହାର କରି, ଆମେ ପ୍ରତ୍ୟେକ ପଦକୁ ପୃଥକ ଭାବରେ ଅବକଳନ କରିପାରିବା। $2x^2$ ର derivative ହେଉଛି $4x$, $3x$ ର derivative ହେଉଛି $3$, ଏବଂ constant $-5$ ର derivative ହେଉଛି $0$। ଏଗୁଡ଼ିକୁ ମିଶାଇ, $2x^2 + 3x - 5$ ର derivative ହେଉଛି $4x + 3$ [S1]।

**ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ**
ଆସନ୍ତୁ $f(x) = 3x^3 - 6x^2 + 2x$ function ର derivative ଖୋଜିବା।
sum ଏବଂ difference ନିୟମ ବ୍ୟବହାର କରି, ଆମେ ପ୍ରତ୍ୟେକ ପଦକୁ ଅବକଳନ କରୁ:
- $3x^3$ ର derivative ହେଉଛି $9x^2$।
- $-6x^2$ ର derivative ହେଉଛି $-12x$।
- $2x$ ର derivative ହେଉଛି $2$।
ଏଗୁଡ଼ିକୁ ମିଶାଇ, $3x^3 - 6x^2 + 2x$ ର derivative ହେଉଛି $9x^2 - 12x + 2$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

*   power rule ଦର୍ଶାଏ ଯେ $x^n$ ର derivative ହେଉଛି $nx^{n-1}$।
*   constant multiple rule ଦର୍ଶାଏ ଯେ $c \cdot f(x)$ ର derivative ହେଉଛି $c \cdot f'(x)$।
*   sum rule ଦର୍ଶାଏ ଯେ $f(x) + g(x)$ ର derivative ହେଉଛି $f'(x) + g'(x)$।
*   difference rule ଦର୍ଶାଏ ଯେ $f(x) - g(x)$ ର derivative ହେଉଛି $f'(x) - g'(x)$।
*   ଏକ constant function ର derivative ସର୍ବଦା ଶୂନ (zero) ହୋଇଥାଏ।