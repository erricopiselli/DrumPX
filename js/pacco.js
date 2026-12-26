// ═══ TANTE CANZONI INSIEME ═══ uno zip (o più file scelti insieme) di MIDI e mp3: si apre sul telefono e resta lì
const Pacco={
  MID:/\.(midi?|kar)$/i,AUD:/\.(mp3|m4a|wav|aac|ogg|flac)$/i,
  async voci(f){                   // legge l'indice in fondo allo zip, senza caricare tutto in memoria
    const v=async(a,b)=>new DataView(await f.slice(a,b).arrayBuffer()),k=Math.max(0,f.size-66000),C=await v(k,f.size);let e=-1;
    for(let i=C.byteLength-22;i>=0;i--)if(C.getUint32(i,true)===0x06054b50){e=i;break;}
    if(e<0)throw {msg:'Questo zip non si apre: forse è rovinato o scaricato a metà.'};
    const dim=C.getUint32(e+12,true),da=C.getUint32(e+16,true);if(da===0xffffffff)throw {msg:'Questo zip è troppo grande. Dividilo in due.'};
    const D=await v(da,da+dim),V=[];let o=0;
    while(o+46<=D.byteLength&&D.getUint32(o,true)===0x02014b50){const u=(x)=>D.getUint16(o+x,true),n=u(28),b=new Uint8Array(D.buffer,o+46,n);let nome;try{nome=new TextDecoder('utf-8',{fatal:true}).decode(b);}catch(x){nome=new TextDecoder('windows-1252').decode(b);}
      V.push({nome,chiuso:u(8)&1,m:u(10),dim:D.getUint32(o+20,true),da:D.getUint32(o+42,true)});o+=46+n+u(30)+u(32);}
    return V.filter(x=>!/(^|\/)(__MACOSX|\.)/.test(x.nome)).map(x=>({nome:x.nome.split(/[\/\\]/).pop(),prendi:async()=>{
      if(x.chiuso)throw {msg:'Lo zip ha una password: rifallo senza.',tutto:true};
      const h=await v(x.da,x.da+30),i=x.da+30+h.getUint16(26,true)+h.getUint16(28,true),b=f.slice(i,i+x.dim);if(x.m===0)return b;
      if(x.m!==8)throw 0;if(!window.DecompressionStream)throw {msg:'Questo telefono non apre gli zip: aggiorna iOS, oppure apri lo zip nell’app File e scegli le canzoni tutte insieme.',tutto:true};
      return new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();}}));
  },
  titolo:n=>n.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim().slice(0,40)||'Senza titolo',
  piatto:t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,''),
  async carica(files){
    let V=[];const n0=Date.now().toString(36),pr=(p,t)=>{const e=$('#anBarra i'),s=$('#anStato');if(e)e.style.width=p*100+'%';if(s&&t)s.textContent=t;};
    vai('analisi',{nome:''});
    try{for(const f of files){if(/\.zip$/i.test(f.name)||/zip/.test(f.type))V.push(...await this.voci(f));else V.push({nome:f.name,prendi:async()=>f});}
      V=V.filter(x=>this.MID.test(x.nome)||this.AUD.test(x.nome)).sort((a,b)=>a.nome.localeCompare(b.nome,'it',{numeric:true}));
      if(!V.length)throw {msg:'Qui dentro non ci sono canzoni: cerco file .mid, .kar, .mp3, .m4a o .wav.'};
      const E={mid:0,aud:0,gia:0,no:[]},nuove=[];S.pop=S.pop||{};
      for(let i=0;i<V.length;i++){const x=V[i];if(DOVE.v!=='analisi')break;pr(i/V.length,`Canzone ${i+1} di ${V.length}`);
        if(S.mie.some(m=>m.f===x.nome)||nuove.some(m=>m.f===x.nome)){E.gia++;continue;}
        const id=(this.MID.test(x.nome)?'k':'g')+n0+i.toString(36),nome=this.titolo(x.nome),col=COLORI[(S.mie.length+i)%6];let m;
        try{const b=await x.prendi();
          if(this.MID.test(x.nome)){const R=Midi.leggi(await b.arrayBuffer());m={id,f:x.nome,tipo:'mid',nome,bpm:R.bpm,num:R.num,vere:!!R.vere,col,diff:difficolta(R.bpm,R)};if(!await Archivio.metti(id,{id,nome,R}))throw {pieno:true};E.mid++;}
          else{if(b.size>90e6||b.size<20000)throw 0;m={id,f:x.nome,tipo:'grezza',nome,col};if(!await Archivio.metti(id,{id,nome,audio:await b.arrayBuffer(),mime:b.type||'audio/mpeg'}))throw {pieno:true};E.aud++;}
        }catch(e){delete MEM[id];if(e&&e.tutto&&!nuove.length)throw e;if(e&&e.pieno){E.pieno=true;break;}E.no.push(nome);continue;}
        delete MEM[id];nuove.push(m);
        const t=this.piatto(x.nome),p=POP.find(p=>t.includes(this.piatto(p.nome)));if(p&&!attaccata(p))S.pop[p.id]=id;   // la canzone famosa trova la sua base da sola
        await new Promise(r=>setTimeout(r));}
      S.mie=[...nuove,...S.mie];salva();vai('canzoni',{pacco:E});
    }catch(e){if(DOVE.v==='analisi')vai('canzoni',{err:e&&e.msg||'Qualcosa è andato storto con questi file.'});}
  },
  esito(E){const n=E.mid+E.aud,f=[n?`${n===1?'Una canzone aggiunta':n+' canzoni aggiunte'}.`:'Nessuna canzone nuova.'];
    if(E.aud)f.push(E.aud===1?'Quella in mp3 va preparata la prima volta che la apri: ci vuole un minuto.':'Quelle in mp3 vanno preparate la prima volta che le apri: un minuto l’una.');
    if(E.gia)f.push(E.gia===1?'Una c’era già.':`${E.gia} c’erano già.`);if(E.pieno)f.push('La memoria del telefono è piena: mi sono fermato qui.');
    if(E.no.length)f.push(`Non si leggono: ${esc(E.no.slice(0,6).join(', '))}${E.no.length>6?` e altre ${E.no.length-6}`:''}.`);return f.join(' ');},
  // un mp3 arrivato con lo zip: battito e controllo alla prima apertura
  async prepara(id){const m=S.mie.find(x=>x.id===id),d=await Archivio.prendi(id);delete MEM[id];if(!d){vai('canzoni',{err:'Questa canzone non è più in memoria. Caricala di nuovo.'});return;}
    const p=POP.find(p=>(S.pop||{})[p.id]===id);PER=p?p.id:null;await Controllo.daFile(new Blob([d.audio],{type:d.mime}),m.nome);if(DOVE.v==='canzoni'&&DOVE.err){vai('brano',{id,nota:DOVE.err});return;}if(DOVE.v==='controllo'){Controllo.d.nome=m.nome;Controllo.grezza=id;const t=$('#titolo');if(t)t.value=m.nome;}}
};
