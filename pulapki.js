// PODCHWYTLIWE złe odpowiedzi. PH: „co to jest”, PD: „co na to pomoże”, PC: haczyki komisji. Zapis: tekst#dlaczego źle
const PH={},PD={},PC={};{
const roz=s=>s.split('|').map(x=>{const [a,b]=x.split('#');return [a,b]});
`klasyf|Model grupuje podobne przykłady bez podanych nazw.#To grupowanie. W klasyfikacji nazwy klas są znane z góry.|Model wskazuje, w którym miejscu zdjęcia jest obiekt.#To detekcja. Klasyfikacja daje jedną etykietę dla całości.
detek|Model podaje jedną etykietę dla całego zdjęcia.#To klasyfikacja.|Model zaznacza dokładny obrys każdego obiektu piksel po pikselu.#To segmentacja. Detekcja daje tylko prostokąt.
segm|Model obejmuje każdy obiekt prostokątem.#To detekcja.|Model dzieli zdjęcia na grupy podobnych.#To grupowanie zdjęć, a nie pikseli.
regr|Model przewiduje szansę, że mail jest spamem.#To klasyfikacja, nawet gdy w nazwie jest „regresja logistyczna”.|Model wybiera numer kategorii od 1 do 10.#Numer kategorii to nazwa, a nie ilość. To klasyfikacja.
fpfn|TP: słuszny alarm. FP: przeoczenie. FN: fałszywy alarm. TN: słuszny spokój.#Zamienione FP i FN. Positive znaczy, że model podniósł alarm.|TP: słuszny alarm. FP: fałszywy alarm. FN: słuszny spokój. TN: przeoczenie.#Zamienione FN i TN. False zawsze znaczy pomyłkę.
prec|Jaką część prawdziwych problemów model znalazł.#To recall.|Jaka część zdrowych została uznana za zdrowych.#To specyficzność.
rec|Jaka część alarmów była prawdziwa.#To precision.|Jaka część wszystkich odpowiedzi była dobra.#To accuracy.
f1|Zwykła średnia z precision i recall.#Zwykła średnia dałaby 0,5 dla 1 i 0. F1 to średnia harmoniczna i daje wtedy 0.|Jedna liczba łącząca recall i specyficzność.#To balanced accuracy. F1 w ogóle nie patrzy na TN.
acc|Jaka część alarmów modelu była prawdziwa.#To precision, choć po polsku brzmi podobnie: dokładność i precyzja.|Jaką część prawdziwych problemów model wykrył.#To recall.
prauc|Pole pod krzywą recall i odsetka fałszywych alarmów.#To ROC-AUC.|Średnia z precision i recall przy progu 0,5.#PR-AUC patrzy na wszystkie progi, a nie na jeden.
prog|Najmniejszy wynik, przy którym model nadaje się do wdrożenia.#To kryterium odbioru, a nie próg decyzji.|Granica błędu, przy której kończysz trening.#To warunek zatrzymania. Próg ustawiasz po treningu.
iou|Część wspólna podzielona przez pole ramki modelu.#To precision na pikselach. IoU dzieli przez cały obszar zajęty przez obie.|Odległość między środkami dwóch ramek.#IoU mierzy pokrycie, a nie odległość.
dice|Część wspólna podzielona przez sumę obu obszarów liczoną raz.#To IoU. Dice liczy część wspólną podwójnie.|Odsetek dobrze oznaczonych pikseli całego obrazu.#To accuracy pikseli, która rośnie od samego tła.
map|Średnie precision przy jednym, najlepszym progu.#AP bierze pod uwagę wszystkie progi, a mAP uśrednia je po klasach.|Średnie pokrycie ramek z prawdziwymi.#To średnie IoU. W mAP IoU decyduje tylko, czy ramka jest trafiona.
froc|Wykres czułości wobec odsetka zdrowych z fałszywym alarmem.#To zwykłe ROC. FROC liczy alarmy na jeden obraz.|Wykres precision wobec recall dla kolejnych progów.#To krzywa PR.
mae|Średnia z pomyłek, w której plusy i minusy się znoszą.#To obciążenie prognozy (bias). MAE bierze wartości bezwzględne.|Średnia z pomyłek podniesionych do kwadratu.#To MSE.
rmse|Średnia pomyłka, w której każda waży tyle samo.#To MAE.|Średni błąd podany w procentach prawdziwej wartości.#To MAPE.
base|Pierwsza wersja Twojej sieci, zanim ją dostroisz.#Punkt odniesienia ma być prosty i niezależny od Twojej sieci.|Najlepszy znany wynik z literatury.#To stan wiedzy (state of the art).
kappa|Odsetek przypadków, w których dwie osoby dały to samo.#To zwykła zgodność. Kappa odejmuje zgodność przypadkową.|Zgodność modelu z prawdą po odjęciu łatwych przypadków.#Kappa porównuje dwóch oceniających i odejmuje przypadek, a nie łatwe przykłady.
boot|Podział danych na k części, z których każda raz jest testem.#To walidacja krzyżowa.|Losowanie testu bez zwracania i liczenie średniej.#Bez zwracania zawsze dostałbyś ten sam zbiór.
canny|Wykrywa narożniki, czyli punkty zmieniające się w każdą stronę.#To detektor Harrisa.|Znajduje proste linie i okręgi.#To transformata Hougha. Canny daje tylko piksele krawędzi.
hog|Opis kolorów w kolejnych kawałkach obrazu.#To histogram koloru. HOG patrzy na kierunki krawędzi.|Opis pojedynczych punktów, odporny na zmianę skali.#To SIFT. HOG opisuje całe okno i zależy od skali.
sift|Opisuje sylwetkę całego obiektu przez kierunki krawędzi.#To HOG.|Zapisuje otoczenie punktu jako zera i jedynki.#To BRIEF i ORB. SIFT daje 128 liczb.
lbp|Opis faktury przez liczenie, jakie jasności sąsiadują.#To GLCM.|Opis faktury przez średnią i rozrzut jasności.#To statystyki histogramu. Nie wiedzą, co obok czego leży.
progk|Zmienia każdy kolor na odcień szarości.#To konwersja. Progowanie zostawia albo odrzuca piksel.|Grupuje piksele o podobnym kolorze w k grup.#To k-means na kolorach. Tu zakres podajesz sam.
morf|Wygładzanie zdjęcia przez uśrednianie sąsiadów.#To filtr uśredniający. Morfologia działa na kształcie maski.|Dzielenie sklejonych obiektów przez zalewanie wodą.#To watershed.
rms|Największa wartość sygnału w oknie czasu.#To wartość szczytowa.|Ile razy sygnał przeszedł przez zero.#To ZCR.
kurt|Mówi, czy rozkład jest przechylony w jedną stronę.#To skośność.|Mówi, jak głośny jest sygnał.#To RMS.
fft|Pokazuje, jak tony zmieniają się w czasie.#To spektrogram. Samo FFT gubi czas.|Usuwa z sygnału niechciane częstotliwości.#To filtrowanie. FFT tylko je pokazuje.
spek|Wykres głośności w kolejnych chwilach.#To przebieg sygnału. Spektrogram pokazuje jeszcze częstotliwość.|Lista częstotliwości całego nagrania i ich siła.#To widmo z FFT, bez osi czasu.
mfcc|Obraz dźwięku z czasem i częstotliwością.#To spektrogram. MFCC to jego bardzo ściśnięty opis.|Kilka liczb mówiących, jaki jest ton podstawowy.#To wysokość dźwięku. MFCC opisuje barwę.
zcr|Najsilniejsza częstotliwość w sygnale.#Tę znajdziesz przez FFT. ZCR tylko liczy zmiany znaku.|Średnia siła sygnału w oknie.#To RMS.
tfidf|Waga słowa: duża, gdy słowo jest częste we wszystkich tekstach.#Odwrotnie. Słowo częste wszędzie, jak „jest”, dostaje małą wagę.|Wektor, w którym słowa o podobnym sensie leżą blisko.#To embedding. TF-IDF nie wie, że „auto” to „samochód”.
ngram|Kawałki słów, na które model dzieli tekst.#To tokeny.|Najczęstsze słowa w tekście liczone osobno.#To worek słów. N-gram liczy sąsiednie słowa razem.
krocz|Średnia ze wszystkich dotychczasowych wartości.#Krocząca bierze tylko ostatnie okno.|Środkowa wartość z kilku ostatnich.#To mediana krocząca. Lepiej znosi pojedyncze skoki.
svm|Szuka granicy, która przechodzi przez środek danych.#SVM szuka największego zapasu po obu stronach granicy.|Porównuje nowy przykład z najbliższymi i bierze większość.#To kNN.
log|Ważona suma cech, której wynikiem jest dowolna liczba.#To regresja liniowa. Logistyczna dodaje sigmoid.|Prosta poprowadzona tak, by zapas do klas był największy.#To SVM.
drzewo|Wiele zestawów pytań, które głosują nad decyzją.#To las losowy.|Lista reguł, które każdy spełnia w pewnym stopniu.#To reguły rozmyte. W drzewie warunek jest spełniony albo nie.
fuzzy|Reguły „jeżeli, to” z podaną szansą, że są prawdziwe.#Stopień przynależności to nie szansa. „Trochę gorąco” nie znaczy „może gorąco”.|Reguły, które komputer sam wyciąga z danych.#Rozmyte znaczy stopniowe. Reguły może napisać człowiek.
anfis|Sieć neuronowa, której wynik wyjaśnia się regułami po treningu.#W ANFIS reguły są budową sieci, a nie opisem dorobionym później.|Reguły rozmyte dobierane przez algorytm genetyczny.#ANFIS uczy się gradientem i metodą najmniejszych kwadratów.
boost|Wiele drzew uczonych niezależnie, które głosują.#To las losowy.|Jedno głębokie drzewo przycinane po każdym błędzie.#Boosting dodaje kolejne małe drzewa, a nie poprawia jednego.
las|Wiele drzew uczonych po kolei, każde naprawia poprzednie.#To boosting.|Wiele jednakowych drzew uczonych na tych samych danych.#Jednakowe drzewa głosowałyby tak samo. Różni je losowanie próbek i cech.
bayes|Liczy szansę klasy, biorąc pod uwagę zależności między cechami.#Naiwny, bo właśnie zakłada, że cechy są niezależne.|Rysuje graf przyczyn i skutków z szansami.#To sieć bayesowska.
gmm|Dzieli punkty na grupy, a każdy należy tylko do jednej.#To k-means. W GMM punkt należy do kilku grup po trochu.|Łączy gęsto leżące punkty, a samotne uznaje za szum.#To DBSCAN.
cnn|Sieć, w której każdy neuron widzi wszystkie piksele.#To MLP. W CNN filtr widzi mały kawałek.|Sieć, która czyta obraz piksel po pikselu i pamięta poprzednie.#To opis sieci rekurencyjnej.
cnn1d|CNN dla obrazów czarno-białych, bo mają jeden kanał.#Liczba kanałów to co innego. 1D znaczy, że filtr jedzie w jednym kierunku.|Sieć z pamięcią, która czyta sygnał krok po kroku.#To RNN albo LSTM.
resnet|Sieci, które znajdują obiekty i rysują ramki.#To detektory, choć często mają ResNet w środku.|Sieci, w których każda warstwa łączy się tylko z następną.#Odwrotnie. ResNet ma skróty omijające warstwy.
yolo|Detektor, który najpierw szuka podejrzanych miejsc, a potem je ocenia.#To Faster R-CNN, dwa etapy.|Sieć, która w jednym przejściu podaje klasę każdego piksela.#To segmentacja.
faster|Szybsza wersja YOLO, która działa w jednym przejściu.#Nazwa myli. Szybszy jest od Fast R-CNN, a nie od YOLO.|Detektor, który przesuwa okno po całym obrazie i używa HOG.#To klasyczny detektor. Tutaj miejsca wskazuje sieć RPN.
nms|Usuwanie ramek, które mają za małą pewność.#To zwykły próg. NMS usuwa powtórki tego samego obiektu.|Łączenie kilku ramek w jedną uśrednioną.#NMS zostawia najpewniejszą ramkę, a resztę kasuje.
unet|Sieć, która zmniejsza obraz i podaje jedną klasę.#To zwykła CNN. U-Net wraca do pełnego rozmiaru.|Sieć, która ściska obraz i odtwarza dokładnie to samo.#To autoenkoder. U-Net daje maskę i ma skróty.
rnn|Sieć, która widzi cały ciąg naraz i porównuje elementy.#To transformer.|Sieć, która przesuwa mały filtr wzdłuż ciągu.#To CNN 1D.
lstm|Sieci, które patrzą na wszystkie słowa naraz i ważą je.#To mechanizm uwagi. LSTM czyta po kolei.|Sieci rekurencyjne, które pamiętają tylko ostatni krok.#Odwrotnie. Powstały po to, żeby pamiętać dłużej.
trans|Sieć, która czyta ciąg po kolei i niesie pamięć.#To RNN i LSTM.|Sieć nauczona na innych danych i dostrojona na Twoich.#To transfer learning. Podobne słowo, inna rzecz.
mlp|Każdy neuron widzi tylko mały kawałek wejścia.#To warstwa splotowa.|Każdy neuron pamięta swój poprzedni wynik.#To sieć rekurencyjna.
bert|Transformer, który pisze tekst słowo po słowie.#To rodzina GPT. BERT czyta w obie strony i służy do rozumienia.|Słownik, w którym każde słowo ma jeden stały wektor.#To word2vec. W BERT wektor zależy od zdania.
vit|CNN z dodaną mapą uwagi na końcu.#ViT nie potrzebuje splotów, to czysty transformer.|Transformer, który czyta zdjęcie piksel po pikselu.#Pikseli jest za dużo. ViT dzieli obraz na łaty.
ae|Sieć, która ściska dane i podaje ich klasę.#Autoenkoder nie zna klas, odtwarza wejście.|Sieć, która tworzy nowe obrazy z losowych liczb.#To generator w GAN albo VAE. Zwykły autoenkoder się do tego nie nadaje.
transfer|Przenosisz gotowy model na inne urządzenie bez uczenia.#To wdrożenie.|Uczysz dużą sieć od zera na kilku zadaniach naraz.#To uczenie wielozadaniowe. Tu zaczynasz od gotowej sieci.
aug|Zbieranie dodatkowych prawdziwych przykładów.#Augmentacja przerabia te, które już masz.|Tworzenie zmienionych kopii danych testowych i treningowych.#Tylko treningowych. Test ma pozostać prawdziwy.
rzad|Rzadka klasa jest powielana, aż będzie jej tyle samo.#To oversampling. Wagi nie zmieniają liczby przykładów.|Próg dla rzadkiej klasy jest niższy.#To zmiana progu po treningu.
kwant|Usunięcie wag, które prawie nic nie robią.#To przycinanie (pruning).|Nauczenie mniejszego modelu przez większy.#To destylacja.
fuzja|Uśrednienie kilku modeli uczonych na tych samych danych.#To ensemble. Fuzja łączy różne źródła.|Połączenie kilku zbiorów danych w jeden większy.#To łączenie zbiorów, a nie informacji o jednym przypadku.
brak|Wstawienie średniej w miejsce brakujących danych.#To imputacja. Maska mówi, gdzie czegoś brakowało.|Usunięcie wierszy z brakującymi danymi.#Tracisz dane, a często także ważną informację.
dom|Model pogarsza się, bo za długo był uczony.#To przeuczenie.|Dane powoli zmieniają się w czasie w tym samym miejscu.#To dryf. Domena zmienia się od razu, na przykład w nowym szpitalu.
dryf|Dryf to różnica między treningiem a walidacją.#To oznaka przeuczenia.|Dryf to nagła zmiana danych po przejściu do nowego miejsca.#To przesunięcie domeny. Dryf narasta z czasem.
gt|Odpowiedź, którą model podaje z największą pewnością.#To predykcja, a nie prawda.|Odpowiedź, która zawsze jest prawdziwa.#Uznajemy ją za prawdziwą, ale ludzie też się mylą.
zloty|Największy zbiór, na którym uczysz model.#Złoty zbiór jest mały i służy do sprawdzania.|Przykłady, na których model jest najbardziej pewny.#O złotym zbiorze decydują eksperci, a nie model.
gradcam|Mapa pokazująca, dlaczego sieć podjęła decyzję.#Pokazuje tylko gdzie, a nie dlaczego.|Mapa zrobiona przez zasłanianie kolejnych kawałków.#To occlusion. Grad-CAM używa gradientów.
zasl|Uczysz sieć na zdjęciach z wyciętymi kawałkami.#To augmentacja (cutout). Tu sieć jest już nauczona.|Liczysz gradient wyniku względem ostatniej mapy cech.#To Grad-CAM.
shap|Pokazuje, co zmienić, żeby decyzja była inna.#To kontrfakt.|Mówi, która cecha jest prawdziwą przyczyną wyniku.#SHAP opisuje model, a nie przyczyny w świecie.
kontr|Lista cech, które najmocniej wpłynęły na decyzję.#To SHAP.|Decyzja drugiego modelu dla tego samego przypadku.#Kontrfakt zmienia dane, a nie model.
kalib|Dobranie progu, przy którym jest najmniej pomyłek.#To ustawianie progu. Kalibracja zmienia znaczenie procentów.|Zwiększenie pewności modelu w trudnych przypadkach.#Zwykle robi odwrotnie, bo sieci są zbyt pewne siebie.
bramki|Bramki w LSTM, które decydują, co zapamiętać.#Zbieżność słów. Tu chodzi o warunki działania systemu.|Jeden próg pewności, po którym system działa sam.#Sama pewność nie wystarczy. Liczy się też ryzyko i odwracalność.
glcm|Tabela, która liczy, ile pikseli ma każdą jasność.#To histogram. GLCM liczy pary sąsiadów.|Kod z ośmiu porównań piksela z sąsiadami.#To LBP.
gabor|Filtr, który reaguje na każdą krawędź tak samo.#Gabor wybiera jeden kierunek i jedną grubość.|Filtr, który tylko rozmywa obraz.#To filtr Gaussa. Gabor ma w sobie jeszcze falę.
harris|Szuka krawędzi: miejsc, gdzie jasność zmienia się w jedną stronę.#Na krawędzi okno można przesuwać wzdłuż bez zmian. Harris szuka narożników.|Szuka punktów, które przetrwają zmianę skali.#To SIFT. Harris gubi się przy zmianie skali.
orb|FAST opisuje punkty, BRIEF je znajduje, ORB łączy oba.#Zamienione role: FAST znajduje, BRIEF opisuje.|Wolniejsza, dokładniejsza wersja SIFT.#ORB jest dużo szybszy, bo używa zer i jedynek.
surf|Dokładniejsza i wolniejsza wersja SIFT.#Odwrotnie: szybsza i z krótszym opisem.|Metoda, która zapisuje punkt jako zera i jedynki.#To BRIEF i ORB.
hough|Każdy piksel jest dołączany do podobnego sąsiada.#To rozrost obszaru.|Punkty krawędzi są łączone w cienką linię.#To ostatni etap Canny’ego. Hough szuka kształtu przez głosowanie.
vj|Dokładna sieć neuronowa do rozpoznawania osób.#Nie jest siecią i nie mówi, kto to jest, tylko że to twarz.|Szybki detektor pieszych oparty na kierunkach krawędzi.#To HOG z SVM.
bovw|Zamienia zdjęcie w opis słowami.#To podpisywanie zdjęć. „Słowo” to tu typowy fragment obrazu.|Zamienia zdjęcie w histogram kolorów.#Liczy fragmenty, a nie kolory.
wodo|Zalewa obszar od kliknięcia, dopóki sąsiedzi są podobni.#To rozrost obszaru. Watershed zalewa od wszystkich dolin naraz.|Dzieli piksele jednym progiem na wodę i ląd.#To zwykłe progowanie.
tlo|Śledzi wybrany obiekt klatka po klatce.#To śledzenie. Modelowanie tła tylko pokazuje, co się ruszyło.|Oddziela obiekt od tła na jednym zdjęciu.#Potrzebny jest film, żeby poznać pustą scenę.
lk|Odejmuje dwie klatki i pokazuje, co się zmieniło.#To różnica klatek. Nie podaje kierunku ruchu.|Przewiduje, gdzie obiekt będzie w następnej klatce.#To filtr Kalmana. Przepływ mierzy ruch, który już był.
kalman|Wygładza pomiary, biorąc średnią z ostatnich.#To średnia krocząca. Kalman ma model ruchu.|Wykrywa obiekt na każdej klatce od nowa.#To detektor. Kalman niczego sam nie wykrywa.
camshift|Dzieli film na sceny według koloru.#Nie dzieli filmu, tylko goni jeden obiekt.|Liczy przesunięcie narożników między klatkami.#To przepływ optyczny Lucasa-Kanade.
knn|Dzieli dane na k grup wokół średnich.#To k-means. Podobna litera, inne zadanie.|Porównuje przykład ze średnią każdej klasy.#To najbliższa średnia.
ridge|Kara, która zeruje niepotrzebne wagi.#To L1, czyli lasso. L2 tylko je zmniejsza.|Losowe wyłączanie wag podczas treningu.#To dropout.
sfs|Tworzy z wielu cech kilka nowych, mieszanych.#To PCA. Selekcja zostawia oryginalne cechy.|Usuwa cechy po jednej, zaczynając od wszystkich.#To wybór wstecz (backward). SFS dodaje od zera.
fewshot|Uczy zwykłą sieć na bardzo małym zbiorze od zera.#Tak się przeuczy. Sieć uczy się porównywać na innych danych.|Tworzy setki kopii z kilku zdjęć i uczy na nich.#To sama augmentacja.
bn|Dropout wyrównuje skalę, a batch norm wyłącza neurony.#Zamienione.|Dropout usuwa neurony na stałe, a batch norm miesza porcje danych.#Dropout działa tylko w treningu i za każdym razem losuje inne.
gan|Dwie sieci: jedna ściska obraz, druga go odtwarza.#To autoenkoder.|Dwie sieci, które głosują nad klasą obrazu.#To zespół modeli. W GAN sieci ze sobą rywalizują.
wyciek|Dane klientów trafiają w niepowołane ręce.#To wyciek w sensie bezpieczeństwa. Tu chodzi o oszukany test.|Model zapamiętuje treningowe przykłady i gubi się na nowych.#To przeuczenie. Przy wycieku test wygląda świetnie.
norm|Usuwa cechy o najmniejszej zmienności.#To selekcja. Normalizacja zostawia wszystkie cechy.|Zmienia skalę cech, używając średniej ze wszystkich danych, też testowych.#To wyciek. Średnią liczysz tylko na treningu.
kmeans|Sprawdza k najbliższych sąsiadów i bierze większość.#To kNN, a ono potrzebuje etykiet.|Sam znajduje liczbę grup i odrzuca szum.#To DBSCAN. W k-means liczbę grup podajesz.
dbscan|Dzieli punkty na podaną liczbę gęstych grup.#Liczby grup nie podajesz, tylko promień i minimum sąsiadów.|Dopasowuje do danych kilka elips.#To GMM.
sylw|Ocena grupowania przez porównanie z prawdziwymi etykietami.#Silhouette etykiet nie potrzebuje.|Suma odległości punktów od środków ich grup.#To inercja z metody łokcia. Nie patrzy na sąsiednie grupy.
spekt|Rozkłada sygnał na częstotliwości i grupuje podobne.#Słowo „spektralne” dotyczy wartości własnych, a nie dźwięku.|Łączy najbliższe punkty po kolei w coraz większe grupy.#To grupowanie hierarchiczne.
hier|Zadaje kolejne pytania o cechy i dzieli dane.#To drzewo decyzyjne, a ono potrzebuje etykiet.|Dzieli dane na k grup i układa je według wielkości.#To nie drzewo podobieństw, tylko lista.
isomap|Rysują mapę, w której liczą się tylko najbliżsi.#To t-SNE i UMAP. MDS i Isomap pilnują wszystkich odległości.|Szukają kierunków największej zmienności cech.#To PCA. MDS zaczyna od samych odległości.
svd|Dzieli wiersze tabeli na podobne grupy.#To grupowanie.|Odwraca macierz, żeby rozwiązać układ równań.#SVD to rozkład na warstwy. Może w tym pomóc, ale nie na tym polega.
samo|Model uczy się na kilku etykietach i reszcie bez etykiet.#To uczenie półnadzorowane.|Model sam ocenia swoje odpowiedzi i je poprawia.#Tu zadanie robi się z danych, na przykład zakrywa kawałek.
pca|Zostawia kilka oryginalnych cech, które niosą najwięcej.#To selekcja cech. PCA tworzy nowe, mieszane.|Tworzy nowe cechy, które najlepiej rozdzielają klasy.#To LDA. PCA nie zna klas.
umap|Rysują dane tak, by wszystkie odległości były wierne.#To MDS. Tutaj odległości między wyspami niewiele znaczą.|Dzielą dane na grupy i nadają im numery.#To grupowanie. t-SNE tylko rysuje.
vae|Autoenkoder, który usuwa szum ze zdjęcia.#To autoenkoder odszumiający.|Autoenkoder, w którym większość kodu to zera.#To autoenkoder rzadki.
ql|Agent uczy się wprost, jaką akcję wybrać, bez jej oceny.#To gradient strategii.|Agent uczy się, naśladując ruchy eksperta.#To uczenie przez naśladowanie.
dqn|Sieć, która wprost podaje szanse każdej akcji.#To gradient strategii. DQN podaje ocenę akcji.|Q-learning z większą tabelą i lepszym losowaniem.#Tabeli już nie ma, zastąpiła ją sieć.
siecb|Sieć neuronowa, której wagi są rozkładami.#To bayesowska sieć neuronowa. Tu chodzi o graf zdarzeń.|Klasyfikator, który zakłada niezależne cechy.#To naiwny Bayes. Sieć właśnie pokazuje zależności.
hist|Histogram pokazuje, gdzie na zdjęciu są ciemne miejsca.#Histogram nie wie gdzie, tylko ile.|Wyrównanie histogramu usuwa szum z obrazu.#Raczej go wzmacnia.
otsu|Szuka progu ręcznie podanego przez człowieka.#Otsu liczy próg sam, z histogramu.|Dzieli piksele według tego, czy leżą na krawędzi.#To Canny. Otsu patrzy na jasność.
filtry|Wyostrzają obraz, żeby krawędzie były mocniejsze.#Te filtry wygładzają. Bilateralny przy tym oszczędza krawędzie.|Usuwają z obrazu wybrany kolor.#To progowanie koloru.
sobel|Zostawia cienkie, pewne krawędzie po dwóch progach.#To Canny. Sobel daje grube smugi.|Liczy średnią jasność w małym oknie.#To rozmycie. Sobel mierzy różnicę.
filtfreq|Przesuwasz mały filtr po obrazie i liczysz średnią.#To filtr w dziedzinie obrazu.|Zamieniasz sygnał na częstotliwości i tylko je oglądasz.#To analiza widma. Filtr jeszcze coś wycina.
statfak|Liczby opisujące, jakie jasności ze sobą sąsiadują.#To GLCM.|Liczby opisujące kształt plamy: pole i obwód.#To cechy kształtu, a nie powierzchni.
ksztaltc|Nadaje każdemu pikselowi klasę za pomocą sieci.#To segmentacja semantyczna. Tu maska już jest.|Opisuje powierzchnię obiektu: gładka czy szorstka.#To faktura.
region|Łączy piksele o tej samej jasności na całym obrazie.#To progowanie. Rozrost bierze tylko sąsiadów.|Szuka brzegu i wypełnia jego środek.#Zaczyna od środka i idzie na zewnątrz.
grafseg|Dołącza sąsiadów od punktu, który kliknąłeś.#To rozrost obszaru. Graf patrzy na cały obraz naraz.|Dopasowuje do obiektu gładką, zamkniętą linię.#To aktywny kontur.
waz|Zalewa obszar od środka, aż trafi na brzeg.#To rozrost. Wąż przesuwa linię, a nie piksele.|Łączy piksele krawędzi w proste odcinki.#To Hough.
nm|Każdy przykład porównuje się z najbliższym sąsiadem.#To kNN dla k = 1.|Dzieli dane na grupy wokół średnich bez etykiet.#To k-means. Tu klasy są znane.
linreg|Prowadzi prostą tak, żeby jak najlepiej rozdzielić klasy.#To klasyfikator, na przykład SVM.|Prowadzi krzywą dokładnie przez każdy punkt.#To byłoby przeuczenie.
przeucz|Model jest za prosty i myli się wszędzie.#To niedouczenie.|Model był dobry, ale świat się zmienił.#To dryf.
cv|Losuje dane ze zwracaniem i liczy przedział wyniku.#To bootstrap.|Dzieli dane raz na trening, walidację i test.#To zwykły podział. Tu testem jest po kolei każda część.
roc|Wykres precision wobec recall przy każdym progu.#To krzywa PR.|Wykres dobrych odpowiedzi w kolejnych epokach.#To krzywa uczenia.
gini|Mierzą, jak bardzo cecha zależy od klasy liniowo.#To korelacja.|Mierzą, ile przykładów jest w grupie.#Liczy się skład grupy, a nie jej wielkość.
akt|Decydują, które neurony wyłączyć podczas treningu.#To dropout.|Zamieniają błąd na poprawki wag.#To optymalizator.
straty|Liczba, którą pokazujesz szefowi po testach.#To metryka. Strata służy do nauki i musi mieć gradient.|Liczba mówiąca, jak szybko zmieniać wagi.#To krok uczenia.
optym|Sprawdzasz losowe wagi i zostawiasz najlepsze.#To losowe przeszukiwanie. Gradient mówi, w którą stronę iść.|Skaczesz od razu do najmniejszego błędu.#Bliżej temu do metody Newtona. Tutaj idziesz małymi krokami.
estop|Kończysz trening, gdy błąd treningowy spadnie do zera.#Wtedy sieć już wykuła dane. Patrzysz na walidację.|Kończysz trening, gdy wynik na teście jest najlepszy.#To wyciek. Testu używasz raz, na końcu.
param|Ile mnożeń wykonuje warstwa dla jednego obrazu.#To koszt obliczeń (FLOPs).|Ile ustawień człowiek dobiera przed treningiem.#To hiperparametry.
tconv|Pooling i stride powiększają obraz, a splot transponowany go zmniejsza.#Odwrotnie.|Pooling ma uczone wagi, a splot transponowany nie.#Odwrotnie. Pooling niczego się nie uczy.
emb|Każde słowo dostaje wagę zależną od tego, jak jest rzadkie.#To TF-IDF.|Każde słowo dostaje numer, a bliskie numery znaczą podobny sens.#Same numery nic nie znaczą. Sens siedzi w wektorach.
uwaga|Każde słowo czyta pamięć zostawioną przez poprzednie.#To RNN.|Każde słowo patrzy tylko na dwóch sąsiadów.#To raczej splot. Uwaga sięga do wszystkich.
unetpp|Dwie mniejsze wersje U-Net na telefon.#Są raczej cięższe niż zwykły U-Net.|Dwie wersje U-Net, które rysują ramki zamiast masek.#Nadal dają maskę.
dyf|Zgadują cały obraz jednym przejściem i poprawiają się rywalizacją.#To GAN.|Ściskają obraz do kodu i losują punkt obok.#To VAE.
pozyc|Mówi modelowi, które słowa są najważniejsze.#To uwaga.|Dzieli tekst na kawałki i nadaje im numery ze słownika.#To tokenizacja.
aerodz|Wersje, które różnią się tylko liczbą warstw.#Różnią się celem: sploty, usuwanie szumu, rzadki kod.|Trzy sieci, które razem tworzą nowe obrazy.#To nie generatory, tylko odmiany autoenkodera.
kl|Mierzy odległość między rozkładami, tak samo w obie strony.#KL nie jest symetryczne: P od Q to nie to samo co Q od P.|Mierzy różnicę średnich dwóch rozkładów.#Patrzy na cały kształt, a nie tylko na średnią.
newton|Patrzy tylko na nachylenie, ale robi większe kroki.#To zwykły gradient z większym krokiem.|Sprawdza punkty wokół siebie bez liczenia pochodnych.#To metody bezgradientowe. Newton liczy nawet drugą pochodną.
bezgrad|Szukają minimum tam, gdzie gradient jest równy zero.#Gradientu właśnie nie znają.|Uczą sieć bez funkcji straty.#Funkcję celu nadal mają, tylko nie liczą jej pochodnych.
lagrange|Szukają najlepszego wyniku bez żadnych ograniczeń.#Są po to, żeby uwzględnić warunek.|Zamieniają kilka celów na jeden przez uśrednienie.#To ważenie celów. Mnożnik pilnuje warunku.
simpleks|Najlepszy plan leży zawsze w środku dozwolonego obszaru.#W zadaniu liniowym leży w rogu.|Metoda Neldera-Meada, która przesuwa trójkąt bez gradientu.#Też nazywana simpleksem, ale to inny algorytm.
tnorm|Sposób zamiany wyniku rozmytego na jedną liczbę.#To defuzyfikacja.|Funkcja mówiąca, jak bardzo 24 stopnie to „gorąco”.#To funkcja przynależności.
tsk|Mamdani daje liczby, a TSK rozmyte kształty.#Odwrotnie.|Dwa sposoby dobierania progów z danych.#Dobieranie progów to na przykład ANFIS.
fsvm|SVM, który daje kilka klas po trochu jako wynik.#Rozmyte są wagi przykładów, a nie wynik.|SVM z jądrem, które wygina granicę.#To zwykły SVM z jądrem.
ewol|Stado punktów leci w stronę najlepszego miejsca.#To PSO.|Jedno rozwiązanie poprawiane małymi losowymi zmianami.#To błądzenie losowe. Tu jest populacja i krzyżowanie.
pso|Najlepsze punkty krzyżują się i mają potomstwo.#To algorytm genetyczny.|Każdy punkt szuka sam i nie zna wyników innych.#Siła roju to właśnie dzielenie się wynikami.
logic|Sieć, której decyzje zamienia się po treningu na reguły.#Tu bramki są samą siecią, a nie jej opisem.|Sieć z wagami zapisanymi w 8 bitach.#To kwantyzacja.
twbayes|Zamienia P(A|B) na P(B|A), bo to to samo.#To nie to samo i właśnie dlatego potrzebny jest wzór.|Mnoży szanse zdarzeń niezależnych.#To zwykłe mnożenie. Bayes mówi, jak zmienić zdanie po dowodzie.
rozkl|Wykresy pokazujące Twoje dane.#To histogram. Rozkład to wzór, do którego dane porównujesz.|Podział danych na trening i test.#Zbieżność słów. To podział zbioru.
bayinf|Zamiast jednej liczby dostajesz jej najbardziej prawdopodobną wartość.#To nadal jedna liczba. Wynikiem jest cały rozkład.|Uczysz model wiele razy i bierzesz średnią.#To zespół modeli.
beta|Opisuje, ile zdarzeń przypada na godzinę.#To Poisson.|Opisuje wzrost ludzi wokół średniej.#To rozkład normalny. Beta opisuje liczby od 0 do 1.
bandyta|Testujesz wszystkie opcje po równo, a potem wybierasz.#To zwykły test A/B. Bandyta zmienia proporcje w trakcie.|Uczysz się, jak obecny ruch zmieni przyszłe stany.#To pełne RL. Bandyta nie ma stanów.
asym|Pomyłka duża kosztuje więcej niż mała.#Tak działa kwadrat, ale jest symetryczny. Tu liczy się strona.|Rzadka klasa dostaje większą wagę.#To wagi klas. Tu ważny jest kierunek pomyłki.
dsep|Mówi, która z dwóch rzeczy jest przyczyną.#Nie rozstrzyga przyczyny, tylko czy informacja się przenosi.|Mówi, jak silnie dwie rzeczy są skorelowane.#Nie mierzy siły, tylko odpowiada tak albo nie.
uzyt|Wybiera to, co jest najbardziej prawdopodobne.#Liczy się szansa razy wartość. Rzadkie, ale drogie może wygrać.|Szuka przyczyny o największej szansie.#To diagnoza. Tu wybierasz działanie.
mdp|Zapis dotychczasowych ruchów agenta i nagród.#To pamięć doświadczeń. MDP opisuje zasady świata.|Świat, w którym liczy się cała historia, a nie obecny stan.#Odwrotnie. Wystarczy obecny stan.
iter|Uczy się planu, grając tysiące razy.#To Monte Carlo. Tu zasady znasz i tylko liczysz.|Liczy najlepszy plan, naśladując eksperta.#To uczenie przez naśladowanie.
mctd|Monte Carlo poprawia się po każdym ruchu, TD dopiero po całej grze.#Odwrotnie.|Liczenie wartości, gdy znasz szanse wszystkich przejść.#To iteracja wartości. Tu zasad nie znasz.
eksplor|Na początku losuj wszystko, a potem już nigdy.#Losowanie zmniejsza się, ale zwykle zostaje trochę.|Wybieraj zawsze akcję, której próbowałeś najrzadziej.#ε-zachłanna zwykle wybiera najlepszą, a losuje rzadko.
rainbow|Zespół kilku DQN, które głosują nad ruchem.#Poprawki są w jednej sieci, a nie w zespole.|Wersje DQN do ruchów ciągłych.#Do ciągłych służy na przykład DDPG.
pg|Uczy ocen akcji i wybiera największą.#To Q-learning.|Liczy najlepszy ruch ze znanych zasad gry.#To programowanie dynamiczne.
ac|Dwie sieci oceniają, a wygrywa ostrożniejsza.#To pomysł z Double DQN. Tu jedna działa, druga ocenia.|Jedna sieć tworzy przykłady, druga szuka fałszywych.#To GAN.
ppo|Zmienia strategię jak najszybciej, dopóki rośnie nagroda.#Odwrotnie, ogranicza wielkość zmiany.|Przewiduje następny stan i planuje w głowie.#To uczenie z modelem świata.
imit|Agent zgaduje, jaką nagrodę miał ekspert.#To odwrotne uczenie ze wzmocnieniem (inverse RL).|Agent uczy się na swoich błędach i nagrodach.#To zwykłe RL. Tu wzorem jest ekspert.
mbrl|Agent uczy się wprost na prawdziwym świecie bez przewidywania.#To podejście bez modelu (model-free).|Agent dostaje gotowy symulator od człowieka.#Tu sam uczy się modelu świata.
marl|Kilku agentów uczy się osobno, każdy w swojej kopii świata.#To równoległe zbieranie danych. W MARL wpływają na siebie.|Jeden agent uczy się kilku zadań naraz.#To uczenie wielozadaniowe.
rlhf|Ludzie piszą wzorcowe odpowiedzi, a model je kopiuje.#To zwykłe dostrajanie. W RLHF ludzie porównują odpowiedzi.|Model sam wybiera swoje najlepsze odpowiedzi.#Oceny pochodzą od ludzi, a w RLAIF od innego modelu.
agent|Model językowy, który pamięta poprzednie rozmowy.#Pamięć może mieć, ale agent przede wszystkim używa narzędzi.|Model, który odpowiada na podstawie wklejonych dokumentów.#To RAG. Agent sam decyduje, co zrobić dalej.
szuk|Sprawdza wszystkie możliwe drogi i wybiera najkrótszą.#To siłowe sprawdzanie. BFS i A* nie muszą przechodzić wszystkiego.|Uczy się drogi na nagrodach.#To RL. Tu mapa jest znana.
minimax|Zakłada, że przeciwnik gra losowo, i liczy średnią.#To expectimax.|Wybiera ruch o największej możliwej wygranej.#To zbytni optymizm. Przeciwnik też wybiera.
eksp|Model, który sam wyciąga reguły z danych.#To uczenie maszynowe. Tu reguły pisze człowiek.|Model językowy, który udaje specjalistę.#System ekspertowy niczego nie zgaduje, stosuje zapisane reguły.
zloz|Mówi, ile sekund zajmie program.#Mówi, jak czas rośnie, a nie ile wynosi.|Mówi, jak długi jest kod programu.#Krótki kod może działać bardzo wolno.
przekl|Gdy cech jest dużo, model liczy się za długo.#To też kłopot, ale nazwa dotyczy odległości i pustej przestrzeni.|Gdy cech jest dużo, podobne punkty zbliżają się do siebie.#Odwrotnie, wszystko się od siebie oddala.
podob|Trzy sposoby liczenia odległości w linii prostej.#Odległość prosta to euklidesowa. Kosinus patrzy na kąt, a Jaccard na część wspólną.|Trzy sposoby na sprawdzenie, czy jedno powoduje drugie.#Podobieństwo nie mówi o przyczynie.
indeks|Zmniejszają dane, żeby zajmowały mniej miejsca.#To kompresja. Te struktury przyspieszają szukanie.|Zawsze dają dokładną odpowiedź, tylko szybciej.#Filtr Blooma i LSH czasem się mylą.
korel|Liczba od 0 do 1: jak mocno jedno wpływa na drugie.#Zakres to −1 do 1, a korelacja nie mówi o wpływie.|Liczba od −1 do 1: czy jest jakakolwiek zależność.#Zero nie wyklucza zależności, na przykład w kształcie U.
wlasne|Kierunki, które przekształcenie obraca, ale nie zmienia ich długości.#Odwrotnie: kierunek zostaje, a długość się zmienia.|Największe liczby w macierzy.#Wartości własnych zwykle nie widać w tabeli.
hurt|Baza, w której sklep zapisuje każdą sprzedaż na bieżąco.#To baza operacyjna (OLTP).|Kopia zapasowa wszystkich baz firmy.#Hurtownia służy do analiz, a nie do odzyskiwania.
splot|Każdy piksel wyniku zależy od całego obrazu.#To warstwa w pełni połączona. Splot patrzy na mały kawałek.|W każdym miejscu obrazu działa inny filtr.#Ten sam filtr jedzie po całym obrazie, więc wag jest mało.
reprez|Człowiek wybiera cechy, a sieć uczy się decyzji.#To klasyczna ścieżka.|Sieć uczy się cech, a decyzję podejmuje reguła człowieka.#End-to-end znaczy, że uczone jest wszystko.
semb|Zmniejsza liczbę wymiarów, zachowując wszystkie odległości.#To MDS. Tu ważni są tylko bliscy.|Szuka kierunków największej zmienności.#To PCA.
token|Jedno słowo ze słownika języka.#Token to często kawałek słowa, a czasem sam znak.|Lista liczb opisująca znaczenie słowa.#To embedding. Token to tylko numer.
temper|Im wyższa temperatura, tym dokładniejsza odpowiedź.#Wyższa daje więcej losowości, a nie prawdy.|Temperatura mówi, jak długa ma być odpowiedź.#Długość ogranicza limit tokenów.
okno|Ile tokenów model widział podczas całego treningu.#To zbiór treningowy.|Ile tokenów model może najwyżej napisać.#To limit odpowiedzi. Okno obejmuje też wejście.
prompt|Uczysz model dalej na kilku przykładach.#To dostrajanie. Prompt nie zmienia wag.|Dołączasz do pytania fragmenty znalezione w dokumentach.#To RAG.
halu|Model powtarza błąd, który był w Twoim pytaniu.#To uległość. Halucynacja to własne zmyślenie.|Model odmawia odpowiedzi, bo nie jest pewny.#To akurat dobre zachowanie.
rag|Uczysz model na swoich dokumentach, żeby je zapamiętał.#To dostrajanie. RAG nie zmienia wag.|Wklejasz do okna wszystkie dokumenty naraz.#RAG najpierw wybiera pasujące fragmenty.
ft|Uczysz tylko ostatnią warstwę, a resztę zamrażasz.#To dostrajanie częściowe.|Dopisujesz do polecenia więcej przykładów.#To prompt. Wagi się nie zmieniają.
lora|Uczysz wszystkie wagi, ale z małym krokiem.#To pełne dostrajanie.|Usuwasz z modelu mniej ważne wagi.#To przycinanie. LoRA niczego nie usuwa.
qlora|Uczysz wszystkie wagi zapisane w 4 bitach.#Zamrożony model się nie uczy. Uczą się tylko tabelki LoRA.|Po treningu zmniejszasz gotowy model do 4 bitów.#To zwykła kwantyzacja. W QLoRA robisz to przed nauką.
dest|Duży model jest zapisywany w mniejszej dokładności.#To kwantyzacja.|Kilka małych modeli głosuje zamiast jednego dużego.#To zespół modeli.
perp|Jak trudne pytania model potrafi rozwiązać.#To benchmark.|Jak różnorodne teksty pisze model.#Perplexity mierzy, jak dobrze przewiduje cudzy tekst.
bleu|Liczą, jak bliskie jest znaczenie dwóch tekstów.#To BERTScore.|Liczą, czy zdania wynikają ze źródła.#To wierność (faithfulness).
bscore|Liczy słowa wspólne z wzorem.#To BLEU i ROUGE.|Pyta model BERT, czy odpowiedź jest dobra.#BERT daje tylko wektory, a nie ocenę.
sedzia|Ludzie oceniają odpowiedzi drugiego modelu.#To ocena ludzka.|Model ocenia sam siebie w trakcie pisania.#Sędzia to osobne wywołanie z listą zasad.
wiern|Sprawdzasz, czy odpowiedź zgadza się z prawdą o świecie.#Wierność dotyczy źródła. Źródło też może się mylić.|Sprawdzasz, czy odpowiedź jest podobna do wzoru.#To BLEU i podobne miary.
bench|Zestaw danych, na którym uczysz model.#Na benchmarku się nie uczy, bo wynik byłby oszukany.|Najprostszy model, z którym się porównujesz.#To baseline.
wstrz|Użytkownik zadaje pytanie na zakazany temat.#To próba obejścia zasad. Tu polecenie siedzi w czytanym tekście.|Ktoś podmienia dane, na których model się uczył.#To zatruwanie danych.
srmed|Średnia to środkowa osoba, a mediana dzieli po równo.#Zamienione.|Średnia i mediana różnią się tylko przy małej próbie.#Różnią się zawsze, gdy rozkład jest przechylony, jak pensje.
odch|Jak bardzo średnia zmieniłaby się na innej próbce.#To błąd standardowy.|Różnica między największą a najmniejszą wartością.#To rozstęp.
blsr|Jak bardzo dane różnią się między sobą.#To odchylenie standardowe. Nie maleje, gdy zbierasz więcej danych.|O ile model średnio się myli.#To MAE.
pufn|Zakres, w którym leży 95% danych.#To zakres danych. Przedział ufności dotyczy samego wyniku.|Zakres, w którym prawdziwy wynik jest na pewno.#Pewności nigdy nie ma, stąd 95%.
ptest|Liczysz szansę, że nowy model jest lepszy.#Wartość p tego nie mówi. Zakłada, że różnicy nie ma.|Liczysz, jak duża i ważna jest różnica.#To wielkość efektu. Małe p nie znaczy dużej różnicy.
blad12|I rodzaj: nie widzisz efektu, który jest. II rodzaj: widzisz efekt, którego nie ma.#Zamienione.|I rodzaj: błąd w danych. II rodzaj: błąd w modelu.#Oba dotyczą decyzji po teście.
mcn|Porównujesz średnie wyniki modeli na różnych zbiorach.#McNemar wymaga tych samych przykładów.|Patrzysz tylko na przypadki, w których oba modele się myliły.#One nic nie mówią o różnicy między modelami.
instr|Lista klas, które model ma rozpoznawać.#Sama lista nie wystarczy. Trzeba opisać przypadki sporne.|Opis działania modelu dla użytkownika.#To dokumentacja.
rozs|Gdy opisy się różnią, usuwasz ten przykład.#Tracisz najtrudniejsze i najciekawsze przypadki.|Gdy opisy się różnią, decyduje model.#Model uczyłby się wtedy sam od siebie.
aktyw|Model sam opisuje przykłady, których jest najbardziej pewny.#To pseudoetykiety. Tu opisuje człowiek i bierze te niepewne.|Losujesz przykłady do opisania, żeby było uczciwie.#To zwykłe losowanie. Tu wybiera model.
slabe|Etykiety od ludzi, którzy ocenili tylko łatwe przypadki.#Słabe znaczy: tanie i z błędami, z reguł albo modelu.|Etykiety, przy których eksperci się pokłócili.#To etykiety sporne.
podz|Trening do nauki, test do wyborów, walidacja na jeden raz na końcu.#Zamienione. Na jeden raz jest test.|Trening do nauki, walidacja i test do dobierania ustawień.#Test użyty do wyborów przestaje być uczciwy.
bce|Kara dla jednej poprawnej klasy z wielu, na wyjściu softmax.#To CCE.|Kara za to, że liczba różni się od prawdziwej, podniesiona do kwadratu.#To MSE.
cce|Kara, gdy zdjęcie może mieć kilka etykiet naraz.#Wtedy bierzesz BCE, osobno dla każdej etykiety.|Kara tym większa, im dalej numer klasy leży od prawdziwego.#Numer klasy to nazwa. CCE patrzy na szansę prawdziwej klasy.
mseloss|Każda pomyłka ciągnie z tą samą siłą.#To MAE loss.|Dla małych pomyłek jak kwadrat, a dla dużych jak prosta.#To Huber.
maeloss|Kwadrat pomyłki, przez co duże bolą najbardziej.#To MSE loss.|Pomyłka w procentach prawdziwej wartości.#To MAPE.
huber|Dla małych pomyłek działa jak MAE, dla dużych jak MSE.#Odwrotnie. Duże mają być łagodzone.|Średnia z MSE i MAE liczona zawsze razem.#Huber się przełącza, a nie uśrednia.
kwantyl|Duże pomyłki kosztują więcej niż małe.#Tak działa MSE. Tu ważna jest strona pomyłki.|Rzadkie wartości kosztują więcej niż częste.#To ważenie przykładów.
focal|Zwiększa wagę rzadkiej klasy o stałą liczbę.#To wagi klas. Focal patrzy na trudność przykładu.|Wycisza trudne przykłady, bo mogą być błędne.#Odwrotnie, wycisza łatwe.
diceloss|Karze za każdy źle oznaczony piksel tak samo.#To entropia na pikselach. Tło wtedy wygrywa.|Karze ramkę za to, że leży daleko od prawdziwej.#To GIoU loss.
giou|Karze za różnicę czterech liczb ramki osobno.#To L1 na współrzędnych. IoU patrzy na ramkę jako całość.|Karze za złą klasę obiektu w ramce.#To strata klasyfikacji, na przykład focal.
triplet|Uczy trzech klas naraz.#„Trójka” to przykład, podobny i inny, a nie trzy klasy.|Przyciąga różne przykłady i odpycha podobne.#Odwrotnie.`.split('\n').forEach(l=>{const i=l.indexOf('|'),k=l.slice(0,i);const r=l.slice(i+1).replace('P(A|B) na P(B|A)','P(A∣B) na P(B∣A)');PH[k]=roz(r)});
// kolejne kroki działów: dwie rzeczy, które NIE rozwiązują kłopotu; @klucz bierze nazwę i opis ze słownika
const D=(poczatek,t)=>{const i=DR.findIndex(d=>d.t.startsWith(poczatek));if(i<0)throw Error(poczatek);t.trim().split('\n').forEach((l,j)=>{PD[i+'.'+j]=l.split('|').map(x=>{const [a,b]=x.trim().split('#');return a[0]==='@'?[a.slice(1)]:[a,b,1]})});if(t.trim().split('\n').length!==DR[i].s.length-1)throw Error('PD '+poczatek+' '+t.trim().split('\n').length+' z '+(DR[i].s.length-1))};
D('Metryki',`Specyficzność (TNR)#Model „zawsze zdrowy” ma tu 100%, więc nic nie zauważysz.|Accuracy na większym teście#Większy test da to samo 99%.
Accuracy na chorych#To dokładnie to samo co recall.|Niższy próg#Przy niższym progu alarmów będzie jeszcze więcej.
Specyficzność#Przy samotnym alarmie też będzie prawie idealna.|Wyższy próg#To właśnie on zostawia jeden oczywisty przypadek.
@acc|Zwykła średnia z precision i recall#Też traktuje oba błędy tak samo.
F1 przy progu 0,5#To nadal jeden próg.|@kalib
Accuracy przy najlepszym progu#Przy rzadkim problemie jest jeszcze bardziej myląca.|ROC-AUC na większym teście#Proporcje zostają te same, więc nadal wygląda za ładnie.
Więcej miejsc po przecinku#Dokładny zapis nie zmniejsza przypadku.|Najlepszy wynik z pięciu treningów#Wybieranie najlepszego jeszcze zwiększa rolę szczęścia.`);
D('Klasyfikacja:',`Odległość Mahalanobisa#Pomoże na rozciągnięcie, ale dwóch skupisk nadal nie opisze jedna średnia.|Mediana zamiast średniej#To nadal jeden punkt na całą klasę.
Większe k#Więcej sąsiadów nie zmieni tego, że jedna cecha zagłusza resztę.|Szybsze szukanie sąsiadów#Przyspieszy, ale źle dobrana odległość zostaje.
Inna normalizacja, min-max#Każda daje zbędnym cechom głos.|Więcej sąsiadów#Zbędne cechy nadal psują odległość.
@norm|@kmeans
Regresja wielomianowa#Nadal przewiduje dowolną liczbę, a nie klasę.|Większy krok uczenia#Regresja liniowa ma gotowe rozwiązanie, krok nic nie zmieni.
Dłuższe uczenie regresji logistycznej#Granica się poprawi, ale nic nie każe jej zostawić największego zapasu.|@linreg
SVM z innym jądrem#Będzie jeszcze trudniejszy do wyjaśnienia.|@knn
Głębsze drzewo#Uczy się na pamięć jeszcze mocniej.|Pytania w innej kolejności#Pojedyncze drzewo pozostaje niestabilne.
Więcej drzew w lesie#Będą tak samo niezależne i nie poprawią cudzych błędów.|Jedno głębsze drzewo#Wrócisz do wykuwania na pamięć.`);
D('Dlaczego wygrały',`Mocniejszy klasyfikator na tych samych cechach#Opis nadal nie pasuje do ukośnej czwórki.|Więcej ręcznych reguł#Wszystkich przypadków i tak nie przewidzisz.
Więcej składowych PCA#Nadal nie wiadomo, które są ważne dla etykiety.|@kmeans
SVM z lepszym jądrem#Uczy się tylko ostatni klocek, a kłopot jest w cechach.|@boost
@mlp|@hog
@mlp|Większy filtr#Zobaczy więcej, ale nadal zna jeden wzór.
Głębsza sieć#Potrzebuje jeszcze więcej zdjęć.|@samo
Accuracy na teście#Mówi, jak często trafia, a nie dlaczego.|@kalib`);
PD[DR.findIndex(d=>d.t.startsWith('Dlaczego wygrały'))+'.5'][1]=['Więcej epok','Na małym zbiorze sieć tylko wykuje zdjęcia na pamięć.',1];
D('Jak nauczyć',`@acc|Mniejsza strata początkowa#Nie powie, którą wagę zmienić.
Sigmoid w każdej warstwie#Spłaszcza duże wartości, więc sygnał gaśnie jeszcze szybciej.|Większa porcja danych (batch)#Gradient będzie spokojniejszy, ale po drodze nadal osłabnie.
Więcej warstw#Kłopot właśnie rośnie z głębokością.|@straty
Accuracy na treningu#Będzie wysokie także wtedy, gdy sieć wykuła wszystko.|Więcej epok#Tylko pogłębi wykuwanie.
Dłuższy trening#Nożyce rozejdą się jeszcze bardziej.|Większa sieć#Łatwiej wykuje przykłady.
Mocniejsze obracanie#Odbita szóstka jeszcze częściej przestanie być szóstką.|Większy krok uczenia#Nie zapobiega wykuwaniu.
Gdy strata treningowa dojdzie do zera#Wtedy sieć jest już przeuczona.|Zawsze po 100 epokach#Każde zadanie potrzebuje innej liczby.
Mocniejszy dropout#Przy pięciu zdjęciach nie ma się czego nauczyć.|Wagi klas#Kłopotem nie są proporcje, tylko brak zdjęć.`);
D('Tekst i ciągi',`@ngram|Usunięcie częstych słów#Nadal „auto” i „samochód” nie mają nic wspólnego.
Dłuższy wektor słowa#Opisze sens dokładniej, ale nie kolejność.|@tfidf
Większa pamięć w zwykłym RNN#Sygnał i tak zanika po drodze.|@emb
Więcej bramek#Nadal czyta po kolei.|Druga warstwa LSTM#Będzie jeszcze wolniejsza.
Więcej głowic uwagi#Żadna z nich nie zna kolejności.|@emb
Więcej fal w kodowaniu#Opisze tylko miejsce słowa.|@lstm
Mniejszy krok uczenia#Nie zastąpi brakujących danych.|@mlp
Większy BERT#Nadal tylko klasyfikuje.|Dłuższe dostrajanie#Nie nauczy go szukać i działać.`);
D('Znaleźć obiekt',`Klasyfikacja wieloetykietowa#Powie, co jest na zdjęciu, ale nie gdzie i ile.|Większa rozdzielczość#Nadal jedna etykieta na całość.
Więcej podejrzanych miejsc#Będzie jeszcze wolniej.|@unet
Niższy próg pewności#Zgłoszeń będzie jeszcze więcej.|Gęstsza siatka#Pomoże na małe obiekty, ale powtórek przybędzie.
Wyższy próg pewności#Powtórki bywają równie pewne, a słabsze obiekty znikną.|@map
Niższy próg NMS#Skasuje jeszcze więcej osób stojących blisko.|@yolo
Głębsza CNN#Zmniejszy obraz jeszcze bardziej.|@faster
Więcej epok#Tło nadal wygrywa liczbą pikseli.|@otsu
Accuracy pikseli#Tło da 99% każdej wersji i nie zobaczysz różnicy.|@acc`);
PD[DR.findIndex(d=>d.t.startsWith('Znaleźć obiekt'))+'.7'][1]=['map'];
D('Tworzenie nowych',`Większy kod w VAE#Obraz będzie trochę lepszy, ale błąd kwadratowy nadal uśrednia.|@ae
Silniejszy policjant#Gdy jest za dobry, fałszerz przestaje się uczyć.|@vae`);
D('Grupowanie',`Więcej powtórzeń z innym startem#Znajdzie lepsze środki, ale grupy nadal będą okrągłe.|Metoda łokcia#Dobiera liczbę grup, a nie ich kształt.
k-means z większym k#Pokroi pierścień na kawałki.|Więcej kroków EM#Elipsa pozostanie elipsą.
@kmeans|@gmm
@gmm|Inna miara odległości#Pary i tak trzeba policzyć, a miejsce cięcia ustalić.
Mniejszy promień#Więcej punktów stanie się szumem, a zgadywanie zostaje.|@kmeans`);
D('Jak ścisnąć',`@kmeans|@norm
Więcej składowych PCA#To nadal rzut, tylko na więcej ścian.|@svd
@pca|Większy krok w MDS#MDS liczy proste odległości, krok nic nie zmieni.
MDS na większej liczbie punktów#Zadanie będzie jeszcze trudniejsze.|@pca
@isomap|@pca
@kmeans|PCA po t-SNE#Nie pokaże, gdzie wpadnie nowy punkt.`);
D('Autoenkodery',`Więcej gęstych warstw#Parametrów będzie jeszcze więcej, a o sąsiedztwie nadal nic nie wiedzą.|@pca
@splot|Max pooling#On też zmniejsza.
Większy kod#Kopiowanie będzie jeszcze łatwiejsze.|Dłuższy trening#Lepsza kopia nadal jest tylko kopią.
Większy autoenkoder#Dopowie jeszcze pewniej to, co zna.|@gan
@vae|Dłuższy kod#Liczb do zrozumienia będzie jeszcze więcej.
Mocniejsza kara za niezerowe liczby#Kod będzie rzadszy, ale między kodami zostanie pustka.|@pca`);
D('Znaleźć kształt',`Mocniejszy filtr Gaussa#Zje jeszcze więcej szczegółów.|@hist
Wyższy próg na wyniku Sobela#Smugi będą krótsze, ale nadal grube.|@filtry
Niższy próg w Canny#Kropek przybędzie, ale linii nadal nie będzie.|@morf
Hough z większą tabelą#Nadal szuka tylko kształtów ze wzoru.|@canny
Większe okno w Harrisie#Pasuje tylko do jednej skali.|@sobel
Więcej punktów SIFT#Liczenia będzie jeszcze więcej.|@hog
Więcej punktów ORB#Na swetrze nadal nie ma stałych punktów.|@harris
SIFT na sylwetce#Człowiek nie ma stałych punktów.|@glcm
Więcej prostych filtrów Haara#Nadal wybiera je człowiek i pasują do twarzy na wprost.|@hough`);
D('Opisać powierzchnię',`@hist|Dodanie kurtozy#To nadal liczba z samego histogramu.
GLCM w czterech kierunkach#Tabel będzie jeszcze więcej.|@statfak
LBP z dokładniejszym porównaniem#Szum będzie przeszkadzał jeszcze bardziej.|@sobel`);
D('Wyciąć obiekt',`Niższy próg Otsu#Drobiny zostaną, a cień wejdzie do maski.|@canny
Mocniejsze zamknięcie#Sklei monety jeszcze bardziej.|@otsu
Więcej źródeł wody#Kawałków będzie jeszcze więcej.|@hist
@otsu|@morf
Szerszy zakres podobieństwa#Obszar wyleje się jeszcze szybciej.|@otsu
Więcej kresek od człowieka#Wynik się poprawi, ale poszarpany brzeg i miliony połączeń zostaną.|@region
Sztywniejsza gumka#Nadal zatrzyma się na żebrze.|@canny`);
D('Śledzić',`Dłuższa nauka tła#Poruszona kamera i tak zmieni wszystko.|@otsu
Więcej narożników#Nadal śledzisz punkty, a nie obiekt.|@tlo
Większe okno CamShift#Obejmie obie kurtki.|@hist`);
D('Myśleć',`Dokładniejszy test#To nadal jedna liczba bez niepewności.|@siecb
Więcej losowań#Będzie trwało jeszcze dłużej.|@twbayes
Więcej danych#Będziesz pewniejszy, ale nadal bez decyzji.|@pufn
Dłuższe testowanie każdej opcji#Pomyłki nadal kosztują tyle samo.|@eksplor
MSE jako koszt#Kwadrat jest symetryczny i nadal dotyczy jednej liczby.|@kwantyl
@korel|@twbayes
Dokładniejsze szanse#Nadal nie wiesz, co zrobić.|@korel`);
D('Uczyć się na',`Lepszy opis nagród#Opis nadal nie jest planem.|@fpfn
Więcej powtórzeń obliczeń#Bez mapy nie ma czego liczyć.|@szuk
TD zamiast Monte Carlo#Obie metody oceniają miejsce, a nie ruch.|@mdp
Większy krok uczenia#Nadal wybierasz to samo.|SARSA bez losowania#Też nie odkryje nowego ruchu.
Większa tabela#Nie zmieści się w żadnej pamięci.|Mniejszy ε#Losuje rzadziej, ale tabela zostaje ogromna.
Większa sieć#Nadal wybiera największą, być może pomyloną ocenę.|Więcej losowych ruchów#Nie usuwa zbyt optymistycznych ocen.`);
PD[DR.findIndex(d=>d.t.startsWith('Uczyć się na'))+'.0'][1]=['imit'];
D('Uczyć wprost',`Dłuższe gry#Czekasz jeszcze dłużej, a skoki zostają.|@dqn
Większy krok uczenia#Zmiana będzie jeszcze gwałtowniejsza.|@eksplor
Więcej aut na ulicy#Prób na żywo nadal nie wolno robić.|@dqn
Więcej nagrań tego samego eksperta#On nadal nigdy nie wpadł do rowu.|@rlhf
Dłuższe ćwiczenie w symulatorze#Błędy sumują się jeszcze bardziej.|@szuk
Osobne uczenie każdego agenta#Dla każdego świat nadal się zmienia.|@mdp`);
D('Reguły',`Dokładniejszy próg 24,95#Nadal jest ostry.|@log
@fuzzy|Usunięcie jednego warunku#Tracisz ważną informację.
Więcej reguł#Progów do ustawienia będzie jeszcze więcej.|@tnorm
Dłuższe uczenie#Zostaniesz w tym samym dołku.|@tsk
Szybsze cząstki tego samego stada#Nadal ciągnie je jedno miejsce.|@optym
@pso|@anfis
Mocniejsza kara C#Błędne przykłady przesuną granicę jeszcze bardziej.|@tnorm`);
PD[DR.findIndex(d=>d.t.startsWith('Reguły'))+'.5']=[['Więcej pokoleń','Prób będzie jeszcze więcej, a gwarancji nadal nie ma.',1],['pso']];
D('Szukać minimum',`Większy krok#Odbija się jeszcze mocniej.|Losowy start#Dolina nadal jest wąska.
Pełna macierz na lepszej karcie#Rośnie z kwadratem, więc szybko braknie pamięci.|@lagrange
@newton|Więcej sprawdzanych punktów#Będzie wolniej, a zakazów nadal nie zna.
@optym|Większa kara za warunek#Nie upraszcza układu równań.`);
D('Algorytmy, które',`Szybszy komputer#Przy złym wzroście wystarczy tylko na trochę większe dane.|Krótszy kod#Długość kodu nie zmienia wzrostu czasu.
Lepszy szacunek w A*#Przeciwnik i tak zepsuje plan.|DFS zamiast A*#Nadal zakłada, że jesteś sam.
Mocniejszy komputer#Dołoży ruch lub dwa.|Głębsze drzewo gry#Rośnie jeszcze szybciej.
Więcej cech#To one są kłopotem.|Odległość w dokładniejszych jednostkach#Wszyscy nadal są równie daleko.
Dokładniejszy kosinus#Porównań jest tyle samo.|@knn`);
PD[DR.findIndex(d=>d.t.startsWith('Algorytmy, które'))+'.2']=[['indeks'],['Sztywniejszy opis cech','Cech jest tyle samo, więc odległości nadal nic nie mówią.',1]];
D('Dźwięk',`Dłuższe okno RMS#To nadal tylko głośność.|Podgłośnienie nagrania#Zmienia siłę, a nie rodzaj dźwięku.
Dłuższe nagranie do jednego FFT#Czas zniknie jeszcze bardziej.|@rms
Gęstszy spektrogram#Liczb będzie jeszcze więcej.|@fft
Mniej współczynników MFCC#Szczegółów ubędzie.|@rms`);
D('LLM-y',`Większy słownik tokenów#Nadal tylko dzieli tekst.|@tfidf
Niższa temperatura#Będzie ostrożniej, ale model nadal nie wie, czego chcesz.|Dłuższa odpowiedź#Nie doda informacji o zadaniu.
Więcej przykładów w poleceniu#Pokazują formę, a nie treść całego regulaminu.|Wyższa temperatura#Zmyślania tylko przybędzie.
Temperatura 0#Odpowiada tak samo za każdym razem, ale też może zmyślać.|@sedzia
Więcej dokumentów w bazie#To nadal wiedza, a nie styl.|Dłuższe okno kontekstu#Zmieści więcej treści, ale nie zmieni zachowania.
Mniejszy zbiór przykładów#Nadal uczysz miliardy wag.|@rag
Mniejsze tabelki LoRA#Zamrożony model waży tyle samo.|@prompt
Mniejsza temperatura#Nie zmienia rozmiaru ani szybkości.|@lora`);
D('Jak ocenić model',`Perplexity na dłuższym tekście#Nadal mierzy płynność.|@temper
@ngram|BLEU z jednym wzorem więcej#Pomaga trochę, ale nadal liczy zapis.
@bleu|Mocniejsze wektory#Brak „nie” nadal prawie się nie liczy.
Dwóch sędziów i średnia#Średnia nadal nie wskaże zmyślonego zdania.|@perp
Więcej tych samych pytań#Nie porównasz się z innymi modelami.|@halu
Wyższy wynik na tym samym teście#Może znaczyć tylko lepszą pamięć.|@bscore`);
D('Statystyka',`Średnia ucięta#To nadal środek, a nie rozrzut.|@pufn
Większe odchylenie#Mówi o danych, a nie o pewności średniej.|@srmed
Więcej miejsc po przecinku#Liczba będzie dłuższa, a nie jaśniejsza.|@odch
Porównanie samych średnich#Nie powie, czy to przypadek.|@odch
Wyższy próg p#Fałszywych odkryć będzie jeszcze więcej.|Powtarzanie testu do skutku#Tak właśnie powstają przypadkowe odkrycia.
Test dla dwóch osobnych grup#Tu grupy nie są osobne, bo zdjęcia były te same.|@korel`);
D('Etykietowanie',`Więcej osób do opisywania#Różnic będzie jeszcze więcej.|@slabe
Dłuższa instrukcja#Nadal nie wiesz, czy ludzie się zgadzają.|@acc
Kappa z trzech osób#Pokaże zgodę, ale nie rację.|@boot
Wszystko opisuje najstarszy ekspert#Będzie najdrożej.|@rozs
Trening na złotym zbiorze#Jest za mały i przestałby być uczciwym testem.|@podz
Jeszcze trudniejsze przykłady#Człowiek nadal jest potrzebny przy każdym.|@instr
Słabe etykiety także w teście#Test powtórzy te same błędy.|@aktyw`);
PD[DR.findIndex(d=>d.t.startsWith('Etykietowanie'))+'.3'][1]=['kappa'];
D('Co się psuje',`Większy test z tego samego miejsca#Nie pokaże, co będzie gdzie indziej.|@cv
Jeszcze jeden test przed startem#Nie wykryje zmian, które przyjdą później.|@aug
Częstszy raport o danych#Pokaże zmianę, ale pewność modelu zostanie.|Wyższy próg#Procenty nadal nie będą znaczyć tego, co mówią.
Wyższa pewność modelu#Pewność to nadal nie zgoda na działanie.|@dryf`);
D('Dlaczego model',`Głębsze drzewo#Trudniej je przeczytać, a na zdjęcia nadal jest za słabe.|@las
Mniejsza łata#Prób będzie jeszcze więcej.|Czarna łata zamiast szarej#Też myli sieć.
Grad-CAM z innej warstwy#W tabeli nadal nie ma gdzie patrzeć.|@zasl
Więcej cech w SHAP#Nadal opisuje, co było.|@kalib`);
D('Gdy wynikiem',`Mediana błędu#Ukryje wielką wpadkę jeszcze lepiej.|MAE na dłuższym okresie#Wpadka jeszcze bardziej zginie w średniej.
RMSE z większą dokładnością#Nadal nie wiadomo, czy to dobrze.|@acc`);
for(let n=1;n<5;n++){const i=DR.findIndex(d=>d.t==='Dodatkowe hasła '+n);DR[i].s.forEach((_,j)=>{if(j<DR[i].s.length-1)PD[i+'.'+j]=null})}
D('Funkcja straty',`BCE liczone 10 razy, dla każdej cyfry#Każda cyfra jest oceniana osobno i dwie mogą wygrać naraz.|@focal
CCE z większą liczbą klas#Pomyłka o 1 i o 100 nadal kosztuje tyle samo.|@bce
MSE z mniejszym krokiem#Zepsuty pomiar nadal ma największy głos.|@cce
@mseloss|MAE z większym krokiem#Będzie skakać jeszcze mocniej.
MSE z większą wagą#Obie strony nadal kosztują tyle samo.|@maeloss
@huber|@bce
Focal z większym γ#Nadal ocenia punkty osobno.|@bce
Dice loss na większej masce#Ramki nadal nie dostaniesz wprost.|@cce
CCE z tysiącem klas#Po dwa zdjęcia na klasę to za mało.|@diceloss`);
`sortownia|Rację ma większość pracowników.#Większość też może się mylić, a tu da się sprawdzić naprawdę.|Rację ma model, bo jest konsekwentny.#Uczył się od tych samych ludzi.
pole|YOLO jest za wolne dla drona.#Jest szybkie. Kłopotem jest prostokąt zamiast powierzchni.|YOLO nie działa na zdjęciach z góry.#Działa, tylko nie poda dokładnej powierzchni.
butelki|Tak, bo pomyłka zdarza się raz na 3000.#Tą jedną pomyłką może być każda wadliwa butelka.|Nie, bo dobry model powinien mieć 100%.#Nie w tym rzecz. Accuracy nic tu nie mówi.
silnik|Nie, recall wymaga co najmniej tysiąca awarii.#Policzyć można, tylko przedział będzie szeroki.|Tak, 23 awarie dadzą dokładny recall.#Jedna awaria w tę czy tamtą stronę to 4 punkty.
las|Wdrożenie, bo test był na nowych nagraniach.#Nagrania nowe, ale las ten sam.|Dłuższy trening na tym samym lesie.#Model jeszcze mocniej przywiąże się do tego lasu.
droga|Detektor przestanie rozpoznawać auta.#Detektor patrzy na każdą klatkę osobno i wytrzyma.|Nic, bo auta nadal jadą tak samo.#Dla modelu tła przesunęła się cała ulica.
przelew|Bo model działa za wolno.#Problemem są pomyłki, a nie czas.|Bo każde oszustwo i tak zwróci ubezpieczyciel.#Klient straci pieniądze i zaufanie.
energia|To niemożliwe, więc MAE policzono źle.#Możliwe. Średnia ukrywa drogie godziny.|Podrożał prąd, a model nie ma z tym związku.#To możliwe, ale najpierw sprawdź, gdzie są pomyłki.
zgl|Nie, model po prostu przerósł ludzi.#Etykiety pochodzą od ludzi, więc trudno „przerosnąć” je na nich samych.|Nie, 90% to po prostu dobry wynik.#Podejrzane jest to, że wyższy niż zgoda między ludźmi.
szklarnia|Tak, średnia niczego nie zmienia.#Udaje pomiar, którego nie było.|Lepiej wyrzucić wszystkie takie przypadki.#Stracisz połowę danych.
most|Tak, bo rysy mają mało pikseli.#Obecna rozdzielczość wystarcza. Brakuje różnych i zgodnych opisów.|Tak, ale trzeba jeszcze większej sieci.#Większa sieć mocniej wykuje jeden wiadukt.
ule|Tak, 94% to dużo.#Tyle samo da odpowiedź „nigdy”.|Nie, bo przy 80 ulach nie da się nic policzyć.#Da się: ile z pięciu rojeń wykryto.
znamiona|Accuracy na tym samym teście.#Ta sama klinika nie pokaże nic nowego.|Nic, bo 0,97 to prawie ideał.#Wysoki wynik z jednego miejsca jeszcze nic nie gwarantuje.
zegarek|Około 99%, bo tyle wynosi recall.#Recall mówi o chorych, a nie o alarmach.|Około 50%, bo oba wyniki są równe.#Decyduje to, że chorych jest bardzo mało.
turbina|Bo turbiny psują się inaczej niż łożyska.#Nie o to chodzi. Ważne jest, że łożyska zdjęto przed awarią.|Bo 11 przykładów wystarczy, żeby nauczyć sieć.#To bardzo mało, a do tego obraz jest zniekształcony.
piekarnia|200, bo tyle pokazuje kasa.#Kasa nie widzi klientów, którzy odeszli z niczym.|0, bo ten dzień trzeba wyrzucić.#Dzień niesie informację: popyt był co najmniej taki.
opinie|Tak, bo 0,75 to więcej niż 0,4.#To dwie różne miary, nie wolno ich tak porównać.|Nie, bo model nigdy nie jest lepszy od ludzi.#Bywa, tylko z tych liczb to nie wynika.
umowy|Wklejam go, bo pasuje idealnie.#Zmyślone cytaty zwykle pasują idealnie.|Pytam model jeszcze raz, czy jest pewny.#Potwierdzi także zmyślony wyrok.
cv|Tak, bo model nie widzi płci.#Widzi ją pośrednio, na przykład po uczelni.|Tak, jeśli accuracy jest wysokie.#Accuracy ukrywa różnice między grupami.
basen|Tak, 30 na 30 to 100% skuteczności.#Przy 30 próbach prawdziwy wynik może być dużo niższy.|Tak, ale tylko poza sezonem.#Tonący człowiek zachowuje się inaczej niż manekin przez cały rok.
powodz|Bo Dice nie działa na zdjęciach miast.#Miara działa. Zmieniły się dane.|Nie będzie gorzej, 0,93 to bardzo dużo.#Doliny nie mówią, co będzie między budynkami.
logi|Tak, 0,1% to prawie nic.#Od 12 milionów to 12 tysięcy alarmów.|Tak, jeśli recall wynosi 100%.#Zespół i tak nie przejrzy wszystkich alarmów.
woda|Skażenie, bo chlor nie rośnie sam.#Czujnik może się powoli rozjechać.|Awaria, więc można wyłączyć alarm.#Najpierw trzeba to potwierdzić.
spaw|Tak, 0,85 to dobry wynik.#Średnia może ukryć słabe pęknięcia.|Nie, mAP musi przekroczyć 0,95.#Nie ma takiej granicy. Liczy się najgroźniejsza wada.
urzad|Bo model nie potrafi się nauczyć języka prawniczego.#Potrafi, tylko zapamięta też stare przepisy.|Bo dostrajanie zawsze psuje model.#Nie zawsze. Tu wiedza zmienia się za szybko.
regaly|Tak, inaczej nie zauważy braku.#Brak wygląda podobnie dla każdego produktu.|Tak, ale wystarczy 100 zdjęć na produkt.#To 2 miliony zdjęć i nadal złe pytanie.
szkody|Kontrolerzy pracują wolniej niż model.#To zaleta, a nie pułapka.|Model na pewno jest przeuczony.#Może działać dobrze i nadal uczyć się złej rzeczy.
kaszel|Kaszel chorych jest naprawdę tak inny.#Wynik jest podejrzanie dobry. Najpierw sprawdź dane.|Z dużej sieci i długiego treningu.#Sieć znalazła skrót w nagraniach.
autobus|Pasażerowie nie rozumieją prognoz.#Skargi mają powód, którego średnia nie pokazuje.|Błąd trzeba zmniejszyć do minuty.#Można to zrobić i nadal mieć fatalne godziny szczytu.
kombajn|Tak, jeśli recall ludzi wynosi 99%.#Jedna pomyłka na sto to za dużo.|Tak, jeśli dodać klasę „człowiek”.#Jedna awaria sieci wyłączy wtedy wszystko naraz.
grzyby|Tak, jeśli model jest pewny na 99%.#Pewność bywa błędna, a stawką jest życie.|Tak, z małym drukiem o ryzyku.#Drobny druk nikogo nie uratuje.
rafa|Że bielenie wzrosło o dwa punkty.#To mniej niż różnica między biologami.|Że bielenie się zatrzymało.#Tego też nie wiadomo.
rys|97%, bo zdjęć w teście było więcej.#Ten test ma te same tła co trening.|Średnią, czyli 89%.#Średnia z dobrego i złego pomiaru nic nie znaczy.
syrena|Dokładam więcej nagrań prawdziwych syren.#Głośnik odtworzy prawdziwą syrenę.|Podnoszę próg pewności.#Nagranie z głośnika będzie równie pewne.
rozmowy|Tak, więcej danych zawsze pomaga.#Nie, gdy etykiety sobie przeczą.|Tak, ale trzeba też większej sieci.#Większa sieć lepiej wykuje sprzeczności.
mieszkania|Tak, bo błąd jest mały.#Mały błąd względem ogłoszeń, a nie umów.|Tak, jeśli ogłoszeń jest dużo.#Wszystkie mają to samo zawyżenie.
kredyt|Dostaną równie dobrą ocenę.#Model takich ludzi nigdy nie widział.|Model odmówi, więc ryzyka nie ma.#Bank traci dobrych klientów i nigdy się o tym nie dowie.
rowery|Tak, skoro nikt nie wypożyczył.#Nie było czego wypożyczyć.|Tak, więc stację można zamknąć.#To właśnie ten błąd model będzie pogłębiał.
dezinfo|Bo zbiór był za mały.#Większy zbiór starych tematów nie pomoże.|Bo ludzie piszą teraz z większą liczbą błędów.#Głównie zmieniły się tematy.
tory|Że sztucznych będzie za mało.#Można zrobić ich dowolnie dużo. Kłopotem są ślady wklejania.|Na to, żeby były też w teście.#Test ma być prawdziwy.
komorki|To niemożliwe, więc Dice policzono źle.#Możliwe. Dice nie liczy sztuk.|Model pomija co piątą komórkę.#Wtedy spadłby też Dice.
sejsmo|Ogłaszam alarm, bo liczy się każda chwila.#Ciężarówka przy czujniku też tak wygląda.|Ignoruję, bo to na pewno usterka.#Fala może dopiero dotrzeć do sąsiadów.
krowy|Krowa leży, więc wpisuję zero ruchu.#Zero udaje pomiar, którego nie ma.|Obroża spadła, więc pomijam ten dzień.#Krowa może być chora. Trzeba sprawdzić.
dym|Bo model stałby się wolniejszy.#Próg nie wpływa na szybkość.|Bo recall spadnie.#Recall wzrośnie. Problemem są fałszywe alarmy.
faktury|W klasyfikatorze, bo ma 5% błędów.#Pięć procent nie wyjaśnia dwudziestu.|W zbyt małej liczbie kategorii.#Najpierw sprawdź, co dostaje klasyfikator.`.split('\n').forEach(l=>{const i=l.indexOf('|');PC[l.slice(0,i)]=roz(l.slice(i+1))});
for(const h of H)if(PH[h.k]?.length!==2)throw Error('PH '+h.k);for(const c of C)if(PC[c.id]?.length!==2)throw Error('PC '+c.id);
DR.forEach((d,i)=>d.s.slice(0,-1).forEach((s,j)=>{const p=PD[i+'.'+j];if(p===undefined)throw Error('PD '+d.t+j);if(p)for(const x of p)if(!x[2]&&!H.some(h=>h.k===x[0]))throw Error('PD klucz '+x[0]);if(p&&p.some(x=>x[0]===d.s[j+1][0]||x[0]===s[0]&&!x[2]))console.warn('PD powtórka',i,j)}));
}
