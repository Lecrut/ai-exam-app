// NAZWY: rozwinięcie skrótu i polski odpowiednik; nowe nagłówki; co znaczą litery we wzorach
const RZ={};{
`klasyf|classification|przypisanie do klasy
detek|object detection|wykrywanie obiektów
segm|segmentation|podział obrazu na obszary
regr|regression|przewidywanie liczby
fpfn|True Positive, False Positive, False Negative, True Negative|prawdziwie dodatni, fałszywie dodatni, fałszywie ujemny, prawdziwie ujemny
prec|precision, inaczej PPV (Positive Predictive Value)|precyzja
rec|recall, inaczej sensitivity albo TPR (True Positive Rate)|czułość, pełność
f1|F1-score|średnia harmoniczna precyzji i czułości
acc|accuracy|dokładność, odsetek trafnych odpowiedzi
prauc|Precision–Recall Area Under the Curve|pole pod krzywą precyzja–czułość
prog|decision threshold|próg decyzji
iou|Intersection over Union, inaczej indeks Jaccarda|część wspólna przez sumę obszarów
dice|Dice coefficient (dla masek to samo co F1)|współczynnik Dice’a
map|mean Average Precision|średnia z AP wszystkich klas
froc|Free-response Receiver Operating Characteristic|krzywa: czułość a liczba fałszywych alarmów na obraz
mae|Mean Absolute Error|średni błąd bezwzględny
rmse|Root Mean Squared Error|pierwiastek z błędu średniokwadratowego
base|baseline|punkt odniesienia
kappa|Cohen’s kappa|kappa Cohena, zgodność oceniających
boot|bootstrap|losowanie ze zwracaniem
canny|Canny edge detector|detektor krawędzi Canny’ego
hog|Histogram of Oriented Gradients|histogram kierunków gradientu
sift|Scale-Invariant Feature Transform|cechy niezależne od skali
lbp|Local Binary Patterns|lokalne wzorce binarne
progk|color thresholding|progowanie koloru
morf|morphological operations: erosion, dilation, opening, closing|operacje morfologiczne: erozja, dylatacja, otwarcie, zamknięcie
rms|Root Mean Square|wartość skuteczna
kurt|kurtosis|kurtoza, „ostrość” rozkładu
fft|Fast Fourier Transform|szybka transformata Fouriera
spek|spectrogram, liczony przez STFT (Short-Time Fourier Transform)|spektrogram
mfcc|Mel-Frequency Cepstral Coefficients|współczynniki cepstralne w skali mel
zcr|Zero-Crossing Rate|częstość przejść przez zero
tfidf|Term Frequency – Inverse Document Frequency|częstość słowa razy odwrotna częstość w dokumentach
ngram|n-grams|ciągi n kolejnych słów
krocz|moving average, rolling mean|średnia krocząca
svm|Support Vector Machine|maszyna wektorów nośnych
log|logistic regression|regresja logistyczna
drzewo|decision tree|drzewo decyzyjne
fuzzy|fuzzy rules, fuzzy logic|reguły rozmyte, logika rozmyta
anfis|Adaptive Neuro-Fuzzy Inference System|adaptacyjny system neuronowo-rozmyty
boost|gradient boosting (XGBoost, LightGBM)|wzmacnianie gradientowe drzew
las|random forest|las losowy
bayes|naive Bayes|naiwny klasyfikator Bayesa
gmm|Gaussian Mixture Model|mieszanina rozkładów Gaussa
cnn|Convolutional Neural Network|sieć splotowa (konwolucyjna)
cnn1d|one-dimensional CNN|sieć splotowa po czasie
resnet|Residual Network|sieć ze skrótami (połączenia resztkowe)
yolo|You Only Look Once|detektor jednoetapowy
faster|Faster Region-based CNN; pierwszy etap to RPN (Region Proposal Network)|detektor dwuetapowy
nms|Non-Maximum Suppression|tłumienie niemaksymalnych ramek
unet|U-Net|sieć w kształcie litery U do segmentacji
rnn|Recurrent Neural Network|sieć rekurencyjna
lstm|Long Short-Term Memory; Gated Recurrent Unit|długa pamięć krótkotrwała; bramkowana jednostka rekurencyjna
trans|Transformer|transformer, sieć oparta na uwadze
mlp|Multi-Layer Perceptron, warstwy fully connected albo dense|perceptron wielowarstwowy, sieć w pełni połączona
bert|Bidirectional Encoder Representations from Transformers|dwukierunkowy koder tekstu
vit|Vision Transformer|transformer dla obrazów
ae|autoencoder (AE): encoder + decoder|autoenkoder: koder i dekoder
transfer|transfer learning, fine-tuning|uczenie z przeniesieniem wiedzy
aug|data augmentation|sztuczne powiększanie zbioru
rzad|class weights|wagi klas
kwant|quantization|kwantyzacja, mniej bitów na wagę
fuzja|fusion (early, late), modele multimodal|łączenie źródeł danych
brak|missingness mask|maska braków
dom|domain shift|przesunięcie domeny
dryf|data drift, concept drift|dryf danych, dryf zależności
gt|ground truth (GT), label|prawda odniesienia, etykieta
zloty|gold standard, golden set|złoty zbiór
gradcam|Gradient-weighted Class Activation Mapping|mapa aktywacji klasy ważona gradientem
zasl|occlusion sensitivity|zasłanianie fragmentów
shap|SHapley Additive exPlanations|wyjaśnienia oparte na wartościach Shapleya
kontr|counterfactual explanation|wyjaśnienie „co by było, gdyby”
kalib|calibration; miara ECE (Expected Calibration Error)|kalibracja pewności
bramki|guardrails, human-in-the-loop|bramki bezpieczeństwa, człowiek w pętli
glcm|Gray-Level Co-occurrence Matrix|macierz współwystępowania poziomów szarości
gabor|Gabor filters|filtry Gabora
harris|Harris corner detector|detektor narożników
orb|Features from Accelerated Segment Test; Binary Robust Independent Elementary Features; Oriented FAST and Rotated BRIEF|szybkie punkty i ich opis binarny
surf|Speeded-Up Robust Features|przyspieszone odporne cechy
hough|Hough transform|transformata Hougha
vj|Viola–Jones, Haar cascade|kaskada Haara
bovw|Bag of Visual Words|worek słów wizualnych
wodo|watershed|metoda działów wodnych
tlo|background subtraction (MOG2)|odejmowanie tła
lk|optical flow, Lucas–Kanade|przepływ optyczny
kalman|Kalman filter|filtr Kalmana
camshift|Continuously Adaptive Mean Shift|przesuwanie okna do największej gęstości
knn|k-Nearest Neighbors|k najbliższych sąsiadów
ridge|ridge regression, L2, weight decay|regresja grzbietowa, kara L2
sfs|Sequential Forward Selection|krokowy wybór cech
fewshot|few-shot learning, Siamese network|uczenie z kilku przykładów, sieć syjamska
bn|dropout; batch normalization (BN)|losowe wyłączanie neuronów; normalizacja wsadowa
gan|Generative Adversarial Network|generatywna sieć przeciwstawna
wyciek|data leakage|wyciek danych
norm|normalization, standardization (z-score), imputation|normalizacja, standaryzacja, uzupełnianie braków
kmeans|k-means|k-średnich
dbscan|Density-Based Spatial Clustering of Applications with Noise|grupowanie gęstościowe z szumem
sylw|silhouette score|wskaźnik sylwetkowy
spekt|spectral clustering|grupowanie spektralne
hier|hierarchical (agglomerative) clustering|grupowanie hierarchiczne
isomap|Multidimensional Scaling; Isometric Mapping|skalowanie wielowymiarowe; mapowanie izometryczne
svd|Singular Value Decomposition|rozkład według wartości osobliwych
samo|self-supervised learning|uczenie samonadzorowane
pca|Principal Component Analysis|analiza głównych składowych
umap|t-distributed Stochastic Neighbor Embedding; Uniform Manifold Approximation and Projection|mapy 2D zachowujące sąsiadów
vae|Variational Autoencoder|autoenkoder wariacyjny
ql|Q-learning; State–Action–Reward–State–Action|uczenie wartości akcji
dqn|Deep Q-Network|głęboka sieć wartości akcji
siecb|Bayesian network|sieć bayesowska
hist|histogram equalization, CLAHE|wyrównanie histogramu
otsu|Otsu thresholding, adaptive thresholding|progowanie Otsu i lokalne
filtry|Gaussian, median, bilateral filter|filtr Gaussa, medianowy, bilateralny
sobel|Sobel, Kirsch; Laplacian of Gaussian|operatory gradientu; laplasjan z Gaussa
filtfreq|frequency-domain filtering, low-pass, high-pass|filtr dolno- i górnoprzepustowy
statfak|first-order texture statistics, fractal dimension|statystyki pierwszego rzędu, wymiar fraktalny
ksztaltc|shape descriptors, connected-component labeling|cechy kształtu, numerowanie plam
region|region growing, split and merge, superpixels (SLIC)|rozrost obszaru, podział i łączenie, superpiksele
grafseg|graph cut, GrabCut|cięcie grafu
waz|active contour, snake, level set|aktywny kontur, wąż
nm|nearest mean (nearest centroid), Mahalanobis distance|najbliższa średnia, odległość Mahalanobisa
linreg|linear regression, polynomial regression|regresja liniowa i wielomianowa
przeucz|overfitting; bias–variance trade-off|przeuczenie; kompromis obciążenie–wariancja
cv|k-fold cross-validation, grid search|walidacja krzyżowa, przeszukiwanie siatki
roc|Receiver Operating Characteristic – Area Under the Curve|pole pod krzywą czułość–fałszywe alarmy
gini|entropy, Gini impurity, information gain|entropia, nieczystość Giniego, zysk informacji
akt|activation functions; Rectified Linear Unit|funkcje aktywacji; prostownik liniowy
straty|loss functions|funkcje straty
optym|gradient descent; SGD (Stochastic Gradient Descent), Adam, learning rate|spadek gradientu; krok uczenia
estop|early stopping|wczesne zatrzymanie
param|number of parameters|liczba parametrów
tconv|pooling, stride, transposed convolution|łączenie, krok filtra, splot transponowany
emb|embedding, tokenization|zanurzenie (wektor znaczenia), podział na tokeny
uwaga|attention: Query, Key, Value|uwaga: zapytanie, klucz, wartość
unetpp|U-Net++, Attention U-Net|U-Net gęstszy i z bramkami uwagi
dyf|diffusion models|modele dyfuzyjne
pozyc|positional encoding, masking|kodowanie pozycyjne, maskowanie
aerodz|convolutional, denoising, sparse autoencoder|autoenkoder konwolucyjny, odszumiający, rzadki
kl|Kullback–Leibler divergence|dywergencja Kullbacka–Leiblera
newton|Newton’s method, Hessian|metoda Newtona, macierz drugich pochodnych
bezgrad|gradient-free methods, Nelder–Mead|metody bez gradientu
lagrange|Lagrange multipliers; warunki KKT (Karush–Kuhn–Tucker)|mnożniki Lagrange’a
simpleks|linear programming (LP), simplex, Pareto front|programowanie liniowe, simpleks, front Pareto
tnorm|t-norm, s-norm (t-conorm)|rozmyte „i” oraz „lub”
tsk|Mamdani; Takagi–Sugeno–Kang|dwa typy wnioskowania rozmytego
fsvm|Fuzzy Support Vector Machine|rozmyta maszyna wektorów nośnych
ewol|Genetic Algorithm (GA)|algorytm genetyczny
pso|Particle Swarm Optimization|optymalizacja rojem cząstek
logic|logic gate network|sieć bramek logicznych
twbayes|Bayes’ theorem: prior, likelihood, posterior|a priori, wiarygodność, a posteriori
rozkl|Bernoulli, binomial, Poisson, normal (Gaussian)|zero-jedynkowy, dwumianowy, Poissona, normalny
bayinf|Bayesian inference; MCMC (Markov Chain Monte Carlo)|wnioskowanie bayesowskie
beta|Beta distribution, conjugate prior|rozkład Beta, rozkład sprzężony
bandyta|multi-armed bandit, Thompson sampling|wieloręki bandyta, próbkowanie Thompsona
asym|asymmetric cost function|asymetryczny koszt
dsep|d-separation, explaining away|d-separacja, odwołanie wyjaśnień
uzyt|expected utility, influence diagram|oczekiwana użyteczność, diagram wpływu
mdp|Markov Decision Process|proces decyzyjny Markowa
iter|policy iteration, value iteration|iteracja strategii, iteracja wartości
mctd|Monte Carlo; Temporal Difference; eligibility traces|metoda różnic czasowych; ślady
eksplor|exploration vs exploitation, ε-greedy|odkrywanie a wykorzystywanie
rainbow|Double DQN, Dueling DQN, Prioritized Experience Replay|ulepszenia DQN
pg|policy gradient, REINFORCE|gradient strategii
ac|actor–critic; Advantage Actor–Critic; Deep Deterministic Policy Gradient|aktor i krytyk
ppo|Proximal Policy Optimization; Trust Region Policy Optimization|małe, bezpieczne zmiany strategii
imit|imitation learning, behavioral cloning; DAgger (Dataset Aggregation)|uczenie przez naśladowanie
mbrl|model-based reinforcement learning|uczenie z modelem świata
marl|Multi-Agent Reinforcement Learning|uczenie wielu agentów
rlhf|Reinforcement Learning from Human Feedback; from AI Feedback|uczenie na ocenach ludzi; na ocenach modelu
agent|LLM agent, tool use|agent z narzędziami
szuk|Breadth-First Search; Depth-First Search; A* (A-star)|wszerz; w głąb; z szacunkiem do celu
minimax|minimax, alpha–beta pruning|minimaks, cięcie alfa-beta
eksp|expert system, inference engine|system ekspertowy
zloz|computational complexity, big O; NP-hard|złożoność obliczeniowa; NP-trudne
przekl|curse of dimensionality|przekleństwo wymiarowości
podob|cosine similarity, Jaccard index, MinHash|podobieństwo kosinusowe, indeks Jaccarda
indeks|k-d tree, hashing (LSH), Bloom filter|drzewo k-d, haszowanie, filtr Blooma
korel|Pearson / Spearman correlation|korelacja liniowa / rangowa
wlasne|eigenvalues, eigenvectors|wartości i wektory własne
hurt|data warehouse; OLAP (Online Analytical Processing)|hurtownia danych
splot|convolution, kernel|splot, jądro (filtr)
reprez|representation learning, end-to-end learning|uczenie reprezentacji
semb|spectral embedding, Laplacian eigenmaps|zanurzenie spektralne
token|token|kawałek słowa z numerem
temper|sampling, temperature|losowanie tokenów, temperatura
okno|context window|okno kontekstu
prompt|prompt, few-shot prompting|polecenie z przykładami
halu|hallucination|zmyślona odpowiedź
rag|Retrieval-Augmented Generation|odpowiadanie wsparte wyszukiwaniem
ft|full fine-tuning|pełne dostrajanie
lora|Low-Rank Adaptation|dostrajanie macierzami niskiego rzędu
qlora|Quantized Low-Rank Adaptation|LoRA na modelu zapisanym w 4 bitach
dest|knowledge distillation: teacher, student|destylacja wiedzy: nauczyciel i uczeń
perp|perplexity (PPL)|zaskoczenie modelu
bleu|Bilingual Evaluation Understudy; Recall-Oriented Understudy for Gisting Evaluation|miary pokrycia słów z wzorem
bscore|BERTScore|podobieństwo znaczeń słów
sedzia|LLM-as-a-judge|model jako sędzia
wiern|faithfulness, context relevance|wierność źródłu, trafność fragmentów
bench|benchmark, data contamination|gotowy test, skażenie testu
wstrz|prompt injection|wstrzyknięcie polecenia
srmed|mean, median|średnia i mediana
odch|standard deviation (SD)|odchylenie standardowe
blsr|standard error (SE)|błąd standardowy
pufn|confidence interval (CI)|przedział ufności
ptest|hypothesis test, p-value|test istotności, wartość p
blad12|type I error (α), type II error (β), power|błąd I i II rodzaju, moc testu
mcn|McNemar’s test|test McNemara
instr|annotation guidelines|instrukcja etykietowania
rozs|adjudication|rozstrzyganie sporów
aktyw|active learning|uczenie aktywne
slabe|weak labels, weak supervision|słabe etykiety
podz|train / validation / test split|zbiór uczący, walidacyjny, testowy
bce|Binary Cross-Entropy|binarna entropia krzyżowa
cce|Categorical Cross-Entropy|kategoryczna entropia krzyżowa
mseloss|Mean Squared Error, L2 loss|błąd średniokwadratowy
maeloss|Mean Absolute Error, L1 loss|średni błąd bezwzględny
huber|Huber loss, smooth L1|strata Hubera
kwantyl|quantile loss, pinball loss|strata kwantylowa
focal|focal loss|strata skupiona na trudnych przykładach
diceloss|Dice loss|strata Dice’a
giou|IoU loss; Generalized Intersection over Union|strata z pokrycia ramek
triplet|triplet loss, contrastive loss|strata trójkowa i kontrastowa`.split('\n').forEach(l=>{const [k,a,b]=l.split('|');RZ[k]=[a,b]});
const NN={fpfn:'TP, FP, FN, TN',acc:'Accuracy (dokładność)',mlp:'MLP (sieć w pełni połączona)',bce:'BCE (binarna entropia krzyżowa)',cce:'CCE (kategoryczna entropia krzyżowa)',mseloss:'MSE loss (błąd kwadratowy)',maeloss:'MAE loss (błąd bezwzględny)',huber:'Huber loss',kwantyl:'Quantile loss (strata kwantylowa)',giou:'IoU loss i GIoU loss',las:'Random forest (las losowy)',przeucz:'Overfitting (przeuczenie): obciążenie i wariancja',estop:'Early stopping (wczesne zatrzymanie)',dom:'Domain shift (przesunięcie domeny)',wyciek:'Data leakage (wyciek danych)',cv:'Cross-validation (walidacja krzyżowa) i GridSearch',rzad:'Class weights (wagi klas)',uwaga:'Attention (mechanizm uwagi)',wodo:'Watershed (metoda działów wodnych)',optym:'Gradient descent (spadek gradientu), batch i krok uczenia',log:'Logistic regression (regresja logistyczna)',drzewo:'Decision tree (drzewo decyzyjne)',bayes:'Naive Bayes (naiwny Bayes)',kontr:'Counterfactual (kontrfakt)',dest:'Distillation (destylacja wiedzy)',halu:'Hallucination (halucynacja)',aug:'Augmentation (augmentacja)',straty:'Loss functions (funkcje straty)',samo:'Self-supervised (uczenie samonadzorowane)',dyf:'Diffusion (modele dyfuzyjne)',splot:'Convolution (splot)',akt:'Activation functions (funkcje aktywacji)'};
for(const h of H){if(NN[h.k])h.n=NN[h.k];if(!RZ[h.k])throw Error('nazwa '+h.k)}
const W=(k,w)=>H.find(h=>h.k===k).w=w;
W('acc','accuracy = (TP + TN) / (TP + TN + FP + FN)');W('f1','F1 = 2 · precision · recall / (precision + recall)');W('iou','IoU = |A ∩ B| / |A ∪ B|');W('dice','Dice = 2 · |A ∩ B| / (|A| + |B|) = 2TP / (2TP + FP + FN)');
W('fpfn','trafione: TP + TN, pomyłki: FP + FN');W('mae','MAE = (1/n) · Σ |y − ŷ|');W('rmse','RMSE = √( (1/n) · Σ (y − ŷ)² )');
const F=H.find(h=>h.k==='fpfn');F.c='TP: słuszny alarm. FP: fałszywy alarm. FN: przeoczenie. TN: słuszny spokój.';
}
const LIT={};{const pn='TP: wykryty, a problem naprawdę był. FP: fałszywy alarm. FN: przeoczenie. TN: słusznie bez alarmu.',yy='y: prawda. ŷ: wynik modelu.',ab='A: maska lub ramka modelu. B: prawdziwa. ∩: część wspólna. ∪: razem.';
Object.assign(LIT,{acc:pn+' Prosto: dobre odpowiedzi przez wszystkie.',prec:pn+' Prosto: słuszne alarmy przez wszystkie alarmy.',rec:pn+' Prosto: znalezione przez wszystkie prawdziwe.',fpfn:'Drugie słowo mówi, co powiedział model. Pierwsze mówi, czy miał rację.',f1:'Średnia harmoniczna: gdy jedna z liczb jest niska, wynik też jest niski.',roc:'FP / (FP + TN) to FPR, czyli odsetek zdrowych, których niesłusznie zaalarmowano.',iou:ab,dice:ab,mae:yy+' n: liczba przykładów. Σ: suma.',rmse:yy+' n: liczba przykładów. Σ: suma.',map:'AP: Average Precision jednej klasy.',kappa:'1 to pełna zgodność, 0 to zgodność jak przy losowaniu.',
bce:'y: prawda, 0 albo 1. p: szansa podana przez model. ln: logarytm naturalny.',cce:'p: szansa, którą model dał prawdziwej klasie.',mseloss:yy,maeloss:yy,huber:'e = y − ŷ, czyli pomyłka. δ: granica między małą a dużą pomyłką.',kwantyl:yy+' q: kwantyl od 0 do 1, na przykład 0,9.',focal:'p: szansa dana prawdziwej klasie. γ: jak mocno wyciszać łatwe przykłady.',diceloss:ab,giou:'GIoU = IoU minus udział pustego miejsca w prostokącie, który obejmuje obie ramki.',triplet:'A: przykład. P: podobny. N: inny. d: odległość. m: wymagany zapas.',straty:'CE: entropia krzyżowa. p: szansa z modelu. y: prawda. ŷ: wynik modelu.',
svm:'w: wagi, które wyznaczają granicę. ‖w‖: ich długość.',log:'z: suma wag razy cechy. p: szansa klasy.',bayes:'Znak ~ czytaj: proporcjonalne do.',cnn:'K: bok filtra. +1: jedna stała na filtr.',resnet:'x: wejście bloku. F(x): poprawka, której uczą się warstwy.',rnn:'x(t): bieżący element. h(t − 1): pamięć z poprzedniego kroku. W, U, b: uczone wagi.',lstm:'c: długa pamięć. f: ile zostawić. i: ile dopisać.',trans:'Q: czego szukam. K: co mam do zaoferowania. V: treść. d: długość wektora.',uwaga:'Q: czego szukam. K: co mam do zaoferowania. V: treść. d: długość wektora.',mlp:'x: wejście. W: wagi. b: stałe. f: funkcja aktywacji.',tfidf:'ln: logarytm. Rzadkie słowo ma duży drugi czynnik.',
knn:'x i y to dwa przykłady, a i numeruje cechy.',ridge:'λ: siła kary. X: dane. y: prawda. I: macierz jednostkowa.',norm:'Po zmianie średnia to 0, a odchylenie 1.',kmeans:'μ: środek grupy. ‖x − μ‖: odległość punktu od środka.',sylw:'a: średnia odległość do swoich. b: do najbliższej obcej grupy.',svd:'U i V: kierunki. S: ich ważność.',spekt:'W: podobieństwa punktów. D: ich sumy. L: laplasjan grafu.',vae:'KL: jak bardzo kod odbiega od rozkładu normalnego.',kl:'P i Q: dwa porównywane rozkłady.',ql:'Q: ocena akcji. α: krok uczenia. r: nagroda. γ: waga przyszłości.',mdp:'V: wartość stanu. r: nagroda. γ: waga przyszłości. P: szansa przejścia.',mctd:'V: ocena stanu. V′: ocena następnego. α: krok uczenia. γ: waga przyszłości.',
sobel:'Gx: zmiana jasności w poziomie. Gy: w pionie.',harris:'M: macierz zmian jasności w oknie. det: wyznacznik. tr: ślad. k: około 0,05.',hough:'ρ: odległość prostej od rogu. θ: jej kąt.',lk:'Ix, Iy: zmiana jasności w przestrzeni. It: w czasie. u, v: szukany ruch.',kalman:'K: ile ufasz pomiarowi, a ile przewidywaniu.',ksztaltc:'Koło ma 1, kształty wydłużone mniej.',statfak:'p: udział pikseli o danej jasności.',gini:'p: udział klasy w grupie. H: entropia. G: Gini.',akt:'x: suma, która wchodzi do neuronu.',optym:'w: wagi. η: krok uczenia. ∇L: kierunek, w którym strata rośnie.',tconv:'N: rozmiar wejścia. F: filtr. P: dopełnienie (padding). S: krok (stride).',dyf:'x₀: czysty obraz. ε: szum. ᾱ: ile obrazu jeszcze zostało.',nm:'μ: średnia klasy. S: rozrzut i powiązania cech.',linreg:'X: dane. y: prawda. w: szukane wagi.',newton:'∇f: nachylenie. H: zakrzywienie, macierz drugich pochodnych.',lagrange:'f: co poprawiasz. g: warunek. λ: cena za jego złamanie.',simpleks:'x: decyzje. c: ich koszty. A i b: ograniczenia.',
tsk:'w: siła reguły. y: jej wynik.',fsvm:'s: waga przykładu. ξ: jego pomyłka. C: siła kary.',pso:'v: prędkość. pbest: najlepsze miejsce cząstki. gbest: najlepsze miejsce stada.',twbayes:'P(A|B): szansa A, gdy wiemy, że zaszło B.',siecb:'P(A|B): szansa A, gdy wiemy, że zaszło B.',beta:'a: sukcesy, b: porażki, razem z przekonaniem na start.',uzyt:'EU: oczekiwana użyteczność. P(s): szansa stanu. U: jego wartość.',pg:'π: strategia. G: suma nagród. ∇: kierunek poprawy.',ac:'Dodatnia przewaga: poszło lepiej, niż przewidywał krytyk.',ppo:'r: jak bardzo zmieniła się strategia. A: przewaga. ε: ogranicznik, zwykle 0,2.',podob:'a·b: iloczyn skalarny. ‖a‖: długość wektora.',korel:'cov: wspólna zmienność. σ: odchylenie standardowe.',wlasne:'A: przekształcenie. v: kierunek. λ: ile razy się wydłuża.',lora:'W: zamrożone wagi. A i B: dwie uczone tabelki. r: ich szerokość. α: skala.',temper:'T: temperatura. Mała: ostrożnie. Duża: różnorodnie.',odch:'x̄: średnia. n: liczba danych.',blsr:'p: wynik, na przykład recall. n: liczba przypadków.',pufn:'SE: błąd standardowy. 1,96 daje 95% ufności.',blad12:'β: szansa przeoczenia prawdziwego efektu.',mcn:'b i c: ile razy rację miał tylko jeden z modeli.',splot:'x: obraz. h: filtr.',shap:'Wartość bazowa: średni wynik modelu.'})}
