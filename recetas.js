// Recetas: kg de cada entrada por kg de producto. e() las calcula por estequiometría: es el mínimo teórico, sin pérdidas de fábrica.
const PA_={H:1.008,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Na:22.990,Mg:24.305,Al:26.982,Si:28.085,S:32.06,Cl:35.45,Ca:40.078,Ti:47.867,Cr:51.996,Mn:54.938,Fe:55.845,Ni:58.693,Cu:63.546,Zn:65.38,Br:79.904,Zr:91.224,Ag:107.868,Sn:118.71,Ba:137.327,W:183.84,Pb:207.2};
const pm=f=>[...f.matchAll(/([A-Z][a-z]?)([\d.]*)/g)].reduce((s,[,x,n])=>s+PA_[x]*(n?+n:1),0);
const e=(prod,n,o)=>Object.fromEntries(Object.entries(o).map(([k,[f,c]])=>[k,c*pm(f)/(n*pm(prod))]));
// n: nombre, cat: material de la tabla resumen, h: cómo se obtiene, in: entradas. Sin «in» es materia prima de la naturaleza.
const R={
// materias primas
arena:{n:"Arena de sílice"},cuarzo:{n:"Cuarzo de alta pureza"},caliza:{n:"Caliza"},dolomita:{n:"Dolomita"},caolin:{n:"Caolín"},colemanita:{n:"Colemanita (borato)"},sal:{n:"Sal común"},bauxita:{n:"Bauxita (50 % de alúmina)"},
petroleo:{n:"Petróleo"},gas:{n:"Gas natural"},carbon:{n:"Carbón y coque"},azufre:{n:"Azufre"},fluorita:{n:"Fluorita"},bromo:{n:"Bromo de salmuera"},pino:{n:"Resina de pino"},
calcopirita:{n:"Calcopirita (mineral de cobre)"},hematites:{n:"Hematites (mineral de hierro)"},casiterita:{n:"Casiterita (mineral de estaño)"},esfalerita:{n:"Esfalerita (mineral de zinc)"},galena:{n:"Galena (mineral de plomo)"},pentlandita:{n:"Pentlandita (mineral de níquel)"},argentita:{n:"Argentita (mineral de plata)"},cromita:{n:"Cromita (mineral de cromo)"},scheelita:{n:"Scheelita (mineral de wolframio)"},pirolusita:{n:"Pirolusita (mineral de manganeso)"},ilmenita:{n:"Ilmenita (mineral de titanio)"},circon:{n:"Circón"},barita:{n:"Barita"},
// metales
cobre:{n:"Cobre refinado",cat:"cobre",h:"Se funde el concentrado y se refina por electrólisis",in:e("Cu",1,{calcopirita:["CuFeS2",1]})},
aluminio:{n:"Aluminio",cat:"aluminio",h:"Electrólisis de alúmina con ánodos de carbón",in:e("Al",4,{alumina:["Al2O3",2],carbon:["C",3]})},
acero:{n:"Acero",cat:"acero",h:"El hierro se reduce con coque en alto horno y se afina",in:e("Fe",2,{hematites:["Fe2O3",1],carbon:["C",3]})},
zinc:{n:"Zinc",cat:"zinc",h:"Tostación del sulfuro y electrólisis",in:e("Zn",1,{esfalerita:["ZnS",1]})},
estano:{n:"Estaño",cat:"estano",h:"Reducción del óxido con carbón",in:e("Sn",1,{casiterita:["SnO2",1],carbon:["C",2]})},
niquel:{n:"Níquel",cat:"niquel",h:"Fusión del sulfuro y refino",in:{pentlandita:1/.34}},
plata:{n:"Plata",cat:"plata",h:"Refino; casi siempre es subproducto de otros metales",in:e("Ag",2,{argentita:["Ag2S",1]})},
plomo:{n:"Plomo",cat:"plomo",h:"Tostación y fusión de la galena",in:e("Pb",1,{galena:["PbS",1]})},
cromo:{n:"Cromo",cat:"cromo",h:"Reducción de la cromita con carbón",in:e("Cr",2,{cromita:["FeCr2O4",1],carbon:["C",4]})},
wolframio:{n:"Wolframio",cat:"wolframio",h:"Se disuelve el mineral, se purifica y se reduce con hidrógeno",in:e("W",1,{scheelita:["CaWO4",1]})},
simetal:{n:"Silicio metalúrgico",cat:"silicio",h:"Horno de arco con cuarzo y carbón",in:e("Si",1,{cuarzo:["SiO2",1],carbon:["C",2]})},
silicio:{n:"Silicio cristalino",cat:"silicio",h:"Purificación, crecimiento de un lingote y corte en obleas",in:{simetal:1}},
// minerales elaborados
alumina:{n:"Alúmina",cat:"alumina",h:"Proceso Bayer: se disuelve la bauxita con sosa",in:{bauxita:2}},
silice:{n:"Sílice fundida o cuarzo",cat:"vidrio",h:"Cuarzo purificado, fundido y molido",in:{cuarzo:1}},
carbonato:{n:"Carbonato de sodio",h:"Proceso Solvay",in:e("Na2CO3",1,{sal:["NaCl",2],caliza:["CaCO3",1]})},
sodacal:{n:"Vidrio solar",cat:"vidrio",h:"Se funde a unos 1.500 °C, se lamina y se templa",in:{arena:.72,carbonato:.239,dolomita:.183,caliza:.061,alumina:.01}},
tejido:{n:"Tejido de fibra de vidrio E",cat:"vidrio",h:"Se funde, se estira en hilos de unas 9 µm y se teje",in:{arena:.375,caolin:.354,caliza:.327,colemanita:.138}},
fibra:{n:"Fibra de vidrio E cortada",cat:"vidrio",h:"Se funde, se estira en hilos y se corta",in:{arena:.375,caolin:.354,caliza:.327,colemanita:.138}},
oxti:{n:"Dióxido de titanio",h:"Se separa el hierro de la ilmenita",in:e("TiO2",1,{ilmenita:["FeTiO3",1]})},
caba:{n:"Carbonato de bario",h:"La barita se reduce con carbón y se carbonata",in:e("BaCO3",1,{barita:["BaSO4",1],carbon:["C",2]})},
titanato:{n:"Titanato de bario",cat:"titanato",h:"Se calcinan los dos polvos y se muelen",in:e("BaTiO3",1,{caba:["BaCO3",1],oxti:["TiO2",1]})},
oxpb:{n:"Óxido de plomo",h:"Oxidación del plomo",in:e("PbO",1,{plomo:["Pb",1]})},oxzr:{n:"Óxido de circonio",h:"Se separa la sílice del circón",in:e("ZrO2",1,{circon:["ZrSiO4",1]})},
pzt:{n:"Cerámica PZT",cat:"pzt",h:"Se mezclan los óxidos, se prensan, se cuecen y se polarizan",in:e("PbZr0.52Ti0.48O3",1,{oxpb:["PbO",1],oxzr:["ZrO2",.52],oxti:["TiO2",.48]})},
ferrita:{n:"Ferrita de manganeso y zinc",cat:"ferrita",h:"Óxidos prensados y sinterizados",in:{hematites:.70,pirolusita:.245,zinc:.08}},
// química básica
cloro:{n:"Cloro",h:"Electrólisis de salmuera; sale junto con la sosa",in:{sal:.775}},sosa:{n:"Sosa cáustica",h:"Electrólisis de salmuera; sale junto con el cloro",in:{sal:.775}},
hcl:{n:"Ácido clorhídrico",h:"Combinación de cloro e hidrógeno",in:{...e("HCl",2,{cloro:["Cl2",1]}),gas:pm("CH4")/4/(2*pm("HCl"))}},
h2o2:{n:"Agua oxigenada (pura)",h:"Hidrógeno y oxígeno, proceso de la antraquinona",in:{gas:pm("CH4")/4/pm("H2O2")}},
etileno:{n:"Etileno",h:"Craqueo de nafta",in:{petroleo:1}},propileno:{n:"Propileno",h:"Craqueo de nafta",in:{petroleo:1}},benceno:{n:"Benceno",h:"Reformado de nafta",in:{petroleo:1}},xileno:{n:"Xileno",h:"Reformado de nafta",in:{petroleo:1}},butadieno:{n:"Butadieno",h:"Craqueo de nafta",in:{petroleo:1}},
metanol:{n:"Metanol",h:"Gas natural reformado con vapor",in:e("CH4O",1,{gas:["CH4",1]})},amoniaco:{n:"Amoniaco",h:"Hidrógeno del gas natural y nitrógeno del aire",in:e("NH3",8,{gas:["CH4",3]})},
acetico:{n:"Ácido acético",h:"Metanol y monóxido de carbono",in:{...e("C2H4O2",1,{metanol:["CH4O",1],gas:["CH4",1]})}},
fenol:{n:"Fenol",h:"Benceno por la vía del cumeno",in:e("C6H6O",1,{benceno:["C6H6",1]})},acetona:{n:"Acetona",h:"Sale con el fenol, a partir de propileno",in:e("C3H6O",1,{propileno:["C3H6",1]})},
// resinas
bpa:{n:"Bisfenol A",h:"Dos fenoles y una acetona",in:e("C15H16O2",1,{fenol:["C6H6O",2],acetona:["C3H6O",1]})},
ech:{n:"Epiclorhidrina",h:"Propileno, cloro y cal",in:e("C3H5ClO",2,{propileno:["C3H6",2],cloro:["Cl2",4],caliza:["CaCO3",1]})},
dgeba:{n:"Resina epoxi base (DGEBA)",h:"Bisfenol A, epiclorhidrina y sosa",in:e("C21H24O4",1,{bpa:["C15H16O2",1],ech:["C3H5ClO",2],sosa:["NaOH",2]})},
tbbpa:{n:"Tetrabromobisfenol A (ignífugo)",h:"Bisfenol A con bromo; el HBr se reaprovecha",in:e("C15H12Br4O2",1,{bpa:["C15H16O2",1],bromo:["Br2",2]})},
dicy:{n:"Diciandiamida (endurecedor)",h:"Caliza y carbón dan carburo y luego cianamida",in:e("C2H4N4",1,{caliza:["CaCO3",2],carbon:["C",4]})},
resfr4:{n:"Resina epoxi bromada, curada",cat:"epoxi",h:"Se disuelve, impregna el tejido y cura en prensa a unos 180 °C",in:{dgeba:.62,tbbpa:.35,dicy:.03}},
epoxi:{n:"Resina epoxi",cat:"epoxi",h:"Resina base más endurecedor",in:{dgeba:.97,dicy:.03}},
mascara:{n:"Barniz de máscara",cat:"epoxi",h:"Epoxi fotosensible con carga mineral",in:{dgeba:.65,barita:.35}},
// plásticos
vcm:{n:"Cloruro de vinilo",h:"Etileno y cloro",in:e("C2H3Cl",2,{etileno:["C2H4",2],cloro:["Cl2",1]})},
dinp:{n:"Plastificante DINP",h:"Anhídrido ftálico y alcohol isononílico",in:{...e("C26H42O4",1,{xileno:["C8H10",1],petroleo:["C8H16",2],gas:["CH4",2]})}},
pvc:{n:"PVC flexible para cable",cat:"plastico",h:"Se mezcla, se calienta y se extruye sobre el cobre",in:{vcm:.487,dinp:.244,caliza:.244,zinc:.003,petroleo:.022}},
vac:{n:"Acetato de vinilo",h:"Etileno y ácido acético",in:e("C4H6O2",1,{etileno:["C2H4",1],acetico:["C2H4O2",1]})},
eva:{n:"EVA (30 % de acetato de vinilo)",cat:"plastico",h:"Polimerización y extrusión en lámina",in:{etileno:.70,vac:.30}},
pet:{n:"PET",cat:"plastico",h:"Ácido tereftálico y etilenglicol, en lámina",in:e("C10H8O4",1,{xileno:["C8H10",1],etileno:["C2H4",1]})},
hf:{n:"Ácido fluorhídrico",h:"Fluorita con ácido sulfúrico",in:e("HF",2,{fluorita:["CaF2",1],azufre:["S",1]})},
pvf:{n:"PVF (Tedlar)",cat:"plastico",h:"Acetileno y ácido fluorhídrico, en lámina",in:e("C2H3F",1,{hf:["HF",1],gas:["CH4",2]})},
estireno:{n:"Estireno",h:"Benceno y etileno",in:e("C8H8",1,{benceno:["C6H6",1],etileno:["C2H4",1]})},acn:{n:"Acrilonitrilo",h:"Propileno y amoniaco",in:e("C3H3N",1,{propileno:["C3H6",1],amoniaco:["NH3",1]})},
abs:{n:"ABS",cat:"plastico",h:"Tres monómeros, inyectado en molde",in:{estireno:.55,acn:.25,butadieno:.20}},
pa:{n:"Poliamida 6",cat:"plastico",h:"Caprolactama, inyectada en molde",in:e("C6H11NO",1,{benceno:["C6H6",1],amoniaco:["NH3",1]})},
pbt:{n:"PBT",cat:"plastico",h:"Ácido tereftálico y butanodiol, inyectado",in:e("C12H12O4",1,{xileno:["C8H10",1],butadieno:["C4H6",1]})},
pp:{n:"Polipropileno",cat:"plastico",h:"Polimerización, inyectado en molde",in:{propileno:1}},hdpe:{n:"Polietileno",cat:"plastico",h:"Polimerización, extruido",in:{etileno:1}},pu:{n:"Espuma y adhesivo",cat:"plastico",h:"Polímeros derivados del petróleo",in:{petroleo:1}},
film:{n:"Película fotosensible (se retira)",h:"Polímero acrílico: dibuja las pistas y luego se elimina",in:{petroleo:1}},
silicona:{n:"Silicona",cat:"silicona",h:"Silicio y metanol, vía clorosilanos",in:e("C2H6OSi",1,{simetal:["Si",1],metanol:["CH4O",2]})},
colofonia:{n:"Colofonia",cat:"colofonia",h:"Se destila la resina y queda el sólido",in:{pino:1/.7}}};
// Suma de materias primas de una lista {material: mg}
function origen(o,s={}){for(const k in o){if(R[k].in){const h={};for(const j in R[k].in)h[j]=o[k]*R[k].in[j];origen(h,s)}else s[k]=(s[k]||0)+o[k]}return s}
// Lo que entra en una pieza: lo que queda dentro y lo que se gasta. c[6]=[área mm², fracción de pista, capas] en circuitos; {m:mg} en otros casos.
function entradas(c){const dentro={},gasta={};for(const k in c[4])dentro[k]=c[3]*c[4][k];const x=c[6];
 if(Array.isArray(x)){const[A,f,n]=x,cu=A*.035*n*8.96*(1-f);gasta.cobre=cu;gasta.film=A*.04*n*1.2;gasta.hcl=cu*2*pm("HCl")/pm("Cu");gasta.h2o2=cu*pm("H2O2")/pm("Cu")}else if(x)Object.assign(gasta,x);return{dentro,gasta}}
const PROC=[[/^Regulador a 5 V: placa|^Placa de control/,"Es un circuito impreso pequeño con sus componentes. Aquí van juntos porque no hay un esquema del que sacar cada pieza."],
[/aleación|Fundente|^Estaño$|Pasta/,"Se funde la aleación y se trefila con el fundente dentro, o se atomiza en polvo para hacer pasta."],
[/^(WROOM-32: )?[Cc]ircuito impreso/,"Se apilan capas de tejido impregnado de resina entre dos láminas de cobre y se prensan en caliente. Después se taladra y se corta. El cobre va en la fila siguiente."],
[/cobre, cuatro|^Pistas/,"Se parte de una lámina de cobre que cubre toda la placa. Se tapa el dibujo con una película, se disuelve el resto con cloruro de cobre y se quita la película."],
[/Resistencia(s)? (SMD|de 0)|resistencia, bobina/,"Se imprime una pasta resistiva sobre alúmina, se cuece, se ajusta con láser y se niquelan los extremos."],
[/Resistencia de \d kΩ, pel/,"Se deposita carbón sobre un cilindro cerámico, se corta en espiral hasta dar el valor y se le ponen patas."],
[/ondensadores/,"Se imprimen capas alternas de cerámica y níquel, se apilan, se cortan y se cuecen juntas."],
[/Microcontrolador|LM324|MAX232|Transistores|chip ESP32|flash|CP2102|AMS1117|Diodo|chip y pasivos/,"Se graba el circuito en una oblea de silicio, se corta, se pega a un bastidor de cobre y se moldea en resina con sílice. Los gases y ácidos de la fábrica de chips no están: los fabricantes no publican el gasto por chip."],
[/ristal de/,"Se corta una lámina de cuarzo crecido en autoclave, se metaliza y se encierra en una cápsula."],
[/Células: silicio/,"Se crece un lingote, se corta con hilo de diamante y se dopa con fósforo y boro. Lo que se gasta de más es polvo de corte y recortes."],
[/Vidrio solar/,"Se funde la mezcla, se lamina, se corta y se templa."],[/Funda de PVC|: PVC|funda de PVC/,"Se mezcla el PVC con plastificante y caliza, y se extruye alrededor de los hilos."],
[/obre/,"Se funde el cobre, se lamina o se trefila hasta la medida y se recuece."],[/disco piezo/,"Se prensa el polvo cerámico, se cuece a unos 1.200 °C, se le ponen electrodos y se polariza con alta tensión."],
[/Tiras|Conector|onectores|Terminales|patillas/,"Se estampan los contactos en fleje de metal, se recubren y se insertan en plástico moldeado."]];
const como=c=>(PROC.find(p=>p[0].test(c[0]))||[0,"Se le da forma por moldeo, estampado o mecanizado, según el material."])[1];
if(typeof module!=="undefined")module.exports={R,origen,entradas,e,pm,como};
