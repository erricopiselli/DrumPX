// ═══ BASI MIDI PORTATE DA CASA ═══ legge un file .mid o .kar: la banda la suona il telefono, la traccia di batteria diventa partitura
const Midi={
  e(b){const v=new Uint8Array(b,0,4);return v[0]===77&&v[1]===84&&v[2]===104&&v[3]===100;},
  leggi(buf){
    const D=new DataView(buf),n16=o=>D.getUint16(o),n32=o=>D.getUint32(o);if(!this.e(buf))throw {msg:'Questo file MIDI non si legge.'};
    const tr=n16(10),div=n16(12);if(div&0x8000)throw {msg:'Questo tipo di file MIDI non è supportato.'};let o=8+n32(4);const N=[],T=[],F=[];let nome='';
    for(let k=0;k<tr&&o+8<=buf.byteLength;k++){
      const id=n32(o),len=n32(o+4);let p=o+8;const fine=Math.min(buf.byteLength,p+len);o=fine;if(id!==0x4d54726b)continue;
      let t=0,st=0;const su={},pr=Array(16).fill(0),vol=Array(16).fill(100),vl=()=>{let v=0,b;do{b=D.getUint8(p++);v=v<<7|b&127;}while(b&128&&p<fine);return v;};
      while(p<fine){
        t+=vl();if(p>=fine)break;let b=D.getUint8(p);if(b&128){p++;if(b<0xf0)st=b;}else b=st;
        if(b===0xff){const m=D.getUint8(p++),l=vl();if(m===0x51&&l===3)T.push({t:t/div,u:(D.getUint8(p)<<16)|(D.getUint8(p+1)<<8)|D.getUint8(p+2)});else if(m===0x58)F.push({t:t/div,n:D.getUint8(p),d:1<<D.getUint8(p+1)});p+=l;}
        else if(b===0xf0||b===0xf7){p+=vl();}
        else{const c=b&15,q=b>>4,x=D.getUint8(p++),y=q===12||q===13?0:D.getUint8(p++);
          if(q===9&&y>0){const a={t:t/div,c,n:x,v:y/127*vol[c]/110,pr:pr[c],d:.25};(su[c*128+x]=su[c*128+x]||[]).push(a);N.push(a);}
          else if(q===8||q===9){const l=su[c*128+x],a=l&&l.shift();if(a)a.d=Math.max(.05,t/div-a.t);}
          else if(q===12)pr[c]=x;else if(q===11&&x===7)vol[c]=y;}
      }
    }
    if(!N.length)throw {msg:'Questo file MIDI è vuoto.'};
    return this.arrangia(N,T.sort((a,b)=>a.t-b.t),F.sort((a,b)=>a.t-b.t));
  },
  arrangia(N,T,F){
    if(!T.length||T[0].t>0)T.unshift({t:0,u:T.length&&T[0].t<.01?T[0].u:500000});
    const f=F[0]||{n:4,d:4},q=f.n*4/f.d,num=q===3?3:4,ult=Math.max(...N.map(n=>n.t+Math.min(n.d,4))),bat=Math.max(2,Math.ceil(ult/num-.05));
    // strumenti: famiglie General MIDI ridotte alle voci di Otto
    const voce=p=>p<8?'piano':p<16?'piano':p<24?'org':p<29?'chit':p<32?'pow':p<40?'bass':p<56?'pad':p<80?'lead':p<88?'lead':p<96?'pad':'chit';
    let ev=N.filter(n=>n.c!==9&&n.pr<112).map(n=>{let g=n.n,v=voce(n.pr);if(v==='pow')v='chit';return {t:n.t,d:Math.min(n.d,8),v,f:440*Math.pow(2,(g-69)/12),k:+Math.max(.15,Math.min(1.1,n.v)).toFixed(2)};}).sort((a,b)=>a.t-b.t);
    // mai troppe voci insieme: il telefono deve starci dietro
    const viva=[];ev=ev.filter(e=>{for(let i=viva.length-1;i>=0;i--)if(viva[i]<=e.t)viva.splice(i,1);if(viva.length>=16)return false;viva.push(e.t+e.d);return true;});
    const dr=N.filter(n=>n.c===9&&(MIDI[n.n]||n.n===39)).map(n=>({t:n.t,p:MIDI[n.n]||'S'}));
    // ottavi: ogni colpo va sulla casella più vicina
    const n8=num*2,G=Array.from({length:bat},()=>({}));for(const d of dr){const i=Math.round(d.t*2),b=Math.floor(i/n8),k=i%n8;if(b>=bat||Math.abs(d.t*2-i)>.34)continue;(G[b][d.p]=G[b][d.p]||Array(n8).fill(0))[k]=1;}
    const en=G.map(g=>Object.values(g).reduce((s,a)=>s+a.reduce((x,y)=>x+y,0),0)),mx=[...en].sort((a,b)=>a-b)[Math.floor(en.length*.75)]||1,ha=dr.length>bat;
    const sez=[],str=v=>v.map(x=>x?'x':'.').join('');
    for(let b=0;b<bat;b+=4){const a=Math.min(bat,b+4);let s=0;for(let i=b;i<a;i++)s+=en[i];const calma=ha&&s/(a-b)<mx*.3,z={da:b,a,calma};
      if(!calma&&ha){const mk=Array(n8).fill(0),ms=Array(n8).fill(0);for(let i=b;i<a;i++)for(let k=0;k<n8;k++){mk[k]+=(G[i].K||[])[k]||0;ms[k]+=(G[i].S||[])[k]||0;}
        const v=a-b,rs=[...ms.keys()].filter(k=>ms[k]>=v*.5).sort((x,y)=>ms[y]-ms[x]).slice(0,num===3?2:3),ck=[...mk.keys()].filter(k=>mk[k]>=v*.5&&!rs.includes(k)).sort((x,y)=>mk[y]-mk[x]);
        if(rs.length||ck.length){const K=q=>str(Array.from({length:n8},(_,k)=>ck.slice(0,q).includes(k))),S_=str(Array.from({length:n8},(_,k)=>rs.includes(k)));z.g3={K:K(3),S:S_};z.g4={K:K(4),S:S_};z.mezzo=num===4&&rs.length===1&&rs[0]===4;}}
      const u=sez[sez.length-1];if(u&&u.a-u.da<8&&!!u.calma===calma&&JSON.stringify(u.g3)===JSON.stringify(z.g3))u.a=a;else sez.push(z);}
    // "come l'originale": tutti i pezzi, al massimo due mani e un piede per volta
    const vere=[];G.forEach((g,b)=>{for(let k=0;k<n8;k++){const m=['C','S','T','H'].filter(p=>g[p]&&g[p][k]).slice(0,2);if(g.K&&g.K[k])m.push('K');for(const p of m)vere.push({t:b*num+k/2,p,h:''});}});
    const bpm=this.media(T,ult);
    return {ev,tempi:T.map(x=>[+x.t.toFixed(4),x.u]),num,bat,sez,vere:ha?vere:null,energia:en.map(e=>ha?Math.min(1,e/mx):1),bpm,ottavi:bpm<=126,batteria:ha};
  },
  media(T,ult){let s=0;for(let i=0;i<T.length;i++){const a=T[i].t,b=i+1<T.length?T[i+1].t:Math.max(ult,a+1);s+=(b-a)*T[i].u/6e7;}return Math.round(Math.max(ult,1)/s*10)/10;},
  tempo(L){                       // i cambi di velocità scritti nel file
    const P=[];let s=0;for(let i=0;i<L.length;i++){if(i)s+=(L[i][0]-L[i-1][0])*L[i-1][1]/1e6;P.push({b:L[i][0],s,p:L[i][1]/1e6});}
    return {sec:b=>{let i=P.length-1;while(i>0&&P[i].b>b)i--;return P[i].s+(b-P[i].b)*P[i].p;},batt:x=>{let i=P.length-1;while(i>0&&P[i].s>x)i--;return P[i].b+(x-P[i].s)/P[i].p;}};
  }
};
