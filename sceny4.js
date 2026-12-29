// brakujące pokazy do haseł, które na egzaminie wracają najczęściej
{
const c=(i,x,y,r=6,f='a',o=1)=>({i,k:'circle',n:{cx:x,cy:y,r},f,o}),r=(i,x,y,w,h,f='w',o=1,rx=4)=>({i,k:'rect',n:{x,y,width:Math.max(0,w),height:Math.max(0,h),rx},f,o}),
l=(i,x1,y1,x2,y2,f='k',w=3,o=1,d='')=>({i,k:'line',n:{x1,y1,x2,y2},f,w,o,d}),t=(i,x,y,s,z=14,f='k',o=1,a='middle')=>({i,k:'text',n:{x,y,'font-size':z},f,o,s:String(s),a}),
p=(i,q,f='a',w=3,o=1,wy=0)=>({i,k:'path',q:q.map(([x,y])=>[+x.toFixed(1),+y.toFixed(1)]),f,w,o,wy}),
e=(i,x,y,a,b,f='a',o=.25,ob=0)=>({i,k:'ellipse',n:{cx:x,cy:y,rx:a,ry:b,ob},f,o});
let z=7;const los=()=>(z=(z*16807)%2147483647)/2147483647,nor=()=>Math.sqrt(-2*Math.log(los()+1e-9))*Math.cos(6.283*los()),chm=(n,x,y,a,b,s)=>{z=s;return Array.from({length:n},()=>[x+a*nor(),y+b*nor()])};
const kr=(i,q,f='a',R=6,o=1)=>q.map(([x,y],j)=>c(i+j,x,y,R,f,o)),os=(a='',b='')=>[l('ox',30,175,305,175,'s',2),l('oy',30,175,30,15,'s',2),t('ax',300,194,a,13,'s',1,'end'),t('ay',36,20,b,13,'s',1,'start')];
const sia=(i,M,x,y,s,f='k',m=1)=>M.flatMap((w,j)=>[...w].map((v,k)=>r(i+j+'_'+k,x+k*s,y+j*s,s-1,s-1,f,Math.max(.07,(+v)*m),1)));
const blok=(i,x,y,w,h,s,f='w',o=1,tf='k')=>[r(i,x,y,w,h,f,o,7),t(i+'t',x+w/2,y+h/2+5,s,14,tf,o)],strz=(i,x1,y1,x2,y2,f='k',o=1)=>{const a=Math.atan2(y2-y1,x2-x1);return [l(i,x1,y1,x2,y2,f,3,o),l(i+'a',x2,y2,x2-8*Math.cos(a-.6),y2-8*Math.sin(a-.6),f,3,o),l(i+'b',x2,y2,x2-8*Math.cos(a+.6),y2-8*Math.sin(a+.6),f,3,o)]};
const slup=(i,x,v,w,f,s,y0=165,H=120)=>[r(i,x,y0-v*H,w,v*H,f,1,3),t(i+'n',x+w/2,y0+18,s,13),t(i+'v',x+w/2,y0-v*H-6,Math.round(v*100)+'%',14)];
const wyk=(i,f,k='a',w=3,o=1,a=30,b=300,n=40)=>p(i,Array.from({length:n+1},(_,j)=>{const x=j/n;return [a+(b-a)*x,175-150*f(x)]}),k,w,o);
const pl=(x,m=1)=>x.toFixed(m).replace('.',',').replace('-','−');
SC.umap??=SC['t-SNE'];SC.isomap??=SC.Isomap;SC.aerodz??=SC['Autoenkoder konwolucyjny'];
// TP FP FN: próg na osi
{const A=[[55,0],[85,0],[115,0],[150,1],[175,0],[205,1],[235,1],[270,1]],osi=[l('o',30,120,295,120,'s',2),t('o1',30,145,'model: „raczej nie”',12,'s',1,'start'),t('o2',295,145,'„raczej tak”',12,'s',1,'end')];
SC.fpfn=[['Osiem próbek. Czerwone są naprawdę chore.',[...osi,...A.map(([x,y],j)=>c('p'+j,x,105,9,y?'e':'n'))]],
['Ustaw próg i zobacz, jak zmieniają się pomyłki.',v=>{const n=(y,g)=>A.filter(q=>q[1]===y&&(q[0]>v)===g).length;return [...osi,...A.map(([x,y],j)=>c('p'+j,x,105,9,y?'e':'n')),l('pr',v,60,v,128,'a',4),t('pt',v,52,'alarm od tego miejsca',12,'a',1,v<110?'start':v>220?'end':'middle'),t('tp',60,180,'TP '+n(1,true),17,'g'),t('fp',160,180,'FP '+n(0,true),17,'o'),t('fn',260,180,'FN '+n(1,false),17,'e')]},[40,285,5,190,'Próg']]]}
// mAP
SC.map=[['Dla każdej klasy liczysz osobno pole pod krzywą, czyli AP.',[...slup('a',50,.9,55,'a','auto'),...slup('b',132,.6,55,'a','rower'),...slup('c',215,.3,55,'a','pies')]],
['mAP to średnia z nich. Słaba klasa ciągnie wynik w dół.',v=>[...slup('a',50,.9,55,'a','auto'),...slup('b',132,.6,55,'a','rower'),...slup('c',215,v/100,55,'o','pies'),l('m',40,165-120*(1.5+v/100)/3,280,165-120*(1.5+v/100)/3,'e',3,1,'6 6'),t('mt',160,20,'mAP = '+pl((1.5+v/100)/3,2),17,'e')],[0,95,5,30,'AP psa']]];
// walidacja krzyżowa
{const P=k=>Array.from({length:5},(_,w)=>w).flatMap(w=>Array.from({length:5},(_,j)=>r('k'+w+j,62+j*47,24+w*30,43,24,w===j?'o':'a',w<k?1:.12))).concat(Array.from({length:5},(_,w)=>t('w'+w,34,41+w*30,'próba '+(w+1),11,'s',w<k?1:.3)));
SC.cv=[['Dane dzielisz na 5 części. Jedna to test, cztery uczą.',P(1)],['Potem testem jest następna część. Uczysz od nowa.',P(3)],['Każda część raz była testem. Wynik to średnia z pięciu.',[...P(5),t('s',160,194,'średnia ± rozrzut',15,'g')]]]}
// gini
SC.gini=[['Zmieniaj skład grupy. Mieszanka pół na pół to największy bałagan.',v=>{const q=v/10,g=1-q*q-(1-q)*(1-q);return [...Array.from({length:10},(_,j)=>c('k'+j,70+(j%5)*45,45+(j/5|0)*40,14,j<v?'a':'o')),r('t',40,130,240,16,'w'),r('b',40,130,240*g*2,16,'e'),t('g',160,175,'Gini = '+pl(g,2),18)]},[0,10,1,5,'Ile niebieskich']],
['Drzewo szuka pytania, po którym obie grupy są czyste.',[...Array.from({length:10},(_,j)=>c('k'+j,j<5?40+j*22:192+(j-5)*22,75,9,j<5?'a':'o')),r('ra',24,55,120,40,'n',.2,8),r('rb',176,55,120,40,'n',.2,8),t('g1',84,125,'Gini 0',16,'g'),t('g2',236,125,'Gini 0',16,'g')]]];
// bayes
SC.bayes=[['Mail: „WYGRANA, kliknij”. Zaczynasz po równo.',[...slup('s',70,.5,60,'e','spam'),...slup('n',190,.5,60,'a','zwykły')]],
['Słowo „wygrana” jest w spamie 9 razy częstsze. Szansa rośnie.',[...slup('s',70,.9,60,'e','spam'),...slup('n',190,.1,60,'a','zwykły'),t('w',160,22,'wygrana ×9',15)]],
['„Kliknij” jest 4 razy częstsze. Mnożysz dalej i masz 97%.',[...slup('s',70,.97,60,'e','spam'),...slup('n',190,.03,60,'a','zwykły'),t('w',160,22,'×9 ×4 = ×36',15)]]];
// regresja liniowa
{const Q=[[60,150],[95,128],[130,124],[165,95],[200,88],[240,58],[275,52]];
SC.regr=[['Każda kropka to mieszkanie: metraż i cena.',[...os('metraż','cena'),...kr('q',Q)]],
['Obracaj linię. Czerwone odcinki to pomyłki, mają być krótkie.',v=>{const m=-v/100,f=x=>99+m*(x-166);return [...os('metraż','cena'),l('li',40,f(40),295,f(295),'g',4),...Q.map(([x,y],j)=>l('e'+j,x,y,x,f(x),'e',2)),...kr('q',Q),t('b',160,16,'średni błąd: '+pl(Q.reduce((a,[x,y])=>a+Math.abs(y-f(x)),0)/7/4,1),14,'e')]},[0,50,2,14,'Nachylenie']]]}
// detekcja
SC.detek=[['Zdjęcie ulicy. Ma być widać co i gdzie.',[r('u',20,20,280,150,'w'),r('au',50,95,90,40,'n',1,12),c('r1',215,120,14,'n'),c('r2',250,120,14,'n')]],
['Dla każdego obiektu: ramka, nazwa i pewność.',[r('u',20,20,280,150,'w'),r('au',50,95,90,40,'n',1,12),c('r1',215,120,14,'n'),c('r2',250,120,14,'n'),...[['a',44,88,102,53,'a'],['b',195,100,76,40,'o']].flatMap(([i,x,y,w,h,f])=>[l(i+1,x,y,x+w,y,f),l(i+2,x+w,y,x+w,y+h,f),l(i+3,x+w,y+h,x,y+h,f),l(i+4,x,y+h,x,y,f)]),t('ta',95,80,'auto 96%',14,'a'),t('tb',233,92,'rower 81%',14,'o')]]];
// wagi klas
SC.rzad=[['Na 95 zwykłych jest 5 rzadkich. Zwykłe rządzą karą.',[r('a',40,60,228,40,'a',1,3),r('b',268,60,12,40,'e',1,3),t('x',160,45,'udział w całej karze',14,'s'),t('ta',154,125,'zwykłe',14,'a'),t('tb',274,125,'rzadkie',14,'e')]],
['Zwiększ wagę rzadkiej klasy. Przy 19 obie liczą się po równo.',v=>{const q=5*v/(95+5*v),W=240*(1-q);return [r('a',40,60,W,40,'a',1,3),r('b',40+W,60,240-W,40,'e',1,3),t('x',160,45,'udział w całej karze',14,'s'),t('ta',40,125,'zwykłe '+Math.round(100-100*q)+'%',14,'a',1,'start'),t('tb',280,125,'rzadkie '+Math.round(100*q)+'%',14,'e',1,'end')]},[1,19,1,6,'Waga rzadkiej']]];
// ridge
{const W=[.95,-.8,.6,-.4,.15];SC.ridge=[['Wagi modelu. Wielkie wagi to zwykle wkuwanie szumu.',W.flatMap((w,j)=>[r('w'+j,55+j*44,w>0?95-w*75:95,30,Math.abs(w)*75,w>0?'a':'o',1,3)]).concat(l('z',40,95,285,95,'s',2))],
['Zwiększ karę. Wagi maleją, ale żadna nie spada do zera.',v=>W.flatMap((w,j)=>[r('w'+j,55+j*44,w>0?95-w*75/(1+v/4):95,30,Math.abs(w)*75/(1+v/4),w>0?'a':'o',1,3)]).concat(l('z',40,95,285,95,'s',2),t('t',160,190,'L1 (lasso) część by wyzerowało',13,'s')),[0,20,1,6,'Siła kary']]]}
// silhouette
SC.sylw=[['Przesuwaj punkt. Liczysz: jak daleko do swoich, jak daleko do obcych.',v=>{const A=[[60,80],[80,110],[55,120],[90,75]],B=[[240,85],[265,110],[235,120],[270,75]],x=v,y=98,d=G=>G.reduce((a,q)=>a+Math.hypot(q[0]-x,q[1]-y),0)/4,a=d(A),b=d(B),s=(b-a)/Math.max(a,b);return [...kr('a',A,'a',8),...kr('b',B,'o',8),l('la',x,y,71,98,'a',3,.6),l('lb',x,y,252,98,'o',3,.6),c('p',x,y,10,'g'),t('s',160,170,'silhouette = '+pl(s,2),18,s>.5?'g':s>0?'k':'e'),t('o',160,30,'punkt przypisany do niebieskich',13,'s')]},[75,250,5,110,'Położenie']],
['Blisko 1: pasuje. Około 0: na granicy. Poniżej 0: zła grupa.',[l('o',50,100,270,100,'s',4),c('p1',50,100,9,'e'),c('p2',160,100,9,'n'),c('p3',270,100,9,'g'),t('t1',50,130,'−1',16),t('t2',160,130,'0',16),t('t3',270,130,'1',16)]]];
// histogram
{const H0=[0,0,0,1,3,6,8,6,3,1,0,0,0,0,0,0];SC.hist=[['Szare zdjęcie: wszystkie jasności stłoczone w środku.',[...H0.map((h,j)=>r('h'+j,32+j*16,160-h*14,14,h*14,'a',1,2)),t('a',36,182,'ciemne',13,'s',1,'start'),t('b',286,182,'jasne',13,'s',1,'end')]],
['Rozciągnij jasności na całą skalę. Szczegóły zaczynają być widoczne.',v=>[...H0.map((h,j)=>{const x=5.6+(j-6)*(1+v/100*1.35);return r('h'+j,32+Math.max(0,Math.min(15,x+.4))*16,160-h*14,14,h*14,'a',1,2)}),t('a',36,182,'ciemne',13,'s',1,'start'),t('b',286,182,'jasne',13,'s',1,'end')],[0,100,5,60,'Rozciąganie']]]}
// korelacja
{z=5;const N=Array.from({length:22},()=>[nor(),nor()]);SC.korel=[['Przesuwaj. Blisko 1 rosną razem, blisko −1 jedno rośnie, drugie spada.',v=>{const q=v/10,s=Math.sqrt(Math.max(0,1-q*q));return [...os(),...N.map(([a,b],j)=>c('n'+j,Math.max(36,Math.min(300,165+a*48)),Math.max(20,Math.min(170,97-(q*a+s*b)*30)),5,'a')),t('t',160,194,'korelacja około '+pl(q,1),16)]},[-10,10,1,7,'Siła związku']],
['Korelacja nie oznacza przyczyny.',[...blok('a',20,110,120,42,'lody'),...blok('b',180,110,120,42,'utonięcia'),...blok('u',100,25,120,42,'upał','o',1,'v'),...strz('s1',130,70,90,105),...strz('s2',190,70,230,105)]]]}
// n-gramy
{const S=['nie','jest','dobry'],B=(d,o)=>S.flatMap((s,j)=>blok('w'+j,20+j*97,40,85,40,s));SC.ngram=[['Pojedyncze słowa. „Dobry” wygląda jak pochwała.',[...B(),r('m',212,86,89,5,'g')]],
['Weź po dwa słowa. Okno przesuwa się o jedno.',v=>[...B(),r('m',20+(v-1)*97,86,182,5,'o'),t('t',160,130,v<2?'„nie jest”':'„jest dobry”',18,'o')],[1,2,1,1,'Okno']],
['Trójka „nie jest dobry” wreszcie mówi prawdę.',[...B(),r('m',20,86,279,5,'e'),t('t',160,130,'„nie jest dobry”',18,'e')]]]}
// średnia krocząca
{z=11;const Y=Array.from({length:40},(_,j)=>100-35*Math.sin(j/6.5)+nor()*13),X=j=>32+j*6.8,g=k=>Y.map((_,j)=>{const a=Y.slice(Math.max(0,j-k),j+k+1);return [X(j),a.reduce((s,y)=>s+y,0)/a.length]});SC.krocz=[['Pomiary skaczą. Trudno zobaczyć, dokąd to idzie.',[...os('czas'),p('s',Y.map((y,j)=>[X(j),y]),'n',2)]],['Uśrednij sąsiadów. Większe okno: gładziej, ale znikają szybkie zmiany.',v=>[...os('czas'),p('s',Y.map((y,j)=>[X(j),y]),'n',2,.5),p('g',g(v),'a',4)],[0,12,1,3,'Okno']]]}
// ZCR
SC.zcr=[['Dźwięk przecina zero. Szybszy przecina je częściej.',v=>{const q=Array.from({length:121},(_,j)=>[30+j*2.2,90-45*Math.sin(j/120*Math.PI*2*v+.4)]),P=[];for(let k=1;k<=2*v;k++)P.push((k*Math.PI-.4)/(Math.PI*2*v)*264+30);return [l('o',25,90,300,90,'s',2),p('f',q),...Array.from({length:20},(_,j)=>c('c'+j,P[j]??30,90,5,'e',P[j]?1:0)),t('t',160,170,'przecięć: '+P.length,17,'e')]},[1,10,1,3,'Wysokość']],['Szum i „sss” mają dużo przecięć, a niski ton mało.',[...slup('a',60,.15,70,'a','buczenie'),...slup('b',190,.85,70,'e','„sss”, szum')].filter(y=>!y.i.endsWith('v'))]];
// MLP
{const W=[[45,[50,100,150]],[160,[35,78,122,165]],[275,[75,125]]],E=k=>W.slice(0,2).flatMap(([x,ys],a)=>ys.flatMap((y,i)=>W[a+1][1].map((Y,j)=>l('e'+a+i+j,x,y,W[a+1][0],Y,a<k?'a':'n',a<k?2:1.5,a<k?.7:.3)))),D=k=>W.flatMap(([x,ys],a)=>ys.map((y,i)=>c('d'+a+i,x,y,13,a<=k?'a':'n')));SC.mlp=[['Na wejściu liczby opisujące przypadek.',[...E(0),...D(0)]],['Każdy neuron dodaje wszystko, co dostał, z różnymi wagami.',[...E(1),...D(1)]],['Kolejna warstwa robi to samo i daje wynik.',[...E(2),...D(2)]]]}
// ViT
{const K=(o,n)=>Array.from({length:9},(_,j)=>{const w=j/3|0,k=j%3;return r('k'+j,o?14+j*34:100+k*41,o?84:36+w*41,o?28:o===0&&n?40:39,o?28:39,j===4?'o':j===7?'a':'n',1,o?4:n?0:3)});SC.vit=[['Zdjęcie pocięte na kwadraty.',K(0)],['Ustawiasz je w szereg, jak słowa w zdaniu.',K(1)],['Każdy patrzy na wszystkie pozostałe, nawet te daleko.',[...Array.from({length:9},(_,j)=>j===4?0:p('u'+j,Array.from({length:13},(_,q)=>[164+(j-4)*34*q/12,80-Math.sin(q/12*Math.PI)*Math.abs(j-4)*15]),j===7?'a':'n',j===7?5:2,j===7?1:.6)).filter(Boolean),...K(1),t('t',160,150,'gruba linia = ważniejszy',14,'s')]]]}
// kwantyzacja
SC.kwant=[['Mniej bitów to mniej dozwolonych wartości i mniejszy model.',v=>{const n=2**v-1;return [...os('waga'),wyk('f',x=>.5+.42*Math.sin(x*6.28),'n',2),wyk('s',x=>Math.round((.5+.42*Math.sin(x*6.28))*n)/n,'a',4,1,30,300,120),t('t',160,194,v+(v<5?' bity':' bitów')+', '+2**v+' poziomów',15)]},[2,8,1,3,'Liczba bitów']],['Zamiast 32 bitów wystarczy 8. Model jest 4 razy mniejszy.',[r('a',40,50,240,35,'n'),t('at',160,74,'32 bity',15,'v'),r('b',40,110,60,35,'a'),t('bt',70,134,'8',15,'v')]]];
// kosinus
SC.podob=[['Dwa teksty jako strzałki. Kosinus patrzy na kąt między nimi.',v=>{const a=v*Math.PI/180,k=Math.cos(a);return [...strz('a',70,165,240,165,'a'),...strz('b',70,165,70+150*Math.cos(a),165-150*Math.sin(a),'o'),t('t',245,60,'kosinus',14,'s'),t('w',245,85,pl(k,2),22,k>.7?'g':'k')]},[0,90,5,35,'Kąt']],['Długość nie ma znaczenia. Długi i krótki tekst o tym samym są podobne.',[...strz('a',70,165,270,125,'a'),...strz('b',70,150,150,134,'o'),t('w',245,85,'1,00',22,'g')]]];
// progowanie koloru
SC.progk=[['Szukasz pomidorów. Każdy piksel ma swój odcień.',[r('o',30,150,260,14,'w'),...[[70,70,'e'],[130,95,'e'],[190,60,'g'],[245,90,'g'],[160,40,'g']].map(([x,y,f],j)=>c('q'+j,x,y,18,f))]],['Zostawiasz tylko odcienie z wybranego przedziału.',[r('o',30,150,260,14,'w'),r('oz',30,150,60,14,'e'),t('z',60,185,'zostaje',13,'e'),...[[70,70,'e'],[130,95,'e'],[190,60,'g'],[245,90,'g'],[160,40,'g']].map(([x,y,f],j)=>c('q'+j,x,y,18,f,f==='e'?1:.1))]]];
// CNN 1D
{const F=q=>90-(q>14&&q<18?45*(q===16?1.3:-.5):6*Math.sin(q*1.1)),L1=p('s',Array.from({length:33},(_,q)=>[32+q*8,F(q)]),'a',3);SC.cnn1d=[['Sygnał w czasie, na przykład zapis serca.',[L1]],['Małe okno jedzie po sygnale i szuka swojego wzoru.',v=>{const x=32+v*8,h=Math.max(.05,1-Math.abs(v-16)/3);return [r('o',x-18,25,36,100,'o',.25),L1,r('b',x-9,180-h*38,18,h*38,h>.6?'g':'n'),t('t',160,16,h>.6?'jest wzór':'nic tu nie ma',14,h>.6?'g':'s')]},[2,30,1,6,'Okno']]]}
// fuzja
SC.fuzja=[['Kamera i mikrofon. Każde wie coś innego.',[...blok('a',20,30,100,45,'kamera','a',1,'v'),...blok('b',20,120,100,45,'mikrofon','o',1,'v')]],['Każde ma swój koder. Potem łączysz ich opisy.',[...blok('a',20,30,100,45,'kamera','a',1,'v'),...blok('b',20,120,100,45,'mikrofon','o',1,'v'),...strz('s',122,55,180,85),...strz('d',122,140,180,110),...blok('c',185,75,110,45,'jeden model','g',1,'v')]],['Gdy zrobi się ciemno, mikrofon nadal działa.',[...blok('a',20,30,100,45,'kamera','n',.4,'v'),...blok('b',20,120,100,45,'mikrofon','o',1,'v'),...strz('s',122,55,180,85,'n',.25),...strz('d',122,140,180,110),...blok('c',185,75,110,45,'jeden model','g',1,'v')]]];
// MFCC
SC.mfcc=[['Dźwięk tniesz na krótkie kawałki.',[p('f',Array.from({length:121},(_,j)=>[30+j*2.2,95-Math.sin(j/3)*40*Math.sin(j/38)]),'a',2),...[85,140,195,250].map((x,j)=>l('c'+j,x,35,x,155,'s',2,.7,'5 5'))]],['Dla każdego kawałka mierzysz siłę tonów niskich i wysokich.',Array.from({length:12},(_,j)=>r('b'+j,40+j*20,160-[90,115,80,60,75,50,35,42,28,20,16,10][j],16,[90,115,80,60,75,50,35,42,28,20,16,10][j],'a',1,2)).concat(t('n',40,182,'niskie',13,'s',1,'start'),t('w',280,182,'wysokie',13,'s',1,'end'))],['Zostaje kilkanaście liczb opisujących brzmienie.',Array.from({length:13},(_,j)=>r('b'+j,30+j*20.3,85,17,34,'g',[1,.8,.55,.9,.4,.65,.3,.5,.75,.35,.6,.25,.45][j],3)).concat(t('t',160,150,'13 liczb na każdy kawałek',15))]];
}
