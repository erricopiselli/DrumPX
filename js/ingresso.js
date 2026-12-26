// ═══ INGRESSI ═══ come arrivano i colpi: dita, tasti, cavo MIDI, microfono
const MIDI={35:'K',36:'K',37:'S',38:'S',39:'S',40:'S',22:'H',26:'H',42:'H',44:'H',46:'H',51:'H',53:'H',59:'H',49:'C',52:'C',55:'C',57:'C',41:'T',43:'T',45:'T',47:'T',48:'T',50:'T',58:'T'};
const TASTI={' ':'K',s:'S',j:'S',f:'H',h:'H',k:'C',d:'T',g:'T'};
const Ingresso={
  suColpo:null,livello:null,midi:null,mic:null,
  manda(p,perf,forza){this.suColpo&&this.suColpo(p,perf||adesso(),forza==null?1:forza);},
  async collegaMidi(){
    if(!navigator.requestMIDIAccess)return {ok:false,perche:'no'};
    try{const m=this.midi||await navigator.requestMIDIAccess();this.midi=m;
      const lega=()=>{let n=[];for(const i of m.inputs.values()){n.push(i.name);i.onmidimessage=e=>{const [s,nota,v]=e.data;if((s&240)===144&&v>6&&MIDI[nota])this.manda(MIDI[nota],e.timeStamp||adesso(),v/127);};}this.nomi=n;return n;};
      m.onstatechange=()=>{lega();this.suCambio&&this.suCambio();};return {ok:true,nomi:lega()};
    }catch(e){return {ok:false,perche:'negato'};}
  },
  async apriMic(){                // riconosce i colpetti secchi delle bacchette sui pad
    if(this.mic)return {ok:true};
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return {ok:false,perche:'no'};
    try{
      try{if(navigator.audioSession)navigator.audioSession.type='play-and-record';}catch(e){}
      const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),a=ac();
      const cod=`registerProcessor('colpi',class extends AudioWorkletProcessor{constructor(){super();this.v=0;this.l=0;this.x=0;this.y=0;this.u=-1;this.s=.05;this.k=0;this.pk=0;this.port.onmessage=e=>this.s=e.data;}
        process(I){const c=I[0][0];if(!c)return true;for(let i=0;i<c.length;i++){this.y=.93*(this.y+c[i]-this.x);this.x=c[i];const a=Math.abs(this.y);this.v=a>this.v?a:this.v*.9975;this.l+=(this.v-this.l)*.0006;const t=currentTime+i/sampleRate;
          if(a>this.s&&this.v>this.l*2.6&&t-this.u>.085){this.u=t;this.l=this.v*.8;this.port.postMessage({t,v:a});}if(a>this.pk)this.pk=a;}
          if(++this.k%12===0){this.port.postMessage({pk:this.pk});this.pk=0;}return true;}});`;
      await a.audioWorklet.addModule(URL.createObjectURL(new Blob([cod],{type:'text/javascript'})));
      const s=a.createMediaStreamSource(st),w=new AudioWorkletNode(a,'colpi');s.connect(w);
      w.port.onmessage=e=>{if(e.data.pk!=null){this.livello&&this.livello(e.data.pk);return;}this.manda(null,adesso()-(AC.currentTime-e.data.t)*1000,Math.min(1,e.data.v*3));};
      this.mic={st,s,w};this.soglia();return {ok:true};
    }catch(e){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(x){}return {ok:false,perche:e&&e.name==='NotAllowedError'?'negato':'no'};}
  },
  soglia(){if(this.mic)this.mic.w.port.postMessage(.3*Math.pow(.012/.3,(typeof S!=='undefined'?S.opz.sens:.5)));},
  chiudiMic(){if(!this.mic)return;this.mic.st.getTracks().forEach(t=>t.stop());try{this.mic.s.disconnect();}catch(e){}this.mic=null;this.livello=null;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}}
};
document.addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const p=TASTI[e.key.toLowerCase()];if(p&&Ingresso.suColpo){e.preventDefault();Ingresso.manda(p,e.timeStamp,1);}});
