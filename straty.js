// DOBÓR FUNKCJI STRATY: hasła, dział z animacjami i pytania „problem → strata”
{const G='Funkcje straty',przed=H.length,X=(...a)=>N(...a,'');
X('bce',G,'Binarna entropia krzyżowa (BCE)','(?:binarn\\p{L}* entropi\\p{L}* krzyżow\\p{L}*|BCE)','Kara dla pytań „tak albo nie”. Mocno boli, gdy model jest pewny i się myli.','Dwie klasy albo wiele etykiet naraz, gdy każda jest osobnym „tak albo nie”.','L = −[ y·ln p + (1 − y)·ln(1 − p) ]','Spam albo nie. Zdjęcie, na którym może być i pies, i kot.','Na wyjściu jest sigmoid, a nie softmax.','Ujemna log-wiarygodność rozkładu Bernoulliego; przy wielu etykietach sumowana po niezależnych wyjściach sigmoid.','Model podaje szansę p. Jeśli prawda to „tak”, kara wynosi −ln p. Przy p = 0,9 to 0,1, a przy p = 0,01 już 4,6. Przy wielu etykietach liczysz to osobno dla każdej i dodajesz.','straty cce focal');
X('cce',G,'Kategoryczna entropia krzyżowa (CCE)','CCE|kategoryczn\\p{L}* entropi\\p{L}* krzyżow\\p{L}*','Kara, gdy poprawna jest dokładnie jedna klasa z wielu.','Zwykła klasyfikacja: gatunek, kategoria zgłoszenia, cyfra.','L = −ln p(prawdziwej klasy)','Cyfry od 0 do 9: na zdjęciu jest tylko jedna.','Na wyjściu softmax, więc szanse sumują się do 1. Gdy etykiet może być kilka naraz, bierz binarną.','Ujemna log-wiarygodność rozkładu kategorycznego na wyjściu softmax.','Patrzysz tylko na szansę, którą model dał prawdziwej klasie. Im mniejsza, tym większa kara. Pozostałe klasy liczą się pośrednio, bo wszystkie szanse muszą dać razem 1.','straty bce focal');
X('mseloss',G,'MSE jako strata','strat\\p{L}* MSE|błąd średniokwadratowy','Kwadrat pomyłki. Dwa razy większy błąd boli cztery razy bardziej.','Prognoza liczby, gdy wielkie pomyłki są naprawdę groźne, a dane czyste.','L = (y − ŷ)²','Pomyłka o 1 kosztuje 1, pomyłka o 10 kosztuje 100.','Uczy przewidywać średnią. Strata MAE uczy przewidywać medianę.','Strata odpowiadająca szumowi gaussowskiemu; minimalizuje ją warunkowa wartość oczekiwana.','Im dalej od prawdy, tym mocniej ciągnie wagi. Dlatego jeden zły pomiar potrafi przestawić cały model.','rmse huber maeloss');
X('maeloss',G,'MAE jako strata','strat\\p{L}* MAE','Sama wielkość pomyłki, bez kwadratu.','Prognoza liczby, gdy w danych są przypadkowe, dziwne wartości.','L = |y − ŷ|','Pomyłka o 10 kosztuje 10 razy więcej niż o 1, a nie 100 razy.','Siła poprawki jest stała, więc blisko celu model lubi skakać.','Strata L1; minimalizuje ją warunkowa mediana.','Każda pomyłka ciągnie z tą samą siłą. Jedna dziwna wartość ma więc tylko jeden głos i nie zepsuje reszty.','mae huber mseloss');
X('huber',G,'Strata Hubera','Huber\\p{L}*','Dla małych pomyłek działa jak MSE, dla dużych jak MAE.','Prognoza liczby, gdy chcesz dokładności, a zdarzają się dziwne pomiary.','½e² gdy |e| ≤ δ, inaczej δ(|e| − ½δ)','Czujnik zwykle działa dobrze, ale raz na jakiś czas pokazuje bzdurę.','Granicę δ ustawiasz sam: od jakiej pomyłki przestajesz karać kwadratem.','Funkcja gładka w zerze i liniowa w ogonach, odporna na obserwacje odstające.','Blisko celu parabola pozwala dojść dokładnie na dno. Daleko od celu prosta nie pozwala jednej bzdurze przejąć sterów.','mseloss maeloss');
X('kwantyl',G,'Strata kwantylowa','strat\\p{L}* kwantylow\\p{L}*|pinball','Pomyłka w jedną stronę kosztuje więcej niż w drugą.','Prognoza z zapasem albo cały przedział zamiast jednej liczby.','L = max( q·e, (q − 1)·e ), gdzie e = y − ŷ','q = 0,9: gdy zabraknie bułek, płacisz 9 razy więcej niż za bułkę zbędną.','q = 0,5 daje to samo co MAE, tylko podzielone przez dwa.','Strata, której minimum jest kwantyl rzędu q rozkładu warunkowego.','Ustawiasz q, czyli jak często prawdziwa wartość ma się zmieścić pod prognozą. Dwa modele, z q = 0,1 i q = 0,9, dają przedział, w którym mieści się 80% przypadków.','asym maeloss pufn');
X('focal',G,'Focal loss','focal(?: loss)?','Wycisza łatwe przykłady, żeby model skupił się na trudnych.','Bardzo rzadka klasa, na przykład mały obiekt na wielkim tle.','L = −(1 − p)^γ · ln p, zwykle γ = 2','Oczywiste tło (p = 0,9) waży 100 razy mniej niż w zwykłej entropii.','Gdy etykiety są błędne, focal uparcie uczy się tych błędów, bo wyglądają na trudne.','Entropia krzyżowa skalowana czynnikiem (1 − p)^γ, który tłumi wkład dobrze klasyfikowanych próbek.','Do zwykłej kary dokładasz mnożnik. Dla pewnych i poprawnych odpowiedzi jest prawie zerem, dla trudnych prawie jedynką. Tysiące łatwych kratek tła przestają zagłuszać kilka ważnych.','bce rzad yolo');
X('diceloss',G,'Dice loss','Dice loss|strat\\p{L}* Dice','Karze za to, że maska modelu słabo pokrywa się z prawdziwą.','Segmentacja małych obiektów.','L = 1 − 2|A ∩ B| / (|A| + |B|)','Guz zajmuje 1% obrazu. Pusta maska: 99% dobrych pikseli, ale Dice loss = 1, czyli najgorzej.','Często łączy się ją z entropią krzyżową, bo sama bywa niestabilna przy malutkich maskach.','Różniczkowalna wersja współczynnika Dice liczona na prawdopodobieństwach pikseli.','Nie pyta o każdy piksel osobno, tylko o całe pokrycie. Tło nie wchodzi do wzoru, więc nie da się na nim zarobić.','dice focal unet');
X('giou',G,'Strata IoU i GIoU','GIoU|strat\\p{L}* IoU','Karze ramkę za to, jak słabo pokrywa się z prawdziwą.','Położenie ramek w detekcji.','L = 1 − GIoU','Dwie ramki obok siebie: IoU = 0 i nie wiadomo, gdzie iść. GIoU mówi: przysuń się.','Detektor ma kilka strat naraz: jedną za ramkę, drugą za klasę, trzecią za pewność.','1 − GIoU, gdzie GIoU odejmuje od IoU udział pustego miejsca w najmniejszym prostokącie obejmującym obie ramki.','Sama strata IoU jest płaska, gdy ramki się nie stykają. GIoU dolicza puste miejsce między nimi, więc model wie, w którą stronę przesunąć ramkę.','iou yolo focal');
X('triplet',G,'Triplet i contrastive loss','triplet(?: loss)?|contrastive(?: loss)?','Przyciąga podobne przykłady i odpycha różne.','Porównywanie: ta sama osoba czy nie, podobne produkty, mało zdjęć na klasę.','L = max(0, d(A, P) − d(A, N) + m)','Dwa zdjęcia Ani mają leżeć blisko siebie, a zdjęcie Bartka daleko.','Sieć nie podaje klasy, tylko punkt na mapie podobieństwa.','Strata metryczna na trójkach kotwica–pozytyw–negatyw z marginesem m.','Bierzesz trzy zdjęcia: Anię, drugą Anię i kogoś innego. Kara znika dopiero wtedy, gdy obca osoba leży dalej od Ani niż jej własne zdjęcie, i to z zapasem m.','fewshot emb');
for(const h of H.slice(przed))h.zr=undefined;
DR.push({t:'Funkcja straty: którą wybrać?',z:'',i:'Zadaj dwa pytania: co model ma oddać i która pomyłka boli najbardziej.',s:[
['bce','Pytanie „tak albo nie”. Pewna i błędna odpowiedź kosztuje najwięcej.','Klas jest dziesięć, a poprawna tylko jedna. Osobne „tak albo nie” tego nie pilnuje.'],
['cce','Jedna dobra klasa z wielu. Kara zależy od szansy, którą dostała.','Wynikiem bywa liczba, a nie klasa. Pomyłka o 1 i o 100 to nie to samo.'],
['mseloss','Kwadrat pomyłki. Wielki błąd boli najbardziej.','Jeden zepsuty pomiar przejmuje stery.'],
['maeloss','Pomyłka bez kwadratu. Dziwny pomiar ma jeden głos, jak każdy.','Blisko celu ciągnie tak samo mocno jak daleko, więc trudno trafić dokładnie.'],
['huber','Z bliska jak MSE, z daleka jak MAE.','Traktuje tak samo pomyłkę w górę i w dół.'],
['kwantyl','Pomyłka w jedną stronę kosztuje więcej.','To nadal strata dla liczb. Na zdjęciu z rzadkim obiektem kłopot jest inny: zalewa Cię tło.'],
['focal','Łatwe przykłady prawie się nie liczą. Zostają trudne.','Nadal ocenia każdy punkt osobno, a Tobie zależy na całym kształcie.'],
['diceloss','Liczy się pokrycie całej maski. Na tle nie da się zarobić.','Czasem nie potrzebujesz maski, tylko dobrze ustawionej ramki.'],
['giou','Mówi ramce, w którą stronę się przesunąć, nawet gdy nie trafiła.','A gdy klas jest tysiąc, po dwa zdjęcia na każdą? Wtedy lepiej porównywać.'],
['triplet','Podobne do siebie, różne od siebie.','Trzeba dobrze dobierać trójki. Łatwe niczego nie uczą.']]});
for(const [k,,o] of DR.at(-1).s)H.find(h=>h.k===k).o=o;

// sceny
const c=(i,cx,cy,r=6,f='a',o=1)=>({i,k:'circle',n:{cx,cy,r},f,o}),r=(i,x,y,w,h,f='w',o=1,rx=4)=>({i,k:'rect',n:{x,y,width:Math.max(0,w),height:Math.max(0,h),rx},f,o}),l=(i,x1,y1,x2,y2,f='k',w=3,o=1,d='')=>({i,k:'line',n:{x1,y1,x2,y2},f,w,o,d}),t=(i,x,y,s,z=14,f='k',a='middle')=>({i,k:'text',n:{x,y,'font-size':z},f,o:1,s:String(s),a}),p=(i,q,f='a',w=4,o=1)=>({i,k:'path',q,f,w,o,wy:0});
const pl=(x,m=1)=>x.toFixed(m).replace('.',','),kr=(i,f,F='a',o=1)=>p(i,Array.from({length:61},(_,j)=>{const e=-3+j/10;return [160+e*42,162-f(e)*30]}).filter(q=>q[1]>=20),F,4,o),os=[l('os',28,163,292,163,'s',2),t('ox',160,182,'prognoza trafiona',13,'s'),t('l0',28,182,'za nisko',13,'s','start'),t('l1',292,182,'za wysoko',13,'s','end')];
const para=(p1,y,n)=>{const L=-Math.log(p1);return [t('py',90,30,`prawda: ${y}`,15),r('b',60,165-p1*110,60,p1*110,'a'),t('bv',90,157-p1*110,Math.round(p1*100)+'%',15),t('bn',90,184,n,14),t('kt',230,30,'kara',15),r('k',200,165-Math.min(L,4.6)*22,60,Math.min(L,4.6)*22,'e'),t('kv',230,157-Math.min(L,4.6)*22,pl(L),15)]};
SC.bce=[['To jest spam. Model daje 90%. Kara mała.',para(.9,'spam','szansa na spam')],['Daje 1%, więc jest pewny i się myli. Kara ogromna.',para(.01,'spam','szansa na spam')],['Kilka etykiet naraz? Każda to osobne „tak albo nie”.',[['pies',.9],['kot',.8],['auto',.05]].flatMap(([s,v],i)=>[r('e'+i,45+i*85,150-v*100,60,v*100,v>.5?'g':'n'),t('et'+i,75+i*85,172,s,15),t('ev'+i,75+i*85,142-v*100,Math.round(v*100)+'%',15)]).concat(t('su',160,194,'nie muszą dawać razem 100%',14,'s'))]];
const kl=(q)=>[...q.map((v,i)=>[r('c'+i,28+i*54,140-v*100,44,v*100,i===2?'g':'n'),t('ct'+i,50+i*54,160,i+1,15),t('cv'+i,50+i*54,132-v*100,Math.round(v*100)+'%',13)]).flat(),t('w',160,188,`kara za „3”: ${pl(-Math.log(q[2]))}`,17,'e')];
SC.cce=[['Na zdjęciu jest cyfra 3. Szanse dają razem 100%.',kl([.05,.1,.7,.1,.05])],['Liczy się tylko to, ile dostała trójka.',kl([.1,.55,.2,.1,.05])]];
SC.mseloss=[['W środku prognoza trafiona. Im dalej, tym większa kara.',[...os,kr('m',e=>e*e)]],['Pomyłka 1 kosztuje 1. Pomyłka 2 kosztuje już 4.',[...os,kr('m',e=>e*e),c('a',202,132,8,'o'),t('at',216,130,'1',16,'k','start'),c('b',244,42,8,'e'),t('bt',258,46,'4',16,'k','start')]]];
SC.maeloss=[['Szara to MSE. Niebieska to MAE: prosta, bez kwadratu.',[...os,kr('m',e=>e*e,'n',.6),kr('a',e=>Math.abs(e))]],['Zepsuty pomiar daleko od reszty: MAE nie wpada w panikę.',[...os,kr('m',e=>e*e,'n',.6),kr('a',e=>Math.abs(e)),c('q',160+2.8*42,162-2.8*30,8,'g'),t('qt',160+2.8*42,162-2.8*30-14,'2,8',15),t('q2',250,20,'MSE: 7,8',14,'s')]]];
const hub=d=>e=>Math.abs(e)<=d?.5*e*e:d*(Math.abs(e)-.5*d);
SC.huber=[['Z bliska parabola, z daleka prosta.',[...os,kr('h',hub(1),'g')]],['Przesuń granicę między jednym a drugim.',v=>[...os,r('st',160-v*4.2,20,v*8.4,143,'g',.16,0),kr('h',hub(v/10),'g')],[3,28,1,10,'Granica δ']]];
SC.kwantyl=[['Za mało bułek boli bardziej niż za dużo.',[...os,kr('k',e=>e<0?-.9*e*1.6:.1*e*1.6,'o'),t('a',76,50,'brakło',15,'e'),t('b',250,130,'zostało',15,'g')]],['Zmień q i zobacz, która strona robi się stroma.',v=>[...os,kr('k',e=>(e<0?-(v/100)*e:(1-v/100)*e)*1.6,'o'),t('w',160,20,v>55?'model będzie zawyżał':v<45?'model będzie zaniżał':'obie strony po równo',15)],[10,90,10,90,'q w procentach']]];
const fo=g=>[l('ox2',35,160,290,160,'s',2),t('fx',162,182,'szansa dana dobrej klasie',13,'s'),p('z',Array.from({length:50},(_,j)=>{const x=.02+j*.02;return [35+x*255,160+Math.log(x)*34]}),'n',3,.7),p('f',Array.from({length:50},(_,j)=>{const x=.02+j*.02;return [35+x*255,160+Math.log(x)*34*(1-x)**g]}),'a',4)];
SC.focal=[['Tysiąc łatwych kratek tła i jedna trudna z obiektem.',[...Array(77).keys()].map(i=>r('g'+i,29+(i%11)*24,16+(i/11|0)*24,22,22,i===38?'o':'n',i===38?1:.45,3))],['Focal prawie wycisza łatwe. Zostaje trudna.',[...Array(77).keys()].map(i=>r('g'+i,29+(i%11)*24,16+(i/11|0)*24,22,22,i===38?'o':'n',i===38?1:.08,3))],['Szara to zwykła entropia. Zwiększ γ: pewne odpowiedzi spadają do zera.',v=>fo(v/2),[0,8,1,4,'γ razy 2']]];
SC.diceloss=[['Mały guz na wielkim zdjęciu.',[r('t',50,15,220,150,'w',1,8),c('g',200,70,12,'e')]],['Pusta maska: 99% pikseli dobrze. Entropia prawie zadowolona.',[r('t',50,15,220,150,'w',1,8),c('g',200,70,12,'e',.35),t('w',160,190,'piksele: 99% dobrze',17,'g')]],['Dice loss widzi, że pokrycia nie ma wcale.',[r('t',50,15,220,150,'w',1,8),c('g',200,70,12,'e',.35),t('w',160,190,'Dice loss = 1, najgorzej',17,'e')]]];
const ra=(i,x,y,w,h,f)=>p(i,[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],f,4);
SC.giou=[['Zielona to prawda, pomarańczowa to model. Nie stykają się.',[ra('a',40,55,80,70,'g'),ra('b',205,55,80,70,'o'),t('w',160,165,'IoU = 0',18,'e')]],['Szary prostokąt obejmuje obie. GIoU karze za puste miejsce.',[r('p',38,53,249,74,'n',.35,0),ra('a',40,55,80,70,'g'),ra('b',205,55,80,70,'o'),t('w',160,165,'za dużo pustego',17,'e')]],['Przysuń ramkę. GIoU rośnie, zanim ramki się dotkną.',v=>{const x=205-v,I=Math.max(0,120-x)*70,U=2*5600-I,C2=(x+80-40)*70,g=I/U-(C2-U)/C2;return [r('p',38,53,x+80-36,74,'n',.35,0),ra('a',40,55,80,70,'g'),ra('b',x,55,80,70,'o'),t('w',160,165,`IoU ${pl(I/U,2)}   GIoU ${pl(g,2).replace('-','−')}`,18)]},[0,165,5,0,'Przesunięcie']]];
const tri=(P,Q)=>[l('d1',90,100,...P,'g',4),l('d2',90,100,...Q,'e',3,1,'6 5'),c('A',90,100,13,'a'),t('At',90,136,'Ania',14),c('P',...P,13,'a'),t('Pt',P[0],P[1]-20,'też Ania',14),c('N',...Q,13,'o'),t('Nt',Q[0],Q[1]+32,'Bartek',14)];
SC.triplet=[['Na początku Bartek leży bliżej Ani niż jej drugie zdjęcie.',tri([250,55],[165,135])],['Strata przyciąga zdjęcia Ani i odpycha Bartka.',tri([190,65],[215,140])],['Koniec: Ania blisko, Bartek daleko, z zapasem.',tri([140,72],[275,150])]];
}
// PYTANIA. ST: klucz → [nazwa, co na wyjściu]
const ST={bce:['BCE (binarna entropia krzyżowa)','sigmoid'],cce:['CCE (kategoryczna entropia krzyżowa)','softmax'],mseloss:['MSE loss','zwykła liczba'],maeloss:['MAE loss','zwykła liczba'],huber:['Huber loss','zwykła liczba'],kwantyl:['Quantile loss (strata kwantylowa)','zwykła liczba, osobna dla każdego q'],focal:['Focal loss','sigmoid'],wbce:['Weighted BCE (z wagą rzadkiej klasy)','sigmoid'],det:['GIoU loss za ramkę + focal loss za „jest czy nie ma”','cztery liczby ramki i szansa klasy'],diceloss:['Dice loss (często razem z entropią)','sigmoid dla każdego piksela'],giou:['GIoU loss','cztery liczby ramki'],triplet:['Triplet loss','wektor podobieństwa'],vae:['MSE i dywergencja KL','odtworzony obraz oraz średnia i rozrzut kodu'],wce:['Weighted CCE (z wagami klas)','softmax']};
const SQ=[
['Mail: spam albo nie. Obu rodzajów jest podobnie dużo.','bce',['mseloss','triplet'],'Dwie możliwości i jedna szansa. To klasyczne „tak albo nie”.'],
['Zdjęcie pisma: jedna z dziesięciu cyfr.','cce',['bce','maeloss'],'Dobra jest dokładnie jedna klasa, więc szanse mają dawać razem 100%.'],
['Film dostaje etykiety: komedia, romans, przygoda. Może mieć kilka naraz.','bce',['cce','triplet'],'Etykiety się nie wykluczają. Każda to osobne „tak albo nie”, a softmax kazałby im rywalizować.'],
['Rentgen: zaznacz, które z 14 chorób widać. Pacjent może mieć trzy.','bce',['cce','giou'],'Kilka odpowiedzi naraz, więc 14 osobnych wyjść z sigmoidem.'],
['Prognoza temperatury na jutro. Dane czyste, wielka pomyłka jest bardzo zła.','mseloss',['bce','cce'],'Wynikiem jest liczba, a kwadrat mocno karze wielkie pomyłki.'],
['Cena mieszkania. W danych jest trochę ofert z dopisanym przez pomyłkę zerem.','maeloss',['mseloss','cce'],'Takie bzdury po podniesieniu do kwadratu przejęłyby cały model. MAE daje każdej tylko jeden głos.'],
['Położenie robota z czujnika. Zwykle dokładny, czasem pokaże bzdurę. Chcesz trafiać co do milimetra.','huber',['mseloss','cce'],'Z bliska działa jak MSE, więc trafia dokładnie. Z daleka jak MAE, więc bzdura nic nie zepsuje.'],
['Ile bułek zamówić. Pusta półka kosztuje dużo więcej niż bułka, która zostanie.','kwantyl',['mseloss','maeloss'],'Pomyłki w dwie strony kosztują inaczej. Ustawiasz q powyżej 0,5 i model zostawia zapas.'],
['Szef chce nie jednej liczby, tylko zakresu, w którym zmieści się zużycie prądu.','kwantyl',['mseloss','huber'],'Uczysz dwa kwantyle, na przykład 0,1 i 0,9. Razem dają przedział.'],
['Oszustwo jest jedno na tysiąc przelewów. Większość zwykłych przelewów jest oczywista.','focal',['mseloss','triplet'],'Focal wycisza oczywiste przypadki, więc nie zagłuszą rzadkich oszustw. Dobrą odpowiedzią byłaby też entropia z wagami klas.'],
['Pięć kategorii usterek. Jedna ma 50 przykładów, reszta po 2 tysiące.','wce',['mseloss','bce'],'Kategoria jest jedna, więc zostaje entropia kategoryczna. Waga sprawia, że pomyłka przy rzadkiej usterce boli mocniej.'],
['Obrysuj guz, który zajmuje 1% zdjęcia.','diceloss',['mseloss','cce'],'Liczy się pokrycie całego kształtu. Pusta maska nie zarobi na tle.'],
['Policz powierzchnię rdzy. Zaznaczasz piksele, a rdzy jest mało.','diceloss',['maeloss','giou'],'Wynikiem jest maska, a obiekt jest mały. GIoU jest dla ramek.'],
['Detektor aut: jak ustawić ramkę dokładnie na aucie?','giou',['cce','diceloss'],'Oceniasz pokrycie ramek. GIoU podpowiada kierunek nawet wtedy, gdy ramki się nie stykają.'],
['Detektor sprawdza 100 tysięcy miejsc na zdjęciu, a obiekty są w pięciu. Jak ocenić „jest czy nie ma”?','focal',['mseloss','giou'],'Prawie wszystko to łatwe tło. Focal je wycisza. Tak rozwiązano to w detektorze RetinaNet.'],
['Bramka porównuje twarz z dowodem. Nowe osoby dochodzą codziennie.','triplet',['cce','bce'],'Klas ciągle przybywa, więc nie uczysz nazwisk, tylko podobieństwa.'],
['Sklep: znajdź produkt najbardziej podobny do zdjęcia klienta.','triplet',['cce','mseloss'],'Podobne rzeczy mają leżeć blisko siebie. Potem szukasz najbliższego punktu.'],
['Autoenkoder ma odszumić zdjęcie i oddać czyste piksele.','mseloss',['cce','triplet'],'Każdy piksel to liczba, a odpowiedzią jest czysty oryginał. MAE też by się nadało i daje ostrzejszy obraz.'],
['VAE: masz odtworzyć obraz i zostawić w kodzie porządek, żeby dało się losować nowe.','vae',['cce','giou'],'Dwa cele, dwie straty. MSE pilnuje obrazu, a KL układa kody w jedną zwartą chmurę.'],
['Model językowy zgaduje następny token z listy 50 tysięcy.','cce',['mseloss','diceloss'],'To zwykła klasyfikacja, tylko klas jest bardzo dużo. Dobry jest jeden token.'],
['Ile dni wytrzyma łożysko. Najgorzej, gdy model obieca za dużo.','kwantyl',['mseloss','cce'],'Zawyżenie boli bardziej, więc q ustawiasz poniżej 0,5. Prognoza będzie ostrożna.'],
['Ocena jakości od 1 do 5 gwiazdek. Chcesz, żeby pomyłka o 3 gwiazdki bolała bardziej niż o jedną.','mseloss',['cce','triplet'],'Zwykła entropia nie wie, że 5 leży daleko od 1. Gdy traktujesz ocenę jak liczbę, odległość ma znaczenie.'],
['Zegarek: rytm serca prawidłowy albo nie. Chorych 3 na 1000.','focal',['maeloss','cce'],'Rzadka klasa i mnóstwo łatwych zdrowych. Potem i tak ustawiasz próg według kosztu pomyłek.']];
const SCIAGA=[['Tak albo nie','bce'],['Jedna klasa z wielu','cce'],['Kilka etykiet naraz','bce'],['Jedna z klas jest rzadka','wce'],['Rzadki obiekt, dużo łatwego tła','focal'],['Liczba, czyste dane','mseloss'],['Liczba, dziwne wartości w danych','maeloss'],['Liczba, dokładnie i odpornie','huber'],['Pomyłki w dwie strony kosztują inaczej','kwantyl'],['Maska małego obiektu','diceloss'],['Ramka','giou'],['Podobieństwo, mało zdjęć na klasę','triplet'],['Generowanie z VAE','vae']];
// strata do każdego przypadku: [klucz, dlaczego]
const SZLE={bce:['mseloss','giou'],cce:['bce','mseloss'],wce:['mseloss','giou'],wbce:['mseloss','giou'],focal:['mseloss','triplet'],diceloss:['giou','mseloss'],det:['diceloss','mseloss'],kwantyl:['mseloss','cce'],huber:['mseloss','cce'],mseloss:['cce','bce']};
const SC2={
sortownia:['det','baterii na taśmie jest mało, a pustego miejsca bardzo dużo'],
pole:['diceloss','liczy się powierzchnia chorych plam, a zdrowe pole zajmuje większość zdjęcia'],
butelki:['focal','wadliwa jest jedna butelka na kilka tysięcy, a większość dobrych jest oczywista'],
silnik:['wbce','awarii jest garstka, więc pomyłka przy awarii musi kosztować więcej'],
las:['bce','piła jest na nagraniu albo jej nie ma'],
droga:['det','trzeba dobrze ustawić ramki, a większość ulicy jest pusta'],
przelew:['focal','oszustwo jest jedno na tysiące, a zwykłe przelewy łatwo rozpoznać'],
energia:['mseloss','najdroższe są wielkie pomyłki w szczycie, a kwadrat karze je najmocniej'],
zgl:['wce','kategoria jest jedna z pięciu, a pominięta awaria krytyczna ma boleć mocniej'],
szklarnia:['wce','ocena jest jedna z trzech, a spóźniona interwencja ma kosztować więcej'],
most:['diceloss','rysa ma kilka pikseli szerokości, a reszta to beton'],
ule:['wbce','rój szykuje się tylko w 5 ulach z 80'],
znamiona:['wbce','czerniak to jedno zdjęcie na sto, a jego przeoczenie jest najgroźniejsze'],
zegarek:['focal','chorych jest kilku na tysiąc, a zapis zdrowych jest zwykle oczywisty'],
turbina:['kwantyl','obiecanie za wielu dni kosztuje dużo więcej niż za małej liczby, więc q ustawiasz poniżej 0,5'],
piekarnia:['kwantyl','pusta półka kosztuje więcej niż bułka, która zostanie, więc q ustawiasz powyżej 0,5'],
opinie:['bce','opinia jest prawdziwa albo kupiona, a fałszywe alarmy pilnujesz potem progiem'],
umowy:['wce','punkt trafia do jednej z trzech grup, a niedozwolonych jest najmniej i są najważniejsze'],
cv:['bce','zaprosić albo nie. Pamiętaj, że sama strata nie naprawi uprzedzeń w dawnych decyzjach'],
basen:['det','trzeba dokładnie wskazać osobę, a większość kadru to pusta woda'],
powodz:['diceloss','liczy się pokrycie zalanego terenu, a nie pojedyncze piksele'],
logi:['focal','włamań jest 38 na miliony zwykłych, łatwych logowań'],
woda:['wbce','skażeń było sześć w dziesięć lat, więc ich pominięcie musi kosztować więcej'],
spaw:['det','trzeba wskazać miejsce wady, a prawie cała spoina jest dobra'],
urzad:['cce','sprawa trafia do jednej z wielu procedur'],
regaly:['det','trzeba wskazać puste miejsce, a większość półki jest pełna'],
szkody:['wbce','podejrzana jest jedna szkoda na 150'],
kaszel:['bce','zlecić badanie albo nie. Ostrożność ustawiasz potem progiem'],
autobus:['kwantyl','gorzej, gdy autobus odjedzie wcześniej, niż obiecano, więc podajesz ostrożny, wcześniejszy czas'],
kombajn:['det','ramię musi trafić w jabłko, a większość kadru to liście'],
grzyby:['wce','gatunek jest jeden, ale śmiertelnie trujący ma mało zdjęć i musi ważyć więcej'],
rafa:['diceloss','wynikiem jest powierzchnia zbielałych miejsc'],
rys:['wce','grupa jest jedna z trzech, a ryś trafia się raz na tysiące zdjęć'],
syrena:['bce','syrena jest albo jej nie ma'],
rozmowy:['bce','rozmowa jest nerwowa albo spokojna. Przy niezgodnych etykietach focal uczyłby się błędów'],
mieszkania:['huber','w ogłoszeniach zdarzają się bzdurne ceny, a zwykłe chcesz trafiać dokładnie'],
kredyt:['wbce','nie spłaca 3 na 100 osób, więc ta klasa potrzebuje większej wagi'],
rowery:['kwantyl','gorzej obiecać rowery, których nie będzie, więc q ustawiasz poniżej 0,5'],
dezinfo:['bce','wpis wymaga sprawdzenia albo nie'],
tory:['det','przeszkoda to kilka pikseli, a reszta kadru jest pusta'],
komorki:['diceloss','liczy się pokrycie kształtu komórek. Brzegi warto karać mocniej, żeby sąsiedzi się nie sklejali'],
sejsmo:['focal','przez dziesięć lat były prawie same spokojne, łatwe chwile i siedem silnych trzęsień'],
krowy:['wbce','zachorowań jest 34 w roku, a ich przeoczenie kosztuje najwięcej'],
dym:['det','trzeba wskazać mały dym na wielkim horyzoncie'],
faktury:['cce','faktura trafia do jednej kategorii kosztu']};
