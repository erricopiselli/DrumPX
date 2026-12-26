// ═══ STATO, SALVATAGGI, NAVIGAZIONE ═══
const CHIAVE='tumtum1';
const S=Object.assign({nome:'',pronto:false,xp:0,stelle:{},rec:{},giorni:{},cose:{},bolli:{},mie:[],polpo:{pelle:'viola',kit:'classica',testa:'niente'},visti:1},leggiS());
S.opz=Object.assign({ingresso:'guarda',vista:'corsie',guida:true,click:false,ritardo:{},mancino:false,tutto:false,meta:10,sens:.5},S.opz);
function leggiS(){try{return JSON.parse(localStorage.getItem(CHIAVE))||{};}catch(e){return {};}}
function salva(){try{localStorage.setItem(CHIAVE,JSON.stringify(S));}catch(e){}}
const $=(s,r=document)=>r.querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const oggi=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const giorno=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d;};

// ── archivio delle canzoni importate (IndexedDB, resta nel telefono) ──
const MEM={};
const Archivio={
  db:null,
  apri(){return this.db||(this.db=new Promise((ok,no)=>{const r=indexedDB.open('tumtum',1);r.onupgradeneeded=()=>r.result.createObjectStore('canzoni');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);}));},
  async fai(m,f){const d=await this.apri();return new Promise((ok,no)=>{const t=d.transaction('canzoni',m),q=f(t.objectStore('canzoni'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error);});},
  async metti(id,v){MEM[id]=v;try{await this.fai('readwrite',s=>s.put(v,id));return true;}catch(e){return false;}},
  async prendi(id){if(MEM[id])return MEM[id];try{const v=await this.fai('readonly',s=>s.get(id));if(v)MEM[id]=v;return v;}catch(e){return null;}},
  async togli(id){delete MEM[id];try{await this.fai('readwrite',s=>s.delete(id));}catch(e){}}
};

// ── voci: esercizi, brani, canzoni sue ──
const MISS_MIE=[
 {nome:'Trova il battito',liv:0,vel:1,forte:true},{nome:'Il cuore, piano',liv:1,vel:.8,forte:true},{nome:'Il cuore, tutta la canzone',liv:1,vel:1},
 {nome:'Entra il charleston',liv:2,vel:.9,forte:true},{nome:'Il suo ritmo, al rallentatore',liv:3,vel:.75,forte:true},{nome:'Concerto',liv:3,vel:1},{nome:'Rockstar',liv:4,vel:1}];
const MISS_MID=[...MISS_MIE.slice(0,6),{nome:'Come l’originale',liv:5,vel:.8},{nome:'Come l’originale, a tempo',liv:5,vel:1}];
const MISS_YT=[{nome:'Trova il battito',liv:0,vel:1},{nome:'Il cuore, piano',liv:1,vel:.75},{nome:'Il cuore',liv:1,vel:1},{nome:'Entra il charleston',liv:2,vel:1},{nome:'Concerto',liv:3,vel:1},{nome:'Rockstar',liv:4,vel:1}];
const MISS_GREZZA=[{nome:'Prepara la canzone',liv:1,vel:1}];
function voce(id){
  const e=ESERCIZI.find(x=>x.id===id);if(e)return {...e,tipo:'es',num:4,miss:MISS_ES,sotto:'Esercizio'};
  const b=BRANI.find(x=>x.id===id);if(b)return {...b,tipo:'brano',miss:MISSIONI,sotto:`${b.art?b.art+', ':''}${b.bpm} battiti al minuto`};
  const r=RITMI.find(x=>x.id===id);if(r)return {...r,tipo:'gr',num:4,col:COL_POP[RITMI.indexOf(r)%6],miss:MISS_GR,sotto:`${r.gen}, ${r.bpm} battiti al minuto`};
  const p=POP.find(x=>x.id===id);if(p)return {...p,tipo:'pop',num:4,col:COL_POP[POP.indexOf(p)%6],miss:p.soloKS?MISS_POP.slice(0,2):MISS_POP,sotto:`${p.art}, ${p.var?'circa ':''}${p.bpm} battiti al minuto`};
  const m=S.mie.find(x=>x.id===id);if(m)return {...m,num:m.num||4,miss:m.tipo==='grezza'?MISS_GREZZA:m.tipo==='yt'?MISS_YT:m.tipo==='mid'?(m.vere?MISS_MID:MISS_MIE):MISS_MIE,col:m.col||'#8f5bff',sotto:m.tipo==='grezza'?'Da preparare':m.tipo==='yt'?(m.muta?'Da YouTube, senza batteria: il batterista sei tu':'Da YouTube'):m.tipo==='mid'?`Base MIDI, ${Math.round(m.bpm)} battiti al minuto`:`${Math.round(m.bpm)} battiti al minuto`};
}
function battito(da,a,num){const N=[];for(let b=da*num;b<a*num;b++)N.push({t:b,p:'K',h:''});return N;}
// tutto quello che serve per suonare: note, musica, tempo, sorgente
async function prepara(v,o){       // o: {liv,vel,da,a,meta,forte}
  const vel=o.vel;let bat,note,mus=null,tempo,sez,fonte,vera=null;
  if(v.tipo==='es'){const m=musicaEs(v);bat=m.bat;mus=m.ev;note=partituraEs(v);tempo=tempoFisso(v.bpm);sez=[{da:0,a:bat}];fonte=()=>new FonteSintesi(vel);}
  else if(v.tipo==='brano'){const m=musica(v);bat=m.bat;mus=m.ev;sez=sezioniBrano(v,bat);note=partitura({liv:Math.max(1,o.liv),num:v.num,bat,sez,ottavi:true});tempo=tempoFisso(v.bpm);fonte=()=>new FonteSintesi(vel);}
  else if(v.tipo==='gr'){const D=preparaRitmo(v,o);bat=D.bat;mus=D.ev;sez=D.sez;note=D.note;vera=D.vera;tempo=tempoFisso(v.bpm);fonte=()=>new FonteSintesi(vel);}
  else if(v.tipo==='pop'){const D=preparaPop(v,o);bat=D.bat;mus=D.ev;sez=D.sez;note=D.note;tempo=tempoFisso(v.bpm);fonte=()=>new FonteSintesi(vel);}
  else if(v.tipo==='mid'){const d=await Archivio.prendi(v.id);if(!d)return null;const R=d.R;bat=R.bat;sez=R.sez;mus=R.ev;note=o.liv===5&&R.vere?R.vere.map(n=>({...n})):partitura({liv:Math.max(1,Math.min(4,o.liv)),num:R.num,bat,sez,ottavi:R.ottavi});tempo=Midi.tempo(R.tempi);fonte=()=>new FonteSintesi(vel);}
  else if(v.tipo==='mia'){const d=await Archivio.prendi(v.id);if(!d)return null;const R=d.R;bat=R.bat;sez=R.sez;note=partitura({liv:Math.max(1,o.liv),num:4,bat,sez,ottavi:R.ottavi});tempo=tempoLista(R.T,R.ph);const cmd=Lettore.di(d);fonte=()=>new FonteEsterna(vel,cmd);}
  else if(v.ris){const d=await Archivio.prendi(v.id);if(!d)return null;const R=d.R,L=tempoLista(R.T,R.ph);let fa=0;bat=R.bat;sez=R.sez;note=partitura({liv:Math.max(1,o.liv),num:4,bat,sez,ottavi:R.ottavi});
    tempo={quanto:()=>fa,sec:b=>L.sec(b)+fa,batt:s=>L.batt(s-fa),scivola:x=>{fa+=x;if(GIOCO&&GIOCO.P)for(const n of GIOCO.P.note)if(!n.q)n.s=L.sec(n.b)+fa;}};fonte=()=>new FonteEsterna(vel,Tubo.cmd());}
  else{const t=60/v.bpm;bat=Math.max(4,Math.floor((v.dur-v.fase-2)/t/4));sez=[];for(let i=0;i<bat;i+=8)sez.push({da:i,a:Math.min(bat,i+8)});note=partitura({liv:Math.max(1,o.liv),num:4,bat,sez,ottavi:v.bpm<=126});let fa=v.fase;tempo={quanto:()=>fa-v.fase,sec:b=>fa+b*t,batt:s=>(s-fa)/t,scivola:d=>{fa+=d;if(GIOCO&&GIOCO.P)for(const n of GIOCO.P.note)if(!n.q)n.s=fa+n.b*t;}};fonte=()=>new FonteEsterna(vel,Tubo.cmd());}
  let da=o.da||(v.tipo==='yt'?1:0),a=o.a||bat;
  if(o.meta)a=sez[Math.ceil(sez.length/2)-1].a;
  if(o.forte&&bat>20){const d=await Archivio.prendi(v.id),E=d.R.energia;let m=-1;for(let i=0;i+16<=bat;i+=4){let s=0;for(let k=i;k<i+16;k++)s+=E[k];const c=sez.filter(z=>z.calma&&z.da<i+16&&z.a>i).length;s-=c*6;if(s>m){m=s;da=i;}}a=da+16;}
  if(o.liv===0)note=battito(da,a,v.num);
  return {note,musica:mus,tempo,num:v.num,da,a,vel,fonte,bat,sez,vera,segue:v.tipo==='yt'};
}
// il punto difficile: due battute ripetute quattro volte di fila, sempre con la banda di Otto (così il giro non si interrompe)
async function preparaDuro(v,m,z,vel){
  const T=await prepara(v,{...m,vel,meta:false,forte:false,da:0,a:0});if(!T)return null;const n=v.num,L=(z.a-z.da)*n,t0=z.da*n,note=[],ev=[],G=['A','G'];
  for(let r=0;r<4;r++){for(const x of T.note)if(x.t>=t0-1e-6&&x.t<t0+L-1e-6)note.push({...x,t:x.t-t0+r*L});
    if(T.musica)for(const e of T.musica)if(e.t>=t0-1e-6&&e.t<t0+L-1e-6)ev.push({...e,t:e.t-t0+r*L});}
  if(!T.musica)for(let b=0;b<8;b++)accordi(ev,G[b%2],b*n,n);
  return {note,musica:ev,tempo:tempoFisso(v.bpm),num:n,da:0,a:4*(z.a-z.da),vel,fonte:()=>new FonteSintesi(vel),bat:8,sez:[{da:0,a:8}]};
}
// un solo lettore audio: l'iPhone vuole che sia sempre lo stesso, sbloccato da un tocco
const Lettore={
  el:null,id:null,
  di(d){if(!this.el){this.el=new Audio();this.el.setAttribute('playsinline','');this.el.preload='auto';}
    if(this.id!==d.id){if(this.url)URL.revokeObjectURL(this.url);this.url=URL.createObjectURL(new Blob([d.audio],{type:d.mime||'audio/mpeg'}));this.el.src=this.url;this.id=d.id;this.el.load();}
    const e=this.el;return {leggi:()=>e.paused?null:e.currentTime,suona:()=>e.play(),pausa:()=>e.pause(),vai:t=>{try{e.currentTime=t;}catch(x){}},vel:v=>{e.preservesPitch=e.webkitPreservesPitch=true;e.defaultPlaybackRate=v;e.playbackRate=v;}};}
};

// ── progressi ──
const totStelle=()=>[...TAPPE.flatMap(t=>t.voci),...BRANI.filter(b=>b.cl).map(b=>b.id),...POP.map(p=>p.id),...RITMI.map(r=>r.id)].reduce((s,id)=>s+(S.stelle[id]||[]).reduce((a,b)=>a+(b||0),0),0)+S.mie.reduce((s,m)=>s+(S.stelle[m.id]||[]).reduce((a,b)=>a+(b||0),0),0);
const stelleDi=id=>(S.stelle[id]||[]).reduce((a,b)=>a+(b||0),0);
const livXp=x=>{let l=1,r=x;while(r>=100+l*40){r-=100+l*40;l++;}return {l,r,su:100+l*40};};
const GRADI=['Bacchette nuove','Batterista di camera','Batterista di quartiere','Mano di gomma','Piede di piombo','Re del garage','Rompipiatti','Macchina del ritmo','Leggenda','Leggenda vivente'];
const aperta=t=>S.opz.tutto||totStelle()>=t.stelle;
const missAperta=(id,i)=>i===0||S.opz.tutto||[i-1,i].some(k=>((S.check||{})[id]||[])[k])||((S.stelle[id]||[])[i-1]||0)>0||((S.stelle[id]||[])[i]||0)>0;
function prossima(){for(const t of TAPPE){if(!aperta(t))break;for(const id of t.voci){const v=voce(id);const n=v.tipo==='es'?2:3;for(let i=0;i<n;i++)if(!((S.stelle[id]||[])[i]>0))return {id,i};}}
  for(const t of TAPPE)if(aperta(t))for(const id of t.voci){const v=voce(id);for(let i=0;i<v.miss.length;i++)if(((S.stelle[id]||[])[i]||0)<3)return {id,i};}return {id:'martino',i:4};}
function serie(){let n=0;for(let i=0;i<400;i++){const s=S.giorni[oggi(giorno(i))]||0;if(s>=60)n++;else if(i>0)break;}return n;}
const BOLLI=[
 {id:'primo',nome:'Primo concerto',come:'Finisci una canzone',ic:'nota'},{id:'tre',nome:'Tre stelle',come:'Prendi tre stelle in una prova',ic:'stella'},{id:'c25',nome:'Combo 25',come:'25 colpi giusti di fila',ic:'lampo'},{id:'c100',nome:'Combo 100',come:'100 colpi giusti di fila',ic:'lampo'},
 {id:'cento',nome:'Orologio svizzero',come:'Arriva al 100%',ic:'orologio'},{id:'g3',nome:'Tre giorni',come:'Suona 3 giorni di fila',ic:'fuoco'},{id:'g7',nome:'Una settimana',come:'Suona 7 giorni di fila',ic:'fuoco'},{id:'turbo',nome:'Turbo',come:'Supera una prova al 120%',ic:'razzo'},
 {id:'mia',nome:'La mia canzone',come:'Suona una canzone portata da te',ic:'cuore'},{id:'rock',nome:'Rockstar',come:'Supera un livello Rockstar',ic:'corona'},{id:'ora',nome:'Un’ora di musica',come:'60 minuti in tutto',ic:'orologio'},{id:'stadio',nome:'Allo stadio!',come:'Apri l’ultima tappa',ic:'corona'}];
function registra(v,m,i,e){        // dopo ogni prova: stelle, punti, medaglie
  const pre={liv:livXp(S.xp).l,tappe:TAPPE.filter(aperta).length},nuovi=[];let nuove=0;
  if(i!=null){const a=S.stelle[v.id]||(S.stelle[v.id]=[]);nuove=Math.max(0,e.stelle-(a[i]||0));a[i]=Math.max(a[i]||0,e.stelle);for(let k=0;k<a.length;k++)a[k]=a[k]||0;}
  const kr=v.id+':'+(i==null?'libero':i),rec=e.pct>(S.rec[kr]||0);if(rec)S.rec[kr]=e.pct;
  const xp=Math.round(e.pct*.5)+nuove*30+(e.stelle===3?20:0);S.xp+=xp;
  const c=S.cose[oggi()]||(S.cose[oggi()]={});if(e.stelle>0)c[v.tipo==='es'||v.tipo==='gr'?'es':'br']=1;
  const min=Object.values(S.giorni).reduce((a,b)=>a+b,0)/60,g=serie(),prova=(id,ok)=>{if(ok&&!S.bolli[id]){S.bolli[id]=oggi();nuovi.push(BOLLI.find(b=>b.id===id));}};
  prova('primo',v.tipo!=='es'&&v.tipo!=='gr'&&e.stelle>0);prova('tre',e.stelle===3);prova('c25',e.combo>=25);prova('c100',e.combo>=100);prova('cento',e.pct===100&&!e.voto);prova('g3',g>=3);prova('g7',g>=7);prova('turbo',m.vel>=1.2&&e.stelle>0);prova('mia',['mia','yt','mid'].includes(v.tipo)&&e.stelle>0);prova('rock',m.liv===4&&e.stelle>0);prova('ora',min>=60);prova('stadio',!S.opz.tutto&&totStelle()>=TAPPE[4].stelle);
  let bonus=0;if(!c.tutto&&c.es&&c.br&&(S.giorni[oggi()]||0)>=S.opz.meta*60){c.tutto=1;bonus=100;S.xp+=100;}
  // tiene solo gli ultimi 60 giorni di compiti
  Object.keys(S.cose).sort().slice(0,-60).forEach(k=>delete S.cose[k]);salva();
  const dopo=livXp(S.xp),nt=TAPPE.filter(aperta).length;
  return {xp,bonus,nuove,rec,nuovi,liv:dopo.l>pre.liv?dopo.l:0,tappa:nt>pre.tappe?TAPPE[nt-1]:null,premi:dopo.l>pre.liv?[...PELLI,...KIT,...TESTA].filter(x=>x.liv>pre.liv&&x.liv<=dopo.l):[]};
}

// ── dove sei arrivato: un punto per ogni prova, anche se si chiude l'app ──
const Punto={
  k:(id,i)=>id+':'+i,
  di(id,i){return i==null?null:(S.ripresa||{})[this.k(id,i)]||null;},
  metti(id,i,x){S.ripresa=S.ripresa||{};x.t=Date.now();S.ripresa[this.k(id,i)]=x;const K=Object.keys(S.ripresa);if(K.length>30){K.sort((a,b)=>S.ripresa[a].t-S.ripresa[b].t);K.slice(0,K.length-30).forEach(k=>delete S.ripresa[k]);}salva();},
  togli(id,i){if(S.ripresa&&S.ripresa[this.k(id,i)]){delete S.ripresa[this.k(id,i)];salva();}},
  via(id){for(const k of Object.keys(S.ripresa||{}))if(k.startsWith(id+':'))delete S.ripresa[k];if(S.check)delete S.check[id];}
};
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;

// ── scuola di suoni: cinque colpi per pezzo ──
const Scuola={
  ordine:['K','S','H','C','T'],
  via(){this.i=0;this.s={};this.c=[];this.fino=adesso()+900;Ingresso.accendiOrecchio(e=>this.colpo(e));this.mostra();},
  colpo(e){if(DOVE.v!=='impara'||adesso()<this.fino)return;this.c.push(e);battiPolpo($('.polpo'),this.ordine[this.i]);this.mostra();if(this.c.length>=5){this.s[this.ordine[this.i]]=Orecchio.impronta(this.c);this.avanti();}},
  avanti(salta){this.c=[];this.i++;this.fino=adesso()+(salta?600:1300);if(this.i>=this.ordine.length){S.suoni={sr:AC.sampleRate,p:this.s};S.opz.ingresso='amp';S.opz.ritardo.amp=S.opz.ritardo.amp||0;salva();Ingresso.accendiOrecchio();jingle('livello');vai('ingressi');return;}setTimeout(()=>this.mostra(),salta?0:500);setTimeout(()=>{if(Ingresso.or)Ingresso.or.cima=0;},salta?500:1200);},
  mostra(){const p=this.ordine[this.i],E=$('#scNome');if(!E||!p)return;E.textContent=PEZZI[p].nome;$('#scCome').textContent={K:'Cinque colpi di piede, con calma.',S:'Cinque colpi sul rullante, al centro.',H:'Cinque colpi sul charleston, con il pedale chiuso.',C:'Cinque colpi sul crash. Aspetta un attimo tra l’uno e l’altro.',T:'Cinque colpi sul tom.'}[p];$('#scPunti').innerHTML=Array.from({length:5},(_,i)=>`<i class="${i<this.c.length?'si':''}"></i>`).join('');$('#scSalta').hidden=!'CT'.includes(p);document.querySelectorAll('.polpo .pezzo').forEach(g=>g.classList.toggle('chiama',g.dataset.p===p));}
};

// ── navigazione ──
let MUTA=false;                   // la base aperta è quella senza batteria
let PER=null;                     // canzone famosa per cui si sta portando la musica
let DOVE={v:'casa'},GIOCO=null;
function vai(v,o={}){
  if(Ascolta.P)Ascolta.ferma();
  if(GIOCO&&v!=='suona'){GIOCO.chiudi();}
  Ingresso.suColpo=null;Ingresso.livello=null;if(!['suona','ingressi','allinea','registra','impara'].includes(v))Ingresso.chiudiMic();
  if(v!=='yt')Tubo.chiudi();
  if(['casa','camerino','diario','suona'].includes(v)||(v==='canzoni'&&!o.err))PER=null;
  DOVE={v,...o};mostra();window.scrollTo(0,0);
}
function mostra(){const A=$('#app'),f=VISTE[DOVE.v];document.body.dataset.v=DOVE.v;A.innerHTML=f(DOVE);const d=DOPO[DOVE.v];d&&d(DOVE);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fa]');if(!b||b.disabled)return;const [f,...a]=b.dataset.fa.split('|');AZIONI[f]&&AZIONI[f](...a,b);});
const AZIONI={
  vai:(v,id)=>{const m=v==='brano'&&S.mie.find(x=>x.id===id);if(m&&m.tipo==='grezza'){Pacco.prepara(id);return;}vai(v,id?{id}:{});},
  prova:(id,i,x)=>{if(x==='capo')Punto.togli(id,i);suona(id,+i);},
  duro:()=>{const o=DOVE;allena(o.id,o.i,o.m,o.e.duro);},
  libero:id=>{const L=LIB[id];suona(id,null,{liv:L.liv,vel:L.vel/100,da:L.sez<0?0:L.S[L.sez].da,a:L.sez<0?0:L.S[L.sez].a});},
  lib:(id,k,v)=>{const L=LIB[id];if(k==='vel')L.vel=Math.max(50,Math.min(130,L.vel+ +v));else L[k]=+v;aggiornaLib(id);},
  opz:(k,v)=>{S.opz[k]=v==='si'?true:v==='no'?false:isNaN(v)?v:+v;salva();const y=scrollY;mostra();scrollTo(0,y);},
  veste:(k,id)=>{S.polpo[k]=id;salva();mostra();colpo('S',0,'mano');setTimeout(()=>{battiPolpo($('.polpo'),'S');},20);},
  ingresso:async k=>{
    if(k==='mic'||k==='amp'){const r=await Ingresso.apriMic(k);if(!r.ok){S.err=r.perche==='negato'?'Serve il permesso per il microfono. Puoi darlo dalle impostazioni del browser, alla voce Microfono.':'Qui il microfono non è disponibile.';mostra();return;}}
    else Ingresso.chiudiMic();
    if(k==='midi'){const r=await Ingresso.collegaMidi();if(!r.ok){S.err=r.perche==='no'?'Safari non legge il cavo USB della batteria. Si può provare così: collega la batteria all’iPhone con un adattatore USB e apri DrumPX dentro l’app gratuita MIDIWeb Browser, che trovi sull’App Store.':'Serve il permesso per usare il MIDI.';mostra();return;}}
    S.err='';S.opz.ingresso=k;salva();mostra();},
  finito:()=>{S.pronto=true;S.err='';salva();vai('casa');},
  nome:()=>{S.nome=($('#nome').value||'').trim().slice(0,16);salva();vai('ingressi',{primo:true});},
  pausa:()=>GIOCO&&GIOCO.pausa(),riprendi:()=>GIOCO&&GIOCO.riprendi(),daCapo:()=>GIOCO&&GIOCO.daCapo(),esci:()=>{const id=GIOCO&&GIOCO.v.id;vai('brano',{id});},
  vista:()=>{S.opz.vista=S.opz.vista==='corsie'?'spartito':'corsie';salva();GIOCO&&GIOCO.etichette();},
  tasto:k=>{const c=k==='guida'&&GIOCO&&GIOCO.D.segue?'guidaV':k;S.opz[c]=!S.opz[c];salva();if(GIOCO){GIOCO.P[k]=S.opz[c];GIOCO.etichette();}},
  voto:n=>GIOCO_FINE(+n),
  allineaVia:()=>avviaAllinea(),
  azzera:()=>{S.opz.ritardo[S.opz.ingresso]=0;salva();mostra();},
  cancella:async(id,x,b)=>{b=b||x;if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='Sicuro? Tocca ancora';return;}S.mie=S.mie.filter(m=>m.id!==id);delete S.stelle[id];Punto.via(id);salva();await Archivio.togli(id);vai('canzoni');},
  ricomincia:b=>{if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='Cancella tutto? Tocca ancora';return;}localStorage.removeItem(CHIAVE);try{indexedDB.deleteDatabase('tumtum');}catch(e){}location.reload();},
  porta:(v,id,x)=>{PER=id;MUTA=x==='muta';if(v==='file')$('#file').click();else vai(v);},
  impara:async()=>{const r=await Ingresso.apriMic('amp');if(!r.ok){S.err=r.perche==='negato'?'Serve il permesso per il microfono. Puoi darlo dalle impostazioni del browser, alla voce Microfono.':'Qui il microfono non è disponibile.';mostra();return;}S.err='';vai('impara');},
  vol:(k,d)=>{const v=S.opz[k]==null?.75:S.opz[k];S.opz[k]=Math.max(0,Math.min(1,+(v+ +d).toFixed(2)));salva();volumi();const e=$('#'+k);if(e)e.style.width=S.opz[k]*100+'%';if(k==='volM')nota({v:'lead',f:660},AC.currentTime+.02,.25);else colpo('S',0,'guida');},
  ascolta:id=>Ascolta.via(id),
  salta:()=>Scuola.avanti(true),
  file:()=>$('#file').click(),regVia:()=>Registra.via(),regStop:()=>Registra.stop(),
  fatt:f=>Controllo.cambia({fattore:f}),uno:n=>Controllo.sposta(+n),sentila:()=>Controllo.suona(),salvaCanz:()=>Controllo.salva(),
yt:()=>Tubo.apri($('#link').value),ytAscolta:()=>Tubo.ascolta(),ytDito:()=>Tubo.dito(),ytBasta:()=>Tubo.capisci(),ytOk:()=>Tubo.daDito(),ytSposta:()=>Tubo.sposta(),ytFatt:f=>Tubo.fattore(f),ytRifai:()=>{cancelAnimationFrame(Tubo.vr);Tubo.pl&&Tubo.pl.pauseVideo();Tubo.scegli();},ytSalva:()=>Tubo.salva()
};

// ── la partita ──
let GIOCO_FINE=()=>{},FERMO=null;
async function schermoAcceso(si){try{if(si&&navigator.wakeLock)FERMO=await navigator.wakeLock.request('screen');else if(FERMO){FERMO.release();FERMO=null;}}catch(e){}}
async function suona(id,i,lib){
  ac();const v=voce(id),m=i==null?lib:v.miss[i];
  const D=await prepara(v,m);if(!D){vai('canzoni');return;}
  if(GIOCO)GIOCO.chiudi();
  const ing=S.opz.ingresso;if((ing==='mic'||ing==='amp')&&!Ingresso.mic){const r=await Ingresso.apriMic();if(!r.ok)S.opz.ingresso='guarda';}if(ing==='midi'&&!Ingresso.midi)await Ingresso.collegaMidi();
  vai('suona',{id,i,yt:v.tipo==='yt',nome:v.nome,prova:i==null?`Libero · ${Math.round(m.vel*100)}%`:m.nome});
  if(v.tipo==='yt'){try{await Tubo.crea(v.vid,'#ytGioco');}catch(e){vai('brano',{id,nota:'La base non si apre. Controlla la connessione, oppure toglila e portane un’altra.'});return;}if(DOVE.v!=='suona')return;Tubo.suErrore=()=>vai('brano',{id,nota:'YouTube non lascia più aprire questa base qui. Toglila e portane un’altra.'});}
  GIOCO=new Gioco(v,m,i,D,Punto.di(id,i));await GIOCO.via();
}
// si parte piano; ogni giro riuscito sale da solo, senza toccare il telefono: le mani tengono le bacchette
const PASSI=[.65,.8,.9,1];
async function allena(id,i,m,z){
  ac();const v=voce(id),D=await preparaDuro(v,m,z,PASSI[0]*m.vel);if(!D)return;if(GIOCO)GIOCO.chiudi();
  vai('suona',{id,i,nome:'Il punto difficile',prova:''});GIOCO=new Gioco(v,m,i,D);GIOCO.duro={z,k:0,giri:0,male:0,rit:0};GIOCO.gradini();await GIOCO.via();
}
class Gioco{
  constructor(v,m,i,D,rip){Object.assign(this,{v,m,i,D,rip});const T=D.tempo,n=D.num;this.dura=(T.sec(D.a*n)-T.sec(D.da*n))/D.vel;this.c=$('#tela');this.svg=$('.palco .polpo');this.lampo={};this.el={conta:$('#conta'),giud:$('#giud'),combo:$('#combo'),punti:$('#punti'),barra:$('#barra i')};
    Ingresso.suColpo=(p,t,f)=>this.colpo(p,t,f);
    const ar=$('.aree');if(ar)ar.addEventListener('pointerdown',e=>{const a=e.target.dataset.a;if(a){e.preventDefault();Ingresso.manda(a,e.timeStamp,1);}});
    if(D.segue)$('#tela').addEventListener('pointerdown',e=>{this.P&&this.P.riallinea(e.timeStamp);});
    this.vis=()=>{if(document.hidden)this.pausa();};document.addEventListener('visibilitychange',this.vis);schermoAcceso(true);
  }
  crea(){const r=this.rip;this.rip=null;if(r&&r.fa&&this.D.tempo.scivola)this.D.tempo.scivola(r.fa-this.D.tempo.quanto());this.P=new Partita({...this.D,fonte:this.D.fonte(),ingresso:S.opz.ingresso,ritardo:S.opz.ritardo[S.opz.ingresso]||0,guida:S.opz[this.D.segue?'guidaV':'guida']&&S.opz.ingresso!=='amp',click:S.opz.click,ogni:(k,n,q,G)=>this.evento(k,n,q,G)});this.P.lampo=this.lampo;if(r){this.P.rimetti(r);this.numeri();this.avviso(`Riparti da ${mmss(r.s)}`,2600);}this.meta_=!this.lunga();const t=$('#barra b');if(t){t.hidden=!this.lunga();t.className='';}}
  lunga(){return this.i!=null&&!this.duro&&this.dura>=75;}
  avviso(t,ms=4500){const e=$('#avviso');if(!e)return;clearTimeout(this.av);e.textContent=t;e.hidden=false;this.av=setTimeout(()=>{e.hidden=true;},ms);}
  segna(){                         // ricorda il punto: in pausa, all'uscita e ogni pochi secondi
    const P=this.P;if(!P||this.finito||this.i==null||this.duro||this.dura<30||!['suona','pausa'].includes(P.stato))return;const x=P.foto();if(x.b>=P.b0+2*P.num&&x.b<P.b1)Punto.metti(this.v.id,this.i,x);}
  // a metà canzone si apre la prova dopo: basta il minimo da una stella, il resto della canzone è per le stelle
  controllaMeta(pos,b){
    if(this.meta_||b<(this.P.b0+this.P.b1)/2)return;const {v,i,P}=this,su=v.miss[i+1],gia=!su||missAperta(v.id,i+1);
    if(P.gioca&&P.parziale(pos)<50){if(!this.quasi){this.quasi=true;if(!gia)this.avviso('Metà canzone! Ancora qualche nota giusta e sblocchi la prova dopo');}return;}
    this.meta_=true;const C=S.check||(S.check={});(C[v.id]=C[v.id]||[])[i]=1;for(let k=0;k<i;k++)C[v.id][k]=C[v.id][k]||0;salva();const t=$('#barra b');if(t)t.className='si';jingle('stella');
    this.avviso(gia?'Checkpoint! Metà canzone fatta':`Checkpoint! Prova ${i+2} sbloccata`);}
  async via(){this.crea();this.tv=adesso();this.v0=0;this.eco=0;this.suonato=0;this.tPrec=null;this.etichette();$('#velo').hidden=true;this.gira();
    try{await this.P.avvia();}catch(e){this.pausa();}}
  gira(){cancelAnimationFrame(this.raf);const f=()=>{this.raf=requestAnimationFrame(f);this.quadro();};f();}
  quadro(){
    const P=this.P;if(!P)return;const t=adesso();
    if(P.stato==='suona'){P.passo();if(t-(this.ts||(this.ts=t))>4000){this.ts=t;this.segna();}if(this.tPrec)this.suonato+=Math.min(.2,(t-this.tPrec)/1000);}this.tPrec=t;
    const pos=P.stato==='suona'?P.fonte.pos():P.qui??P.adesso??P.inizio;if(P.stato==='finita'&&this.finito)return;
    (S.opz.vista==='corsie'?disegnaCorsie:disegnaSpartito)(this.c,P,pos,{mancino:S.opz.mancino});
    if(this.D.segue){const e=$('#riall'),t=P.fonte.fermo&&P.stato==='suona'?(Tubo.stato()===-1&&adesso()-(this.v0||(this.v0=adesso()))>4000?(adesso()-this.v0>25000?'Se il video resta nero, premi pausa e poi Riprendi.':'Appena finisce la pubblicità si parte.'):'Tocca play sul video per partire.'):'Se la partitura scappa, tocca le corsie a tempo con la musica.';if(e&&e.textContent!==t)e.textContent=t;}
    const b=P.tempo.batt(pos),z=P.rb??P.b0,n=Math.floor(b)-(z-P.num)+1,C=this.el.conta;
    if(P.stato==='suona')this.controllaMeta(pos,b);if(b<z&&n>=1&&P.stato==='suona'&&!P.fonte.fermo){if(C.dataset.n!==String(n)){C.dataset.n=n;C.textContent=n;C.hidden=false;C.animate&&C.animate([{transform:'translate(-50%,-50%) scale(1.5)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:160});}}else if(!C.hidden){C.hidden=true;C.dataset.n='';}
    this.el.barra.style.width=Math.max(0,Math.min(100,100*(b-P.b0)/(P.b1-P.b0)))+'%';
  }
  evento(k,n,q,G){
    const P=this.P;
    if(k==='nota'){if(!P.gioca||this.ingressoMuto()){battiPolpo(this.svg,n.p);if(!P.gioca)this.lampo[n.p]=adesso();}}
    else if(k==='colpo'){for(const x of G){this.lampo[x.p]=adesso();}const g=this.el.giud;g.textContent=q==='perfetto'?'Perfetto!':n.d<0?'Bene, un pelo presto':'Bene, un pelo tardi';g.className='giud '+q;g.animate&&g.animate([{opacity:0,transform:'translate(-50%,8px) scale(.8)'},{opacity:1,transform:'translate(-50%,0) scale(1.08)',offset:.25},{opacity:1,transform:'translate(-50%,0)',offset:.7},{opacity:0,transform:'translate(-50%,-10px)'}],{duration:620});this.numeri();if(P.combo&&P.combo%25===0)jingle('stella');}
    else if(k==='rotta')this.numeri();
    else if(k==='fine')this.fine();
  }
  ingressoMuto(){return false;}
  numeri(){const P=this.P;this.el.punti.textContent=P.punti;this.el.combo.textContent=P.combo>=5?`${P.combo} di fila${P.molt()>1?' ×'+P.molt():''}`:'';this.el.combo.dataset.m=P.molt();}
  colpo(p,t,f){
    if(!this.P||this.P.stato!=='suona')return;const ing=S.opz.ingresso;
    if(p&&ing!=='midi'&&ing!=='amp')colpo(p,0,'mano',.6+.4*f);
    if(p){this.lampo[p]=adesso();battiPolpo(this.svg,p);}
    if(!p){const P=this.P,b=P.tempo.batt(P.fonte.pos(t));if(b<P.b0-.4){this.eco=(this.eco||0)+(Math.abs(b-Math.round(b))<.2?1:0);if(this.eco>=3)$('#eco').hidden=false;}else if(b>P.b0+8)$('#eco').hidden=true;}
    const q=this.P.colpisci(p,t);if(!p&&q)for(const n of this.P.note)if(n.quando===t)battiPolpo(this.svg,n.p);
  }
  etichette(){const b=$('#bVista');if(b)b.textContent=S.opz.vista==='corsie'?'Spartito':'Corsie';for(const k of ['guida','click']){const e=$(`[data-fa="tasto|${k}"]`);if(e)e.setAttribute('aria-pressed',!!S.opz[k==='guida'&&this.D.segue?'guidaV':k]);}}
  pausa(){if(!this.P||this.P.stato==='finita'){return;}this.P.pausa();this.segna();const a=$('#bAvanti'),k=this.i==null||this.duro?0:this.i+1;if(a)a.hidden=!(k&&k<this.v.miss.length&&missAperta(this.v.id,k));$('#velo').hidden=false;}
  async riprendi(){$('#velo').hidden=true;
    // video rimasto nero da un pezzo: si rifà il lettore, il punto della canzone resta
    if(this.D.segue&&this.P.stato==='pausa'&&this.P.fonte.fermo&&![1,2].includes(Tubo.stato())&&adesso()-(this.tv||0)>20000){this.tv=adesso();const e=Tubo.suErrore;try{await Tubo.crea(this.v.vid,'#ytGioco');}catch(x){}if(GIOCO!==this)return;Tubo.suErrore=e;}
    this.P.stato==='pausa'?this.P.riprendi().catch(()=>this.pausa()):this.daCapo();}
  daCapo(){this.conta();if(this.i!=null)Punto.togli(this.v.id,this.i);this.quasi=false;this.P.ferma();this.lampo={};this.el.punti.textContent='0';this.el.combo.textContent='';this.finito=false;this.via();}
  conta(){const s=Math.round(this.suonato||0);this.suonato=0;if(s>2){S.giorni[oggi()]=(S.giorni[oggi()]||0)+s;salva();}}
  gradini(){const d=this.duro,e=$('.palco .tit span');if(e)e.innerHTML=`<i class="passi-v">${PASSI.map((p,k)=>`<i class="${k<d.k?'si':k===d.k?'ora':''}"></i>`).join('')}</i> ${Math.round(this.D.vel*100)}%`;}
  async giroDuro(e){               // dopo ogni giro: più veloce, uguale o un po' più piano
    const d=this.duro,ok=e.pct>=80&&e.stelle>1;d.giri++;let t;
    if(ok){d.male=0;d.rit=0;d.k++;t=d.k>=PASSI.length?'Fatta!':'Bene! Un po’ più veloce';jingle('stella');}
    else{d.male++;t='Ancora una volta';if(d.male>=2){d.male=0;d.rit=Math.min(.2,d.rit+.1);t='La facciamo più piano';}}
    if(d.k>=PASSI.length||d.giri>=9){const r={xp:15+d.k*10};S.xp+=r.xp;salva();vai('durofine',{id:this.v.id,i:this.i,m:this.m,k:d.k,r});return;}
    const M=$('#msg');M.textContent=t;M.hidden=false;const vel=Math.max(.4,(PASSI[d.k]-d.rit)*this.m.vel),D=await preparaDuro(this.v,this.m,d.z,vel);
    this.att=setTimeout(()=>{if(GIOCO!==this)return;M.hidden=true;this.D=D;this.lampo={};this.el.punti.textContent='0';this.el.combo.textContent='';this.finito=false;this.gradini();this.via();},1500);
  }
  fine(){this.finito=true;this.conta();if(this.i!=null&&!this.duro)Punto.togli(this.v.id,this.i);const e=this.P.esito(),{v,m,i}=this,g=this.P.gioca;
    if(this.duro){this.giroDuro(e);return;}
    if(g){const r=registra(v,m,i,e);vai('esito',{id:v.id,i,m,e,r});}
    else{GIOCO_FINE=n=>{const x={...e,voto:n,stelle:Math.min(2,n),pct:[0,55,80,90][n],combo:0,per:{}};vai('esito',{id:v.id,i,m,e:x,r:registra(v,m,i,x)});};vai('voto',{id:v.id,i,m});}
  }
  chiudi(){clearTimeout(this.att);clearTimeout(this.av);this.segna();this.conta();cancelAnimationFrame(this.raf);if(this.P&&this.P.stato!=='chiusa')this.P.ferma();document.removeEventListener('visibilitychange',this.vis);schermoAcceso(false);GIOCO=null;}
}
// sincronizza occhio, orecchio e mano: otto colpi a tempo e si calcola il ritardo dell'apparecchio
let ALL=null;
function avviaAllinea(){
  const N=[];for(let i=0;i<16;i++)N.push({t:i,p:'K'});const D=[],svg=$('.polpo'),t=tempoFisso(80);if(ALL)ALL.ferma();
  const P=ALL=new Partita({note:N,tempo:t,num:4,da:0,a:4,vel:1,fonte:new FonteSintesi(1),ingresso:'tocco',ritardo:0,guida:false,click:true,ogni:(k,n)=>{if(k==='nota')battiPolpo(svg,'K');if(k==='fine'){cancelAnimationFrame(P.raf);const o=D.slice().sort((a,b)=>a-b),e=$('#allEsito');if(o.length>=8){const m=o[o.length>>1];S.opz.ritardo[S.opz.ingresso]=m;salva();e.textContent=`Fatto! Ritardo corretto: ${Math.round(m*1000)} millesimi.`;jingle('ok');}else e.textContent='Ho sentito pochi colpi. Riprova battendo a ogni clic.';}}});
  P.fb=.36;P.fp=.36;const h=(p,q)=>{if(P.stato!=='suona')return;const pos=P.fonte.pos(q),b=Math.round(t.batt(pos));if(b<0||b>15)return;D.push(pos-t.sec(b));$('#allEsito').textContent=`${D.length} colpi`;};
  Ingresso.suColpo=h;$('#allPad').onpointerdown=e=>{e.preventDefault();h('K',e.timeStamp);};
  $('#allEsito').textContent='Ascolta quattro clic, poi batti insieme.';P.avvia();const f=()=>{P.raf=requestAnimationFrame(f);P.passo();if(DOVE.v!=='allinea'){P.ferma();cancelAnimationFrame(P.raf);}};f();
}
