// Masas en mg por pieza. Origen: E = figura en el esquema oficial o publicado; F = sale de una fuente con cifra; C = calculado por geometría; S = supuesto.
// El reparto usa las claves de recetas.js y suma 1.
const LATON=(x,p)=>({cobre:x*.64,zinc:x*.36,...(p?{pbt:p}:{})});
const R06={alumina:.87,silice:.035,niquel:.045,estano:.04,plata:.01};
const MLCC={titanato:.72,niquel:.15,cobre:.09,estano:.04};
const IC={silice:.55,epoxi:.12,cobre:.29,silicio:.03,estano:.01};
const FR4={tejido:.557,resfr4:.443};
const SAC={estano:.965,plata:.03,cobre:.005};
const ACERO={acero:1},CU={cobre:1},AL={aluminio:1},PVC={pvc:1},ABS={abs:1};
const MAT={
 vidrio:["Vidrio y sílice","Arena de cuarzo, sosa, caliza"],plastico:["Plásticos","EVA, PET, PVC, PA, ABS, PVF: petróleo, gas, sal, fluorita"],
 cobre:["Cobre","Calcopirita"],aluminio:["Aluminio","Bauxita"],acero:["Acero y hierro","Mineral de hierro, carbón"],
 epoxi:["Resina epoxi","Petróleo y cloro"],silicio:["Silicio","Cuarzo de alta pureza, carbón"],silicona:["Silicona","Cuarzo y metanol"],
 alumina:["Alúmina","Bauxita"],zinc:["Zinc","Esfalerita"],estano:["Estaño","Casiterita"],ferrita:["Ferrita","Óxidos de hierro, manganeso y zinc"],
 pzt:["Cerámica piezoeléctrica (PZT)","Plomo, circonio y titanio"],titanato:["Titanato de bario","Barita e ilmenita"],niquel:["Níquel","Pentlandita, laterita"],
 plata:["Plata","Subproducto de plomo, zinc y cobre"],wolframio:["Wolframio","Wolframita, scheelita"],cromo:["Cromo","Cromita"],plomo:["Plomo","Galena"],colofonia:["Colofonia (fundente)","Resina de pino"]};
const A_PANEL=.225*.195, A_CEL=.030; // m²
const p=(gm2,a=A_PANEL)=>gm2*a*1000; // g/m² → mg
const ITEMS=[
{id:"sensor",n:"Sensor HC-SR04",sub:"Ultrasonidos, 40 kHz",ref:"8,7 a 12 g según vendedor",
 intro:"Versión clásica de tres integrados, según el esquema de 2014. Los módulos actuales cambian el MAX232 por otro chip y llevan menos piezas.",
 c:[
 ["Circuito impreso FR4, 45 × 20 × 1,6 mm","",1,2664,FR4,"C"],
 ["Pistas de cobre, 35 µm, dos caras al 50 %","",1,282,CU,"C",[900,.5,2]],
 ["Transductor: cápsula de aluminio de 16 mm","MK1, MK2",2,1085,AL,"S"],
 ["Transductor: disco piezoeléctrico","MK1, MK2",2,130,{pzt:1},"S"],
 ["Transductor: base, cono y resina","MK1, MK2",2,860,{abs:.5,epoxi:.5},"S"],
 ["Transductor: rejilla y patillas","MK1, MK2",2,210,{acero:.5,cobre:.5},"S"],
 ["Microcontrolador EM78P153S","U1",1,130,IC,"E"],
 ["Cuádruple operacional LM324","U2",1,130,IC,"E"],
 ["Excitador MAX232A","U3",1,150,IC,"E"],
 ["Transistores BC847 y BC857","Q1, Q2",2,8.5,IC,"E"],
 ["Cristal de 27 MHz","Y1",1,500,{acero:.8,silice:.13,cobre:.07},"E"],
 ["Resistencias SMD de 1 kΩ a 3,3 MΩ","R1 a R21",21,2,R06,"E"],
 ["Condensadores SMD de 12 pF a 1,2 µF","C1 a C17",17,6,MLCC,"E"],
 ["Conector macho de 4 patillas","J1",1,230,LATON(.7,.3),"E"],
 ["Pasta de soldar SAC305","",1,150,SAC,"S"]]},
{id:"esp32",n:"Placa ESP32 con wifi",sub:"ESP32-DevKitC V4 con módulo WROOM-32",ref:"10 a 23 g según vendedor",
 intro:"Piezas del esquema oficial de Espressif. El módulo WROOM-32 va despiezado: es una placa dentro de otra.",
 c:[
 ["Circuito impreso FR4, 54,4 × 27,9 × 1,6 mm","",1,4493,FR4,"C"],
 ["Pistas de cobre, 35 µm, dos caras al 50 %","",1,476,CU,"C",[1518,.5,2]],
 ["WROOM-32: circuito impreso, 18 × 25,5 × 0,8 mm","D2",1,679,FR4,"C"],
 ["WROOM-32: cobre, cuatro capas al 50 %","D2",1,288,CU,"C",[459,.5,4]],
 ["WROOM-32: chip ESP32-D0WDQ6","U1",1,90,IC,"E"],
 ["WROOM-32: memoria flash de 4 MB","U3",1,85,IC,"E"],
 ["WROOM-32: cristal de 40 MHz","U2",1,25,{alumina:.6,acero:.35,silice:.05},"E"],
 ["WROOM-32: condensadores","C1 a C6, C9 a C20",18,1.5,MLCC,"E"],
 ["WROOM-32: resistencia, bobina y diodo","R1, L4, D1",3,1.2,R06,"E"],
 ["WROOM-32: tapa metálica","",1,690,ACERO,"C"],
 ["Puente USB-serie CP2102N","U1",1,65,IC,"E"],
 ["Regulador AMS1117 de 3,3 V","U2",1,110,IC,"E"],
 ["Transistores SS8050","Q1, Q2",2,8.5,IC,"E"],
 ["Diodo Schottky BAT760","D3",1,5,IC,"E"],
 ["Diodos de protección LESD5D5.0","D4 a D6",3,1.5,IC,"E"],
 ["LED rojo","D1",1,3,{epoxi:.6,cobre:.4},"E"],
 ["Resistencias de 0 Ω a 47,5 kΩ","R2, R11, R17, R18, R21, R22, R24 a R26",9,2,R06,"E"],
 ["Condensadores de 22 µF","C1, C3, C21",3,18,MLCC,"E"],
 ["Condensadores de 0,1 µF y 4,7 µF","C9, C14, C15, C19, C20, C22",6,6,MLCC,"E"],
 ["Pulsadores","SW1, SW2",2,100,{pa:.4,acero:.35,cobre:.16,zinc:.09},"E"],
 ["Conector micro-USB","J1",1,900,{acero:.65,pbt:.2,cobre:.15},"E"],
 ["Tiras macho de 19 patillas","J2, J3",2,1090,LATON(.7,.3),"E"],
 ["Pasta de soldar SAC305","",1,250,SAC,"S"]]},
{id:"montaje",n:"",sub:"",ref:"",intro:"",variantes:{
 pcb:{n:"Placa PCB propia",sub:"70 × 50 mm, dos caras",intro:"Sustituye a la protoboard: menos masa y contactos fijos. El ESP32 y el sensor van enchufados, así que se pueden recuperar.",c:[
  ["Circuito impreso FR4, 70 × 50 × 1,6 mm","",1,10360,FR4,"C"],
  ["Pistas de cobre, 35 µm, dos caras al 60 %","",1,1317,CU,"C",[3500,.6,2]],
  ["Máscara de soldadura, 25 µm","",1,245,{mascara:1},"C"],
  ["Tiras hembra de 19 contactos para el ESP32","",2,2000,LATON(.45,.55),"S"],
  ["Tira macho de 6 patillas para los cables","",1,345,LATON(.7,.3),"S"]]},
 proto:{n:"Protoboard",sub:"400 contactos, 82 × 55 × 8,5 mm",intro:"Se monta sin soldar y se reutiliza, a cambio de más del doble de material y contactos que se aflojan.",c:[
  ["Cuerpo de ABS","",1,26000,ABS,"S"],
  ["Contactos de bronce niquelado","",1,11000,{cobre:.92,estano:.05,niquel:.03},"S"],
  ["Base adhesiva de espuma","",1,2500,{pu:1},"S"]]}}},
{id:"cables",n:"Seis cables",sub:"20 cm, 0,13 mm² (AWG 26), puntas Dupont",
 intro:"Cable corriente de cobre con funda de PVC y un terminal en cada punta.",c:[
 ["Hilo de cobre","",6,229,CU,"C"],["Funda de PVC","",6,304,PVC,"C"],
 ["Terminales de latón","",12,60,LATON(1,0),"S"],["Carcasas de plástico","",12,110,{pp:1},"S"]]},
{id:"resistencias",n:"Dos resistencias",sub:"1 kΩ y 2 kΩ, ¼ W",
 intro:"Bajan los 5 V de la señal ECHO a 3,3 V, el máximo que admite el ESP32.",c:[
 ["Resistencia de 1 kΩ, película de carbón","R1",1,180,{alumina:.42,cobre:.48,acero:.05,epoxi:.04,estano:.01},"S"],
 ["Resistencia de 2 kΩ, película de carbón","R2",1,180,{alumina:.42,cobre:.48,acero:.05,epoxi:.04,estano:.01},"S"]]},
{id:"estano",n:"Estaño",sub:"Hilo Sn99,3Cu0,7 de 0,8 mm, sin plomo",intro:"",c:[]},
{id:"soldador",n:"Soldador",sub:"Lápiz de 60 W, 230 V, calefactor cerámico",fijo:true,
 intro:"Es una herramienta: se cuenta uno aunque fabriques muchos aparatos. Es el despiece menos documentado, casi todo son supuestos.",c:[
 ["Punta: núcleo de cobre","",1,8400,CU,"S"],["Punta: recubrimiento de hierro","",1,520,ACERO,"S"],["Punta: capa de níquel y cromo","",1,80,{niquel:.6,cromo:.4},"S"],
 ["Calefactor: tubo de alúmina","",1,3750,{alumina:1},"S"],["Calefactor: pista de wolframio","",1,200,{wolframio:1},"S"],["Calefactor: hilos de níquel","",1,50,{niquel:1},"S"],
 ["Vaina y tuerca de acero inoxidable","",1,16000,{acero:.74,cromo:.18,niquel:.08},"S"],
 ["Mango de plástico técnico","",1,35000,{pa:.7,fibra:.3},"S"],["Funda de silicona","",1,10000,{silicona:1},"S"],
 ["Placa de control de temperatura","",1,6000,{tejido:.4,resfr4:.3,cobre:.2,estano:.05,silicio:.01,alumina:.04},"S"],
 ["Cable de red: cobre, 2 × 0,75 mm², 1,4 m","",1,18816,CU,"C"],["Cable de red: PVC","",1,45000,PVC,"S"],
 ["Clavija: patillas de latón","",1,8000,LATON(1,0),"S"],["Clavija: cuerpo","",1,12000,PVC,"S"]]},
{id:"panel",n:"Panel solar con cable",sub:"6 W, 6 V y 1 A, salida USB de 5 V",ref:"455 g el panel comercial de 6 W de igual tamaño",
 intro:"Doce células de silicio en serie, vidrio templado y marco. Los gramos por metro cuadrado son los del inventario de la IEA para paneles monocristalinos; el vidrio y el marco están ajustados a un panel pequeño.",c:[
 ["Vidrio solar templado, 225 × 195 × 2,5 mm","",1,p(6250),{sodacal:1},"C"],
 ["Marco de aluminio, 0,84 m de perfil","",1,85000,AL,"S"],
 ["Células: silicio, 12 de 25 cm² y 170 µm","",12,p(396.1,A_CEL)/12,{silicio:1},"F",{simetal:p(595.2*1.03-396.1,A_CEL)/12}],
 ["Células: plata de los contactos","",12,p(3.70,A_CEL)/12,{plata:1},"F"],
 ["Células: aluminio de la cara trasera","",12,p(46.2,A_CEL)/12,AL,"F"],
 ["Cintas de cobre entre células","",1,p(103),CU,"F"],
 ["Estañado de las cintas","",1,p(13.625),{estano:.947,plomo:.053},"F"],
 ["Encapsulante EVA, dos láminas","",1,p(875),{eva:1},"F"],
 ["Lámina trasera de PET y PVF","",1,p(458),{pet:.755,pvf:.245},"F"],
 ["Sellado de silicona","",1,p(122),{silicona:1},"F"],
 ["Caja de conexiones y resto de plásticos","",1,p(318.8),{pa:.648,fibra:.277,hdpe:.075},"F"],
 ["Diodo de protección","",1,p(2.81),IC,"F"],
 ["Regulador a 5 V: placa y cobre","",1,1800,{tejido:.46,resfr4:.37,cobre:.17},"S"],
 ["Regulador a 5 V: chip y pasivos","",1,250,{silice:.35,epoxi:.1,cobre:.2,titanato:.25,niquel:.05,silicio:.02,estano:.03},"S"],
 ["Regulador a 5 V: bobina","",1,1900,{ferrita:.78,cobre:.22},"S"],
 ["Conector USB-A hembra","",1,2500,{acero:.7,pbt:.2,cobre:.1},"S"],
 ["Cable USB: cobre, 2 × 0,34 mm², 1 m","",1,6093,CU,"C"],
 ["Cable USB: funda de PVC","",1,14000,PVC,"S"],
 ["Cable USB: dos conectores","",2,2500,{acero:.45,pvc:.45,cobre:.1},"S"]]}];
const SOLD={pin:10,cable:25,merma:.3,flux:.035,gm:3.72};
function soldar(m){const pines=m==="pcb"?38+6+4:0,cab=4;const neto=pines*SOLD.pin+cab*SOLD.cable;return{pines,cab,neto,bruto:neto*(1+SOLD.merma)/(1-SOLD.flux)}}
function items(m){return ITEMS.map(i=>{if(i.variantes)return{...i,...i.variantes[m]};
 if(i.id!=="estano")return i;const s=soldar(m),b=s.bruto;
 return{...i,intro:`${s.pines?s.pines+" uniones en la placa (38 del ESP32, 6 de cables, 4 de resistencias) y ":"La protoboard no se suelda: solo quedan "}4 uniones de cable en el regulador del panel, más un 30 % de merma. Son ${(b/1000/SOLD.gm*100).toFixed(0)} cm de hilo.`,
 c:[["Estaño","",1,b*(1-SOLD.flux)*.993,{estano:1},"C"],["Cobre de la aleación","",1,b*(1-SOLD.flux)*.007,CU,"C"],["Fundente del núcleo, 3,5 %","",1,b*SOLD.flux,{colofonia:1},"F"]]}})}
const masa=i=>i.c.reduce((s,c)=>s+c[2]*c[3],0);
function mats(i){const o={};for(const c of i.c)for(const k in c[4]){const q=(typeof R!=="undefined"?R:require("./recetas.js").R)[k].cat;o[q]=(o[q]||0)+c[2]*c[3]*c[4][k]};return o}
if(typeof module!=="undefined")module.exports={items,masa,mats,MAT,soldar};
