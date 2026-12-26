// ═══ BASI ORIGINALI ═══ musica scritta apposta per DrumPX: stessa velocità e stesso carattere del brano, ma note nostre
// giro: accordi in gradi della scala (0 = tonica) · mel: gradi*durata in quarti, una battuta tra le barre
const STILI={
 ballata:{modo:'M',giro:[0,2,3,4,0,5,3,4, 5,2,3,0,3,1,4,4],acc:'piano',mel:'4*1.5 3*.5 2*2|6*1.5 4*.5 2*2|5*1 4*1 3*1 2*1|1*3 r|4*.5 5*.5 7*1 6*1 4*1|5*2 r 4*1|3*1 5*1 4*.5 3*.5 2*1|1*2.5 r*1.5|9*1.5 7*.5 5*2|6*1 7*1 9*2|10*1 9*1 7*1 5*1|4*3 r|3*.5 5*.5 7*1 9*1.5 7*.5|8*1.5 6*.5 5*2|4*1 6*1 8*1 6*1|4*3 r'},
 rock:{modo:'m',giro:[0,0,6,3,0,0,5,6, 5,5,3,3,5,6,0,0],acc:'chitarra',mel:'0*.75 2*.75 0*.5 4*1 r|3*.5 2*.5 0*1 r*2|6*.75 4*.75 3*.5 1*1 r|3*1 2*1 0*2|0*.75 2*.75 0*.5 4*1 r|5*.5 4*.5 2*1 r*2|5*1 7*1 5*.5 4*.5 2*1|4*2 6*2|7*1.5 5*.5 7*2|9*1 7*1 5*2|3*1.5 5*.5 7*2|5*1 3*1 5*2|7*.5 7*.5 9*1 7*1 5*1|6*1 4*1 6*1 8*1|7*3 r|7*1 4*1 2*1 0*1'},
 dance:{modo:'m',giro:[0,0,5,5,3,3,6,4, 0,0,2,2,5,5,6,6],acc:'ottavi',mel:'4*.5 r*.5 4*.5 2*.5 r*.5 4*.5 7*1|6*.5 4*.5 2*1 r*2|5*.5 r*.5 5*.5 7*.5 r*.5 5*.5 9*1|7*.5 5*.5 4*1 r*2|3*.5 r*.5 5*.5 7*.5 r*.5 7*.5 5*1|3*.5 5*.5 7*1 r*2|6*.5 r*.5 6*.5 8*.5 r*.5 6*.5 4*1|6*1 8*1 11*2|11*.5 9*.5 7*1 9*1 7*1|4*1.5 7*.5 r*2|9*.5 7*.5 6*1 9*1 6*1|4*1 6*1 9*2|12*.5 9*.5 7*1 9*.5 7*.5 5*1|7*2 r*2|13*.5 11*.5 8*1 11*.5 8*.5 6*1|8*2 r*2'},
 funk:{modo:'m',giro:[0,0,0,0,3,3,0,0, 5,5,4,4,3,3,4,4],acc:'stacco',mel:'r*1.5 4*.5 6*.5 7*1.5|r*1 6*.5 4*.5 3*.5 4*1.5|r*1.5 7*.5 9*.5 7*1.5|r*1 6*.5 7*.5 4*2|r*1.5 5*.5 7*.5 9*1.5|r*1 7*.5 5*.5 3*.5 5*1.5|r*1.5 4*.5 6*.5 7*1.5|7*.5 6*.5 4*.5 3*.5 0*2|9*1.5 7*.5 5*2|r*1 7*.5 9*.5 12*2|8*1.5 6*.5 4*2|r*1 6*.5 8*.5 11*2|7*.5 9*.5 7*.5 5*.5 7*2|10*1 9*1 7*2|8*.5 6*.5 8*.5 11*.5 8*2|6*1 4*1 1*2'},
 marcia:{modo:'m',giro:[0,0,5,6,0,0,5,6, 3,3,0,0,5,5,6,6],acc:'botta',mel:'r*4|r*2 0*.5 2*.5 4*1|5*1.5 4*.5 5*1 7*1|6*2 4*2|r*4|r*2 4*.5 6*.5 7*1|9*1.5 7*.5 5*1 9*1|8*2 6*2|10*1.5 9*.5 7*2|7*1 5*1 3*2|7*1.5 6*.5 4*2|4*1 2*1 0*2|5*1 7*1 9*1 12*1|11*2 9*2|8*1 9*1 11*1 13*1|14*4'}
};
const SCALA={M:[0,2,4,5,7,9,11],m:[0,2,3,5,7,8,10]};
// t0 tonalità (semitoni da La), giro: di quante battute ruota la melodia, perché due brani dello stesso stile non suonino uguali
function base(stile,t0,ruota,bat){
  const s=STILI[stile],sc=SCALA[s.modo],ev=[],hz=(g,o)=>{const k=((g%7)+7)%7,ot=Math.floor(g/7)+o;return 220*Math.pow(2,(t0+sc[k]+12*ot)/12);},M=s.mel.split('|');
  for(let b=0;b<bat;b++){const i=b%16,c=s.giro[i],T=b*4,add=(t,d,v,f,k)=>ev.push({t:T+t,d,v,f,k:k||1});
    const bs=g=>{let f=hz(g,-1);while(f>150)f/=2;while(f<62)f*=2;return f;},ac3=[c,c+2,c+4].map(g=>{let f=hz(g,0);while(f>470)f/=2;while(f<230)f*=2;return f;}).sort((x,y)=>x-y);
    if(s.acc==='piano'){[0,1,2,1,0,1,2,1].forEach((k,j)=>add(j/2,1.1,'piano',ac3[k]*(k===0&&j===4?2:1),.8));add(0,4,'pad',ac3[0],.7);add(0,4,'pad',ac3[1],.7);add(0,2,'bass',bs(c));add(2,1.5,'bass',bs(c));add(3.5,.5,'bass',bs(c+4));}
    else if(s.acc==='chitarra'){add(0,1.9,'pow',hz(c,-1)<100?hz(c,0):hz(c,-1),1.6);add(2,.45,'pow',hz(c,-1)<100?hz(c,0):hz(c,-1),1.6);add(2.5,1.4,'pow',hz(c,-1)<100?hz(c,0):hz(c,-1),1.6);for(let j=0;j<8;j++)add(j/2,.45,'bass',bs(c));}
    else if(s.acc==='ottavi'){for(let j=0;j<4;j++){for(const f of ac3)add(j+.5,.3,'org',f,.9);add(j,.4,'bass',bs(c));add(j+.5,.35,'bass',bs(c)*2);}add(0,4,'pad',ac3[1],.7);}
    else if(s.acc==='stacco'){[0,.5,1.5,2,3,3.5].forEach((t,j)=>add(t,.35,'bass',bs([c,c,c+2,c,c+4,c+6][j])));for(const t of [1,2.5])for(const f of ac3)add(t,.18,'chit',f*2,.9);add(0,4,'pad',ac3[2],.5);}
    else{add(0,.5,'pow',hz(c,0),1.6);add(.5,.4,'pow',hz(c,0),1.6);add(2,.5,'pow',hz(c,0),1.6);add(2.5,.4,'pow',hz(c,0),1.6);add(0,.4,'bass',bs(c));add(.5,.4,'bass',bs(c));add(2,.4,'bass',bs(c));add(2.5,.4,'bass',bs(c));add(0,4,'pad',ac3[0],.8);}
    let t=0;const mi=i<8?(i+ruota)%8:8+(i-8+ruota)%8,dc=s.giro[i]-s.giro[mi];   // la melodia ruotata si sposta sull'accordo del momento
    M[mi].trim().split(/\s+/).forEach(x=>{const [g,d]=x.split('*'),q=d?+d:1;if(g!=='r'){let f=hz(+g+dc,1);while(f>1250)f/=2;while(f<300)f*=2;add(t,q*.95,b%32<16||i%4<2?'lead':'lead',f,.95);}t+=q;});
  }
  return ev.sort((a,b)=>a.t-b.t);
}
