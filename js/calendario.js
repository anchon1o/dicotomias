/* Dicotomías · calendario por seccións
   Cada día sae da táboa dil_dias de Supabase. O id do dilema pode ser:
     "pizza"                  un clásico escrito en dilemas.js
     "formato.a.b"            un formato de aquí abaixo con dous personaxes: "piso.duck.cactus"
     "trono.2027-01-03"       domingo: quen ten o trono contra quen gañou a loita do venres (calcúlase só)
   Calquera deles pode levar ~2, ~3… se algún día se repite: conta como dilema novo, con votos novos.
   Para engadir un día novo abonda con meter unha fila en dil_dias. */
const L5=["gl","es","ca","eu","en"];
const SECCIONS={
 sempre:["Para sempre","Para siempre","Per sempre","Betirako","Forever"],
 clasico:["Clásico","Clásico","Clàssic","Klasikoa","Classic"],
 peor:["Que é peor?","¿Qué es peor?","Què és pitjor?","Zer da okerragoa?","Which is worse?"],
 vida:["Decisión vital","Decisión vital","Decisió vital","Bizi-erabakia","Life choice"],
 pelexa:["Noite de loita","Noche de pelea","Nit de lluita","Borroka-gaua","Fight night"],
 absurdo:["Sábado absurdo","Sábado absurdo","Dissabte absurd","Larunbat absurdoa","Absurd Saturday"],
 trono:["O trono","El trono","El tron","Tronua","The throne"]
};
const SEMANA=["sempre","clasico","peor","vida","pelexa","absurdo","trono"]; // luns → domingo
/* formato: [sección, tipo, títulos] */
const FORMATOS={
 sempre:["sempre","prefer",["Só un para o resto da vida","Solo uno para el resto de tu vida","Només un per a la resta de la vida","Bakarra bizitza osorako","Only one for the rest of your life"]],
 cear:["sempre","prefer",["Hoxe para cear","Hoy para cenar","Avui per sopar","Gaur afaltzeko","Tonight’s dinner"]],
 antollo:["sempre","prefer",["Antollo de medianoite","Antojo de medianoche","Caprici de mitjanit","Gauerdiko gutizia","Midnight craving"]],
 sen:["peor","worse",["Un mundo sen…","Un mundo sin…","Un món sense…","Hau gabeko mundua","A world without…"]],
 cama:["peor","worse",["Atopalo debaixo da cama","Encontrarlo debajo de la cama","Trobar-lo sota el llit","Ohe azpian aurkitzea","Finding it under your bed"]],
 peto:["peor","worse",["Levalo todo o día no peto","Llevarlo todo el día en el bolsillo","Portar-lo tot el dia a la butxaca","Egun osoan poltsikoan eramatea","Carrying it in your pocket all day"]],
 xigante:["peor","worse",["Que te persiga, do tamaño dunha casa","Que te persiga, del tamaño de una casa","Que et persegueixi, gran com una casa","Etxe baten tamainakoa atzetik izatea","Being chased by one the size of a house"]],
 illa:["vida","prefer",["Só un vai contigo á illa deserta","Solo uno va contigo a la isla desierta","Només un ve amb tu a l’illa deserta","Bakarra zurekin uharte mortura","Only one comes to your desert island"]],
 agasallo:["vida","prefer",["De agasallo de aniversario","De regalo de cumpleaños","De regal d’aniversari","Urtebetetze-oparia","As a birthday present"]],
 ser:["vida","prefer",["Ser isto durante un día","Ser esto durante un día","Ser això durant un dia","Egun batez hau izan","Be this for a day"]],
 tatuaxe:["vida","prefer",["Tatuado nas costas","Tatuado en la espalda","Tatuat a l’esquena","Bizkarrean tatuatuta","Tattooed on your back"]],
 pelexa:["pelexa","gana",["Cara a cara no ring","Cara a cara en el ring","Cara a cara al ring","Aurrez aurre ringean","Face to face in the ring"]],
 piso:["absurdo","prefer",["Para compartir piso","Para compartir piso","Per compartir pis","Pisua partekatzeko","To share a flat with"]],
 alcalde:["absurdo","prefer",["Á fronte do concello","Al frente del ayuntamiento","Al capdavant de l’ajuntament","Udalaren buru","Running the town hall"]],
 sombreiro:["absurdo","prefer",["De sombreiro nunha voda","De sombrero en una boda","De barret en un casament","Ezkontza batean kapelu gisa","As a hat at a wedding"]],
 tomar:["absurdo","prefer",["Para ir tomar algo","Para ir a tomar algo","Per anar a prendre alguna cosa","Zerbait hartzera joateko","To go for a drink with"]],
 profe:["absurdo","prefer",["De profe de matemáticas","De profe de matemáticas","De profe de matemàtiques","Matematikako irakaslea","As your maths teacher"]]
};
/* nomes dos personaxes: galego|castelán|catalá|éuscaro|inglés */
const NOMES=Object.fromEntries(Object.entries({
 onion:"Cebola|Cebolla|Ceba|Tipula|Onion",potato:"Pataca|Patata|Patata|Patata|Potato",dog:"Can|Perro|Gos|Txakurra|Dog",cat:"Gato|Gato|Gat|Katua|Cat",
 ball:"Pelota de praia|Pelota de playa|Pilota de platja|Hondartzako baloia|Beach ball",mount:"Montaña|Montaña|Muntanya|Mendia|Mountain",mosq:"Mosquito|Mosquito|Mosquit|Eltxoa|Mosquito",fly:"Mosca|Mosca|Mosca|Eulia|Fly",
 brick:"Peza de Lego|Pieza de Lego|Peça de Lego|Lego pieza|Lego brick",foot:"Pé|Pie|Peu|Oina|Foot",mug:"Café|Café|Cafè|Kafea|Coffee",teapot:"Té|Té|Te|Tea|Tea",sun:"Sol|Sol|Sol|Eguzkia|Sun",moon:"Lúa|Luna|Lluna|Ilargia|Moon",
 pillowL:"Cama|Cama|Llit|Ohea|Bed",window:"Xanela|Ventanilla|Finestreta|Leihoa|Window",seat:"Asento|Asiento|Seient|Eserlekua|Seat",toiletC:"Váter|Váter|Vàter|Komuna|Toilet",lettuce:"Leituga|Lechuga|Enciam|Letxuga|Lettuce",
 tomato:"Tomate|Tomate|Tomàquet|Tomatea|Tomato",clockE:"Espertador|Despertador|Despertador|Iratzargailua|Alarm clock",earL:"Orella|Oreja|Orella|Belarria|Ear",ice:"Xeo|Hielo|Gel|Izotza|Ice",flame:"Lume|Fuego|Foc|Sua|Fire",
 cone:"Xeado|Helado|Gelat|Izozkia|Ice cream",donut:"Dónut|Dónut|Dònut|Donuta|Doughnut",toast:"Torrada con tomate|Tostada con tomate|Torrada amb tomàquet|Txigortua tomatearekin|Tomato toast",showerD:"Ducha|Ducha|Dutxa|Dutxa|Shower",
 chocD:"Chocolate negro|Chocolate negro|Xocolata negra|Txokolate beltza|Dark chocolate",chocW:"Chocolate branco|Chocolate blanco|Xocolata blanca|Txokolate zuria|White chocolate",crust:"Pan|Pan|Pa|Ogia|Bread",crumb:"Miolo|Miga|Molla|Mamia|Crumb",
 eggLace:"Ovo frito|Huevo frito|Ou ferrat|Arrautza frijitua|Fried egg",milk:"Leite|Leche|Llet|Esnea|Milk",cereal:"Cereais|Cereales|Cereals|Zerealak|Cereal",waterFizz:"Auga con gas|Agua con gas|Aigua amb gas|Ur gasduna|Sparkling water",waterFlat:"Auga|Agua|Aigua|Ura|Water",
 wmelon:"Sandía|Sandía|Síndria|Angurria|Watermelon",melon:"Melón|Melón|Meló|Meloia|Melon",popSalt:"Flocos de millo|Palomitas|Crispetes|Krispetak|Popcorn",juicePulp:"Zume de laranxa|Zumo de naranja|Suc de taronja|Laranja-zukua|Orange juice",
 rollOver:"Papel hixiénico|Papel higiénico|Paper de vàter|Komuneko papera|Toilet roll",blindDown:"Persiana|Persiana|Persiana|Pertsiana|Blind",sock:"Calcetín|Calcetín|Mitjó|Galtzerdia|Sock",tvSub:"Tele|Tele|Tele|Telebista|Telly",mic:"Micrófono|Micrófono|Micròfon|Mikrofonoa|Microphone",
 die:"Dado|Dado|Dau|Dadoa|Die",pad:"Mando da consola|Mando de la consola|Comandament de consola|Kontsolako agintea|Game controller",speech:"Conversa|Conversación|Conversa|Elkarrizketa|Conversation",cactus:"Cacto|Cactus|Cactus|Kaktusa|Cactus",candy:"Caramelo|Caramelo|Caramel|Karameloa|Sweet",
 duck:"Pato de goma|Pato de goma|Ànec de goma|Gomazko ahatea|Rubber duck",car:"Coche|Coche|Cotxe|Autoa|Car",trophy:"Trofeo|Trofeo|Trofeu|Garaikurra|Trophy",dove:"Pomba|Paloma|Colom|Usoa|Dove",hicBubble:"Hipo|Hipo|Singlot|Zotina|Hiccup",nose:"Nariz|Nariz|Nas|Sudurra|Nose",
 croqueta:"Croqueta|Croqueta|Croqueta|Kroketa|Croquette",tooth:"Moa|Muela|Queixal|Hagina|Molar",paper:"Folio|Folio|Full de paper|Orria|Sheet of paper",table:"Mesa|Mesa|Taula|Mahaia|Table",pen:"Bolígrafo|Bolígrafo|Bolígraf|Boligrafoa|Pen",pencil:"Lapis|Lápiz|Llapis|Arkatza|Pencil",
 chips:"Patacas de bolsa|Patatas de bolsa|Patates de bossa|Poltsako patatak|Crisps",ramen:"Ramen|Ramen|Ramen|Ramena|Ramen",chalk:"Encerado|Pizarra|Pissarra|Arbela|Blackboard",fork:"Garfo|Tenedor|Forquilla|Sardexka|Fork",spoon:"Culler|Cuchara|Cullera|Koilara|Spoon",
 hoodie:"Sudadeira|Sudadera|Dessuadora|Izerdi-jertsea|Hoodie",tShort:"Camiseta|Camiseta|Samarreta|Elastikoa|T-shirt",flowers:"Camisa de flores|Camisa de flores|Camisa de flors|Lore-alkandora|Flowery shirt",baggy:"Xersei enorme|Jersey enorme|Jersei enorme|Jertse erraldoia|Huge jumper",
 jeans:"Vaqueiros|Vaqueros|Texans|Bakeroak|Jeans",joggers:"Chándal|Chándal|Xandall|Txandala|Joggers",shoeLace:"Zapatilla|Zapatilla|Bamba|Zapatila|Trainer",umbBig:"Paraugas|Paraguas|Paraigua|Aterkia|Umbrella",watchA:"Reloxo|Reloj|Rellotge|Erlojua|Watch",
 macaroni:"Macarróns|Macarrones|Macarrons|Makarroiak|Macaroni",spaghetti:"Espaguetes|Espaguetis|Espaguetis|Espagetiak|Spaghetti",glasses:"Gafas|Gafas|Ulleres|Betaurrekoak|Glasses",lens:"Lentilla|Lentilla|Lent de contacte|Ukipen-lentea|Contact lens",bowtie:"Gravata de lazo|Pajarita|Corbatí|Papillon gorbata|Bow tie",tie:"Gravata|Corbata|Corbata|Gorbata|Necktie",
 fries:"Patacas fritidas|Patatas fritas|Patates fregides|Patata frijituak|Chips",mash:"Puré de patacas|Puré de patatas|Puré de patates|Patata-purea|Mashed potato",pizza:"Pizza|Pizza|Pizza|Pizza|Pizza",lasagna:"Lasaña|Lasaña|Lasanya|Lasaña|Lasagne",garlic:"Allo|Ajo|All|Baratxuria|Garlic",
 lemonade:"Limoada|Limonada|Llimonada|Limonada|Lemonade",turronHard:"Turrón duro|Turrón duro|Torró dur|Turroi gogorra|Hard turrón",turronSoft:"Turrón brando|Turrón blando|Torró tou|Turroi biguna|Soft turrón",grapesSeed:"Uvas|Uvas|Raïm|Mahatsa|Grapes",
 stairs:"Escaleira|Escalera|Escala|Eskailera|Staircase",elevator:"Ascensor|Ascensor|Ascensor|Igogailua|Lift",hammock:"Hamaca|Hamaca|Hamaca|Hamaka|Hammock",mattress:"Colchón|Colchón|Matalàs|Koltxoia|Mattress",sunscreen:"Crema solar|Crema solar|Crema solar|Eguzki-krema|Sunscreen"
}).map(([k,v])=>[k,v.split("|")]));
/* variantes debuxadas do mesmo obxecto: comparten nome */
Object.entries({pillowR:"pillowL",toiletW:"toiletC",clockL:"clockE",earR:"earL",tub:"cone",showerN:"showerD",eggPlain:"eggLace",popSweet:"popSalt",juiceClear:"juicePulp",rollUnder:"rollOver",blindUp:"blindDown",sweat:"hoodie",tLong:"tShort",stripes:"tShort",plaid:"tShort",dots:"tShort",tight:"tShort",sockW:"sock",sockB:"sock",shoeVelcro:"shoeLace",umbFold:"umbBig",watchD:"watchA",milkCold:"milk",milkHot:"milk",grapesNo:"grapesSeed"}).forEach(([k,b])=>{NOMES[k]=NOMES[b];});
const nomeDe=(k,l)=>NOMES[k]?NOMES[k][L5.indexOf(l)]:k;
const TRONO={t:["Domingo de trono","Domingo de trono","Diumenge de tron","Trono-igandea","Throne Sunday"],n:["{x} defende o trono por {n}.ª vez","{x} defiende el trono por {n}.ª vez","{x} defensa el tron per {n}a vegada","{x}, tronua defendatzen {n}. aldiz","{x} defends the throne, round {n}"]};
const PRIMEIRO_TRONO="croqueta";
function txtFormato(tit,a,b){return Object.fromEntries(L5.map((l,i)=>[l,{t:tit[i],a:nomeDe(a,l),b:nomeDe(b,l)}]));}
/* converte as filas de Supabase (ordenadas por día) na lista de dilemas da app */
function montarCalendario(filas,byId){
  const out=[];let rei=PRIMEIRO_TRONO,semanas=1,ultimo=null,ultLoita=null;
  const conta=x=>x?x.reduce((p,q)=>p+q,0):0;
  for(const f of filas){
    const[raiz]=f.dilema.split("~"),p=raiz.split(".");let d=null;
    if(p[0]==="trono"&&p.length===2){
      const g=ultLoita||ultimo;let ret=g?g.w:"cactus";if(nomeDe(ret,"gl")===nomeDe(rei,"gl"))ret=g?g.l:"cactus";if(nomeDe(ret,"gl")===nomeDe(rei,"gl"))ret=rei==="cactus"?"duck":"cactus";
      const tit=semanas>1?L5.map((l,i)=>TRONO.n[i].replace("{x}",nomeDe(rei,l)).replace("{n}",semanas)):TRONO.t;
      d={type:"trono",sec:"trono",a:rei,b:ret,txt:txtFormato(tit,rei,ret)};
    }else if(p.length===3&&FORMATOS[p[0]]&&OBJ[p[1]]&&OBJ[p[2]]){
      const[sec,type,tit]=FORMATOS[p[0]];d={type,sec,a:p[1],b:p[2],txt:txtFormato(tit,p[1],p[2])};
    }else if(byId[raiz])d=Object.assign({},byId[raiz],{sec:byId[raiz].type==="worse"?"peor":"clasico"});
    if(!d)continue;
    d.id=f.dilema;d.dia=f.dia;d.pechado=d.sec==="trono"||d.sec==="pelexa"; // estes só se votan no seu día: deciden o trono
    out.push([d,f]);
    if(f.a){
      const va=conta(f.a),vb=conta(f.b),gb=vb>va,r={w:gb?d.b:d.a,l:gb?d.a:d.b};
      if(d.sec==="trono"){if(gb){rei=d.b;semanas=1;}else semanas++;ultLoita=null;}
      else if(d.sec==="pelexa")ultLoita=r;
      ultimo=r;
    }
  }
  return out;
}
