// ═══ SUONI ═══ tutto generato dal telefono, nessun file da scaricare
let AC=null,OUT={},CAMP={},MUTO=null;
function ac(){
  if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
    const c=AC.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;const m=AC.createGain();m.gain.value=1.35;c.connect(m);m.connect(AC.destination);OUT.uscita=c;
    for(const k of ['musica','guida','click','mano']){OUT[k]=AC.createGain();OUT[k].connect(c);}
    OUT.guida.gain.value=.8;volumi();OUT.click.gain.value=.5;creaCampioni();
  }
  if(AC.state!=='running'&&AC.state!=='closed')AC.resume().catch(()=>{});
  return AC;
}
// quanto forte la musica e quanto la batteria guida (si regola dalla pausa)
function volumi(){if(!AC||!OUT.musica)return;const o=typeof S!=='undefined'&&S.opz||{};OUT.musica.gain.value=2.1*Math.pow(o.volM==null?.75:o.volM,1.6);OUT.guida.gain.value=1.1*Math.pow(o.volG==null?.75:o.volG,1.6);}
// iPhone: l'audio parte solo dopo un tocco, e il tasto silenzioso lo zittirebbe
function sbloccaAudio(){
  try{if(navigator.audioSession&&navigator.audioSession.type!=='play-and-record')navigator.audioSession.type='playback';}catch(e){}
  ac();
  if(!MUTO)try{
    const n=800,b=new Uint8Array(44+n).fill(128),v=new DataView(b.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i);};
    w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
    MUTO=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));MUTO.loop=true;MUTO.setAttribute('playsinline','');const p=MUTO.play();if(p)p.catch(()=>{MUTO=null;});
  }catch(e){MUTO=null;}
}
['pointerup','touchend','click','keydown'].forEach(e=>document.addEventListener(e,sbloccaAudio,{capture:true,passive:true}));

// ── batteria sintetizzata ──
function campione(dur,fn){const sr=AC.sampleRate,b=AC.createBuffer(1,Math.ceil(dur*sr),sr),d=b.getChannelData(0);let s={};for(let i=0;i<d.length;i++)d[i]=fn(i/sr,s,sr);return b;}
function creaCampioni(){
  const R=()=>Math.random()*2-1,alto=(s,k,x,a)=>{s[k+'y']=a*((s[k+'y']||0)+x-(s[k+'x']||0));s[k+'x']=x;return s[k+'y'];};
  CAMP.K=campione(.42,(t,s,sr)=>{const f=46+120*Math.exp(-t*34);s.f=(s.f||0)+2*Math.PI*f/sr;return Math.tanh(1.6*Math.sin(s.f)*Math.exp(-t*8.5))*.95+R()*.35*Math.exp(-t*400);});
  CAMP.S=campione(.3,(t,s,sr)=>{s.f=(s.f||0)+2*Math.PI*(185+60*Math.exp(-t*50))/sr;return .5*Math.sin(s.f)*Math.exp(-t*20)+.75*alto(s,'n',R(),.82)*Math.exp(-t*15);});
  const met=(t,s,F)=>F.reduce((a,f)=>a+Math.sign(Math.sin(2*Math.PI*f*t)),0)/F.length,FF=[3171,4297,5423,6177,7853,8831];
  CAMP.H=campione(.12,(t,s)=>.55*alto(s,'n',alto(s,'m',R()*.7+met(t,s,FF)*.6,.6),.6)*Math.exp(-t*46));
  CAMP.C=campione(1.5,(t,s)=>.55*alto(s,'n',R()*.8+met(t,s,FF)*.45,.72)*(Math.exp(-t*3.2)+.5*Math.exp(-t*24)));
  CAMP.T=campione(.45,(t,s,sr)=>{const f=112+70*Math.exp(-t*18);s.f=(s.f||0)+2*Math.PI*f/sr;return .9*Math.sin(s.f)*Math.exp(-t*8)+R()*.2*Math.exp(-t*90);});
  CAMP.B=campione(.06,t=>Math.sin(2*Math.PI*2100*t)*Math.exp(-t*95)*.8);           // bacchette
  CAMP.b=campione(.06,t=>Math.sin(2*Math.PI*1500*t)*Math.exp(-t*95)*.6);
}
const VOL={K:1,S:.8,H:.42,C:.6,T:.9,B:.9,b:.75};
function colpo(p,quando,bus,vol){
  const a=ac(),s=a.createBufferSource(),g=a.createGain();s.buffer=CAMP[p];g.gain.value=(VOL[p]||1)*(vol||1);s.connect(g);g.connect(OUT[bus||'guida']);s.start(Math.max(a.currentTime,quando||0));return s;
}
// ── banda: chitarra distorta, basso e melodia ──
let CURVA=null;
function nota(e,q,dur){          // e evento, q istante, dur secondi
  const a=AC,g=a.createGain(),fine=q+dur,nodi=[],K=e.k||1;
  const osc=(tipo,f,v,det)=>{const o=a.createOscillator(),x=a.createGain();o.type=tipo;o.frequency.value=f;if(det)o.detune.value=det;x.gain.value=v;o.connect(x);nodi.push(o);return x;};
  if(e.v==='pow'){
    if(!CURVA){CURVA=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;CURVA[i]=Math.tanh(x*5);}}
    const w=a.createWaveShaper(),l=a.createBiquadFilter();w.curve=CURVA;l.type='lowpass';l.frequency.value=2100;
    [[1,.3],[1.5,.26],[2,.2]].forEach(([m,v],i)=>osc('sawtooth',e.f*m,v,i*4-4).connect(w));w.connect(l);l.connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.1*K,q+.008);g.gain.setTargetAtTime(.055*K,q+.02,.25);g.gain.setTargetAtTime(0,fine-.04,.03);
  }else if(e.v==='bass'){
    const l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=950;osc('sawtooth',e.f,.8).connect(l);osc('sine',e.f,.5).connect(l);osc('triangle',e.f*2,.55).connect(l);l.connect(g);   // l'ottava sopra si sente anche dal telefono
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.2*K,q+.006);g.gain.setTargetAtTime(.11*K,q+.02,.14);g.gain.setTargetAtTime(0,fine-.03,.02);
  }else if(e.v==='piano'){
    osc('triangle',e.f,.75).connect(g);osc('sine',e.f*2,.22).connect(g);osc('sine',e.f*3,.07).connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.17*K,q+.005);g.gain.setTargetAtTime(.05*K,q+.01,.35);g.gain.setTargetAtTime(0,Math.max(q+.08,fine-.03),.09);
  }else if(e.v==='org'){
    osc('square',e.f,.3).connect(g);osc('triangle',e.f*2,.4).connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.075*K,q+.008);g.gain.setTargetAtTime(0,Math.max(q+.04,fine-.03),.03);
  }else if(e.v==='chit'){
    const l=a.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(4200,q);l.frequency.setTargetAtTime(900,q+.01,.16);osc('sawtooth',e.f,.6).connect(l);l.connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.14*K,q+.004);g.gain.setTargetAtTime(.05*K,q+.01,.25);g.gain.setTargetAtTime(0,Math.max(q+.05,fine-.03),.05);
  }else if(e.v==='pad'){
    const l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=1300;osc('sawtooth',e.f,.4,-6).connect(l);osc('sawtooth',e.f,.4,6).connect(l);l.connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.06*K,q+Math.min(.18,dur*.4));g.gain.setTargetAtTime(0,Math.max(q+.1,fine-.1),.1);
  }else{
    const l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=3600;osc('square',e.f,.32).connect(l);osc('sawtooth',e.f,.3,7).connect(l);osc('triangle',e.f*2,.15).connect(l);l.connect(g);
    g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.2*K,q+.012);g.gain.setTargetAtTime(.12*K,q+.03,.14);g.gain.setTargetAtTime(0,Math.max(q+.05,fine-.05),.035);
  }
  g.connect(OUT.musica);nodi.forEach(o=>{o.start(q);o.stop(fine+.25);});return nodi;
}
function jingle(n){
  const a=ac(),t=a.currentTime+.02,s=(f,q,d)=>nota({v:'lead',f},t+q,d);
  if(n==='ok'){s(784,0,.1);s(1047,.09,.18);}
  else if(n==='stella'){s(1047,0,.09);s(1319,.08,.09);s(1568,.16,.3);}
  else if(n==='livello'){[523,659,784,1047,1319].forEach((f,i)=>s(f,i*.09,.16));colpo('C',t+.45,'mano',.8);colpo('K',t+.45,'mano');}
  else if(n==='applausi'){for(let i=0;i<70;i++){const b=a.createBufferSource(),g=a.createGain();b.buffer=CAMP.S;b.playbackRate.value=1.6+Math.random()*1.5;g.gain.value=.05+Math.random()*.06;b.connect(g);g.connect(OUT.mano);b.start(t+Math.random()*1.9);}}
}
// ferma di colpo tutto quello che era già in programma
function taglia(){if(!AC)return;for(const k of ['musica','guida','click']){const v=OUT[k].gain.value,c=OUT[k];try{c.disconnect();}catch(e){}OUT[k]=AC.createGain();OUT[k].gain.value=v;OUT[k].connect(OUT.uscita);}}
