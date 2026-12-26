// ═══ LA PARTITURA ═══ due modi di vederla: corsie che scorrono e spartito
const SF='"Bowlby One",Impact,sans-serif',SR_='Rubik,system-ui,sans-serif';
function tela(c){const r=c.getBoundingClientRect(),d=Math.min(2.5,devicePixelRatio||1);if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return [x,r.width,r.height];}
const rr=(x,a,b,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);};
function testaNota(x,p,X,Y,r,col,lin=INK,spe=3){
  x.lineJoin=x.lineCap='round';
  if(p==='H'||p==='C'){
    if(p==='C'){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=col;x.fill();x.lineWidth=spe;x.strokeStyle=lin;x.stroke();}
    const k=p==='C'?r*.45:r*.74;x.beginPath();x.moveTo(X-k,Y-k);x.lineTo(X+k,Y+k);x.moveTo(X+k,Y-k);x.lineTo(X-k,Y+k);
    if(p==='H'){x.lineWidth=r*.62+spe*2;x.strokeStyle=lin;x.stroke();x.lineWidth=r*.62;x.strokeStyle=col;x.stroke();}else{x.lineWidth=r*.3;x.strokeStyle=lin;x.stroke();}
    return;
  }
  if(p==='K')rr(x,X-r*1.22,Y-r*.82,r*2.44,r*1.64,r*.5);else{x.beginPath();x.arc(X,Y,r,0,7);}
  x.fillStyle=col;x.fill();x.lineWidth=spe;x.strokeStyle=lin;x.stroke();
  x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(X-r*.34,Y-r*.38,r*.3,r*.16,-.5,0,7);x.fill();
}
function disegnaCorsie(c,P,pos,opz={}){
  const [x,W,H]=tela(c);if(W<60||H<60)return;const pz=P.pezzi,num=P.num,b=P.tempo.batt(pos),lar=W<430?80:122,xh=lar+(W<430?30:44),sotto=Math.max(30,H*.13),alto=6,rh=(H-sotto-alto)/pz.length,r=Math.min(rh*.34,W<430?(pz.length<4?18:15):22);
  const ppb=Math.max(74,Math.min(136,(W-xh)/(num===3?3.8:3.9))),X=q=>xh+(q-b)*ppb,p=adesso();
  x.clearRect(0,0,W,H);
  pz.forEach((k,i)=>{const y=alto+i*rh,f=P.lampo&&P.lampo[k]?Math.max(0,1-(p-P.lampo[k])/220):0;x.globalAlpha=.17+f*.38;x.fillStyle=PEZZI[k].col;rr(x,0,y+2,W+20,rh-4,12);x.fill();x.globalAlpha=1;});
  // battute e battiti
  const q0=Math.floor(b-2),q1=Math.ceil(b+(W-xh)/ppb+1);
  for(let q=q0;q<=q1;q++){if(q>P.b1)break;const u=X(q),bar=((q%num)+num)%num===0;if(u<lar-4)continue;x.fillStyle=bar?'rgba(255,255,255,.6)':'rgba(255,255,255,.14)';x.fillRect(u-(bar?1.5:.75)-r*1.35,alto,bar?3:1.5,H-sotto-alto);}
  // linea del colpo
  const batte=Math.max(0,1-(b-Math.floor(b))*2.4);x.fillStyle='#fff';x.globalAlpha=.16+.2*batte;rr(x,xh-r*1.35,alto-3,r*2.7,H-sotto-alto+6,14);x.fill();x.globalAlpha=1;x.strokeStyle='#fff';x.lineWidth=3;rr(x,xh-r*1.35,alto-3,r*2.7,H-sotto-alto+6,14);x.stroke();
  // note
  const G={};for(const n of P.note){const u=X(n.b);if(u<-40)continue;if(u>W+40)break;(G[n.b]=G[n.b]||[]).push(n);}
  for(const k in G){const v=G[k].filter(n=>!n.q||n.q==='persa');if(v.length>1){const y=v.map(n=>alto+(pz.indexOf(n.p)+.5)*rh),u=X(+k);if(u>lar){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;x.beginPath();x.moveTo(u,Math.min(...y));x.lineTo(u,Math.max(...y));x.stroke();}}}
  for(const k in G)for(const n of G[k]){const u=X(n.b),y=alto+(pz.indexOf(n.p)+.5)*rh,preso=n.q&&n.q!=='persa';
    if(preso){const e=(p-n.quando)/300;if(e<1&&e>=0){x.globalAlpha=1-e;x.strokeStyle=n.q==='perfetto'?'#fff':PEZZI[n.p].col;x.lineWidth=5*(1-e)+1;x.beginPath();x.arc(xh,y,r*(1+e*1.5),0,7);x.stroke();if(n.q==='perfetto')for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,d=r*(1.2+e*1.7);x.fillStyle=i%2?'#fff':PEZZI[n.p].col;x.beginPath();x.arc(xh+Math.cos(a)*d,y+Math.sin(a)*d,4*(1-e)+1,0,7);x.fill();}x.globalAlpha=1;}continue;}
    const fatta=!P.gioca&&u<xh;x.globalAlpha=n.q==='persa'?.28:fatta?.3:u<lar+r?.4:1;if(u>lar-r*2)testaNota(x,n.p,u,y,n.p==='H'?r*.84:n.p==='K'?Math.min(r,ppb*.19):r,n.q==='persa'?'#8590b5':PEZZI[n.p].col);
    if(n.h&&u>lar){x.fillStyle=INK;x.font=`${r*1.05}px ${SF}`;x.textAlign='center';x.textBaseline='middle';x.fillText(opz.mancino?(n.h==='D'?'S':'D'):n.h,u,y+1);}x.globalAlpha=1;}
  // conta: 1 e 2 e
  x.textAlign='center';x.textBaseline='middle';const yc=H-sotto/2+2;
  for(let q=q0*2;q<=q1*2;q++){const m=q/2,u=X(m);if(m>=P.b1||u<lar)continue;const i=((m%num)+num)%num,int=q%2===0,on=b>=m&&b<m+.5;if(!int&&ppb<60)continue;
    x.font=`${int?(on?25:20):13}px ${SF}`;x.fillStyle=on?'#ffc21a':int?'#fff':'rgba(255,255,255,.45)';x.fillText(int?i+1:'e',u,yc);}
  // targhette dei pezzi
  pz.forEach((k,i)=>{const y=alto+i*rh+4,h=rh-8;x.fillStyle=PEZZI[k].col;rr(x,-12,y,lar+8,h,12);x.fill();x.fillStyle=INK;x.textAlign='left';x.font=`${W<430?11.5:15}px ${SF}`;const m=h>38;x.fillText(k==='H'&&W<430?'Charlest.':PEZZI[k].nome,W<430?6:12,y+h/2-(m?7:0));if(m){x.font=`600 ${W<430?10:12}px ${SR_}`;x.fillText(chi(k,opz.mancino),W<430?6:12,y+h/2+8);}});
}
const chi=(k,m)=>{let s=PEZZI[k].chi;if(m)s=s.replace(/destr|sinistr/g,a=>a==='destr'?'sinistr':'destr');return s;};
// spartito semplificato: le stesse posizioni di quello vero, con i colori
const RIGA={C:-1.6,H:-.55,T:.5,S:1.5,K:3.5};
function disegnaSpartito(c,P,pos){
  const [x,W,H]=tela(c);if(W<60||H<60)return;const num=P.num,b=P.tempo.batt(pos),pr=W<560?2:W<900?3:4,righe=Math.max(1,Math.min(3,Math.floor(H/118))),hr=H/righe,mx=14,g=Math.min(12.5,hr/13.6,(W-mx*2)/pr/num/3.6),lb=(W-mx*2)/pr;
  const da=P.b0/num,tot=(P.b1-P.b0)/num,cur=Math.max(0,Math.floor((b-P.b0)/num)),rc=Math.floor(cur/pr),fr=(b-P.b0)/num-rc*pr;
  // scorre in su poco prima di cambiare riga
  const ec=Math.max(0,(fr-pr+.12)/.12),sc=rc+(ec>0&&rc+1<Math.ceil(tot/pr)?ec*ec*(3-2*ec):0);
  x.clearRect(0,0,W,H);x.fillStyle='#fff6df';x.fillRect(0,0,W,H);
  for(let R=Math.floor(sc);R<=sc+righe;R++){
    if(R*pr>=tot)break;const y0=(R-sc)*hr+(hr-g*13)/2+g*5,att=R===rc;
    if(att){x.fillStyle='#ffe3a1';x.fillRect(0,(R-sc)*hr+3,W,hr-6);}
    x.strokeStyle='#8f8a7c';x.lineWidth=1.2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(mx,y0+i*g);x.lineTo(mx+lb*Math.min(pr,tot-R*pr),y0+i*g);x.stroke();}
    for(let j=0;j<pr;j++){const B=R*pr+j;if(B>=tot)break;const x0=mx+j*lb,bb=(da+B)*num,XX=q=>x0+lb*(.09+.9*(q-bb)/num);
      x.fillStyle=INK;x.fillRect(x0-1,y0,2.5,g*4);if(B===tot-1){x.fillRect(x0+lb-8,y0,2,g*4);x.fillRect(x0+lb-4,y0,5,g*4);}
      const N=P.note.filter(n=>n.b>=bb-1e-6&&n.b<bb+num-1e-6);
      for(let q=0;q<num;q++){
        const M=[0,.5].map(h=>N.filter(n=>Math.abs(n.b-bb-q-h)<.01)),Yt=y0-g*4.4;
        for(const su of [true,false]){const A=M.map(l=>l.filter(n=>(n.p!=='K')===su)),ye=su?Yt:y0+g*6;x.strokeStyle=INK;x.lineWidth=2;
          A.forEach((l,h)=>{if(!l.length)return;const u=XX(bb+q+h/2)+(su?g*.58:-g*.58),ys=l.map(n=>y0+RIGA[n.p]*g);x.beginPath();x.moveTo(u,su?Math.max(...ys):Math.min(...ys));x.lineTo(u,ye);x.stroke();if(h===1&&!A[0].length){x.lineWidth=2.6;x.beginPath();x.moveTo(u,ye);x.quadraticCurveTo(u+g,ye+(su?g*.7:-g*.7),u+g*.8,ye+(su?g*1.7:-g*1.7));x.stroke();}});
          if(A[0].length&&A[1].length){const d=su?g*.58:-g*.58;x.fillStyle=INK;x.fillRect(XX(bb+q)+d-1,su?ye:ye-g*.45,XX(bb+q+.5)-XX(bb+q)+2,g*.45);}}
        if(!M[0].length&&!M[1].length){const u=XX(bb+q);x.strokeStyle='#8f8a7c';x.lineWidth=2.6;x.beginPath();x.moveTo(u-2,y0+g);x.lineTo(u+3,y0+g*1.7);x.lineTo(u-2,y0+g*2.3);x.lineTo(u+3,y0+g*3);x.stroke();}
        x.textAlign='center';x.textBaseline='middle';x.font=`${g*1.25}px ${SF}`;const on=b>=bb+q&&b<bb+q+1;x.fillStyle=on?'#d9361f':'#a39b86';x.fillText(q+1,XX(bb+q),y0+g*7.35);
      }
      for(const n of N){const col=n.q==='persa'?'#c9c2ae':PEZZI[n.p].col,ok=n.q&&n.q!=='persa',e=ok?Math.min(1,(adesso()-n.quando)/250):1;if(n.p==='C'){x.strokeStyle='#8f8a7c';x.lineWidth=1.2;x.beginPath();x.moveTo(XX(n.b)-g*1.2,y0-g*1.6);x.lineTo(XX(n.b)+g*1.2,y0-g*1.6);x.stroke();}
        testaNota(x,n.p==='K'?'S':n.p,XX(n.b),y0+RIGA[n.p]*g,g*.68*(ok?1+.5*(1-e):1),col,INK,1.8);if(ok){x.strokeStyle='#17a05a';x.lineWidth=2.4;x.beginPath();x.arc(XX(n.b),y0+RIGA[n.p]*g,g*1.05,0,7);x.stroke();}}
      if(att&&b>=bb&&b<bb+num){x.fillStyle='rgba(255,75,62,.9)';const u=XX(b);x.fillRect(u-1.75,y0-g*4.9,3.5,g*11.4);x.beginPath();x.moveTo(u-7,y0-g*5.4);x.lineTo(u+7,y0-g*5.4);x.lineTo(u,y0-g*4.3);x.fill();}
    }
  }
}
