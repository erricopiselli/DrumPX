// ═══ MOTORE ═══ tempo, giudizio dei colpi, punteggio
// posizione = secondi della canzone alla velocità originale; battito = quarti dall'inizio
const adesso=()=>performance.now();
const tempoFisso=bpm=>({sec:b=>b*60/bpm,batt:s=>s*bpm/60});
function tempoLista(T,ph){       // battiti veri di una canzone analizzata: non sono mai regolari al millesimo
  const n=T.length,pi=(T[Math.min(n-1,8)]-T[0])/Math.min(n-1,8),pf=(T[n-1]-T[Math.max(0,n-9)])/Math.min(n-1,8);
  return {sec:b=>{const i=b+ph;if(i<0)return T[0]+i*pi;if(i>=n-1)return T[n-1]+(i-n+1)*pf;const k=Math.floor(i);return T[k]+(i-k)*(T[k+1]-T[k]);},
    batt:s=>{if(s<T[0])return (s-T[0])/pi-ph;if(s>=T[n-1])return n-1+(s-T[n-1])/pf-ph;let a=0,z=n-1;while(z-a>1){const m=(a+z)>>1;if(T[m]<=s)a=m;else z=m;}return a+(s-T[a])/(T[a+1]-T[a])-ph;}};
}
// ── Sorgenti: chi detta il tempo ──
class FonteSintesi{               // la banda del telefono
  constructor(vel){this.vel=vel;}
  avvia(pos){const a=ac();this.p0=pos;this.t0=a.currentTime+.18;this.off=null;this.viva=true;return Promise.resolve();}
  allinea(){const o=adesso()/1000-AC.currentTime;if(this.off==null||Math.abs(o-this.off)>.08)this.off=o;else this.off+=(o-this.off)*.05;}
  pos(p=adesso()){if(this.off==null)this.allinea();const lat=Math.min(.35,AC.outputLatency||AC.baseLatency||0);return this.p0+(p/1000-this.off-lat-this.t0)*this.vel;}
  quando(pos){return this.t0+(pos-this.p0)/this.vel;}
  ferma(){this.viva=false;taglia();}
}
class FonteEsterna{               // un file audio o un video: si legge il suo orologio e lo si leviga
  constructor(vel,cmd){this.vel=vel;this.c=cmd;}   // cmd: {leggi,suona,pausa,vai,vel}
  avvia(pos){const p=adesso();this.a=pos;this.p=p+120;this.partito=false;this.viva=true;this.fermo=!!this.c.attende;this.mira=this.c.attende?Math.max(0,pos):null;this.prove=0;this.c.vel(this.vel);this.c.vai(Math.max(0,pos));
    if(pos<=0&&!this.fermo){this.att=setTimeout(()=>this.parti(),120-pos/this.vel*1000);return Promise.resolve();}return this.parti();}
  parti(){return Promise.resolve(this.c.suona()).then(()=>{this.partito=true;this.ult=null;});}
  allinea(){if(!this.partito)return;const v=this.c.leggi();if(this.c.attende){if(v==null){if(!this.fermo){this.a=this.pos();this.fermo=true;}return;}if(this.fermo){
      // l'iPhone a volte fa ripartire il video dall'inizio: prima di dare il via lo si riporta al punto giusto
      if(this.mira!=null&&Math.abs(v-this.mira)>1.2&&this.prove<6){if(adesso()-(this.tp||0)>900){this.tp=adesso();this.prove++;this.c.vai(this.mira);}return;}
      this.mira=null;this.c.vel(this.vel);this.fermo=false;this.a=v;this.p=adesso();return;}}
    if(v==null||v===this.ult)return;this.ult=v;const p=adesso(),e=v-(this.a+(p-this.p)/1000*this.vel);
    if(Math.abs(e)>.14){this.a=v;this.p=p;}else this.a+=e*(this.c.morbido||.05);}
  pos(p=adesso()){return this.fermo?this.a:this.a+(p-this.p)/1000*this.vel;}
  quando(pos){return this.fermo?1e9:ac().currentTime+(pos-this.pos())/this.vel;}
  ferma(){this.viva=false;clearTimeout(this.att);this.c.pausa();taglia();}
}
const FINESTRE={tocco:[.075,.15],tasti:[.075,.15],midi:[.065,.14],mic:[.085,.17],amp:[.085,.17],guarda:[0,.15]};
class Partita{
  constructor(o){                 // {note,musica,tempo,num,da,a,vel,fonte,ingresso,ritardo,guida,click,ogni}
    Object.assign(this,o);const F=FINESTRE[o.ingresso]||FINESTRE.tocco;this.fp=F[0];this.fb=F[1];this.gioca=o.ingresso!=='guarda';
    this.b0=o.da*o.num;this.b1=o.a*o.num;
    this.note=o.note.filter(n=>n.t>=this.b0-1e-6&&n.t<this.b1-1e-6).map(n=>({b:n.t,p:n.p,h:n.h,v:n.v||1,s:o.tempo.sec(n.t),q:null}));
    this.guide=o.vera?o.vera.map(n=>({p:n.p,v:n.v,s:o.tempo.sec(n.t)})):this.note;   // la batteria che si sente può essere quella di un batterista vero
    this.ev=(o.musica||[]).filter(e=>e.t>=this.b0-1e-6&&e.t<this.b1-1e-6);
    this.pezzi=CORSIE.filter(p=>this.note.some(n=>n.p===p));
    this.inizio=o.tempo.sec(this.b0-o.num);this.fine=o.tempo.sec(this.b1);
    this.punti=0;this.combo=0;this.max=0;this.extra=0;this.ok=0;this.bene=0;this.stato='pronta';this.ultimi={};
  }
  avvia(){return this.rb!=null?this.riparti(this.tempo.sec(this.rb-this.num)):this.riparti(this.inizio);}
  // si riparte dalla battuta interrotta, con una battuta di rincorsa: quello che è già suonato resta com'è
  daBattuta(b){
    const rb=Math.floor(b/this.num+1e-6)*this.num;if(rb<=this.b0){this.rb=null;return;}this.rb=rb;
    for(const n of this.note){if(n.b<rb-1e-6){n.vista=true;if(this.gioca&&!n.q)n.q='persa';}
      else{if(n.q==='perfetto')this.ok--;else if(n.q==='bene')this.bene--;n.q=null;n.d=null;n.vista=false;}}
  }
  foto(){const pos=this.stato==='pausa'?this.qui:this.fonte.pos();return {b:Math.max(this.tempo.batt(pos),this.rb||0),s:Math.max(0,pos),g:this.gioca,q:this.note.map(n=>n.q?{perfetto:'p',bene:'b',persa:'x'}[n.q]:'-').join(''),v:[this.punti,this.combo,this.max,this.ok,this.bene,this.extra],fa:this.tempo.quanto?this.tempo.quanto():0};}
  rimetti(x){
    if(this.gioca){if(x.g&&x.q.length===this.note.length){const Q={p:'perfetto',b:'bene',x:'persa'};this.note.forEach((n,i)=>{n.q=Q[x.q[i]]||null;});[this.punti,this.combo,this.max,this.ok,this.bene,this.extra]=x.v;}
      else{const rb=Math.floor(x.b/this.num+1e-6)*this.num;if(rb>this.b0)this.note=this.note.filter(n=>n.b>=rb-1e-6);}}
    this.daBattuta(x.b);
  }
  parziale(pos){let n=0;for(const x of this.note)if(x.s<=pos)n++;return n?Math.round(100*((this.ok+.6*this.bene)/n-.3*Math.max(0,this.extra-n*.06)/n)):0;}
  riparti(pos){
    this.stato='suona';const q=this.tempo.batt(pos);this.ie=0;while(this.ie<this.ev.length&&this.ev[this.ie].t<q-.01)this.ie++;
    this.ig=0;while(this.ig<this.guide.length&&this.guide[this.ig].s<pos-.001)this.ig++;this.ic=Math.ceil(q-.01);
    this.il=0;
    const r=this.fonte.avvia(pos);clearInterval(this.tm);this.tm=setInterval(()=>this.programma(),30);return r;
  }
  programma(){                    // prepara i suoni dei prossimi decimi di secondo
    const f=this.fonte;if(this.stato!=='suona')return;f.allinea();const a=ac(),lim=a.currentTime+.16;
    for(;this.ie<this.ev.length;this.ie++){const e=this.ev[this.ie],q=f.quando(this.tempo.sec(e.t));if(q>lim)break;if(q>a.currentTime-.05)nota(e,q,(this.tempo.sec(e.t+e.d)-this.tempo.sec(e.t))/f.vel);}
    for(;this.ig<this.guide.length;this.ig++){const n=this.guide[this.ig],q=f.quando(n.s);if(q>lim)break;if(this.guida&&q>a.currentTime-.05)colpo(n.p,q,'guida',this.gioca&&this.ingresso==='tocco'?.55*n.v:.9*n.v);}
    for(;this.ic<this.b1;this.ic++){const q=f.quando(this.tempo.sec(this.ic));if(q>lim)break;const conta=this.ic<(this.rb??this.b0);if((conta||this.click)&&q>a.currentTime-.05)colpo(((this.ic%this.num)+this.num)%this.num===0?'B':'b',q,'click',conta?1.5:.8);}
  }
  passo(){                        // a ogni fotogramma
    if(this.stato!=='suona')return;const pos=this.fonte.pos();this.adesso=pos;
    for(let i=this.il;i<this.note.length;i++){const n=this.note[i];if(n.s>pos)break;if(!n.vista){n.vista=true;this.ogni&&this.ogni('nota',n);}
      if(this.gioca&&!n.q&&(pos-n.s)/this.vel-(this.ritardo||0)>this.fb){n.q='persa';if(this.combo>=10)this.ogni&&this.ogni('rotta',n);this.combo=0;}
      if(i===this.il&&(n.q||!this.gioca))this.il++;}
    if(pos>this.fine+.35*this.vel){this.stato='finita';clearInterval(this.tm);this.fonte.ferma();this.ogni&&this.ogni('fine');}
  }
  colpisci(p,perf=adesso()){      // p null = microfono: conta solo quando, non che cosa
    if(this.stato!=='suona'||!this.gioca)return null;
    const pos=this.fonte.pos(perf);let m=null,md=9;
    for(let i=this.il;i<this.note.length;i++){const n=this.note[i],d=(pos-n.s)/this.vel-(this.ritardo||0);if(d<-this.fb)break;if(n.q||(p&&n.p!==p))continue;if(Math.abs(d)<=this.fb&&Math.abs(d)<Math.abs(md)){m=n;md=d;}}
    if(!m){if(pos>this.tempo.sec(this.rb??this.b0)-.3&&(this.ingresso!=='amp'||p==='K'||p==='S'))this.extra++;return null;}
    const q=Math.abs(md)<=this.fp?'perfetto':'bene',G=p?[m]:this.note.filter(n=>!n.q&&Math.abs(n.s-m.s)<.03);
    for(const n of G){n.q=q;n.d=md;n.quando=perf;this.combo++;q==='perfetto'?this.ok++:this.bene++;this.punti+=(q==='perfetto'?100:60)*this.molt();}
    this.max=Math.max(this.max,this.combo);
    // con un video la partitura segue piano piano chi suona: le registrazioni vere non sono mai a metronomo
    if(this.segue){const D=this.sc=(this.sc||[]).concat(md).slice(-6);if(D.length===6){const o=D.slice().sort((a,b)=>a-b);if(o[4]-o[1]<.06)this.tempo.scivola((o[2]+o[3])/2*.12*this.vel);}}this.ultimi={q,d:md,quando:perf,p:m.p};this.ogni&&this.ogni('colpo',m,q,G);return q;
  }
  riallinea(perf=adesso()){       // un tocco sulla partitura: "il battito è adesso"
    if(!this.tempo.scivola||this.stato!=='suona')return;const pos=this.fonte.pos(perf),b=Math.round(this.tempo.batt(pos));this.tempo.scivola((pos-this.tempo.sec(b))*.7);
  }
  molt(){return Math.min(4,1+Math.floor(this.combo/10));}
  pausa(){if(this.stato!=='suona')return;this.qui=this.fonte.pos();this.stato='pausa';clearInterval(this.tm);this.fonte.ferma();}
  riprendi(){this.daBattuta(Math.max(this.tempo.batt(Math.max(this.qui,this.inizio)),this.rb||0));return this.avvia();}
  ferma(){this.stato='chiusa';clearInterval(this.tm);this.fonte.ferma();}
  esito(){
    const N=this.note.length||1,pct=Math.max(0,Math.min(100,Math.round(100*((this.ok+.6*this.bene)/N-.3*Math.max(0,this.extra-N*.06)/N))));
    const per={};for(const n of this.note){const x=per[n.p]||(per[n.p]={n:0,ok:0});x.n++;if(n.q&&n.q!=='persa')x.ok++;}
    const D=this.note.filter(n=>n.d!=null).map(n=>n.d).sort((a,b)=>a-b),med=D.length?D[D.length>>1]:0;
    let stelle=pct>=92?3:pct>=75?2:pct>=50?1:0;
    // se un pezzo intero manca all'appello, le altre stelle aspettano
    if(this.ingresso!=='mic'&&Object.values(per).some(x=>x.n>=4&&x.ok<x.n*.4))stelle=Math.min(1,stelle);
    // le due battute con più errori
    let duro=null;const B={};for(const n of this.note){const b=Math.floor(n.b/this.num+1e-6),x=B[b]||(B[b]={n:0,e:0});x.n++;if(n.q==='persa'||!n.q)x.e++;}
    for(let b=this.da;b+2<=this.a;b++){const x=B[b]||{n:0,e:0},y=B[b+1]||{n:0,e:0},e=x.e+y.e,n=x.n+y.n;if(e>=2&&e>=n*.2&&(!duro||e/n>duro.e/duro.n+1e-9))duro={da:b,a:b+2,e,n};}
    return {duro:this.a-this.da>2?duro:null,pct,stelle,per,med,quanti:D.length,ok:this.ok,bene:this.bene,perse:N-this.ok-this.bene,extra:this.extra,punti:this.punti,combo:this.max,n:N};
  }
}
