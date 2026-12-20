/* Dicotomías · dilemas */
/* ===== dilemas: un só id e un só reconto, textos en todas as linguas =====
   ago: días atrás (0 = hoxe). shares: % para A en cada tramo de 2 horas. */
const VOL=[2,1,1,3,6,8,9,10,11,12,10,7];
const D=[
 {id:"tortilla",ago:4,type:"prefer",a:"onion",b:"potato",total:10065,shares:[.6,.58,.62,.64,.63,.61,.62,.63,.62,.61,.63,.62],txt:{
   gl:{t:"Tortilla de patacas",a:"Con cebola",b:"Sen cebola"},es:{t:"Tortilla de patatas",a:"Con cebolla",b:"Sin cebolla"},
   ca:{t:"Truita de patates",a:"Amb ceba",b:"Sense ceba"},eu:{t:"Patata-tortilla",a:"Tipularekin",b:"Tipularik gabe"},en:{t:"Spanish omelette",a:"With onion",b:"Without onion"}}},
 {id:"mascota",ago:3,type:"prefer",a:"dog",b:"cat",total:10089,shares:[.42,.44,.45,.46,.47,.49,.5,.53,.54,.56,.55,.56],txt:{
   gl:{t:"Mascota",a:"Can",b:"Gato"},es:{t:"Mascota",a:"Perro",b:"Gato"},ca:{t:"Mascota",a:"Gos",b:"Gat"},eu:{t:"Maskota",a:"Txakurra",b:"Katua"},en:{t:"Pet",a:"Dog",b:"Cat"}}},
 {id:"vacacions",ago:2,type:"prefer",a:"ball",b:"mount",total:10210,shares:[.72,.7,.68,.64,.56,.5,.42,.38,.36,.35,.34,.36],txt:{
   gl:{t:"Vacacións",a:"Praia",b:"Montaña"},es:{t:"Vacaciones",a:"Playa",b:"Montaña"},ca:{t:"Vacances",a:"Platja",b:"Muntanya"},eu:{t:"Oporrak",a:"Hondartza",b:"Mendia"},en:{t:"Holidays",a:"Beach",b:"Mountains"}}},
 {id:"bichos",ago:1,type:"worse",a:"mosq",b:"fly",total:9077,shares:[.86,.84,.85,.83,.86,.85,.84,.86,.85,.84,.85,.86],txt:{
   gl:{t:"Bichos molestos",a:"Mosquito de noite",b:"Mosca de día"},es:{t:"Bichos molestos",a:"Mosquito de noche",b:"Mosca de día"},
   ca:{t:"Bestioles molestes",a:"Mosquit de nit",b:"Mosca de dia"},eu:{t:"Intsektu gogaikarriak",a:"Gaueko eltxoa",b:"Eguneko eulia"},en:{t:"Annoying bugs",a:"Mosquito at night",b:"Fly by day"}}},
 {id:"dor",ago:0,type:"worse",a:"brick",b:"foot",total:9882,shares:[.55,.52,.48,.5,.47,.46,.49,.53,.51,.48,.5,.47],txt:{
   gl:{t:"Dor doméstica",a:"Pisar un Lego",b:"Golpe no dedo pequeno do pé"},es:{t:"Dolor doméstico",a:"Pisar un Lego",b:"Golpe en el meñique del pie"},
   ca:{t:"Dolor domèstic",a:"Trepitjar un Lego",b:"Cop al dit petit del peu"},eu:{t:"Etxeko mina",a:"Lego bat zapaltzea",b:"Oineko behatz txikian kolpea"},en:{t:"Household pain",a:"Stepping on a Lego",b:"Stubbing your little toe"}}}
];
/* tanda 1: dilemas novos (días anteriores no arquivo) */
const mkShares=(base,trend,seed)=>Array.from({length:12},(_,i)=>Math.min(.95,Math.max(.05,base+trend*(i-5.5)/5.5+Math.sin(seed*91.7+i*12.3)*.025)));
const TX={
 cafe:{gl:["Para espertar","Café","Té"],es:["Para despertar","Café","Té"],ca:["Per despertar-se","Cafè","Te"],eu:["Esnatzeko","Kafea","Tea"],en:["To wake up","Coffee","Tea"]},
 madrugar:{gl:["O teu horario","Madrugar","Trasnoitar"],es:["Tu horario","Madrugar","Trasnochar"],ca:["El teu horari","Matinar","Vetllar"],eu:["Zure ordutegia","Goiz jaiki","Berandu oheratu"],en:["Your body clock","Early bird","Night owl"]},
 temperatura:{gl:["Temperatura","Frío","Calor"],es:["Temperatura","Frío","Calor"],ca:["Temperatura","Fred","Calor"],eu:["Tenperatura","Hotza","Beroa"],en:["Weather","Cold","Heat"]},
 cama:{gl:["Lado da cama (deitado nela)","Esquerdo","Dereito"],es:["Lado de la cama (tumbado en ella)","Izquierdo","Derecho"],ca:["Costat del llit (estirat a dins)","Esquerre","Dret"],eu:["Ohearen aldea (etzanda)","Ezkerra","Eskuina"],en:["Side of the bed (lying in it)","Left","Right"]},
 aviao:{gl:["No avión","Xanela","Corredor"],es:["En el avión","Ventanilla","Pasillo"],ca:["A l’avió","Finestreta","Passadís"],eu:["Hegazkinean","Leihoa","Korridorea"],en:["On the plane","Window","Aisle"]},
 vater:{gl:["O asento do váter","Frío","Quente"],es:["El asiento del váter","Frío","Caliente"],ca:["El seient del vàter","Fred","Calent"],eu:["Komuneko eserlekua","Hotza","Epela"],en:["Toilet seat","Cold","Warm"]},
 ensalada:{gl:["Ensalada","Leituga","Tomate"],es:["Ensalada","Lechuga","Tomate"],ca:["Amanida","Enciam","Tomàquet"],eu:["Entsalada","Letxuga","Tomatea"],en:["Salad","Lettuce","Tomato"]},
 puntual:{gl:["Puntualidade","Chegar cedo","Chegar tarde"],es:["Puntualidad","Llegar pronto","Llegar tarde"],ca:["Puntualitat","Arribar d’hora","Arribar tard"],eu:["Puntualtasuna","Goiz iritsi","Berandu iritsi"],en:["Punctuality","Arrive early","Arrive late"]},
 oido:{gl:["Co teléfono","Oído esquerdo","Oído dereito"],es:["Al teléfono","Oído izquierdo","Oído derecho"],ca:["Al telèfon","Orella esquerra","Orella dreta"],eu:["Telefonoz","Ezkerreko belarria","Eskuineko belarria"],en:["On the phone","Left ear","Right ear"]},
 xeado:{gl:["Xeado","Cucurucho","Tarrina"],es:["Helado","Cucurucho","Tarrina"],ca:["Gelat","Cucurutxo","Tarrina"],eu:["Izozkia","Kukurutxoa","Ontzia"],en:["Ice cream","Cone","Tub"]},
 almorzo:{gl:["Almorzo","Doce","Salgado"],es:["Desayuno","Dulce","Salado"],ca:["Esmorzar","Dolç","Salat"],eu:["Gosaria","Gozoa","Gazia"],en:["Breakfast","Sweet","Savoury"]},
 ducha:{gl:["Ducha","Pola mañá","Pola noite"],es:["Ducha","Por la mañana","Por la noche"],ca:["Dutxa","Al matí","A la nit"],eu:["Dutxa","Goizean","Gauean"],en:["Shower","Morning","Night"]}
};
[["cafe","mug","teapot",.58,.04],["madrugar","sun","moon",.44,-.06],["temperatura","ice","flame",.47,.1],["cama","pillowL","pillowR",.49,.02],["aviao","window","seat",.67,-.03],["vater","toiletC","toiletW",.45,.1],["ensalada","lettuce","tomato",.41,0],["puntual","clockE","clockL",.71,-.02],["oido","earL","earR",.36,.03],["xeado","cone","tub",.64,0],["almorzo","donut","toast",.39,-.05],["ducha","showerD","showerN",.56,-.16]].forEach(([id,a,b,base,tr],k)=>{
  const t={};for(const l in TX[id]){const[x,y,z]=TX[id][l];t[l]={t:x,a:y,b:z};}
  D.push({id,ago:5+k,type:"prefer",a,b,total:8000+((k*1373)%3200),shares:mkShares(base,tr,k+1),txt:t});
});
/* tanda 2: comida e casa */
const TX2={
 chocolate:{gl:["Chocolate","Negro","Branco"],es:["Chocolate","Negro","Blanco"],ca:["Xocolata","Negra","Blanca"],eu:["Txokolatea","Beltza","Zuria"],en:["Chocolate","Dark","White"]},
 pan:{gl:["Pan","Codia","Miolo"],es:["Pan","Corteza","Miga"],ca:["Pa","Crosta","Molla"],eu:["Ogia","Azala","Mamia"],en:["Bread","Crust","Soft middle"]},
 ovo:{gl:["Ovo frito","Con puntilla","Sen puntilla"],es:["Huevo frito","Con puntilla","Sin puntilla"],ca:["Ou ferrat","Amb vora cruixent","Sense vora cruixent"],eu:["Arrautza frijitua","Ertz kurruskaria","Ertz leuna"],en:["Fried egg","Crispy edges","Soft edges"]},
 cereais:{gl:["No bol","Primeiro o leite","Primeiro os cereais"],es:["En el bol","Primero la leche","Primero los cereales"],ca:["Al bol","Primer la llet","Primer els cereals"],eu:["Ontzian","Lehenik esnea","Lehenik zerealak"],en:["In the bowl","Milk first","Cereal first"]},
 auga:{gl:["Auga","Con gas","Sen gas"],es:["Agua","Con gas","Sin gas"],ca:["Aigua","Amb gas","Sense gas"],eu:["Ura","Gasduna","Gasik gabea"],en:["Water","Sparkling","Still"]},
 froita:{gl:["Froita de verán","Sandía","Melón"],es:["Fruta de verano","Sandía","Melón"],ca:["Fruita d’estiu","Síndria","Meló"],eu:["Udako fruta","Angurria","Meloia"],en:["Summer fruit","Watermelon","Melon"]},
 palomitas:{gl:["Flocos de millo","Doces","Salgados"],es:["Palomitas","Dulces","Saladas"],ca:["Crispetes","Dolces","Salades"],eu:["Krispetak","Gozoak","Gaziak"],en:["Popcorn","Sweet","Salty"]},
 zume:{gl:["Zume de laranxa","Con polpa","Sen polpa"],es:["Zumo de naranja","Con pulpa","Sin pulpa"],ca:["Suc de taronja","Amb polpa","Sense polpa"],eu:["Laranja-zukua","Mamiarekin","Mamirik gabe"],en:["Orange juice","With bits","Smooth"]},
 papel:{gl:["Papel hixiénico","Por diante","Por detrás"],es:["Papel higiénico","Por delante","Por detrás"],ca:["Paper de vàter","Per davant","Per darrere"],eu:["Komuneko papera","Aurretik","Atzetik"],en:["Toilet roll","Over","Under"]},
 persiana:{gl:["Para durmir, a persiana…","Subida","Baixada"],es:["Para dormir, la persiana…","Subida","Bajada"],ca:["Per dormir, la persiana…","Pujada","Abaixada"],eu:["Lo egiteko, pertsiana…","Igota","Jaitsita"],en:["To sleep, the blinds…","Up","Down"]},
 calcetins:{gl:["Para durmir","Con calcetíns","Sen calcetíns"],es:["Para dormir","Con calcetines","Sin calcetines"],ca:["Per dormir","Amb mitjons","Sense mitjons"],eu:["Lo egiteko","Galtzerdiekin","Galtzerdirik gabe"],en:["To sleep","With socks","Without socks"]}
};
[["chocolate","chocD","chocW",.66,-.02],["pan","crust","crumb",.52,-.07],["ovo","eggLace","eggPlain",.61,.02],["cereais","milk","cereal",.27,0],["auga","waterFizz","waterFlat",.38,.03],["froita","wmelon","melon",.57,-.05],["palomitas","popSweet","popSalt",.31,.02],["zume","juicePulp","juiceClear",.44,.09],["papel","rollOver","rollUnder",.74,-.01],["persiana","blindUp","blindDown",.29,-.03],["calcetins","sock","foot",.42,.05]].forEach(([id,a,b,base,tr],k)=>{
  const t={};for(const l in TX2[id]){const[x,y,z]=TX2[id][l];t[l]={t:x,a:y,b:z};}
  D.push({id,ago:17+k,type:"prefer",a,b,total:7600+((k*977)%3400),shares:mkShares(base,tr,k+20),txt:t});
});
/* tanda 3: ocio, xente e «que é peor?» */
const TX3={
 vo:{gl:["Series e pelis","Versión orixinal","Dobrada"],es:["Series y pelis","Versión original","Doblada"],ca:["Sèries i pel·lis","Versió original","Doblada"],eu:["Telesailak eta filmak","Jatorrizko bertsioa","Bikoiztuta"],en:["Films & series","Original version","Dubbed"]},
 xogos:{gl:["Para xogar","Xogos de mesa","Videoxogos"],es:["Para jugar","Juegos de mesa","Videojuegos"],ca:["Per jugar","Jocs de taula","Videojocs"],eu:["Jolasteko","Mahai-jokoak","Bideojokoak"],en:["Game night","Board games","Video games"]},
 falar:{gl:["Na conversa","Falar","Escoitar"],es:["En la conversación","Hablar","Escuchar"],ca:["A la conversa","Parlar","Escoltar"],eu:["Elkarrizketan","Hitz egin","Entzun"],en:["In a chat","Talking","Listening"]},
 verdade:{gl:["Sinceridade","Verdade que doe","Mentira piadosa"],es:["Sinceridad","Verdad que duele","Mentira piadosa"],ca:["Sinceritat","Veritat que fa mal","Mentida piadosa"],eu:["Zintzotasuna","Min ematen duen egia","Gezur errukiorra"],en:["Honesty","A painful truth","A white lie"]},
 cantar:{gl:["Cantar a todo pulmón","Na ducha","No coche"],es:["Cantar a pleno pulmón","En la ducha","En el coche"],ca:["Cantar a ple pulmó","A la dutxa","Al cotxe"],eu:["Ozen abesteko","Dutxan","Autoan"],en:["Singing your heart out","In the shower","In the car"]},
 razon:{gl:["Nunha discusión","Ter razón","Ter paz"],es:["En una discusión","Tener razón","Tener paz"],ca:["En una discussió","Tenir raó","Tenir pau"],eu:["Eztabaida batean","Arrazoia izan","Bakea izan"],en:["In an argument","Being right","Having peace"]},
 hipo:{gl:["Molestias do corpo","Hipo","Esbirro que non sae"],es:["Molestias del cuerpo","Hipo","Estornudo que no sale"],ca:["Molèsties del cos","Singlot","Esternut que no surt"],eu:["Gorputzeko eragozpenak","Zotina","Ateratzen ez den doministikua"],en:["Body annoyances","Hiccups","A sneeze that won’t come"]},
 lingua:{gl:["Pobre lingua","Queimala","Mordela"],es:["Pobre lengua","Quemártela","Mordértela"],ca:["Pobra llengua","Cremar-te-la","Mossegar-te-la"],eu:["Mihi gaixoa","Erretzea","Hozka egitea"],en:["Poor tongue","Burning it","Biting it"]},
 corte:{gl:["Pequenas dores","Corte cun papel","Golpe coa esquina da mesa"],es:["Pequeños dolores","Corte con un papel","Golpe con la esquina de la mesa"],ca:["Petits mals","Tall amb un paper","Cop amb la cantonada de la taula"],eu:["Min txikiak","Paperarekin ebakia","Mahai-ertzarekin kolpea"],en:["Little pains","Paper cut","Table-corner bump"]},
 escribir:{gl:["Na hora de escribir","Bolígrafo sen tinta","Lapis sen punta"],es:["A la hora de escribir","Bolígrafo sin tinta","Lápiz sin punta"],ca:["A l’hora d’escriure","Bolígraf sense tinta","Llapis sense punta"],eu:["Idazteko orduan","Tintarik gabeko boligrafoa","Puntarik gabeko arkatza"],en:["Time to write","Pen out of ink","Blunt pencil"]},
 ruido:{gl:["Ruídos na mesa","Mastigar con ruído","Sorber con ruído"],es:["Ruidos en la mesa","Masticar con ruido","Sorber con ruido"],ca:["Sorolls a taula","Mastegar fent soroll","Xarrupar fent soroll"],eu:["Mahaiko zaratak","Zarataka murtxikatzea","Zarataka xurgatzea"],en:["Noises at the table","Loud chewing","Loud slurping"]},
 chirrido:{gl:["Arrepíos","Unllas no encerado","Garfo no prato"],es:["Escalofríos","Uñas en la pizarra","Tenedor en el plato"],ca:["Calfreds","Ungles a la pissarra","Forquilla al plat"],eu:["Hotzikarak","Azazkalak arbelean","Sardexka platerean"],en:["Shivers","Nails on a chalkboard","Fork on a plate"]}
};
[["vo","tvSub","mic",.46,.05,"prefer"],["xogos","die","pad",.58,-.04,"prefer"],["falar","speech","earR",.33,.02,"prefer"],["verdade","cactus","candy",.64,-.08,"prefer"],["cantar","duck","car",.41,.12,"prefer"],["razon","trophy","dove",.28,-.02,"prefer"],
 ["hipo","hicBubble","nose",.47,.06,"worse"],["lingua","croqueta","tooth",.62,-.03,"worse"],["corte","paper","table",.39,.1,"worse"],["escribir","pen","pencil",.68,0,"worse"],["ruido","chips","ramen",.44,-.07,"worse"],["chirrido","chalk","fork",.71,-.02,"worse"]].forEach(([id,a,b,base,tr,type],k)=>{
  const t={};for(const l in TX3[id]){const[x,y,z]=TX3[id][l];t[l]={t:x,a:y,b:z};}
  D.push({id,ago:28+k,type,a,b,total:7300+((k*1129)%3600),shares:mkShares(base,tr,k+40),txt:t});
});
/* tanda 4: roupa, pasta e cubertos */
const TX4={
 capucha:{gl:["Sudadeira","Con carapucha","Sen carapucha"],es:["Sudadera","Con capucha","Sin capucha"],ca:["Dessuadora","Amb caputxa","Sense caputxa"],eu:["Izerdi-jertsea","Txanoarekin","Txanorik gabe"],en:["Sweatshirt","Hooded","No hood"]},
 calcetincor:{gl:["Calcetíns","Brancos","Negros"],es:["Calcetines","Blancos","Negros"],ca:["Mitjons","Blancs","Negres"],eu:["Galtzerdiak","Zuriak","Beltzak"],en:["Socks","White","Black"]},
 pantalons:{gl:["Pantalóns","Vaqueiros","Chándal"],es:["Pantalones","Vaqueros","Chándal"],ca:["Pantalons","Texans","Xandall"],eu:["Prakak","Bakeroak","Txandala"],en:["Trousers","Jeans","Joggers"]},
 manga:{gl:["Camiseta","Manga curta","Manga longa"],es:["Camiseta","Manga corta","Manga larga"],ca:["Samarreta","Màniga curta","Màniga llarga"],eu:["Elastikoa","Mahuka motza","Mahuka luzea"],en:["T-shirt","Short sleeves","Long sleeves"]},
 cordons:{gl:["Zapatillas","Cordóns","Velcro"],es:["Zapatillas","Cordones","Velcro"],ca:["Bambes","Cordons","Velcro"],eu:["Zapatilak","Lokarriak","Belkroa"],en:["Trainers","Laces","Velcro"]},
 paraugas:{gl:["Paraugas","Grande","Pregable"],es:["Paraguas","Grande","Plegable"],ca:["Paraigua","Gran","Plegable"],eu:["Aterkia","Handia","Tolesgarria"],en:["Umbrella","Big","Folding"]},
 reloxo:{gl:["Reloxo","De agullas","Dixital"],es:["Reloj","De agujas","Digital"],ca:["Rellotge","D’agulles","Digital"],eu:["Erlojua","Orratzduna","Digitala"],en:["Watch","Analogue","Digital"]},
 raias:{gl:["Estampado clásico","Raias","Cadros"],es:["Estampado clásico","Rayas","Cuadros"],ca:["Estampat clàssic","Ratlles","Quadres"],eu:["Estanpatu klasikoa","Marrak","Koadroak"],en:["Classic pattern","Stripes","Checks"]},
 bolas:{gl:["Estampado alegre","Bólas","Flores"],es:["Estampado alegre","Lunares","Flores"],ca:["Estampat alegre","Pics","Flors"],eu:["Estanpatu alaia","Puntuak","Loreak"],en:["Fun pattern","Polka dots","Flowers"]},
 axuste:{gl:["Roupa","Ancha","Axustada"],es:["Ropa","Ancha","Ajustada"],ca:["Roba","Ampla","Ajustada"],eu:["Arropa","Zabala","Estua"],en:["Clothes","Baggy","Tight"]},
 pasta:{gl:["Pasta","Macarróns","Espaguetes"],es:["Pasta","Macarrones","Espaguetis"],ca:["Pasta","Macarrons","Espaguetis"],eu:["Pasta","Makarroiak","Espagetiak"],en:["Pasta","Macaroni","Spaghetti"]},
 cubertos:{gl:["Cubertos","Culler","Garfo"],es:["Cubiertos","Cuchara","Tenedor"],ca:["Coberts","Cullera","Forquilla"],eu:["Mahai-tresnak","Koilara","Sardexka"],en:["Cutlery","Spoon","Fork"]}
};
[["capucha","hoodie","sweat",.62],["calcetincor","sockW","sockB",.55],["pantalons","jeans","joggers",.49],["manga","tShort","tLong",.57],["cordons","shoeLace","shoeVelcro",.78],["paraugas","umbBig","umbFold",.41],
 ["reloxo","watchA","watchD",.66],["raias","stripes","plaid",.52],["bolas","dots","flowers",.38],["axuste","baggy","tight",.69],["pasta","macaroni","spaghetti",.36],["cubertos","spoon","fork",.47]].forEach(([id,a,b,base],k)=>{
  const t={};for(const l in TX4[id]){const[x,y,z]=TX4[id][l];t[l]={t:x,a:y,b:z};}
  D.push({id,ago:40+k,type:"prefer",a,b,total:7100+((k*1013)%3700),shares:mkShares(base,(k%3-1)*.06,k+60),txt:t});
});
/* tanda 5: gala, comida, bebida e descanso */
const TX5={
 gafas:{gl:["Para ver ben","Gafas","Lentillas"],es:["Para ver bien","Gafas","Lentillas"],ca:["Per veure-hi bé","Ulleres","Lents de contacte"],eu:["Ondo ikusteko","Betaurrekoak","Ukipen-lenteak"],en:["To see clearly","Glasses","Contact lenses"]},
 pajarita:{gl:["De gala","Gravata de lazo","Gravata"],es:["De gala","Pajarita","Corbata"],ca:["De gala","Corbatí","Corbata"],eu:["Galako jantzia","Papillon gorbata","Gorbata"],en:["Black tie","Bow tie","Necktie"]},
 patacas:{gl:["Patacas","Fritidas","En puré"],es:["Patatas","Fritas","En puré"],ca:["Patates","Fregides","En puré"],eu:["Patatak","Frijituak","Purea"],en:["Potatoes","Fries","Mashed"]},
 italiano:{gl:["Italiano","Pizza","Lasaña"],es:["Italiano","Pizza","Lasaña"],ca:["Italià","Pizza","Lasanya"],eu:["Italiarra","Pizza","Lasaña"],en:["Italian night","Pizza","Lasagne"]},
 allo:{gl:["Na cociña","Allo","Cebola"],es:["En la cocina","Ajo","Cebolla"],ca:["A la cuina","All","Ceba"],eu:["Sukaldean","Baratxuria","Tipula"],en:["In the kitchen","Garlic","Onion"]},
 leite:{gl:["Leite","Frío","Quente"],es:["Leche","Fría","Caliente"],ca:["Llet","Freda","Calenta"],eu:["Esnea","Hotza","Beroa"],en:["Milk","Cold","Hot"]},
 refresco:{gl:["Refresco","Limoada","Laranxada"],es:["Refresco","Limonada","Naranjada"],ca:["Refresc","Llimonada","Taronjada"],eu:["Freskagarria","Limonada","Laranjada"],en:["Soft drink","Lemonade","Orangeade"]},
 turron:{gl:["Turrón","Duro","Brando"],es:["Turrón","Duro","Blando"],ca:["Torró","Dur","Tou"],eu:["Turroia","Gogorra","Biguna"],en:["Turrón","Hard","Soft"]},
 uvas:{gl:["Uvas","Con pebidas","Sen pebidas"],es:["Uvas","Con pepitas","Sin pepitas"],ca:["Raïm","Amb pinyols","Sense pinyols"],eu:["Mahatsa","Hazidunak","Hazirik gabeak"],en:["Grapes","With seeds","Seedless"]},
 subir:{gl:["Para subir","Escaleiras","Ascensor"],es:["Para subir","Escaleras","Ascensor"],ca:["Per pujar","Escales","Ascensor"],eu:["Igotzeko","Eskailerak","Igogailua"],en:["Going up","Stairs","Lift"]},
 hamaca:{gl:["Para descansar","Hamaca","Colchón"],es:["Para descansar","Hamaca","Colchón"],ca:["Per descansar","Hamaca","Matalàs"],eu:["Atseden hartzeko","Hamaka","Koltxoia"],en:["To rest","Hammock","Mattress"]},
 solcrema:{gl:["Contra o sol","Crema solar","Sombra"],es:["Contra el sol","Crema solar","Sombra"],ca:["Contra el sol","Crema solar","Ombra"],eu:["Eguzkiaren aurka","Eguzki-krema","Itzala"],en:["Beating the sun","Sunscreen","Shade"]}
};
[["gafas","glasses","lens",.58],["pajarita","bowtie","tie",.46],["patacas","fries","mash",.71],["italiano","pizza","lasagna",.55],["allo","garlic","onion",.44],["leite","milkCold","milkHot",.39],
 ["refresco","lemonade","juiceClear",.61],["turron","turronHard","turronSoft",.48],["uvas","grapesSeed","grapesNo",.22],["subir","stairs","elevator",.37],["hamaca","hammock","mattress",.34],["solcrema","sunscreen","umbBig",.42]].forEach(([id,a,b,base],k)=>{
  const t={};for(const l in TX5[id]){const[x,y,z]=TX5[id][l];t[l]={t:x,a:y,b:z};}
  D.push({id,ago:52+k,type:"prefer",a,b,total:7000+((k*941)%3800),shares:mkShares(base,((k+1)%3-1)*.07,k+80),txt:t});
});




