// ═══ IL POLPO BATTERISTA ═══ disegnato a mano in SVG: un tentacolo per ogni pezzo
const INK='#17203a';
const PELLI=[{id:'viola',nome:'Viola',liv:1,a:'#8f5bff',b:'#b793ff',c:'#6a39d6'},{id:'arancio',nome:'Arancio',liv:3,a:'#ff8a3c',b:'#ffb989',c:'#d9621a'},{id:'verde',nome:'Alieno',liv:5,a:'#3ccf74',b:'#9af0b5',c:'#1f9a50'},{id:'notte',nome:'Notte',liv:8,a:'#3b4a8c',b:'#7f90d9',c:'#26326a'}];
const KIT=[{id:'classica',nome:'Rossa',liv:1,a:'#ff4b3e',b:'#c92f25'},{id:'blu',nome:'Oceano',liv:2,a:'#2f7bff',b:'#1b55c4'},{id:'menta',nome:'Menta',liv:4,a:'#18c7a8',b:'#0e937c'},{id:'oro',nome:'Oro',liv:7,a:'#ffb81a',b:'#d18a00'}];
const TESTA=[
 {id:'niente',nome:'Niente',liv:1,s:''},
 {id:'cappellino',nome:'Cappellino',liv:2,s:`<path d="M146 62Q150 12 202 12T256 60Z" fill="#ff4b3e"/><path d="M146 62Q200 46 258 58L296 70Q300 78 288 78L150 70Q142 70 146 62Z" fill="#c92f25"/><circle cx="202" cy="13" r="6" fill="#fff6df"/>`},
 {id:'cuffie',nome:'Cuffie',liv:3,s:`<path d="M138 92Q138 18 200 18T262 92" fill="none" stroke-width="16"/><path d="M138 92Q138 18 200 18T262 92" fill="none" stroke="#ffc21a" stroke-width="9"/><rect x="124" y="74" width="26" height="46" rx="12" fill="#ff4b3e"/><rect x="250" y="74" width="26" height="46" rx="12" fill="#ff4b3e"/>`},
 {id:'cresta',nome:'Cresta punk',liv:4,s:`<path d="M166 40L160 2 182 22 188-10 204 18 222-10 224 24 248 4 238 42Q200 22 166 40Z" fill="#19c3b2"/>`},
 {id:'occhiali',nome:'Occhiali da star',liv:5,s:`<path d="M146 78L198 82 254 78" fill="none"/><path d="M150 74L194 78Q196 108 172 108T150 74ZM206 78L250 74Q250 108 228 108T206 78Z" fill="#17203a"/><path d="M160 82L172 83M216 84L228 83" stroke="#fff" stroke-width="4"/>`},
 {id:'corona',nome:'Corona',liv:6,s:`<path d="M158 48L150 4 178 26 200-4 222 26 250 4 242 48Q200 34 158 48Z" fill="#ffc21a"/><circle cx="200" cy="26" r="6" fill="#ff4b3e"/><circle cx="172" cy="33" r="4.5" fill="#19c3b2"/><circle cx="228" cy="33" r="4.5" fill="#19c3b2"/>`},
 {id:'fulmine',nome:'Trucco rock',liv:8,s:`<path d="M176 60L160 84 172 86 160 112 192 80 178 78 192 58Z" fill="#ffc21a"/>`}
];
const braccio=(p,d,stick,o,P)=>`<g class="braccio" data-b="${p}" style="transform-origin:${o}"><path d="${stick}" stroke-width="9"/><path d="${stick}" stroke="#ffe3b0" stroke-width="4"/><path d="${d}" fill="none" stroke-width="25"/><path d="${d}" fill="none" stroke="${P.a}" stroke-width="18"/><path d="${d}" fill="none" stroke="${P.b}" stroke-width="5" stroke-dasharray=".1 11" transform="translate(1 4)"/></g>`;
const piatto=(cx,cy,rx,ry,g,c1,c2)=>`<g transform="rotate(${g} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c1}"/><ellipse cx="${cx}" cy="${cy-1}" rx="${rx*.68}" ry="${ry*.6}" fill="none" stroke="${c2}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy-3}" rx="${rx*.22}" ry="${ry*.5}" fill="${c2}"/></g>`;
const tamburo=(cx,cy,rx,ry,h,K,pelle)=>`<path d="M${cx-rx} ${cy}V${cy+h}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+h}V${cy}" fill="${K.a}"/><path d="M${cx+rx*.35} ${cy+ry+h*.05}V${cy+h+ry*.92}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+h}V${cy}Z" fill="${K.b}" stroke="none"/><path d="M${cx-rx} ${cy}V${cy+h}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+h}V${cy}" fill="none"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/><ellipse cx="${cx}" cy="${cy+1}" rx="${rx*.8}" ry="${ry*.72}" fill="${pelle}" stroke="none"/>`;
// o: {pelle,kit,testa,mancino,nome,solo:'faccia'}
function polpo(o={}){
  const P=PELLI.find(x=>x.id===o.pelle)||PELLI[0],K=KIT.find(x=>x.id===o.kit)||KIT[0],T=(TESTA.find(x=>x.id===o.testa)||TESTA[0]).s,F=o.solo==='faccia';
  const testa=`<g class="testa"><path d="M200 24C146 24 128 66 134 102C138 128 152 140 152 168L248 168C248 140 262 128 266 102C272 66 254 24 200 24Z" fill="${P.a}"/><path d="M232 34C258 50 268 78 264 104C260 128 247 140 247 166L226 166C232 140 248 110 246 80C245 60 240 46 232 34Z" fill="${P.c}" stroke="none"/><ellipse cx="164" cy="50" rx="12" ry="7" fill="${P.b}" stroke="none" transform="rotate(-38 164 50)"/><circle cx="148" cy="70" r="4" fill="${P.b}" stroke="none"/>
  <g class="occhi"><ellipse cx="177" cy="90" rx="17" ry="20" fill="#fff"/><ellipse cx="223" cy="90" rx="17" ry="20" fill="#fff"/><g class="pup"><circle cx="180" cy="93" r="9" fill="${INK}" stroke="none"/><circle cx="220" cy="93" r="9" fill="${INK}" stroke="none"/><circle cx="183" cy="89" r="3" fill="#fff" stroke="none"/><circle cx="223" cy="89" r="3" fill="#fff" stroke="none"/></g></g>
  <path class="bocca" d="M176 121Q200 146 224 121Q200 130 176 121Z" fill="#7a1430"/><circle cx="154" cy="116" r="7" fill="#ff8fc4" stroke="none" opacity=".85"/><circle cx="246" cy="116" r="7" fill="#ff8fc4" stroke="none" opacity=".85"/>${T}</g>`;
  if(F)return `<svg class="polpo faccia" viewBox="108 -18 184 184" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${testa}</svg>`;
  const asta=d=>`<path d="${d}" fill="none" stroke-width="9"/><path d="${d}" fill="none" stroke="#c9d2ea" stroke-width="4"/>`;
  return `<svg class="polpo ${o.mancino?'mancino':''}" viewBox="0 -14 400 318" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="205" cy="288" rx="188" ry="13" fill="#000" opacity=".22" stroke="none"/>
  ${asta('M64 66L84 284M84 262L58 286M84 262L108 286')}${asta('M48 168L48 286M48 262L26 287M48 262L70 287')}
  ${testa}
  <g class="pezzo" data-p="C">${piatto(66,58,60,14,-9,'#ffd45c','#e09a12')}</g>
  <g class="pezzo" data-p="H">${piatto(48,172,47,9,0,'#e0a51e','#a86f06')}${piatto(48,161,47,9,0,'#ffd45c','#e09a12')}<path d="M48 142V156" stroke-width="5"/></g>
  <g class="pezzo" data-p="T">${tamburo(278,146,46,15,34,K,'#eef3ff')}<g>${tamburo(346,206,46,15,62,K,'#eef3ff')}<path d="M306 250V290M386 250V290" stroke-width="6"/></g></g>
  <g class="pezzo" data-p="K"><circle cx="212" cy="224" r="64" fill="${K.b}"/><circle cx="212" cy="224" r="54" fill="#fff6df"/><circle cx="212" cy="224" r="54" fill="none" stroke="${K.a}" stroke-width="5"/><text x="212" y="215" text-anchor="middle" font-family="'Bowlby One',Impact,sans-serif" font-size="20" fill="${INK}" stroke="none" ${o.mancino?'transform="translate(424 0) scale(-1 1)"':''}>DRUM</text><text x="212" y="246" text-anchor="middle" font-family="'Bowlby One',Impact,sans-serif" font-size="30" fill="${K.a}" stroke="none" ${o.mancino?'transform="translate(424 0) scale(-1 1)"':''}>PX</text><path d="M160 262L146 290M264 262L278 290" stroke-width="7"/></g>
  <g class="pezzo" data-p="S">${tamburo(122,206,48,16,26,K,'#f7f2e6')}<path d="M84 246L78 290M122 254V292M160 246L166 290" stroke-width="5"/></g>
  ${braccio('T','M246 152C274 128 296 92 316 100','M306 96L286 140','246px 152px',P)}
  ${braccio('K','M232 164C262 176 276 196 262 214','M264 200L236 226','232px 164px',P)}
  ${braccio('C','M156 138C122 128 112 88 122 66','M126 78L88 50','156px 138px',P)}
  ${braccio('H','M154 150C120 150 98 128 96 122','M106 124L64 158','154px 150px',P)}
  ${braccio('S','M168 162C174 186 168 188 158 178','M170 184L128 202','168px 162px',P)}
  ${o.tocco?`<g class="aree" stroke="none" fill="transparent"><rect data-a="C" x="0" y="-14" width="134" height="122"/><rect data-a="H" x="0" y="108" width="108" height="86"/><path data-a="S" d="M0 194H108V150H150V304H0Z"/><path data-a="T" d="M232 90H400V304H290V190H232Z"/><rect data-a="K" x="150" y="160" width="140" height="144"/></g>`:''}
  </svg>`;
}
// un colpo: il tentacolo è già sul pezzo e rimbalza, il pezzo lampeggia
const GIRO={C:-14,H:-13,T:16,K:-12,S:12};
function battiPolpo(svg,p,forte=1){
  if(!svg||!svg.animate)return;
  const b=svg.querySelector(`[data-b="${p}"]`),z=svg.querySelector(`[data-p="${p}"]`),g=GIRO[p];
  b&&b.animate([{transform:'rotate(0)'},{transform:`rotate(${g}deg)`,offset:.4},{transform:'rotate(0)'}],{duration:230,easing:'ease-out'});
  z&&z.animate([{transform:p==='C'||p==='H'?'rotate(5deg)':'scale(1.07,.93)',filter:'brightness(1.5)'},{transform:p==='C'?'rotate(-4deg)':'scale(.99,1.01)',filter:'brightness(1.15)',offset:.4},{transform:'none',filter:'none'}],{duration:p==='C'?420:200,easing:'ease-out'});
}
