// ═══ LE SUE CANZONI ═══ file audio, microfono, YouTube
const COLORI=['#ff5a36','#19c3b2','#4a7dff','#ff8fc4','#8f5bff','#ffc21a'];
const Controllo={                 // dopo l'analisi: "il battito è giusto?"
  async daFile(blob,nome,registrato){
    this.grezza=null;    const pp=POP.find(p=>p.id===PER);if(pp)nome=pp.nome;
    vai('analisi',{nome});const st=t=>{const e=$('#anStato');if(e)e.textContent=t;},pr=p=>{const e=$('#anBarra i');if(e)e.style.width=Math.round(p*100)+'%';};
    try{
      const primi=await blob.slice(0,4).arrayBuffer();if(primi.byteLength===4&&Midi.e(primi)){await this.daMidi(await blob.arrayBuffer(),nome);return;}
      if(blob.size>90e6)throw {msg:'Il file è troppo grande. Vanno bene canzoni fino a 8 minuti.'};
      st('Apro la canzone');pr(.04);let ab=await blob.arrayBuffer();const copia=ab.slice(0);
      let buf;try{buf=await new Promise((ok,no)=>{const p=ac().decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no);});}catch(e){throw {msg:'Questo file non si apre. Prova con un mp3, un m4a o un wav.'};}
      if(buf.duration<12)throw {msg:'È troppo corta: mi servono almeno 12 secondi di musica.'};
      if(buf.duration>600)throw {msg:'È troppo lunga. Vanno bene canzoni fino a 8 minuti.'};
      st('Cerco il battito');const A=await analizza(buf,pr,pp&&pp.bpm);if(DOVE.v!=='analisi')return;
      if(!isFinite(A.bpm)||A.beats.length<16)throw {msg:'Non trovo un battito chiaro. Prova con una canzone che ha la batteria.'};
      this.A=A;this.o={fattore:1,sposta:0};this.R=ritmo(A,this.o);
      const reg=registrato?{audio:this.wav(buf),mime:'audio/wav'}:{audio:copia,mime:blob.type||'audio/mpeg'};
      this.d={id:'m'+Date.now().toString(36),nome,...reg};pr(1);vai('controllo');
    }catch(e){if(DOVE.v==='analisi')vai('canzoni',{err:e&&e.msg||'Qualcosa è andato storto con questo file. Prova con un altro.'});}
  },
  async daMidi(buf,nome){           // la velocità è scritta nel file: niente da controllare
    let R;try{R=Midi.leggi(buf);}catch(e){throw e&&e.msg?e:{msg:'Questo file MIDI non si legge.'};}
    const id='k'+Date.now().toString(36),ok=await Archivio.metti(id,{id,nome,R});
    S.mie.unshift({id,tipo:'mid',nome,bpm:R.bpm,num:R.num,vere:!!R.vere,col:COLORI[S.mie.length%6],diff:difficolta(R.bpm,R)});S.pop=S.pop||{};if(PER)S.pop[PER]=id;PER=null;salva();
    vai('brano',{id,nota:!R.batteria?'In questa base non c’è la traccia di batteria: uso un ritmo semplice.':ok?'':'La memoria del telefono è piena o bloccata: questa canzone resta solo finché l’app è aperta.'});
  },
  wav(b){                          // le registrazioni diventano un wav: si può saltare a ogni punto
    const k=Math.max(1,Math.round(b.sampleRate/24000)),sr=b.sampleRate/k,L=b.getChannelData(0),n=Math.floor(L.length/k),o=new DataView(new ArrayBuffer(44+n*2)),w=(p,t)=>{for(let i=0;i<t.length;i++)o.setUint8(p+i,t.charCodeAt(i));};let m=.01;const V=new Float32Array(n);
    for(let i=0;i<n;i++){let s=0;for(let j=0;j<k;j++)s+=L[i*k+j];V[i]=s/k;m=Math.max(m,Math.abs(V[i]));}
    w(0,'RIFF');o.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,1,true);o.setUint32(24,sr,true);o.setUint32(28,sr*2,true);o.setUint16(32,2,true);o.setUint16(34,16,true);w(36,'data');o.setUint32(40,n*2,true);
    for(let i=0;i<n;i++)o.setInt16(44+i*2,V[i]/m*30000,true);return o.buffer;
  },
  cambia(x){const f=x.fattore==='1'?1:+x.fattore;this.o={fattore:f,sposta:0};this.rifai();},
  sposta(n){this.o.sposta=(this.o.sposta+n+4)%4;this.rifai();},
  rifai(){const s=this.P&&this.P.stato==='suona';this.ferma();this.R=ritmo(this.A,this.o);const y=scrollY,n=$('#titolo')&&$('#titolo').value;if(n)this.d.nome=n;mostra();scrollTo(0,y);if(s)this.suona();},
  suona(){
    if(this.P&&this.P.stato==='suona'){this.ferma();$('#sentila').textContent='Ascolta con il battito';return;}
    const R=this.R,z=R.sez.find(z=>!z.calma&&z.da>=4)||R.sez[0],da=z.da,a=Math.min(R.bat,da+8);ac();
    this.P=new Partita({note:battito(da,a,4),tempo:tempoLista(R.T,R.ph),num:4,da,a,vel:1,fonte:new FonteEsterna(1,Lettore.di(this.d)),ingresso:'guarda',guida:false,click:true,ogni:(k,n)=>{if(k==='nota'){document.querySelectorAll('.quattro b').forEach((e,i)=>e.classList.toggle('on',i===n.b%4));}if(k==='fine'){this.ferma();const e=$('#sentila');if(e)e.textContent='Ascolta con il battito';}}});
    $('#sentila').textContent='Ferma';this.P.avvia().catch(()=>this.ferma());const f=()=>{if(!this.P)return;this.raf=requestAnimationFrame(f);this.P.passo();if(DOVE.v!=='controllo')this.ferma();};f();
  },
  ferma(){cancelAnimationFrame(this.raf);if(this.P){this.P.ferma();this.P=null;}},
  async salva(){this.ferma();const d=this.d,R=this.R;d.nome=($('#titolo').value||'').trim().slice(0,40)||'La mia canzone';d.R=R;const ok=await Archivio.metti(d.id,d);S.mie.unshift({id:d.id,tipo:'mia',nome:d.nome,bpm:R.bpm,col:COLORI[S.mie.length%6],diff:difficolta(R.bpm,R)});S.pop=S.pop||{};if(PER)S.pop[PER]=d.id;PER=null;const g=this.grezza;this.grezza=null;if(g&&ok){S.mie=S.mie.map(m=>m.id===g?{...S.mie[0],f:m.f}:m).slice(1);Archivio.togli(g);}salva();vai('brano',{id:d.id,nota:ok?'':'La memoria del telefono è piena o bloccata: questa canzone resta solo finché l’app è aperta.'});}
};
const difficolta=(bpm,R)=>{const k=R&&R.sez.find(z=>z.g3);const c=k?[...k.g3.K].filter((x,i)=>x==='x'&&i%2).length:0;return bpm>138||(bpm>118&&c>1)?3:bpm>104||c>0?2:1;};
const Registra={
  async via(){
    try{
      try{if(navigator.audioSession)navigator.audioSession.type='play-and-record';}catch(e){}
      const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(DOVE.v!=='registra'){st.getTracks().forEach(t=>t.stop());return;}
      const r=new MediaRecorder(st),P=[];this.r=r;this.st=st;r.ondataavailable=e=>e.data.size&&P.push(e.data);
      const a=ac(),s=a.createMediaStreamSource(st),an=a.createAnalyser(),D=new Float32Array(1024);an.fftSize=1024;s.connect(an);const t0=adesso();$('#regVia').hidden=true;$('#regStop').hidden=false;
      const f=()=>{if(this.r!==r)return;if(DOVE.v!=='registra'){this.annulla();return;}requestAnimationFrame(f);an.getFloatTimeDomainData(D);let m=0;for(const x of D)m=Math.max(m,Math.abs(x));const s=(adesso()-t0)/1000;$('#regT').textContent=`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;$('#regL').style.transform=`scale(${1+Math.min(1,m*2.2)*.5})`;$('#regStop').disabled=s<20;$('#regStop').textContent=s<20?`Ancora ${Math.ceil(20-s)} secondi`:'Basta così';if(s>480)this.stop();};
      r.onstop=()=>{st.getTracks().forEach(t=>t.stop());try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}if(this.ok){this.ok=false;Controllo.daFile(new Blob(P,{type:r.mimeType}),'Canzone registrata',true);}};
      r.start(1000);f();
    }catch(e){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(x){}$('#regErr').textContent=e&&e.name==='NotAllowedError'?'Serve il permesso per il microfono. Puoi darlo dalle impostazioni del browser, alla voce Microfono.':'Qui il microfono non è disponibile.';}
  },
  stop(){if(this.r){this.ok=true;const r=this.r;this.r=null;r.stop();}},annulla(){if(this.r){const r=this.r;this.r=null;r.stop();}}
};
// ── YouTube: il video resta in vista e detta il tempo; il battito lo dà il dito ──
const Tubo={
  pl:null,T:[],
  id(u){const m=String(u).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)||String(u).trim().match(/^([\w-]{11})$/);return m&&m[1];},
  api(){return this.pr||(this.pr=new Promise((ok,no)=>{if(window.YT&&window.YT.Player)return ok(window.YT);const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{this.pr=null;no();};window.onYouTubeIframeAPIReady=()=>ok(window.YT);document.head.appendChild(s);setTimeout(()=>{this.pr=window.YT&&window.YT.Player?this.pr:null;no();},12000);}));},
  async crea(vid,box){             // pronto davvero solo se dopo un attimo non arriva un errore: i video bloccati lo dicono in ritardo
    const A=await this.api();this.chiudi();$(box).innerHTML='<div id="ytbox"></div>';
    return new Promise((ok,no)=>{let e=null;const p=new A.Player('ytbox',{videoId:vid,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,origin:location.origin},events:{onReady:()=>{this.pl=p;this.vid=vid;setTimeout(()=>e==null&&ok(p),900);},onError:x=>{e=x.data;if(this.suErrore)this.suErrore(e);no(e);}}});setTimeout(()=>no('tempo'),12000);});
  },
  async lista(ids,altro){                // prova i video in ordine, finché uno si apre
    this.ids=ids.slice();const E=$('#ytErr');E.textContent='Apro la base…';$('#ytPasso').hidden=true;
    while(this.ids.length){const v=this.ids.shift();try{await this.crea(v,'#ytVideo');if(DOVE.v!=='yt'){this.chiudi();return;}
        E.textContent='';this.T=[];this.R=null;$('#ytPasso').hidden=false;this.scegli(altro?'Quella base era bloccata: eccone un’altra. Tocca di nuovo.':'');const d=this.pl.getVideoData&&this.pl.getVideoData(),pp=POP.find(p=>p.id===PER);$('#titolo').value=(pp?pp.nome:d&&d.title||'').slice(0,40);
        this.suErrore=()=>{this.suErrore=null;if(DOVE.v==='yt')this.lista(this.ids,true);};return;}
      catch(e){if(DOVE.v!=='yt')return;}}
    E.textContent='Questa base non si apre qui: chi l’ha caricata non permette di usarla fuori da YouTube, oppure manca la connessione. Cercane un’altra e incolla il link qui sotto.';$('#ytAltro').open=true;
  },
  apri(u){const v=this.id(u);if(!v){$('#ytErr').textContent='Questo non sembra un link di YouTube.';return;}this.ferma();this.lista([v]);},
  stato(){try{return this.pl?this.pl.getPlayerState():-9;}catch(e){return -9;}},
  // ── 1. Otto ascolta il video che suona e trova da solo battiti e ritmo. L'audio non viene salvato: restano solo i battiti ──
  async ascolta(){
    const E=$('#ascE');E.textContent='';
    try{
      try{if(navigator.audioSession)navigator.audioSession.type='play-and-record';}catch(e){}
      const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),a=ac();await Ingresso.moduli(a);
      if(DOVE.v!=='yt'){st.getTracks().forEach(t=>t.stop());return;}
      const s=a.createMediaStreamSource(st),w=new AudioWorkletNode(a,'grezzo'),r=this.reg={st,s,w,P:[],D:[],n:0,u:null,forte:0};s.connect(w);
      w.port.onmessage=e=>{if(this.reg!==r)return;const k=this.stato();if(k!==1){if(r.n&&k!==0)Object.assign(r,{P:[],D:[],n:0,u:null});return;}
        const x=e.data.x,h=new Float32Array(x.length/2);for(let i=0;i<h.length;i++){h[i]=(x[2*i]+x[2*i+1])/2;const v=Math.abs(h[i]);if(v>r.forte)r.forte=v;}
        if(!r.n)r.t0=e.data.t;r.P.push(h);r.n+=h.length;const v=this.pl.getCurrentTime();if(v!==r.u){if(r.u!=null)r.D.push(v-a.currentTime);r.u=v;}};
      $('#ytScelta').hidden=true;$('#ytAsc').hidden=false;this.play();r.via=adesso();
      const f=()=>{if(this.reg!==r)return;if(DOVE.v!=='yt'){this.smetti();return;}r.raf=requestAnimationFrame(f);const s=r.n/(a.sampleRate/2),d=this.pl.getDuration()||1,k=this.stato();
        $('#ascT').textContent=r.n?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:adesso()-r.via<2500?'…':k===-1?'Aspetto che finisca la pubblicità':'Tocca play sul video';$('#ascB').style.width=Math.min(100,100*s/d)+'%';$('#ascStop').disabled=s<40;$('#ascStop').textContent=s<40&&r.n?`Ancora ${Math.ceil(40-s)} secondi`:'Basta così';
        if(r.n&&s>6&&r.forte<.004){this.smetti();this.scegli('Non sento il video. Alza il volume e togli le cuffie, oppure batti tu il tempo.');return;}
        if((k===0&&s>30)||s>600)this.capisci();};f();
    }catch(e){this.smetti();this.scegli(e&&e.name==='NotAllowedError'?'Serve il permesso per il microfono. In alternativa batti tu il tempo.':'Qui il microfono non è disponibile: batti tu il tempo.');}
  },
  scegli(t){$('#ytScelta').hidden=false;$('#ytAsc').hidden=true;$('#ytDito').hidden=true;$('#ytVer').hidden=true;$('#ascE').textContent=t||'';},
  smetti(){const r=this.reg;this.reg=null;if(r){cancelAnimationFrame(r.raf);r.st.getTracks().forEach(t=>t.stop());try{r.s.disconnect();}catch(e){}}try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}return r;},
  async capisci(){
    const r=this.smetti();if(!r||!r.n)return;this.pl.pauseVideo();$('#ascT').textContent='Cerco il battito…';$('#ascStop').hidden=true;
    const sr=AC.sampleRate/2,b=AC.createBuffer(1,r.n,sr),x=b.getChannelData(0);let o=0;for(const h of r.P){x.set(h,o);o+=h.length;}r.P=null;
    const pp=POP.find(p=>p.id===PER),D=r.D.sort((a,c)=>a-c),off=r.t0+(D[D.length>>1]||0);
    try{const A=await analizza(b,p=>{const e=$('#ascB');if(e)e.style.width=p*100+'%';},pp&&pp.bpm);if(DOVE.v!=='yt')return;if(A.beats.length<16||!isFinite(A.bpm))throw 0;
      this.A=A;this.off=off;this.o={fattore:1,sposta:0};this.daAscolto();$('#ascStop').hidden=false;this.verifica();
    }catch(e){$('#ascStop').hidden=false;this.scegli('Non trovo un battito chiaro. Batti tu il tempo.');}
  },
  // senza batteria nella base non c'è un ritmo da copiare: si usa quello della canzone
  daAscolto(){const R=ritmo(this.A,this.o),p=MUTA&&POP.find(x=>x.id===PER);if(p){R.sez=[];for(let b=0;b<R.bat;b+=8)R.sez.push({da:b,a:Math.min(R.bat,b+8),g1:p.g,g3:p.g,g4:p.g4||p.g});}R.T=R.T.map(t=>t+this.off);this.R=this.allunga(R);},
  // la partitura arriva fino in fondo al video anche se Otto ne ha sentito solo un pezzo
  allunga(R){const d=this.pl.getDuration()||R.T[R.T.length-1],n=R.T.length,p=(R.T[n-1]-R.T[Math.max(0,n-17)])/Math.min(16,n-1);while(R.T[R.T.length-1]+p<d-1)R.T.push(R.T[R.T.length-1]+p);
    const bat=Math.max(1,Math.floor((R.T.length-R.ph)/4)),pp=POP.find(x=>x.id===PER),u=[...R.sez].reverse().find(z=>z.g3),g=u?{g3:u.g3,g4:u.g4}:pp?{g1:pp.g,g3:pp.g,g4:pp.g4||pp.g}:{};
    for(let b=R.bat;b<bat;b+=8)R.sez.push({da:b,a:Math.min(bat,b+8),...g});R.bat=bat;delete R.energia;R.T=R.T.map(t=>+t.toFixed(3));return R;},
  // ── 2. oppure il battito lo dà il dito ──
  dito(){this.T=[];this.R=null;$('#ytScelta').hidden=true;$('#ytDito').hidden=false;$('#ytN').textContent='0 di 16';$('#ytOk').disabled=true;this.play();},
  play(){this.pl&&this.pl.playVideo();},
  batti(){
    if(!this.pl||this.stato()!==1){$('#ytN').textContent='Tocca play sul video';this.play();return;}const s=this.pl.getCurrentTime();if(this.T.length&&s-this.T[this.T.length-1]>4)this.T=[];if(this.T.length&&s-this.T[this.T.length-1]<.2)return;this.T.push(s);
    const n=this.T.length;document.querySelectorAll('#ytDito .quattro b').forEach((e,i)=>e.classList.toggle('on',i===(n-1)%4));if(n>=8)this.retta();
    $('#ytN').textContent=n<16?`${n} di 16`:`${Math.round(this.bpm)} battiti al minuto. Più batti, più è preciso`;$('#ytOk').disabled=n<16;},
  retta(){const T=this.T,n=T.length,p0=(T[n-1]-T[0])/(n-1),K=T.map((t,i)=>i),mk=(n-1)/2,mt=T.reduce((a,c)=>a+c)/n;let u=0,d=0;for(let i=0;i<n;i++){u+=(K[i]-mk)*(T[i]-mt);d+=(K[i]-mk)**2;}let p=u/d||p0;
    const pp=POP.find(x=>x.id===PER);if(pp&&!pp.var&&Math.abs(60/p/pp.bpm-1)<.05)p=60/pp.bpm;this.p=p;this.t0=mt-mk*p;this.bpm=60/p;},
  daDito(){                        // pochi colpi: una retta. Tanti colpi: si segue anche la velocità che cambia
    const n=this.T.length,B=[];if(n>=32){const L=this.T.map((t,i)=>{const a=Math.max(0,i-6),b=Math.min(n-1,i+6),m=(a+b)/2;let s=0,u=0,d=0;for(let j=a;j<=b;j++)s+=this.T[j];s/=b-a+1;for(let j=a;j<=b;j++){u+=(j-m)*(this.T[j]-s);d+=(j-m)**2;}return s+(i-m)*u/d;});B.push(...L);}else for(let i=0;i<n;i++)B.push(this.t0+i*this.p);
    let ph=0;while(B[0]-this.p>0){B.unshift(B[0]-this.p);ph++;}ph%=4;const bat=Math.floor((B.length-ph)/4),pp=POP.find(x=>x.id===PER),g=pp?{g1:pp.g,g3:pp.g,g4:pp.g4||pp.g}:{},sez=[];for(let b=0;b<bat;b+=8)sez.push({da:b,a:Math.min(bat,b+8),...g});
    this.A=null;this.R=this.allunga({bpm:Math.round(this.bpm*10)/10,T:B,ph,bat,sez,num:4,ottavi:this.bpm<=126});this.verifica();},
  // ── controllo: i numeri si accendono e i clic battono insieme al video ──
  verifica(){$('#ytScelta').hidden=$('#ytAsc').hidden=$('#ytDito').hidden=true;$('#ytVer').hidden=false;$('#ytMezzi').hidden=!this.A;$('#verB').textContent=`${Math.round(this.R.bpm)} battiti al minuto`;this.ult=null;
    const z=this.R.sez.find(z=>!z.calma&&z.da>=4)||this.R.sez[0];cancelAnimationFrame(this.vr);
    const F=new FonteEsterna(1,this.cmd());F.avvia(Math.max(0,this.R.T[this.R.ph+z.da*4]-1));const f=()=>{if(DOVE.v!=='yt'||$('#ytVer').hidden)return;this.vr=requestAnimationFrame(f);F.allinea();if(F.fermo)return;const b=Math.floor(tempoLista(this.R.T,this.R.ph).batt(F.pos()));if(b!==this.ult){this.ult=b;const q=((b%4)+4)%4;document.querySelectorAll('#ytVer .quattro b').forEach((e,i)=>e.classList.toggle('on',i===q));colpo(q?'b':'B',0,'click',1.6);}};f();},
  sposta(){if(this.A){this.o.sposta=(this.o.sposta+1)%4;this.daAscolto();}else this.R.ph=(this.R.ph+1)%4;this.ult=null;},
  fattore(f){if(!this.A)return;this.o={fattore:+f,sposta:0};this.daAscolto();document.querySelectorAll('#ytMezzi .pill').forEach(e=>e.setAttribute('aria-pressed',e.dataset.fa==='ytFatt|'+f));$('#verB').textContent=`${Math.round(this.R.bpm)} battiti al minuto`;this.ult=null;},
  async salva(){const dur=this.pl.getDuration()||180,id='y'+this.vid+Date.now().toString(36).slice(-4),R=this.R;await Archivio.metti(id,{id,R});
    S.mie.unshift({id,tipo:'yt',ris:true,...(MUTA?{muta:true}:{}),vid:this.vid,nome:($('#titolo').value||'').trim().slice(0,40)||'Base di YouTube',bpm:R.bpm,dur,col:COLORI[S.mie.length%6],diff:difficolta(R.bpm,R)});S.pop=S.pop||{};if(PER)S.pop[PER+(MUTA?'!':'')]=id;PER=null;MUTA=false;salva();vai('brano',{id});},
  ferma(){this.smetti();cancelAnimationFrame(this.vr);},
  cmd(){return {morbido:.03,attende:true,leggi:()=>this.stato()===1?this.pl.getCurrentTime():null,suona:()=>{this.pl&&this.pl.playVideo();},pausa:()=>{this.pl&&this.pl.pauseVideo&&this.pl.pauseVideo();},// saltare o cambiare velocità prima che il video sia partito può bloccarlo: si aspetta che suoni
    vai:t=>{if([1,2,3].includes(this.stato()))this.pl.seekTo(t,true);},vel:v=>{if([1,2].includes(this.stato()))this.pl.setPlaybackRate(v);}};},
  chiudi(){this.suErrore=null;this.ferma();if(this.pl){try{this.pl.destroy();}catch(e){}this.pl=null;}}
};
