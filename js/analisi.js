// ═══ ANALISI DI UNA CANZONE ═══ si fa tutta sul telefono: il file non viene spedito da nessuna parte
// 1. trova gli attacchi · 2. la velocità · 3. i battiti · 4. dov'è l'1 · 5. il ritmo di cassa e rullante, semplificato
const SR=22050,FIN=1024,HOP=256,FRM=SR/HOP;
const respira=()=>new Promise(r=>setTimeout(r,0));
function creaFFT(n){
  const c=new Float32Array(n/2),s=new Float32Array(n/2),rev=new Uint32Array(n),L=Math.log2(n);
  for(let i=0;i<n/2;i++){c[i]=Math.cos(2*Math.PI*i/n);s[i]=-Math.sin(2*Math.PI*i/n);}
  for(let i=0;i<n;i++){let r=0;for(let b=0;b<L;b++)r|=((i>>b)&1)<<(L-1-b);rev[i]=r;}
  return (re,im)=>{
    for(let i=0;i<n;i++){const j=rev[i];if(j>i){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
    for(let m=2;m<=n;m<<=1){const h=m>>1,st=n/m;for(let k=0;k<n;k+=m)for(let j=0;j<h;j++){const w=j*st,a=k+j,b=a+h,x=re[b]*c[w]-im[b]*s[w],y=re[b]*s[w]+im[b]*c[w];re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y;}}
  };
}
function pulisci(x,win){        // toglie la media locale, tiene solo i picchi, normalizza
  const n=x.length,o=new Float32Array(n),c=new Float64Array(n+1);for(let i=0;i<n;i++)c[i+1]=c[i]+x[i];
  let q=0;for(let i=0;i<n;i++){const a=Math.max(0,i-win),b=Math.min(n,i+win+1);o[i]=Math.max(0,x[i]-(c[b]-c[a])/(b-a));q+=o[i]*o[i];}
  q=Math.sqrt(q/n)||1;for(let i=0;i<n;i++)o[i]/=q;return o;
}
async function analizza(buffer,avanza,nota){   // nota: velocità attesa, se la canzone è tra quelle famose
  const dur=Math.min(buffer.duration,480),of=new OfflineAudioContext(1,Math.ceil(dur*SR),SR),src=of.createBufferSource();
  src.buffer=buffer;src.connect(of.destination);src.start();const x=(await of.startRendering()).getChannelData(0);
  const n=Math.max(0,Math.floor((x.length-FIN)/HOP)),bin=f=>Math.round(f*FIN/SR),fft=creaFFT(FIN);
  const w=new Float32Array(FIN);for(let i=0;i<FIN;i++)w[i]=.5-.5*Math.cos(2*Math.PI*i/FIN);
  const tot=new Float32Array(n),bas=new Float32Array(n),med=new Float32Array(n),rms=new Float32Array(n),re=new Float32Array(FIN),im=new Float32Array(FIN),M=FIN/2,pr=new Float32Array(M),cu=new Float32Array(M);
  const CH=new Float32Array(n*12),cb=[];for(let k=bin(200);k<bin(2000);k++)cb.push([k,((Math.round(12*Math.log2(k*SR/FIN/440))%12)+12)%12]);
  const b1=2,b2=bin(120),s1=bin(1500),s2=bin(6500);
  for(let i=0;i<n;i++){
    let e=0;for(let k=0;k<FIN;k++){const v=x[i*HOP+k];re[k]=v*w[k];im[k]=0;e+=v*v;}
    rms[i]=Math.sqrt(e/FIN);fft(re,im);
    let a=0,b=0,c=0;for(let k=1;k<M;k++){const m=Math.log1p(60*Math.sqrt(re[k]*re[k]+im[k]*im[k])/FIN*4);cu[k]=m;const d=m-pr[k];if(d>0){a+=d;if(k>=b1&&k<=b2)b+=d;else if(k>=s1&&k<s2)c+=d;}pr[k]=m;}
    for(const [k,q] of cb)CH[i*12+q]+=cu[k];
    if(i){tot[i]=a;bas[i]=b;med[i]=c;}
    if(i%1500===0){avanza&&avanza(.1+.75*i/n);await respira();}
  }
  const W=Math.round(FRM*.5),O=pulisci(tot,W),B=pulisci(bas,W),S=pulisci(med,W),env=new Float32Array(n);
  for(let i=0;i<n;i++)env[i]=O[i]+.6*B[i];
  // velocità: a che distanza la canzone somiglia a se stessa
  const lm=Math.ceil(FRM*60/50)*4,ac_=new Float32Array(lm+2);
  for(let l=8;l<=lm+1&&l<n;l++){let s=0;for(let i=0;i+l<n;i++)s+=env[i]*env[i+l];ac_[l]=s/(n-l);}
  const at=l=>{const i=Math.floor(l),f=l-i;return i+1<=lm+1?ac_[i]*(1-f)+ac_[i+1]*f:0;};
  let best=0,bpm=100;for(let q=58;q<=190;q+=.25){const l=FRM*60/q,v=(at(l)+.6*at(2*l)+.5*at(4*l)+.25*at(3*l))*Math.exp(-.5*Math.pow(Math.log2(q/(nota||104))/(nota?.05:.55),2));if(v>best){best=v;bpm=q;}}
  avanza&&avanza(.9);await respira();
  const {beats}=battiti({env,n,bpm,dur});
  // velocità più precisa: la pendenza media dei battiti
  const m=beats.length>>2,z=beats.length-1-m;if(z-m>16)bpm=60*(z-m)/(beats[z]-beats[m]);
  // quanto cambia l'accordo a ogni battito (di solito cambia sull'1)
  const arm=beats.map((t,i)=>{if(!i||i+1>=beats.length)return 0;const v=(a,b)=>{const c=new Float32Array(12);for(let q=Math.max(0,Math.round(a*FRM));q<Math.min(n,Math.round(b*FRM));q++)for(let h=0;h<12;h++)c[h]+=CH[q*12+h];const u=c.reduce((x,y)=>x+y,0)/12;let r=0;for(let h=0;h<12;h++){c[h]-=u;r+=c[h]*c[h];}r=Math.sqrt(r)||1;return c.map(x=>x/r);};const x=v(beats[i-1],t),y=v(t,beats[i+1]);let d=0;for(let h=0;h<12;h++)d+=x[h]*y[h];return 1-d;});
  return {n,dur,B,S,rms,bpm,beats,arm};
}
function battiti({env,n,bpm,dur}){ // programmazione dinamica: la fila di battiti più regolare e più "a tempo"
  const P=FRM*60/bpm,C=new Float32Array(n),D=new Int32Array(n).fill(-1);
  for(let i=0;i<n;i++){let m=0,q=-1;const a=Math.max(0,Math.round(i-2*P)),b=Math.round(i-P/2);for(let j=a;j<=b;j++){const r=Math.log((i-j)/P),v=C[j]-160*r*r;if(q<0||v>m){m=v;q=j;}}
    if(q>=0&&m>0){C[i]=env[i]+m;D[i]=q;}else C[i]=env[i];}
  let i=n-1;for(let k=Math.max(0,Math.round(n-1.5*P));k<n;k++)if(C[k]>C[i])i=k;
  const T=[];while(i>=0){T.unshift((i*HOP+RIT)/SR);i=D[i];}
  // regolarizza un poco, poi allunga fino ai bordi
  const G=T.map((t,k)=>{const a=Math.max(0,k-3),b=Math.min(T.length-1,k+3);let s=0,c=0;for(let j=a;j<=b;j++){s+=T[j]+(k-j)*(T[b]-T[a])/(b-a||1);c++;}return s/c;});
  const p=60/bpm;while(G[0]-p>0)G.unshift(G[0]-p);while(G[G.length-1]+p<dur)G.push(G[G.length-1]+p);
  return {beats:G};
}
const RIT=590;                    // ritardo della finestra di analisi, in campioni
// Dai battiti alla partitura. opz: {sposta: battiti da spostare l'1, fattore: ½ o 2 volte la velocità}
function ritmo(A,opz={}){
  let T=A.beats,bpm=A.bpm,ar=A.arm;
  if(opz.fattore===2){T=T.flatMap((t,i)=>i+1<A.beats.length?[t,(t+A.beats[i+1])/2]:[t]);bpm*=2;ar=ar.flatMap(x=>[x,0]);}
  if(opz.fattore===.5){T=T.filter((_,i)=>i%2===0);bpm/=2;ar=ar.filter((_,i)=>i%2===0);}
  const fr=t=>Math.round((t*SR-RIT)/HOP),pic=(X,t,l)=>{let m=0;const c=fr(t);for(let i=Math.max(0,c-l);i<=Math.min(A.n-1,c+l);i++)if(X[i]>m)m=X[i];return m;};
  const l=Math.max(2,Math.round(FRM*60/bpm*.09)),K=[],S=[];
  for(let i=0;i<T.length;i++){const p=(i+1<T.length?T[i+1]:T[i]+60/bpm)-T[i];for(const h of [0,.5]){K.push(pic(A.B,T[i]+h*p,l));S.push(pic(A.S,T[i]+h*p,l));}}
  const tetto=X=>{const o=[...X].sort((a,b)=>a-b),m=o[Math.floor(o.length*.95)]||1;return X.map(v=>Math.min(1,v/m));},k=tetto(K),s=tetto(S);
  // l'1: cassa su 1 e 3, rullante su 2 e 4; tra 1 e 3 vince la cassa più forte
  let ph=0,mx=-1e9;for(let q=0;q<4;q++){let v=0,c=0;for(let i=q;i+3<T.length;i+=4){v+=1.15*k[i*2]+.85*k[(i+2)*2]-.6*k[(i+1)*2]-.6*k[(i+3)*2]+.9*(s[(i+1)*2]+s[(i+3)*2])-.6*s[i*2]-.6*s[(i+2)*2]+1.6*(ar[i]-ar[i+2]);c++;}v/=c||1;if(v>mx){mx=v;ph=q;}}
  ph=(((ph+(opz.sposta||0))%4)+4)%4;
  const bat=Math.max(1,Math.floor((T.length-ph)/4)),E=[],Dr=[];
  for(let b=0;b<bat;b++){const a=fr(T[ph+b*4]),z=Math.min(A.n-1,fr(T[Math.min(T.length-1,ph+b*4+4)]));let e=0;for(let i=Math.max(0,a);i<z;i++)e+=A.rms[i];E.push(e/Math.max(1,z-a));let d=0;for(let i=0;i<8;i++){const j=(ph+b*4)*2+i;d+=k[j]+s[j];}Dr.push(d/16);}
  const med=X=>{const o=[...X].sort((a,b)=>a-b);return o[Math.floor(o.length*.7)]||1;},eM=med(E),dM=med(Dr);
  // blocchi di 4 battute, uniti a 8 quando si somigliano
  const sez=[];for(let b=0;b<bat;b+=4){const a=Math.min(bat,b+4);let e=0,d=0;for(let i=b;i<a;i++){e+=E[i];d+=Dr[i];}e/=(a-b)*eM;d/=(a-b)*dM;const calma=e<.38||d<.42,u=sez[sez.length-1];
    if(u&&u.a-u.da<8&&!!u.calma===calma)u.a=a;else sez.push({da:b,a,calma});}
  const str=v=>v.map(x=>x?'x':'.').join('');
  for(const z of sez){if(z.calma)continue;const mk=Array(8).fill(0),ms=Array(8).fill(0);
    for(let b=z.da;b<z.a;b++)for(let i=0;i<8;i++){mk[i]+=k[(ph+b*4)*2+i]/(z.a-z.da);ms[i]+=s[(ph+b*4)*2+i]/(z.a-z.da);}
    z.mezzo=ms[4]>1.35*Math.max(ms[2],ms[6])&&mk[4]<mk[0]*.8;const rs=z.mezzo?[4]:[2,6];
    const forte=Math.max(...mk),cand=[1,2,3,4,5,6,7].filter(i=>mk[i]>(i%2?.66:.5)*forte&&!(rs.includes(i)&&mk[i]<.8*forte)).sort((a,b)=>mk[b]-mk[a]);
    const cassa=q=>{const v=Array(8).fill(0);v[0]=1;cand.slice(0,q-1).forEach(i=>v[i]=1);if(v.reduce((a,b)=>a+b)<2&&!z.mezzo)v[4]=1;return str(v);},rul=str([0,1,2,3,4,5,6,7].map(i=>rs.includes(i)));
    z.g3={K:cassa(3),S:rul};z.g4={K:cassa(4),S:rul};}
  return {bpm:Math.round(bpm*10)/10,T,ph,bat,sez,num:4,ottavi:bpm<=126,energia:E.map(e=>Math.min(1,e/eM))};
}
