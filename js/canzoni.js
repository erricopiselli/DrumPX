// ═══ LE SUE CANZONI ═══ file audio, microfono, YouTube
const COLORI=['#ff5a36','#19c3b2','#4a7dff','#ff8fc4','#8f5bff','#ffc21a'];
const Controllo={                 // dopo l'analisi: "il battito è giusto?"
  async daFile(blob,nome,registrato){
    const pp=POP.find(p=>p.id===PER);if(pp)nome=pp.nome;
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
  async salva(){this.ferma();const d=this.d,R=this.R;d.nome=($('#titolo').value||'').trim().slice(0,40)||'La mia canzone';d.R=R;const ok=await Archivio.metti(d.id,d);S.mie.unshift({id:d.id,tipo:'mia',nome:d.nome,bpm:R.bpm,col:COLORI[S.mie.length%6],diff:difficolta(R.bpm,R)});S.pop=S.pop||{};if(PER)S.pop[PER]=d.id;PER=null;salva();vai('brano',{id:d.id,nota:ok?'':'La memoria del telefono è piena o bloccata: questa canzone resta solo finché l’app è aperta.'});}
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
  api(){return this.pr||(this.pr=new Promise((ok,no)=>{if(window.YT&&window.YT.Player)return ok(window.YT);const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{this.pr=null;no();};window.onYouTubeIframeAPIReady=()=>ok(window.YT);document.head.appendChild(s);setTimeout(()=>no(),12000);}));},
  async crea(vid,box){
    const A=await this.api();this.chiudi();$(box).innerHTML='<div id="ytbox"></div>';
    return new Promise((ok,no)=>{const p=new A.Player('ytbox',{videoId:vid,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0},events:{onReady:()=>{this.pl=p;this.vid=vid;ok(p);},onError:e=>no(e.data)}});});
  },
  async apri(u){const v=this.id(u);if(!v){$('#ytErr').textContent='Questo non sembra un link di YouTube.';return;}
    $('#ytErr').textContent='Apro il video…';try{await this.crea(v,'#ytVideo');this.T=[];$('#ytErr').textContent='';$('#ytPasso').hidden=false;const d=this.pl.getVideoData&&this.pl.getVideoData();const pp=POP.find(p=>p.id===PER);$('#titolo').value=(pp?pp.nome:d&&d.title||'').slice(0,40);}
    catch(e){$('#ytErr').textContent=e===101||e===150?'Chi ha caricato questo video non permette di usarlo fuori da YouTube. Prova un altro video della stessa canzone.':'Il video non si apre. Controlla la connessione o prova un altro link.';}},
  play(){this.pl&&this.pl.playVideo();},
  batti(){                          // i colpi del dito diventano una retta: battito e punto di partenza
    if(!this.pl)return;const s=this.pl.getCurrentTime();if(this.T.length&&s-this.T[this.T.length-1]>4)this.T=[];if(this.T.length&&s-this.T[this.T.length-1]<.2)return;this.T.push(s);
    const n=this.T.length,b=document.querySelectorAll('.quattro b');b.forEach((e,i)=>e.classList.toggle('on',i===(n-1)%4));
    if(n>=8){const T=this.T,p0=(T[n-1]-T[0])/(n-1),K=T.map(t=>Math.round((t-T[0])/p0)),mk=K.reduce((a,c)=>a+c)/n,mt=T.reduce((a,c)=>a+c)/n;let u=0,d=0;for(let i=0;i<n;i++){u+=(K[i]-mk)*(T[i]-mt);d+=(K[i]-mk)**2;}const p=u/d;this.bpm=60/p;let q=p;const pp=POP.find(x=>x.id===PER);if(pp&&!pp.var&&Math.abs(this.bpm/pp.bpm-1)<.06){q=60/pp.bpm;this.bpm=pp.bpm;}let f=mt-mk*q;while(f-4*q>0)f-=4*q;this.fase=f;}
    $('#ytN').textContent=n<16?`${n} di 16`:`${Math.round(this.bpm)} battiti al minuto`;$('#ytSalva').disabled=n<16;},
  salva(){const dur=this.pl.getDuration()||180,m={id:'y'+this.vid+Date.now().toString(36).slice(-3),tipo:'yt',vid:this.vid,nome:($('#titolo').value||'').trim().slice(0,40)||'Video di YouTube',bpm:Math.round(this.bpm*100)/100,fase:this.fase,dur,col:COLORI[S.mie.length%6],diff:difficolta(this.bpm)};S.mie.unshift(m);S.pop=S.pop||{};if(PER)S.pop[PER]=m.id;PER=null;salva();vai('brano',{id:m.id});},
  cmd(){return {morbido:.03,attende:true,leggi:()=>this.pl&&this.pl.getPlayerState&&this.pl.getPlayerState()===1?this.pl.getCurrentTime():null,suona:()=>{this.pl&&this.pl.playVideo();},pausa:()=>{this.pl&&this.pl.pauseVideo&&this.pl.pauseVideo();},vai:t=>{this.pl&&this.pl.seekTo(t,true);},vel:v=>{this.pl&&this.pl.setPlaybackRate(v);}};},
  chiudi(){if(this.pl){try{this.pl.destroy();}catch(e){}this.pl=null;}}
};
