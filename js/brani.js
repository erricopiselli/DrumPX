// ═══ BRANI ED ESERCIZI ═══
// Melodie tradizionali o classiche (libere da diritti), riarrangiate in versione rock.
// mel: note "NOTA+ottava*durata" in quarti (r = pausa, senza *n dura un quarto), una battuta tra le |
// acc: un accordo per battuta ("C/G" = mezza battuta l'uno)
// g3 e g4: cassa e rullante per i livelli Rock e Rockstar, otto caselle = otto ottavi
const BRANI = [
 {id:'martino',nome:'Fra Martino',bpm:88,num:4,col:'#19c3b2',giri:2,
  mel:'C5 D5 E5 C5|C5 D5 E5 C5|E5 F5 G5*2|E5 F5 G5*2|G5*.5 A5*.5 G5*.5 F5*.5 E5 C5|G5*.5 A5*.5 G5*.5 F5*.5 E5 C5|C5 G4 C5*2|C5 G4 C5*2',
  acc:'C C C C C C C/G C'},
 {id:'stellina',nome:'Brilla brilla la stellina',bpm:84,num:4,col:'#4a7dff',giri:1,
  mel:'C5 C5 G5 G5|A5 A5 G5*2|F5 F5 E5 E5|D5 D5 C5*2|G5 G5 F5 F5|E5 E5 D5*2|G5 G5 F5 F5|E5 E5 D5*2|C5 C5 G5 G5|A5 A5 G5*2|F5 F5 E5 E5|D5 D5 C5*2',
  acc:'C F/C F/C G/C C/F C/G C/F C/G C F/C F/C G/C'},
 {id:'auguri',nome:'Tanti auguri a te',bpm:96,num:3,tagli:[0,10,20],col:'#ff6fb5',giri:2,
  mel:'r r G4*.5 G4*.5|A4 G4 C5|B4*2 G4*.5 G4*.5|A4 G4 D5|C5*2 G4*.5 G4*.5|G5 E5 C5|B4 A4 F5*.5 F5*.5|E5 C5 D5|C5*3|r*3',
  acc:'C C G G C C F C C G'},
 {id:'fattoria',nome:'Nella vecchia fattoria',bpm:100,num:4,col:'#ffc21a',giri:1,
  mel:'C5 C5 C5 G4|A4 A4 G4*2|E5 E5 D5 D5|C5*3 G4|C5 C5 C5 G4|A4 A4 G4*2|E5 E5 D5 D5|C5*3 G4*.5 G4*.5|C5 C5 C5 G4*.5 G4*.5|C5 C5 C5*2|C5*.5 C5*.5 C5 C5*.5 C5*.5 C5|C5*.5 C5*.5 C5*.5 C5*.5 C5 C5|C5 C5 C5 G4|A4 A4 G4*2|E5 E5 D5 D5|C5*4',
  acc:'C F/C C/G C C F/C C/G C C C C C C F/C C/G C'},
 {id:'jingle',nome:'Jingle Bells',bpm:104,num:4,col:'#ff4b3e',giri:1,
  mel:'G4 E5 D5 C5|G4*3 G4*.5 G4*.5|G4 E5 D5 C5|A4*4|A4 F5 E5 D5|B4*4|G5 G5 F5 D5|E5*4|G4 E5 D5 C5|G4*4|G4 E5 D5 C5|A4*3 A4|A4 F5 E5 D5|G5 G5 G5 G5|A5 G5 F5 D5|C5*2 G5*2|E5 E5 E5*2|E5 E5 E5*2|E5 G5 C5*1.5 D5*.5|E5*4|F5 F5 F5*1.5 F5*.5|F5 E5 E5 E5*.5 E5*.5|E5 D5 D5 E5|D5*2 G5*2|E5 E5 E5*2|E5 E5 E5*2|E5 G5 C5*1.5 D5*.5|E5*4|F5 F5 F5*1.5 F5*.5|F5 E5 E5 E5*.5 E5*.5|G5 G5 F5 D5|C5*4',
  acc:'C C C F F G G C C C C F F G G C C C C C F C D G C C C C F C G C',g4:{K:'x..xx...',S:'..x...x.'}},
 {id:'gioia',nome:'Inno alla gioia',bpm:100,num:4,col:'#19c3b2',giri:2,
  mel:'E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|E5*1.5 D5*.5 D5*2|E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|D5*1.5 C5*.5 C5*2|D5 D5 E5 C5|D5 E5*.5 F5*.5 E5 C5|D5 E5*.5 F5*.5 E5 D5|C5 D5 G4*2|E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|D5*1.5 C5*.5 C5*2',
  acc:'C G C/F G C G C/F G/C G G/C G/E A/G C G C/F G/C',g4:{K:'x..xx...',S:'..x...x.'}},
 {id:'saints',nome:'Oh When the Saints',bpm:108,num:4,col:'#ffc21a',giri:2,
  mel:'r C5 E5 F5|G5*4|r C5 E5 F5|G5*4|r C5 E5 F5|G5*2 E5*2|C5*2 E5*2|D5*4|r E5 E5 D5|C5*3 C5|E5*2 G5 G5|F5*4|r*2 E5 F5|G5*2 E5*2|C5*2 D5*2|C5*4',
  acc:'C C C C C C C G G C C F F C C/G C',g3:{K:'x...x...',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'susanna',nome:'Oh! Susanna',bpm:106,num:4,tagli:[0,9,17,26,34],col:'#4a7dff',giri:2,
  mel:'r*3 C5*.5 D5*.5|E5 G5 G5*1.5 A5*.5|G5 E5 C5*1.5 D5*.5|E5 E5 D5 C5|D5*3 C5*.5 D5*.5|E5 G5 G5*1.5 A5*.5|G5 E5 C5*1.5 D5*.5|E5 E5 D5 D5|C5*4|F5*2 F5*2|A5 A5*2 A5|G5 G5 E5 C5|D5*3 C5*.5 D5*.5|E5 G5 G5*1.5 A5*.5|G5 E5 C5*1.5 D5*.5|E5 E5 D5 D5|C5*4',
  acc:'C C C C G C C C/G C F F C G C C C/G C',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'cancan',nome:'Can-can',bpm:108,num:4,col:'#ff6fb5',giri:2,
  mel:'C5*2 D5*.5 F5*.5 E5*.5 D5*.5|G5 G5 G5*.5 A5*.5 E5*.5 F5*.5|D5 D5 D5*.5 F5*.5 E5*.5 D5*.5|C5*.5 C6*.5 B5*.5 A5*.5 G5*.5 F5*.5 E5*.5 D5*.5|C5*2 D5*.5 F5*.5 E5*.5 D5*.5|G5 G5 G5*.5 A5*.5 E5*.5 F5*.5|D5 D5 D5*.5 F5*.5 E5*.5 D5*.5|C5*.5 G5*.5 D5*.5 E5*.5 C5*2',
  acc:'C/G C/C G G/G C/G C/C G G/C',g3:{K:'x.x.x.x.',S:'..x...x.'},g4:{K:'x.x.x.xx',S:'..x...x.'}},
 {id:'montagna',nome:'Nell’antro del re della montagna',bpm:100,num:4,col:'#4a7dff',giri:1,min:1,
  mel:'A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5|D#5*.5 B4*.5 D#5 D5*.5 A#4*.5 D5|A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5*.5 A5*.5|G5*.5 E5*.5 C5*.5 E5*.5 G5*2|A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5|D#5*.5 B4*.5 D#5 D5*.5 A#4*.5 D5|A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5*.5 A5*.5|G5*.5 E5*.5 C5*.5 E5*.5 G5*2|E5*.5 F#5*.5 G5*.5 A5*.5 B5*.5 G5*.5 B5|A#5*.5 F#5*.5 A#5 A5*.5 F5*.5 A5|E5*.5 F#5*.5 G5*.5 A5*.5 B5*.5 G5*.5 B5*.5 E6*.5|D6*.5 B5*.5 G5*.5 B5*.5 D6*2|A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5|D#5*.5 B4*.5 D#5 D5*.5 A#4*.5 D5|A4*.5 B4*.5 C5*.5 D5*.5 E5*.5 C5*.5 E5*.5 A5*.5|G5*.5 E5*.5 C5*.5 E5*.5 A5*2',
  acc:'A B/A# A C A B/A# A C E F#/F E G A B/A# A C/A',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x.x.x.x.',S:'..x...x.'}},
 {id:'korob',nome:'Korobeiniki, la danza russa dei videogiochi',bpm:112,num:4,col:'#ff4b3e',giri:2,
  mel:'E5 B4*.5 C5*.5 D5 C5*.5 B4*.5|A4 A4*.5 C5*.5 E5 D5*.5 C5*.5|B4*1.5 C5*.5 D5 E5|C5 A4 A4*2|r*.5 D5 F5*.5 A5 G5*.5 F5*.5|E5*1.5 C5*.5 E5 D5*.5 C5*.5|B4 B4*.5 C5*.5 D5 E5|C5 A4 A4*2|E5*2 C5*2|D5*2 B4*2|C5*2 A4*2|G#4*2 B4*2|E5*2 C5*2|D5*2 B4*2|C5 E5 A5*2|G#5*4',
  acc:'E A E A D C E A A E A E A E A E',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'quinta',nome:'La Quinta di Beethoven, versione rock',bpm:104,num:4,col:'#ffc21a',giri:2,
  mel:'r*.5 G4*.5 G4*.5 G4*.5 D#4*2|r*.5 F4*.5 F4*.5 F4*.5 D4*2|r*.5 G4*.5 G4*.5 G4*.5 D#4*.5 G#4*.5 G#4*.5 G#4*.5|G4*.5 D#5*.5 D#5*.5 D#5*.5 C5*2|r*.5 G4*.5 G4*.5 G4*.5 D4*.5 G#4*.5 G#4*.5 G#4*.5|G4*.5 F5*.5 F5*.5 F5*.5 D5*2|r*.5 G5*.5 G5*.5 F5*.5 D#5*.5 G5*.5 G5*.5 F5*.5|D#5*.5 G5*.5 G5*.5 F5*.5 D#5*2',
  acc:'C G C C G G C C',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x.xx..x.',S:'..x...x.'}},
 // ── i classici della pagina Canzoni: sempre aperti, fuori dalla tournée ──
 {id:'marinai',cl:1,art:'Canto dei marinai',diff:1,nome:'Drunken Sailor',bpm:104,num:4,col:'#19c3b2',giri:2,
  mel:'E5 E5*.5 E5*.5 E5 E5*.5 E5*.5|E5 A4 C5 E5|D5 D5*.5 D5*.5 D5 D5*.5 D5*.5|D5 G4 B4 D5|E5 E5*.5 E5*.5 E5 E5*.5 E5*.5|E5 F#5 G5 A5|G5 E5 D5 B4|A4*2 A4*2|E5*2 E5*1.5 E5*.5|E5 A4 C5 E5|D5*2 D5*1.5 D5*.5|D5 G4 B4 D5|E5*2 E5*1.5 E5*.5|E5 F#5 G5 A5|G5 E5 D5 B4|A4*2 A4*2',
  acc:'A A G G A A G A A A G G A A G A',g3:{K:'x...x...',S:'..x...x.'},g4:{K:'x..xx...',S:'..x...x.'}},
 {id:'yankee',cl:1,art:'Tradizionale americana',diff:1,nome:'Yankee Doodle',bpm:108,num:4,col:'#ff4b3e',giri:2,
  mel:'C5 C5 D5 E5|C5 E5 D5 G4|C5 C5 D5 E5|C5*2 B4*2|C5 C5 D5 E5|F5 E5 D5 C5|B4 G4 A4 B4|C5*2 C5*2|A4*1.5 B4*.5 A4 G4|A4 B4 C5*2|G4*1.5 A4*.5 G4 F4|E4*2 G4*2|A4*1.5 B4*.5 A4 G4|A4 B4 C5 A4|G4 C5 B4 D5|C5*2 C5*2',
  acc:'C C/G C C/G C F G C F F C C F F G C',g3:{K:'x...x...',S:'..x...x.'},g4:{K:'x..xx...',S:'..x...x.'}},
 {id:'gloria',cl:1,art:'Tradizionale americana',diff:1,nome:'Glory, Glory, Hallelujah',bpm:100,num:4,tagli:[0,9,17,26,34],col:'#4a7dff',giri:2,
  mel:'r*3 G4*.75 G4*.25|G4*.75 G4*.25 G4*.75 F4*.25 E4*.75 G4*.25 C5*.75 D5*.25|E5*.75 E5*.25 E5*.75 D5*.25 C5 C5*.75 B4*.25|A4*.75 A4*.25 A4*.75 B4*.25 C5*.75 B4*.25 C5*.75 A4*.25|G4*.75 A4*.25 G4*.75 E4*.25 G4 G4*.75 G4*.25|G4*.75 G4*.25 G4*.75 F4*.25 E4*.75 G4*.25 C5*.75 D5*.25|E5*.75 E5*.25 E5*.75 D5*.25 C5 C5|D5 D5 C5 B4|C5*4|G4*1.5 F4*.5 E4*.75 G4*.25 C5*.75 D5*.25|E5*2 C5*2|A4*1.5 B4*.5 C5*.75 B4*.25 C5*.75 A4*.25|G4*2 E4*2|G4*1.5 F4*.5 E4*.75 G4*.25 C5*.75 D5*.25|E5*2 C5 C5|D5 D5 C5 B4|C5*4',
  acc:'C C C F C C A G C C C F C C A G C',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'halls',cl:1,art:'Canto di Natale gallese',diff:2,nome:'Deck the Halls',bpm:112,num:4,col:'#ff6fb5',giri:2,
  mel:'G5*1.5 F5*.5 E5 D5|C5 D5 E5 C5|D5*.5 E5*.5 F5*.5 D5*.5 E5*1.5 D5*.5|C5 B4 C5*2|G5*1.5 F5*.5 E5 D5|C5 D5 E5 C5|D5*.5 E5*.5 F5*.5 D5*.5 E5*1.5 D5*.5|C5 B4 C5*2|D5*1.5 E5*.5 F5 D5|E5*1.5 F5*.5 G5 D5|E5*.5 F#5*.5 G5 A5*.5 B5*.5 C6|B5 A5 G5*2|G5*1.5 F5*.5 E5 D5|C5 D5 E5 C5|A5*.5 A5*.5 A5*.5 A5*.5 G5*1.5 F5*.5|E5 D5 C5*2',
  acc:'C C G/C G/C C C G/C G/C G C/G C/A D/G C C F/C G/C',g3:{K:'x...xx..',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'elisa',cl:1,art:'Beethoven',diff:2,nome:'Per Elisa',bpm:116,num:3,tagli:[0,9,21,30,42],col:'#6f97ff',giri:2,
  mel:'r*2 E5*.5 D#5*.5|E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5|A4 r*.5 C4*.5 E4*.5 A4*.5|B4 r*.5 E4*.5 G#4*.5 B4*.5|C5 r*.5 E4*.5 E5*.5 D#5*.5|E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5|A4 r*.5 C4*.5 E4*.5 A4*.5|B4 r*.5 E4*.5 C5*.5 B4*.5|A4 r*.5 B4*.5 C5*.5 D5*.5|E5*1.5 G4*.5 F5*.5 E5*.5|D5*1.5 F4*.5 E5*.5 D5*.5|C5*1.5 E4*.5 D5*.5 C5*.5|B4*2 E5*.5 D#5*.5|E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5|A4 r*.5 C4*.5 E4*.5 A4*.5|B4 r*.5 E4*.5 G#4*.5 B4*.5|C5 r*.5 E4*.5 E5*.5 D#5*.5|E5*.5 D#5*.5 E5*.5 B4*.5 D5*.5 C5*.5|A4 r*.5 C4*.5 E4*.5 A4*.5|B4 r*.5 E4*.5 C5*.5 B4*.5|A4*3',
  acc:'A A A E A A A E A C G A E A A E A A A E A',g3:{K:'x.....',S:'..x.x.'},g4:{K:'x..x..',S:'..x.x.'}},
 {id:'serenata',cl:1,art:'Mozart',diff:2,nome:'Piccola serenata notturna',bpm:112,num:4,col:'#ffc21a',giri:3,
  mel:'G5 r*.5 D5*.5 G5 r*.5 D5*.5|G5*.5 D5*.5 G5*.5 B5*.5 D6 r|C6 r*.5 A5*.5 C6 r*.5 A5*.5|C6*.5 A5*.5 F#5*.5 A5*.5 D5 r|G5*.5 r*.5 G5*1.5 B5*.5 A5*.5 G5*.5|G5*.5 F#5*.5 F#5*1.5 A5*.5 C6*.5 F#5*.5|A5*.5 G5*.5 G5*1.5 B5*.5 A5*.5 G5*.5|G5*.5 F#5*.5 F#5*1.5 A5*.5 C6*.5 F#5*.5',
  acc:'G G D D G D G D',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x.x.x.xx',S:'..x...x.'}},
 {id:'turca',cl:1,art:'Mozart',diff:3,nome:'Marcia alla turca',bpm:112,num:4,tagli:[0,5,9,13,18,22,26],col:'#ff4b3e',giri:2,
  mel:'r*3 B4*.25 A4*.25 G#4*.25 A4*.25|C5*.5 r*.5 D5*.25 C5*.25 B4*.25 C5*.25 E5*.5 r*.5 F5*.25 E5*.25 D#5*.25 E5*.25|B5*.25 A5*.25 G#5*.25 A5*.25 B5*.25 A5*.25 G#5*.25 A5*.25 C6 A5*.5 C6*.5|B5*.5 A5*.5 G5*.5 A5*.5 B5*.5 A5*.5 G5*.5 A5*.5|B5*.5 A5*.5 G5*.5 F#5*.5 E5 E5*.5 F5*.5|G5*.5 G5*.5 A5*.25 G5*.25 F5*.25 E5*.25 D5 E5*.5 F5*.5|G5*.5 G5*.5 A5*.25 G5*.25 F5*.25 E5*.25 D5 C5*.5 D5*.5|E5*.5 E5*.5 F5*.25 E5*.25 D5*.25 C5*.25 B4 C5*.5 D5*.5|E5*.5 E5*.5 F5*.25 E5*.25 D5*.25 C5*.25 B4 B4*.25 A4*.25 G#4*.25 A4*.25|C5*.5 r*.5 D5*.25 C5*.25 B4*.25 C5*.25 E5*.5 r*.5 F5*.25 E5*.25 D#5*.25 E5*.25|B5*.25 A5*.25 G#5*.25 A5*.25 B5*.25 A5*.25 G#5*.25 A5*.25 C6 A5*.5 B5*.5|C6*.5 B5*.5 A5*.5 G#5*.5 A5*.5 E5*.5 F5*.5 D5*.5|C5 B4 A4*2',
  acc:'A A A E E/E C/G C/G A/E A/E A A A/D A/A',g3:{K:'x...x.x.',S:'..x...x.'},g4:{K:'x..xx.x.',S:'..x...x.'}},
 {id:'tell',cl:1,art:'Rossini',diff:3,nome:'Guglielmo Tell, la cavalcata',bpm:116,num:4,tagli:[0,5,9,14,18],col:'#19c3b2',giri:2,
  mel:'r*3.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 G4*.25 G4*.25 C5*.5 D5*.5 E5*.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 E5*.25 E5*.25 D5*.5 B4*.5 G4*.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 G4*.25 G4*.25 C5*.5 D5*.5 E5*.5 C5*.25 E5*.25|G5*1.25 F5*.25 E5*.25 D5*.25 C5*.5 E5*.5 C5*.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 G4*.25 G4*.25 C5*.5 D5*.5 E5*.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 E5*.25 E5*.25 D5*.5 B4*.5 G4*.5 G4*.25 G4*.25|G4*.5 G4*.25 G4*.25 G4*.5 G4*.25 G4*.25 C5*.5 D5*.5 E5*.5 C5*.25 E5*.25|G5*1.25 F5*.25 E5*.25 D5*.25 C5*.5 E5*.5 C5',
  acc:'C C G C G/C C G C G/C',g3:{K:'x.x.x.x.',S:'..x...x.'},g4:{K:'x.xxx.x.',S:'..x...x.'}}
];
// Esercizi: pat = una riga per battuta tipo, che si ripete. Ogni riga: K cassa, S rullante, H charleston, C crash, T tom
const ESERCIZI = [
 {id:'e1',nome:'Il battito',dritta:'Solo il piede. Premi la cassa a ogni numero: 1, 2, 3, 4.',bpm:76,bat:8,pat:[{K:'x.x.x.x.'}],col:'#ff4b3e'},
 {id:'e2',nome:'Cassa e rullante',dritta:'Piede sull’1 e sul 3, mano sinistra sul 2 e sul 4. È il cuore di tutte le canzoni.',bpm:80,bat:8,pat:[{K:'x...x...',S:'..x...x.'}],col:'#ffc21a'},
 {id:'e3',nome:'La mano che non si ferma',dritta:'Solo la mano destra sul charleston, regolare come un orologio.',bpm:84,bat:8,pat:[{H:'x.x.x.x.'},{H:'x.x.x.x.'},{H:'xxxxxxxx'},{H:'xxxxxxxx'}],col:'#19c3b2'},
 {id:'e4',nome:'Il primo groove',dritta:'Mano destra a ogni numero, poi aggiungi cassa e rullante.',bpm:78,bat:8,pat:[{K:'x...x...',S:'..x...x.',H:'x.x.x.x.'}],col:'#4a7dff'},
 {id:'e5',nome:'Gli ottavi',dritta:'Ora la mano destra fa due colpi per ogni numero: 1 e 2 e 3 e 4 e.',bpm:74,bat:8,pat:[{K:'x...x...',S:'..x...x.',H:'xxxxxxxx'}],col:'#19c3b2'},
 {id:'e6',nome:'Bum bum!',dritta:'Due colpi di cassa vicini, sul 3 e subito dopo. La mano destra non cambia.',bpm:72,bat:8,pat:[{K:'x...xx..',S:'..x...x.',H:'xxxxxxxx'}],col:'#ff4b3e'},
 {id:'e7',nome:'Destra, sinistra',dritta:'Rullante a mani alternate: D è la destra, S la sinistra. Colpi tutti uguali.',bpm:72,bat:8,pat:[{S:'x.x.x.x.'},{S:'x.x.x.x.'},{S:'xxxxxxxx'},{S:'xxxxxxxx'}],mani:true,col:'#ffc21a'},
 {id:'e8',nome:'Crash!',dritta:'Piatto crash sull’1 della prima battuta, insieme alla cassa. Poi torna sul charleston.',bpm:80,bat:8,pat:[{K:'x...x...',S:'..x...x.',H:'..x.x.x.',C:'x.......'},{K:'x...x...',S:'..x...x.',H:'x.x.x.x.'}],col:'#ff6fb5'},
 {id:'e9',nome:'Il fill',dritta:'Tre battute di groove, poi il fill: due colpi sul rullante e due sui tom.',bpm:74,bat:8,pat:[{K:'x...x...',S:'..x...x.',H:'x.x.x.x.'},{K:'x...x...',S:'..x...x.',H:'x.x.x.x.'},{K:'x...x...',S:'..x...x.',H:'x.x.x.x.'},{K:'x...x...',S:'..x.xx..',H:'x.x.....',T:'......xx'}],col:'#4a7dff'},
 {id:'e10',nome:'Disco',dritta:'La cassa batte su tutti i numeri, come in discoteca.',bpm:92,bat:8,pat:[{K:'x.x.x.x.',S:'..x...x.',H:'xxxxxxxx'}],col:'#ff6fb5'}
];
// La tournée: ogni tappa si apre con un certo numero di stelle
const TAPPE = [
 {id:'garage',nome:'Il garage',stelle:0,voci:['e1','e2','martino','stellina'],bg:'#ff5a36'},
 {id:'festa',nome:'La festa',stelle:6,voci:['e3','e4','auguri','fattoria'],bg:'#ff8fc4'},
 {id:'piazza',nome:'La piazza',stelle:16,voci:['e5','e7','jingle','gioia'],bg:'#ffc21a'},
 {id:'teatro',nome:'Il teatro',stelle:30,voci:['e6','e8','saints','susanna'],bg:'#19c3b2'},
 {id:'stadio',nome:'Lo stadio',stelle:46,voci:['e9','e10','cancan','montagna','korob','quinta'],bg:'#4a7dff'}
];
const PEZZI = {
 C:{nome:'Crash',col:'#ff6fb5',chi:'mano destra'},
 H:{nome:'Charleston',col:'#19c3b2',chi:'mano destra'},
 T:{nome:'Tom',col:'#6f97ff',chi:'mani'},
 S:{nome:'Rullante',col:'#ffc21a',chi:'mano sinistra'},
 K:{nome:'Cassa',col:'#ff4b3e',chi:'piede destro'}
};
const CORSIE = ['C','H','T','S','K'];
const LIVELLI = ['','Cuore','Groove','Rock','Rockstar'];
// La strada per imparare una canzone: livello, velocità, quanta canzone
const MISSIONI = [
 {nome:'Il cuore, piano piano',liv:1,vel:.7,meta:true},
 {nome:'Il cuore, tutto intero',liv:1,vel:1},
 {nome:'Entra il charleston',liv:2,vel:.8},
 {nome:'Rock al rallentatore',liv:3,vel:.7},
 {nome:'Concerto',liv:3,vel:1},
 {nome:'Rockstar',liv:4,vel:1}
];
const MISS_ES = [{nome:'Piano',vel:.75},{nome:'A tempo',vel:1},{nome:'Turbo',vel:1.2}];

// ── Dalle stringhe alla musica ──
const SEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const freq=(n,o)=>440*Math.pow(2,(SEMI[n]+(o-4)*12-9)/12);
function musica(b){            // eventi sonori in quarti: {t,d,v:voce,f}
  const ev=[],num=b.num,bat=b.mel.split('|'),acc=b.acc.split(' '),L=bat.length;
  for(let g=0;g<b.giri;g++)for(let i=0;i<L;i++){
    let t=(g*L+i)*num;const t0=t;
    bat[i].trim().split(/\s+/).forEach(x=>{const [n,d]=x.split('*'),dd=d?+d:1;if(n!=='r'){const m=n.match(/^([A-G]#?)(\d)$/);ev.push({t,d:dd,v:'lead',f:freq(m[1],+m[2])});}t+=dd;});
    accordi(ev,acc[i],t0,num);
  }
  return {ev,bat:b.giri*L};
}
function accordi(ev,a,t0,num){
  const p=a.split('/'),q=num/p.length;
  p.forEach((c,k)=>{const s=t0+k*q;ev.push({t:s,d:q*.95,v:'pow',f:freq(c,3)});for(let e=0;e<q;e+=.5)ev.push({t:s+e,d:.42,v:'bass',f:freq(c,2)});});
}
function musicaEs(e){const ev=[],a=['A','F','C','G'];for(let i=0;i<e.bat;i++)accordi(ev,a[Math.floor(i/2)%4],i*4,4);return {ev,bat:e.bat};}
// ── Partitura per livello: note {t in quarti, p pezzo, h mano} ──
const caselle=(s,f)=>{for(let i=0;i<s.length;i++)if(s[i]==='x')f(i);};
function partituraEs(e){
  const N=[];for(let b=0;b<e.bat;b++){const r=e.pat[b%e.pat.length];for(const p in r)caselle(r[p],i=>N.push({t:b*4+i/2,p,h:e.mani?(i%(r[p]==='xxxxxxxx'?2:4)===0?'D':'S'):''}));}
  return N.sort((a,b)=>a.t-b.t);
}
// sezioni: elenco {da,a,calma,K,S} in battute; per i brani dell'app se ne crea una ogni 8
function partitura(o){          // {liv,num,bat,sez,ottavi}
  const N=[],num=o.num,n8=num*2,L=o.liv;
  o.sez.forEach((z,zi)=>{for(let b=z.da;b<z.a;b++){
    const t0=b*num,add=(i,p)=>N.push({t:t0+i/2,p,h:''});
    if(z.calma){add(0,'K');if(L>1)for(let i=0;i<n8;i+=2)add(i,'H');continue;}
    const fill=L===4&&num===4&&b===z.a-1&&z.a-z.da>=4,crash=L===4&&b===z.da&&(zi>0||b===0);
    let K=num===3?'x.....':z.mezzo?'x.......':'x...x...',S=num===3?'..x.x.':z.mezzo?'....x...':'..x...x.';
    if(L<3&&z.g1){K=z.g1.K;S=z.g1.S;}if(L===3&&z.g3){K=z.g3.K;S=z.g3.S;}if(L===4&&z.g4){K=z.g4.K;S=z.g4.S;}
    caselle(K,i=>{if(!(fill&&i>=4&&i!==4))add(i,'K');});
    if(fill){caselle(S,i=>{if(i<4)add(i,'S');});add(4,'S');add(5,'S');add(6,'T');add(7,'T');}else caselle(S,i=>add(i,'S'));
    if(crash)add(0,'C');
    if(L>1){const passo=L>=3&&o.ottavi!==false?1:2;for(let i=crash?passo:0;i<(fill?4:n8);i+=passo)add(i,'H');}
  }});
  return N.sort((a,b)=>a.t-b.t);
}
function sezioniBrano(b,bat){const z=[],x={g3:b.g3,g4:b.g4||b.g3};if(b.tagli)return b.tagli.slice(1).map((a,i)=>({da:b.tagli[i],a,...x}));for(let i=0;i<bat;i+=8)z.push({da:i,a:Math.min(bat,i+8),g3:b.g3,g4:b.g4||b.g3});return z;}
const vocePer=id=>BRANI.find(b=>b.id===id)||ESERCIZI.find(e=>e.id===id);
if(typeof module!=='undefined')module.exports={BRANI,ESERCIZI,TAPPE,musica,musicaEs,partitura,partituraEs,sezioniBrano};
