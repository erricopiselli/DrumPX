// ═══ ORECCHIO ═══ la batteria suona da una cassa e il telefono riconosce i pezzi
// Prima impara il suono di ogni pezzo (cinque colpi ciascuno), poi scompone ogni colpo in una somma di quei suoni.
const COMBO=['K','S','H','C','T','KH','SH','KC','SC','TH','KS','KT','ST','KSH','KSC'].map(x=>[...x]);
class Orecchio{
  constructor(sr,suoni){
    this.sr=sr;this.N=1024;this.H=256;this.fft=creaFFT(this.N);this.w=new Float32Array(this.N);for(let i=0;i<this.N;i++)this.w[i]=.5-.5*Math.cos(2*Math.PI*i/this.N);
    // bande strette in basso, dove cassa e tom si assomigliano, più larghe in alto
    this.B=[];let f=40;const df=sr/this.N;while(f<13000&&this.B.length<26){const g=Math.max(f+df,f*1.26);this.B.push([Math.max(1,Math.round(f/df)),Math.max(Math.round(f/df)+1,Math.round(g/df))]);f=g;}
    this.nb=this.B.length;this.re=new Float32Array(this.N);this.im=new Float32Array(this.N);this.coda=new Float32Array(0);this.t0=null;
    this.st=[];this.nov=[];this.tt=[];this.k=0;this.ultimo=-9;this.suCosa=null;this.usa(suoni);this.fondo=0;
  }
  usa(s){this.s=s||{};this.p=Object.keys(this.s);this.min=this.p.length?Math.min(...this.p.map(p=>this.s[p].n)):null;
    // coppie in cui un pezzo copre l'altro: lì non si può giudicare, e non si toglie il punto al bambino
    this.som={};for(const p of this.p)this.som[p]=this.s[p].w.reduce((a,b)=>a+b,0);this.copre={};
    if(this.p.length)for(const c of COMBO)if(c.length===2&&c.every(p=>this.s[p])){for(const [a,b] of [c,[c[1],c[0]]]){const A=this.s[a].w,Q=this.s[b].w;let d=0,n=0;for(let i=0;i<this.nb;i++){const m=Math.max(...this.p.map(p=>this.s[p].w[i]))*.05+1e-5,x=Math.log((Math.hypot(A[i],Q[i])+m)/(A[i]+m));d+=x*x;n++;}if(d/n<.09)this.copre[a+b]=true;}}}
  entra(x,t){                     // x campioni, t istante del primo
    if(this.t0==null)this.t0=t;const c=new Float32Array(this.coda.length+x.length);c.set(this.coda);c.set(x,this.coda.length);const base=t-this.coda.length/this.sr;let i=0;
    for(;i+this.N<=c.length;i+=this.H)this.quadro(c,i,base+i/this.sr);this.coda=c.slice(i);
  }
  quadro(c,o,t){
    const {re,im,w,N,B}=this;for(let i=0;i<N;i++){re[i]=c[o+i]*w[i];im[i]=0;}this.fft(re,im);
    const v=new Float32Array(this.nb);for(let b=0;b<this.nb;b++){let s=0;for(let k=B[b][0];k<B[b][1];k++)s+=re[k]*re[k]+im[k]*im[k];v[b]=Math.sqrt(s);}
    this.st.push(v);this.tt.push(t);let n=0;const L=this.st.length;
    if(L>8){for(let b=0;b<this.nb;b++){let m=0;for(let j=2;j<=7;j++){const u=this.st[L-j];m=Math.max(m,u[b],b?u[b-1]:0,b+1<this.nb?u[b+1]:0);}n+=Math.max(0,v[b]-m*1.15);}}
    this.nov.push(n);this.cima=Math.max(n,(this.cima||0)*.9985);this.fondo+=(Math.min(n,this.fondo*3+1e-4)-this.fondo)*.01;
    if(L>40){this.st.shift();this.tt.shift();this.nov.shift();}
    // un attacco è un massimo della novità: lo si decide quattro quadri dopo, quando il suono è fuori per intero
    const i=this.nov.length-6;if(i<9)return;const x=this.nov[i],so=this.min?this.min*.3:Math.max(this.fondo*9,.6,this.cima*.35);
    if(x>so&&x>=Math.max(...this.nov.slice(i-3,i))&&x>Math.max(...this.nov.slice(i+1,i+4))&&this.tt[i]-this.ultimo>(this.min?.06:.25)){this.ultimo=this.tt[i];this.attacco(i,x);}
  }
  profilo(i){const p=new Float32Array(this.nb);this.sf=new Float32Array(this.nb);for(let b=0;b<this.nb;b++){let m=0,f=0;for(let j=-1;j<=4;j++)m=Math.max(m,this.st[i+j][b]);for(let j=5;j<=8;j++)f=Math.max(f,this.st[i-j][b]);this.sf[b]=f;p[b]=Math.sqrt(Math.max(0,m*m-f*f));}return p;}
  attacco(i,n){const v=this.profilo(i),t=this.tt[i]+this.N*.5/this.sr-.004;this.suCosa&&this.suCosa({t,n,v,pezzi:this.p.length?this.scomponi(v):[]});}
  scomponi(v){                    // prova tutte le combinazioni che due mani e un piede possono suonare e tiene la più somigliante
    const nb=this.nb,e=new Float32Array(nb);for(let b=0;b<nb;b++){let m=0;for(const p of this.p)m=Math.max(m,this.s[p].w[b]);e[b]=m*.05+this.sf[b]*.5+1e-5;}
    const LV=Array.from(v,(x,b)=>Math.log(x+e[b])),att=this.attesi?this.attesi():null;let best=1e9,out=[];let sv=0;for(const x of v)sv+=x;if(sv<.35*Math.min(...this.p.map(p=>this.som[p])))return out;
    const G=[.4,.55,.75,1,1.35];
    for(const c of COMBO){if(!c.every(p=>this.s[p]))continue;const W=c.map(p=>this.s[p].w),n=c.length;let mb=1e9,ma=null;
      const giro=(k,ac_,r)=>{if(k===n){let d=0;for(let b=0;b<nb;b++){const x=LV[b]-Math.log(r[b]+e[b]);d+=Math.min(4,x*x);}d/=nb;for(const a of ac_)d+=.012*Math.abs(Math.log(a));if(d<mb){mb=d;ma=ac_.slice();}return;}
        for(const g of G){const q=new Float32Array(nb);for(let b=0;b<nb;b++)q[b]=Math.hypot(r[b],g*W[k][b]);giro(k+1,[...ac_,g],q);}};
      giro(0,[],new Float32Array(nb));
      let d=mb+.035*(n-1);if(att&&att.length===n&&c.every(p=>att.includes(p)))d-=.045;
      if(d<best){best=d;out=c.map((p,i)=>({p,a:ma[i]}));}}
    if(best>1.6)return [];
    if(att)for(const p of att)if(!out.some(x=>x.p===p)&&out.some(x=>this.copre[x.p+p]))out.push({p,a:1,coperto:true});
    return out;
  }
  // da più colpi dello stesso pezzo alla sua impronta
  static impronta(C){const n=C[0].v.length,w=new Array(n);for(let b=0;b<n;b++){const s=C.map(c=>c.v[b]).sort((x,y)=>x-y);w[b]=+s[s.length>>1].toPrecision(4);}const q=C.map(c=>c.n).sort((x,y)=>x-y);return {w,n:+q[q.length>>1].toPrecision(4)};}
}
