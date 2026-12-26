// ═══ LE CANZONI FAMOSE ═══
// Qui ci sono solo titolo, velocità e un ritmo semplificato per cominciare. La musica vera la porta chi suona
// (un suo file, il microfono o YouTube): nell'app non c'è nessuna registrazione, melodia o testo di questi brani.
// var: la registrazione non è a tempo di metronomo, la velocità oscilla.
const BASE={K:'x...x...',S:'..x...x.'},DOPPIA={K:'x...xx..',S:'..x...x.'},DRITTA={K:'x.x.x.x.',S:'..x...x.'};
const POP=[
 {id:'p_rock',base:['marcia',-5,0],nome:'We Will Rock You',art:'Queen',bpm:81,var:1,gr:'mondo',g:{K:'xx..xx..',S:'..x...x.'},soloKS:1,diff:1,nota:'Due colpi di cassa e uno di rullante. Senza charleston.'},
 {id:'p_zombie',base:['rock',0,0],nome:'Zombie',art:'The Cranberries',bpm:84,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_back',base:['rock',-3,2],nome:'Back in Black',art:'AC/DC',bpm:93,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_dust',base:['funk',-2,0],nome:'Another One Bites the Dust',art:'Queen',bpm:110,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_billie',base:['funk',2,2],nome:'Billie Jean',art:'Michael Jackson',bpm:117,gr:'mondo',g:BASE,diff:2},
 {id:'p_seven',base:['rock',3,4],nome:'Seven Nation Army',art:'The White Stripes',bpm:124,var:1,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_pastello',base:['ballata',3,0],nome:'Pastello bianco',art:'Pinguini Tattici Nucleari',bpm:70,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_anni',base:['ballata',-2,2],nome:'Gli anni',art:'883',bpm:72,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_come',base:['ballata',1,4],nome:'Come mai',art:'883',bpm:73,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_amore',base:['ballata',-4,6],nome:'Una canzone d’amore',art:'883',bpm:83,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_ringo',base:['dance',0,2],nome:'Ringo Starr',art:'Pinguini Tattici Nucleari',bpm:114,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_ragno',base:['dance',3,0],nome:'Hanno ucciso l’uomo ragno',art:'883',bpm:120,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_nord',base:['dance',-2,4],nome:'Nord sud ovest est',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_tempo',base:['dance',5,6],nome:'Tieni il tempo',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_mito',base:['dance',1,3],nome:'Sei un mito',art:'883',bpm:121,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_wannabe',base:['rock',5,6],nome:'Giovani Wannabe',art:'Pinguini Tattici Nucleari',bpm:128,gr:'italia',g:BASE,g4:DOPPIA,diff:3}
];
const COL_POP=['#ff5a36','#4a7dff','#19c3b2','#ff8fc4','#ffc21a','#8f5bff'];
const MISS_POP=[{nome:'Cassa e rullante, piano',liv:1,vel:.75},{nome:'Cassa e rullante',liv:1,vel:1},{nome:'Entra il charleston',liv:2,vel:.9},{nome:'Il ritmo completo',liv:3,vel:1}];
// 32 battute con una base originale di Otto: stesso passo del brano, note diverse
function preparaPop(v,o){const bat=32,ev=base(...v.base,bat);
  const z=[{da:0,a:8,g1:v.g,g3:v.g,g4:v.g4||v.g},{da:8,a:16,g1:v.g,g3:v.g,g4:v.g4||v.g},{da:16,a:24,g1:v.g,g3:v.g4||v.g,g4:v.g4||v.g},{da:24,a:32,g1:v.g,g3:v.g4||v.g,g4:v.g4||v.g}];return {ev,bat,sez:z,note:partitura({liv:v.soloKS?1:Math.max(1,o.liv),num:4,bat,sez:z,ottavi:v.bpm<=126})};}
