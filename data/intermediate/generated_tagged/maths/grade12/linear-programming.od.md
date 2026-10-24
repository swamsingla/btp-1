# Linear Programming

Linear programming ହେଉଛି ଏକ ଶକ୍ତିଶାଳୀ ଗାଣିତିକ କୌଶଳ ଯାହା ସୀମିତ ସମ୍ବଳର ସେଟ୍ ଦିଆଯାଇ ସର୍ବୋତ୍ତମ ସମ୍ଭାବ୍ୟ ଫଳାଫଳ, ଯେପରିକି ସର୍ବାଧିକ ଲାଭ କିମ୍ବା ସର୍ବନିମ୍ନ ଖର୍ଚ୍ଚ, ଖୋଜିବା ପାଇଁ ବ୍ୟବହୃତ ହୁଏ। ଏହା ନିଷ୍ପତ୍ତି ନେଉଥିବା ବ୍ୟକ୍ତିମାନଙ୍କୁ, ଯେପରିକି କେତେ ଟେବୁଲ୍ ଏବଂ ଚେୟାର୍ ଷ୍ଟକ୍ କରିବେ ତାହା ସ୍ଥିର କରୁଥିବା ଜଣେ ଫର୍ଣ୍ଣିଚର୍ ଡିଲର୍, କଠୋର constraints ଅଧୀନରେ optimal choices ବାଛିବାରେ ସାହାଯ୍ୟ କରେ।

## The Objective Function

ଯେକୌଣସି linear programming ସମସ୍ୟାର ଲକ୍ଷ୍ୟ ହେଉଛି ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ପରିମାଣକୁ optimize କରିବା। ଏହି ପରିମାଣକୁ ଏକ objective function ବ୍ୟବହାର କରି ଗାଣିତିକ ଭାବରେ ପ୍ରକାଶ କରାଯାଏ। Objective function ହେଉଛି ଏକ linear equation ଯାହା ଆମେ ସର୍ବାଧିକ କିମ୍ବା ସର୍ବନିମ୍ନ କରିବାକୁ ଚାହୁଁଥିବା ମୂଲ୍ୟକୁ ପ୍ରତିନିଧିତ୍ୱ କରେ, ଯେପରିକି ମୋଟ ଲାଭ କିମ୍ବା ମୋଟ ଖର୍ଚ୍ଚ। ଏହା ସାଧାରଣତଃ $Z = ax + by$ ଆକାରରେ ଲେଖାଯାଏ, ଯେଉଁଠାରେ $Z$ ହେଉଛି optimize କରାଯିବାକୁ ଥିବା ପରିମାଣ, ଏବଂ $x$ ଏବଂ $y$ ହେଉଛି ନିଷ୍ପତ୍ତିଗୁଡ଼ିକୁ ପ୍ରତିନିଧିତ୍ୱ କରୁଥିବା variables। Coefficients $a$ ଏବଂ $b$ ହେଉଛି constants ଯାହା ପ୍ରତ୍ୟେକ variable ର ପ୍ରତି ୟୁନିଟ୍ ଲାଭ କିମ୍ବା ଖର୍ଚ୍ଚକୁ ପ୍ରତିନିଧିତ୍ୱ କରେ [S1]।

## Constraints ଏବଂ Feasible Region

ବାସ୍ତବ ଦୁନିଆରେ, ନିଷ୍ପତ୍ତିଗୁଡ଼ିକ କେବେବି ଶୂନ୍ୟସ୍ଥାନରେ ନିଆଯାଏ ନାହିଁ। ଆମେ ସର୍ବଦା ଟଙ୍କା, ସମୟ, କିମ୍ବା ଭୌତିକ ସ୍ଥାନ ପରି ସମ୍ବଳ ଦ୍ୱାରା ସୀମିତ। ଏହି ସୀମାଗୁଡ଼ିକୁ constraints କୁହାଯାଏ। Constraints କୁ $x$ ଏବଂ $y$ variables ସହିତ ଜଡିତ linear inequalities ର ଏକ ସିଷ୍ଟମ୍ ଭାବରେ ପ୍ରକାଶ କରାଯାଏ [S1]। ଉଦାହରଣ ସ୍ୱରୂପ, ଜଣେ ଡିଲର୍‌ଙ୍କର ଏକ ସର୍ବାଧିକ ବଜେଟ୍ ଏବଂ ସୀମିତ ଷ୍ଟୋରେଜ୍ ସ୍ଥାନ ଥାଇପାରେ, ଯାହା $x + y \leq 60$ ପରି inequalities ରେ ପରିଣତ ହୁଏ।

ଯେତେବେଳେ ଆମେ ଏକ coordinate plane ରେ ଏହି inequalities ଗୁଡ଼ିକୁ graph କରୁ, ସେଗୁଡ଼ିକ plane କୁ ଦୁଇଟି ଅଧା ଭାଗରେ ବିଭକ୍ତ କରନ୍ତି। ସମସ୍ତ constraints କୁ ଏକାସାଙ୍ଗରେ ପୂରଣ କରୁଥିବା ବିନ୍ଦୁଗୁଡ଼ିକର ସେଟ୍ ଏକ common region ଗଠନ କରେ। ଏହି region କୁ feasible region, କିମ୍ବା solution region କୁହାଯାଏ। Feasible region ସର୍ବଦା ଏକ convex region ଅଟେ [S1]। ଏହି region ର ଭିତରେ ଏବଂ ସୀମା ଉପରେ ଥିବା ପ୍ରତ୍ୟେକ ବିନ୍ଦୁ ସମସ୍ୟାର ଏକ feasible solution କୁ ପ୍ରତିନିଧିତ୍ୱ କରେ, ଅର୍ଥାତ୍ ଏହା $x$ ଏବଂ $y$ ର ଏକ ବୈଧ ମିଶ୍ରଣ ଯାହା ସମସ୍ତ ଦିଆଯାଇଥିବା constraints କୁ ପୂରଣ କରେ। ଏହି region ବାହାରେ ଥିବା ଯେକୌଣସି ବିନ୍ଦୁକୁ ଏକ infeasible solution କୁହାଯାଏ [S1]।

## The Corner Point Method

ଯେହେତୁ feasible region ରେ ଅସୀମ ସଂଖ୍ୟକ ବିନ୍ଦୁ ଥାଏ, objective function $Z = ax + by$ ର ସର୍ବାଧିକ କିମ୍ବା ସର୍ବନିମ୍ନ ମୂଲ୍ୟ ଦେଉଥିବା ସଠିକ୍ ବିନ୍ଦୁ ଖୋଜିବା କଷ୍ଟକର ମନେ ହୋଇପାରେ। ତଥାପି, ଆମେ Corner Point Method ନାମକ ଏକ ଅତ୍ୟନ୍ତ ଦକ୍ଷ ପଦ୍ଧତି ବ୍ୟବହାର କରିପାରିବା। ଏହି ପଦ୍ଧତି ଦୁଇଟି ମୌଳିକ theorems ଉପରେ ନିର୍ଭର କରେ।

ପ୍ରଥମ theorem କହୁଛି ଯେ ଯେତେବେଳେ objective function $Z = ax + by$ ର ଏକ optimal value ଥାଏ, ଏହି optimal value ନିଶ୍ଚିତ ଭାବରେ feasible region ର ଏକ corner point, କିମ୍ବା vertex ରେ ଘଟିବା ଆବଶ୍ୟକ [S1]। ଦ୍ୱିତୀୟ theorem ଯୋଗ କରେ ଯେ ଯଦି feasible region bounded ଥାଏ, ଅର୍ଥାତ୍ ଏହାକୁ ଏକ ବୃତ୍ତ ମଧ୍ୟରେ ଆବଦ୍ଧ କରାଯାଇପାରିବ, ତେବେ objective function $Z$ ର ଉଭୟ ଏକ ସର୍ବାଧିକ ଏବଂ ଏକ ସର୍ବନିମ୍ନ ମୂଲ୍ୟ ଥାଏ, ଏବଂ ଏଥିରୁ ପ୍ରତ୍ୟେକ region ର ଏକ corner point ରେ ଘଟେ [S1]।

Corner point method ରେ ଏକ ସରଳ ପ୍ରକ୍ରିୟା ଅନ୍ତର୍ଭୁକ୍ତ। ପ୍ରଥମେ, ଆପଣଙ୍କୁ linear programming ସମସ୍ୟାର feasible region ଖୋଜିବାକୁ ହେବ ଏବଂ ଏହାର corner points ଗୁଡ଼ିକୁ ଯାଞ୍ଚ କରି କିମ୍ବା ସେହି ବିନ୍ଦୁରେ ଛେଦ କରୁଥିବା ରେଖାଗୁଡ଼ିକର ଦୁଇଟି ସମୀକରଣ ସମାଧାନ କରି ନିର୍ଦ୍ଧାରଣ କରିବାକୁ ହେବ। ପରବର୍ତ୍ତୀ ସମୟରେ, ଆପଣ ପ୍ରତ୍ୟେକ corner point ରେ objective function $Z = ax + by$ କୁ evaluate କରନ୍ତି। ଧରାଯାଉ $M$ ଏବଂ $m$ ଏହି ବିନ୍ଦୁଗୁଡ଼ିକ ମଧ୍ୟରେ ମିଳିଥିବା $Z$ ର ସର୍ବବୃହତ୍ ଏବଂ ସର୍ବନିମ୍ନ ମୂଲ୍ୟକୁ ସୂଚାଉଛି। ଯଦି feasible region bounded ଥାଏ, ତେବେ $M$ ଏବଂ $m$ ଯଥାକ୍ରମେ $Z$ ର ସର୍ବାଧିକ ଏବଂ ସର୍ବନିମ୍ନ ମୂଲ୍ୟ ଅଟେ [S1]।

ଯଦି feasible region unbounded ଥାଏ, ତେବେ ପରିସ୍ଥିତି ସାମାନ୍ୟ ଭିନ୍ନ। $M$ କଣ $Z$ ର ସର୍ବାଧିକ ମୂଲ୍ୟ କି ନୁହେଁ ତାହା ଯାଞ୍ଚ କରିବାକୁ, ଆପଣଙ୍କୁ ଦେଖିବାକୁ ହେବ ଯେ $ax + by > M$ ଦ୍ୱାରା ନିର୍ଦ୍ଧାରିତ open half-plane ରେ feasible region ସହିତ କୌଣସି ସାଧାରଣ ବିନ୍ଦୁ ଅଛି କି ନାହିଁ। ଯଦି ନାହିଁ, ତେବେ $M$ ହେଉଛି $Z$ ର ସର୍ବାଧିକ ମୂଲ୍ୟ। ଯଦି ଏହାର ସାଧାରଣ ବିନ୍ଦୁଗୁଡ଼ିକ ଥାଏ, ତେବେ $Z$ ର କୌଣସି ସର୍ବାଧିକ ମୂଲ୍ୟ ନାହିଁ [S1]। Inequality $ax + by < m$ ବ୍ୟବହାର କରି ସର୍ବନିମ୍ନ ମୂଲ୍ୟ $m$ ଖୋଜିବା ପାଇଁ ସମାନ logic ପ୍ରଯୁଜ୍ୟ [S1]।

## ସମାଧାନ କରାଯାଇଥିବା ଉଦାହରଣ

ଆସନ୍ତୁ ଏକ ସମସ୍ୟାରେ corner point method ପ୍ରୟୋଗ କରିବା ଯେଉଁଠାରେ ଆମେ objective function $Z = 4x + y$ କୁ ସର୍ବାଧିକ କରିବାକୁ ଚାହୁଁଛୁ। Constraints ଗୁଡ଼ିକ ନିମ୍ନଲିଖିତ linear inequalities ର ସିଷ୍ଟମ୍ ଦ୍ୱାରା ଦିଆଯାଇଛି: $x + y \leq 50$, $3x + y \leq 90$, $x \geq 0$, ଏବଂ $y \geq 0$।

ପ୍ରଥମେ, ଆମେ feasible region ଖୋଜିବା ପାଇଁ inequalities ର ସିଷ୍ଟମ୍‌କୁ graph କରୁ। ଏହି constraints ଦ୍ୱାରା ଗଠିତ shaded region ହେଉଛି ଏକ bounded region ଯାହାର corner points $O(0, 0)$, $A(30, 0)$, $B(20, 30)$, ଏବଂ $C(0, 50)$ ରେ ଅଛି [S1]।

ପରବର୍ତ୍ତୀ ସମୟରେ, ଆମେ ଏହି ପ୍ରତ୍ୟେକ corner point ରେ objective function $Z = 4x + y$ କୁ evaluate କରୁ:
- $O(0, 0)$ ରେ, $Z = 4(0) + 0 = 0$।
- $A(30, 0)$ ରେ, $Z = 4(30) + 0 = 120$।
- $B(20, 30)$ ରେ, $Z = 4(20) + 30 = 110$।
- $C(0, 50)$ ରେ, $Z = 4(0) + 50 = 50$।

ଯେହେତୁ feasible region bounded ଅଟେ, $Z$ ର ସର୍ବବୃହତ୍ ମୂଲ୍ୟ ହେଉଛି ସର୍ବାଧିକ ମୂଲ୍ୟ। ଏଠାରେ, ସର୍ବବୃହତ୍ ମୂଲ୍ୟ ହେଉଛି $120$, ଯାହା corner point $A(30, 0)$ ରେ ଘଟେ [S1]। ତେଣୁ, $Z$ ର ସର୍ବାଧିକ ମୂଲ୍ୟ ହେଉଛି $120$।

## ମୁଖ୍ୟ ବିନ୍ଦୁ

- Objective function $Z = ax + by$ ହେଉଛି linear equation ଯାହା ସର୍ବାଧିକ କିମ୍ବା ସର୍ବନିମ୍ନ କରାଯିବାକୁ ଥିବା ପରିମାଣକୁ ପ୍ରତିନିଧିତ୍ୱ କରେ।
- Constraints ହେଉଛି linear inequalities ଯାହା $x$ ଏବଂ $y$ variables ର ମୂଲ୍ୟକୁ ସୀମିତ କରେ।
- Feasible region ହେଉଛି ସମସ୍ତ constraints ଦ୍ୱାରା ନିର୍ଦ୍ଧାରିତ common region, ଯେଉଁଥିରେ non-negative constraints $x, y \geq 0$ ଅନ୍ତର୍ଭୁକ୍ତ।
- Corner point method କହୁଛି ଯେ ଏକ bounded feasible region ପାଇଁ, objective function ର optimal value region ର ଏକ vertex ରେ ଘଟେ।
- ଏକ unbounded feasible region ପାଇଁ, ଏକ optimal value ନଥାଇପାରେ, କିନ୍ତୁ ଯଦି ଥାଏ, ତେବେ ଏହା ନିଶ୍ଚିତ ଭାବରେ ଏକ corner point ରେ ଘଟିବା ଆବଶ୍ୟକ।
- ଯଦି ଦୁଇଟି corner point ସମାନ ସର୍ବାଧିକ କିମ୍ବା ସର୍ବନିମ୍ନ ମୂଲ୍ୟ ଉତ୍ପାଦନ କରନ୍ତି, ତେବେ ସେମାନଙ୍କୁ ଯୋଡୁଥିବା line segment ଉପରେ ଥିବା ପ୍ରତ୍ୟେକ ବିନ୍ଦୁ ମଧ୍ୟ ସମାନ optimal value ଦେଇଥାଏ।