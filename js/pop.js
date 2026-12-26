// ═══ LE CANZONI FAMOSE ═══
// Qui ci sono solo titolo, velocità e un ritmo semplificato per cominciare. La musica vera la porta chi suona
// (un suo file, il microfono o YouTube): nell'app non c'è nessuna registrazione, melodia o testo di questi brani.
// var: la registrazione non è a tempo di metronomo, la velocità oscilla.
const BASE={K:'x...x...',S:'..x...x.'},DOPPIA={K:'x...xx..',S:'..x...x.'},DRITTA={K:'x.x.x.x.',S:'..x...x.'};
const POP=[
 {id:'p_rock',nome:'We Will Rock You',art:'Queen',bpm:81,var:1,gr:'mondo',g:{K:'xx..xx..',S:'..x...x.'},soloKS:1,diff:1,nota:'Due colpi di cassa e uno di rullante. Senza charleston.'},
 {id:'p_zombie',nome:'Zombie',art:'The Cranberries',bpm:84,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_back',nome:'Back in Black',art:'AC/DC',bpm:93,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_dust',nome:'Another One Bites the Dust',art:'Queen',bpm:110,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_billie',nome:'Billie Jean',art:'Michael Jackson',bpm:117,gr:'mondo',g:BASE,diff:2},
 {id:'p_seven',nome:'Seven Nation Army',art:'The White Stripes',bpm:124,var:1,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_pastello',nome:'Pastello bianco',art:'Pinguini Tattici Nucleari',bpm:70,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_anni',nome:'Gli anni',art:'883',bpm:72,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_come',nome:'Come mai',art:'883',bpm:73,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_amore',nome:'Una canzone d’amore',art:'883',bpm:83,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_ringo',nome:'Ringo Starr',art:'Pinguini Tattici Nucleari',bpm:114,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_ragno',nome:'Hanno ucciso l’uomo ragno',art:'883',bpm:120,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_nord',nome:'Nord sud ovest est',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_tempo',nome:'Tieni il tempo',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_mito',nome:'Sei un mito',art:'883',bpm:121,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_wannabe',nome:'Giovani Wannabe',art:'Pinguini Tattici Nucleari',bpm:128,gr:'italia',g:BASE,g4:DOPPIA,diff:3}
];
const COL_POP=['#ff5a36','#4a7dff','#19c3b2','#ff8fc4','#ffc21a','#8f5bff'];
const MISS_POP=[{nome:'Cassa e rullante, piano',liv:1,vel:.75},{nome:'Cassa e rullante',liv:1,vel:1},{nome:'Entra il charleston',liv:2,vel:.9},{nome:'Il ritmo completo',liv:3,vel:1}];
// 16 battute con la banda di Otto: un giro di accordi qualunque, non quello della canzone
function preparaPop(v,o){const bat=16,ev=[],A=['A','A','G','D'];for(let i=0;i<bat;i++)accordi(ev,A[i%4],i*4,4);
  const z=[{da:0,a:8,g1:v.g,g3:v.g,g4:v.g4||v.g},{da:8,a:16,g1:v.g,g3:v.g4||v.g,g4:v.g4||v.g}];return {ev,bat,sez:z,note:partitura({liv:v.soloKS?1:Math.max(1,o.liv),num:4,bat,sez:z,ottavi:v.bpm<=126})};}
