// ═══ LE CANZONI FAMOSE ═══
// Qui ci sono solo titolo, velocità e un ritmo semplificato per cominciare. La musica vera la porta chi suona
// (un suo file, il microfono o una base su YouTube). yt: video da provare in ordine nel player di YouTube, perché qualcuno può essere bloccato: nell'app non c'è nessuna registrazione, melodia o testo di questi brani.
// var: la registrazione non è a tempo di metronomo, la velocità oscilla.
const BASE={K:'x...x...',S:'..x...x.'},DOPPIA={K:'x...xx..',S:'..x...x.'},DRITTA={K:'x.x.x.x.',S:'..x...x.'};
const POP=[
 {id:'p_rock',yn:['lFQKcylamSE','ri5OcdQiyF4','F7vIo9Mxn4I','u5r9drBQqTM'],yt:['wu_X9XOpnOY','-tJYN-eG1zk'],base:['marcia',-5,0],nome:'We Will Rock You',art:'Queen',bpm:81,var:1,gr:'mondo',g:{K:'xx..xx..',S:'..x...x.'},soloKS:1,diff:1,nota:'Due colpi di cassa e uno di rullante. Senza charleston.'},
 {id:'p_zombie',yn:['dTLRaXPZCQg','yTOS15kfS_Y','7zVYdz08bSI','g-rrJ01CCQI'],yt:['CuR19VYFMBs','aS2mCY0o12k','81_2Xb0XB_E','m8CEEkqQiiY','6Ejga4kJUts'],base:['rock',0,0],nome:'Zombie',art:'The Cranberries',bpm:84,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_back',yn:['7C_QrsbA3W4','EfGAyHGE89c','C6XuYzzpWD0'],yt:['s-dMoiDQ_II','DZShGAjXHtE','pAgnJDJN4VA'],base:['rock',-3,2],nome:'Back in Black',art:'AC/DC',bpm:93,var:1,gr:'mondo',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_dust',yn:['5EiTIC_SxM8'],yt:['rbaQxIYPwtY','rY0WxgSXdEE'],base:['funk',-2,0],nome:'Another One Bites the Dust',art:'Queen',bpm:110,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_billie',yn:['K_lGnSauan8','qix1H4F5U6k','xDZPUWwjCpM','WwxFE8iZTTA','Gboj9-caLOA'],yt:['zJgMZ_123zI','g8pK51QldDU','2HGEFy7aXwc','Zi_XLOBDo_Y'],base:['funk',2,2],nome:'Billie Jean',art:'Michael Jackson',bpm:117,gr:'mondo',g:BASE,diff:2},
 {id:'p_seven',yn:['9sd6U92kaJQ','7VV2f_6eNKA','tSPU7N7KqnE','5_5Tk6Jsb5s'],yt:['kuXqMsAbRXk','0J2QdDbelmY'],base:['rock',3,4],nome:'Seven Nation Army',art:'The White Stripes',bpm:124,var:1,gr:'mondo',g:DRITTA,diff:2},
 {id:'p_pastello',yn:['NpeCVO1qtnc'],yt:['nEu6Yru_Mp4','CqsNkRabM00','tXg1n7lgkCg'],base:['ballata',3,0],nome:'Pastello bianco',art:'Pinguini Tattici Nucleari',bpm:70,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_anni',yn:['nQlxiE-UlRA','Fes17JhiJPY','wAM3nMTQEw4'],yt:['AIHwncKodG4','-TLsuJGp-Yw','gVx2hMLuY_4'],base:['ballata',-2,2],nome:'Gli anni',art:'883',bpm:68,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_come',yt:['O2ZSvKsOB6s','i-0_KSigtfQ','ThGCZN1HPbE'],base:['ballata',1,4],nome:'Come mai',art:'883',bpm:73,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_amore',yt:['lrg0all3ZaI','BDD67_tA_kE'],base:['ballata',-4,6],nome:'Una canzone d’amore',art:'883',bpm:83,gr:'italia',g:BASE,g4:DOPPIA,diff:1},
 {id:'p_ringo',yn:['QoEXhEGQbS4'],yt:['bOIasKKqvic','HALDZXQbbiQ','J3n4CrZxu3g'],base:['dance',0,2],nome:'Ringo Starr',art:'Pinguini Tattici Nucleari',bpm:114,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_ragno',yn:['Ewsvv8BaGeg','4_L9iu5Vzbs'],yt:['iviTotTF62Q','i0GOtuyHCBI','lrRqQkn6kZI'],base:['dance',3,0],nome:'Hanno ucciso l’uomo ragno',art:'883',bpm:120,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_nord',yt:['ZMvBGfJ6bF0','jglV-A24tXI','vt38bHyfmK0'],base:['dance',-2,4],nome:'Nord sud ovest est',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_tempo',yt:['I87V6mwAp_g','Jknta_4Kcl0','hWtW0yTNps4'],base:['dance',5,6],nome:'Tieni il tempo',art:'883',bpm:120,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_mito',yt:['xEb8iewVQJY','xxvLZ-vV78U','a1SDoK92FwM'],base:['dance',1,3],nome:'Sei un mito',art:'883',bpm:121,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_deca',yn:['Lx-RDumfI7w'],yt:['pRQFKtiFupY','-1cZLwq2TS8','YTbnfWwxOW8','nwdFXcQjl_A'],base:['dance',-4,1],nome:'Con un deca',art:'883',bpm:124,var:1,gr:'italia',g:BASE,g4:DOPPIA,diff:2},
 {id:'p_wannabe',yn:['nh9hKxD5onE'],yt:['p5u05rdNKzA','ev519hHRBKY','4GXDFtuG9Xo'],base:['rock',5,6],nome:'Giovani Wannabe',art:'Pinguini Tattici Nucleari',bpm:128,gr:'italia',g:BASE,g4:DOPPIA,diff:3},
 {id:'p_regola',yt:['_2kXdoY8D_A','TaQORyrepvI','V3aBTgcE_bE'],base:['dance',2,7],nome:'La regola dell’amico',art:'883',bpm:129,gr:'italia',g:DRITTA,diff:3}
];
const COL_POP=['#ff5a36','#4a7dff','#19c3b2','#ff8fc4','#ffc21a','#8f5bff'];
const MISS_POP=[{nome:'Cassa e rullante, piano',liv:1,vel:.75},{nome:'Cassa e rullante',liv:1,vel:1},{nome:'Entra il charleston',liv:2,vel:.9},{nome:'Il ritmo completo',liv:3,vel:1}];
// 32 battute con una base originale di Otto: stesso passo del brano, note diverse
function preparaPop(v,o){const bat=32,ev=base(...v.base,bat);
  const z=[{da:0,a:8,g1:v.g,g3:v.g,g4:v.g4||v.g},{da:8,a:16,g1:v.g,g3:v.g,g4:v.g4||v.g},{da:16,a:24,g1:v.g,g3:v.g4||v.g,g4:v.g4||v.g},{da:24,a:32,g1:v.g,g3:v.g4||v.g,g4:v.g4||v.g}];return {ev,bat,sez:z,note:partitura({liv:v.soloKS?1:Math.max(1,o.liv),num:4,bat,sez:z,ottavi:v.bpm<=126})};}
