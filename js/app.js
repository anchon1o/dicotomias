/* Dicotomías · interface, propostas e arranque */
/* ===== interface ===== */
const $=id=>document.getElementById(id);
const fmt=(n,dec)=>n.toLocaleString(LOCALE[st.lang],dec?{minimumFractionDigits:1,maximumFractionDigits:1}:undefined);
/* moitos móbiles non traen o galego nas datas: poñémolo nós */
const MESGL="xaneiro febreiro marzo abril maio xuño xullo agosto setembro outubro novembro decembro".split(" "),DIAGL="domingo luns martes mércores xoves venres sábado".split(" ");
const nomeDia=(dt,loc,curto)=>st.lang==="gl"?(curto?"DLMMXVS"[dt.getDay()]:DIAGL[dt.getDay()]):dt.toLocaleDateString(loc,{weekday:curto?"narrow":"long"});
function dayLabel(d){
  if(d.ago===0)return T("today");if(d.ago===1)return T("yesterday");
  const dt=new Date();dt.setDate(dt.getDate()-d.ago);
  if(st.lang==="gl")return`${DIAGL[dt.getDay()]}, ${dt.getDate()} de ${MESGL[dt.getMonth()]}`;
  try{return dt.toLocaleDateString(LOCALE[st.lang],{weekday:"long",day:"numeric",month:"long"});}catch(e){return dt.toDateString();}
}
const pickHTML=(d,s,act)=>`<button class="pick ${s}" data-act="${act}" data-s="${s}">${d.type==="worse"&&act==="vote"?`<span class="tw">👎 ${T("worseTag")}</span>`:""}<img src="${iconURL(d[s])}" alt=""><span>${X(d)[s]}</span></button>`;
function liveCount(d){if(ONLINE)return LIVE;const s=series(d,nowBuckets());return sum(s.vA)+sum(s.vB);}
function countdown(){const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);let s=Math.max(0,Math.floor((m-n)/1000));const h=Math.floor(s/3600);s%=3600;const mi=Math.floor(s/60);s%=60;return[h,mi,s].map(v=>String(v).padStart(2,"0")).join(":");}
function chartSVG(d){
  const{vA,vB}=series(d,null);let cA=0,cB=0;const pts=[[0,50]];
  for(let i=0;i<12;i++){cA+=vA[i];cB+=vB[i];pts.push([(i+1)/12*300,100-cA/Math.max(1,cA+cB)*100]);}
  pts[0][1]=pts[1][1];
  const line=pts.map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ");
  const lab=["00:00","12:00","24:00"].map((t,i)=>`<text x="${[4,150,296][i]}" y="96" font-size="9" font-family="Rubik,sans-serif" font-weight="600" fill="#1b1730" text-anchor="${["start","middle","end"][i]}">${t}</text>`).join("");
  return`<svg class="chart" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="${T("dayChart")}"><rect width="300" height="100" fill="${TEAM.b}"/><polygon points="0,100 ${line} 300,100" fill="${TEAM.a}"/><line x1="0" y1="50" x2="300" y2="50" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 4"/><polyline points="${line}" fill="none" stroke="#1b1730" stroke-width="2.5" stroke-linejoin="round"/>${lab.replace(/#1b1730/g,"#fff")}</svg>`;
}
function renderHead(){
  const d=D[cur];
  document.documentElement.lang=st.lang;
  $("flagbtn").innerHTML=FLAGS[st.lang];
  $("flagmenu").innerHTML=LANGS.filter(l=>l!==st.lang).map(l=>`<button class="flagopt" data-l="${l}" aria-label="${l}">${FLAGS[l]}</button>`).join("");
  $("pts").textContent="★ "+points();$("pts").title=T("pts");
  $("archBtn").setAttribute("aria-label",T("archive"));
  $("kind").textContent=d.type==="worse"?"👎 "+T("worse"):d.type==="gana"?"🥊 "+T("gana"):d.type==="trono"?"👑 "+T("trono"):T("prefer");
  document.body.classList.toggle("worse",d.type==="worse");
  $("kind").className="kind"+(d.type==="worse"?" worse":"");
  $("date").textContent=dayLabel(d)+(d.sec&&d.sec!=="peor"?", "+SECCIONS[d.sec][L5.indexOf(st.lang)].toLowerCase():"");
  if(stage==="soon"){let ds;try{ds=new Date(PRE+"T12:00:00").toLocaleDateString(LOCALE[st.lang],{day:"numeric",month:"long"});}catch(e){ds=PRE;}$("kind").textContent=T("soonTag").replace("{d}",ds);$("date").textContent="";}
  $("topic").textContent=X(d).t;
}
function renderPanel(){
  const d=D[cur],v=st.votes[d.id],p=$("panel");
  if(stage==="soon")p.innerHTML=`<p class="ask">${T("soonTitle")}</p><p class="cd">${T("soonIn")} <b id="cd">${cdLaunch()}</b></p><p class="hint" style="margin:0">${T("soonNote")}</p>`;
  else if(stage==="vote")p.innerHTML=`<p class="ask">${T(d.type==="worse"?"askVoteW":"askVote")}</p><div class="pair">${pickHTML(d,"a","vote")}${pickHTML(d,"b","vote")}</div>${d.ago>0?`<p class="late"><button class="link" data-act="look">${T("look")}</button></p>`:""}`;
  else if(stage==="predict")p.innerHTML=`<p class="ask">${T(d.type==="worse"?"askPredictW":"askPredict")}</p><p class="hint">${T(d.ago>0?"hintLate":"hintPredict")}</p><div class="pair">${pickHTML(d,"a","predict")}${pickHTML(d,"b","predict")}</div>`;
  else if(stage==="wait")p.innerHTML=`<p class="ask">${T("waitTitle")}</p><div class="tags"><span class="tag ${v.v}">${T("yourVote")}: ${X(d)[v.v]}</span><span class="tag ${v.p}">${T("bet")}: ${X(d)[v.p]}</span></div><p class="count" id="liveN">${T("already").replace("{n}",fmt(liveCount(d)))}</p><p class="cd">${T("revealIn")} <b id="cd">${countdown()}</b></p>${lateBtn()}${ONLINE?"":`<button class="btn ghost" data-act="simulate">${T("simulate")}</button>`}`;
  else if(stage==="fight")p.innerHTML=`<p class="fighting">${T("fighting")}</p><button class="btn ghost" data-act="skip">${T("skip")}</button>`;
  else{
    const[a,b]=totals(d),tot=a+b,pa=tot?Math.round(a/tot*1000)/10:50,pb=Math.round((100-pa)*10)/10,w=winnerOf(d);
    let mine=`<p class="mine">${T("noPart")}</p>`;
    if(v){const ok=v.p===w;mine=`<p class="mine">${T("yourVote")}: <b>${X(d)[v.v]}</b><br>${T("bet")}: <b>${X(d)[v.p]}</b> · <span class="${ok?"ok":"bad"}">${v.late?(ok?T("rightLate"):T("wrong")):ok?T("right"):T("wrong")}</span></p>`;}
    if(!tot){p.innerHTML=`<p class="winner">${T("nobody")}</p>${d.pechado?`<p class="mine">${T("nobodyTxt")}</p>${lateBtn()}`:`<button class="btn" data-act="reopen">${T("first")}</button>`}`;return;}
    p.innerHTML=`<p class="winner">${w?`${d.type==="worse"?T("worstIs"):T("wins")}: ${X(d)[w]}`:T("tie")}</p>
      <div class="vbar"><div class="va" style="width:${pa}%">${pa>=14?fmt(pa,1)+" %":""}</div><div class="vb" style="width:${pb}%">${pb>=14?fmt(pb,1)+" %":""}</div></div>
      <div class="legend"><span>${X(d).a}: ${fmt(a)} ${T("votes")}</span><span>${X(d).b}: ${fmt(b)} ${T("votes")}</span></div>
      <p class="chartT">${T("dayChart")}</p>${chartSVG(d)}${mine}
      <div class="row"><button class="btn${lateNext()?" ghost":""}" data-act="replay">${T("replay")}</button>${lateBtn()}</div>`;
  }
}
/* días atrasados sen xogar: o máis recente. Devolve índice+1 (0 = non queda ningún) */
function lateNext(){let m=-1;D.forEach((d,i)=>{if(ONLINE&&i!==cur&&d.ago>0&&!d.pechado&&!st.votes[d.id]&&(m<0||d.ago<D[m].ago))m=i;});return m+1;}
function lateN(){return D.filter(d=>ONLINE&&d.ago>0&&!d.pechado&&!st.votes[d.id]).length;}
const lateBtn=()=>lateNext()?`<button class="btn" data-act="late">${T("late").replace("{n}",lateN())}</button>`:"";
function renderAll(){renderHead();renderPanel();}
function runFight(){
  const d=D[cur];resetFighters(d);stage="fight";renderAll();
  startFight(d,()=>{stage="result";renderAll();});
}
function openDay(i){
  cur=i;pending=null;resetFighters(D[i]);
  const d=D[i];
  if(isClosed(d)&&ONLINE&&!d.pechado&&!st.votes[d.id]){stage="vote";renderAll();}
  else if(isClosed(d))runFight();
  else{stage=st.votes[d.id]?"wait":"vote";renderAll();}
}
$("panel").addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act,d=D[cur];
  if(act==="vote"){pending=b.dataset.s;stage="predict";renderPanel();}
  else if(act==="predict"){
    const vote={v:pending,p:b.dataset.s,h:new Date().getHours()};if(d.ago>0)vote.late=1;
    if(ONLINE){
      p0Disable(true);
      sb.rpc("dil_votar",{p_dilema:d.id,p_device:DEV,p_lado:vote.v,p_aposta:vote.p}).then(r=>{
        if(r.error){alert(T("err"));p0Disable(false);return;}
        if(!vote.late&&r.data&&r.data.total!=null)LIVE=r.data.total;
        st.votes[d.id]=vote;save();
        if(vote.late){if(r.data&&r.data.a)SV[d.id]={a:r.data.a,b:r.data.b};runFight();return;}
        stage="wait";renderAll();
      },()=>{alert(T("err"));p0Disable(false);});
    }else{st.votes[d.id]=vote;save();stage="wait";renderAll();}
  }
  else if(act==="simulate"){st.closed[d.id]=true;save();runFight();}
  else if(act==="skip"){speed=5;}
  else if(act==="replay"||act==="look")runFight();
  else if(act==="reopen")openDay(cur);
  else if(act==="late"){const i=lateNext();if(i)openDay(i-1);}
});
function renderArchive(){
  $("archT").textContent=T("archive");$("sheetClose").textContent=T("close");
  $("proto").textContent=ONLINE?T("protoOn"):T("proto");$("reset").textContent=T("reset");$("galBtn").textContent=GAL[st.lang];
  $("ver").textContent=`Dicotomías v${VERSION} · ${VERSION_DATE} · ${ONLINE?"en liña":"demo"}`;
  /* calendario mensual con miniaturas dos dous loitadores; o perdedor sae apagado */
  const ymd=dt=>dt.getFullYear()+"-"+dt.getMonth()+"-"+dt.getDate();
  const byDay={};D.forEach((d,i)=>{const dt=new Date();dt.setDate(dt.getDate()-d.ago);byDay[ymd(dt)]=i;});
  if(!calM){const c0=new Date();c0.setDate(c0.getDate()-D[cur].ago);calM=new Date(c0.getFullYear(),c0.getMonth(),1);}
  const y=calM.getFullYear(),m=calM.getMonth(),first=new Date(y,m,1),lead=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),today=new Date(),loc=LOCALE[st.lang];
  let mName;if(st.lang==="gl")mName=`${MESGL[m]} de ${y}`;else try{mName=first.toLocaleDateString(loc,{month:"long",year:"numeric"});}catch(e){mName=(m+1)+"/"+y;}
  let wd="";for(let k=0;k<7;k++){let n;try{n=nomeDia(new Date(2024,0,1+k),loc,true);}catch(e){n="LMXJVSD"[k];}wd+=`<span class="wd">${n}</span>`;}
  let cells="";for(let k=0;k<lead;k++)cells+="<span></span>";
  for(let dd=1;dd<=days;dd++){
    const i=byDay[ymd(new Date(y,m,dd))],isT=y===today.getFullYear()&&m===today.getMonth()&&dd===today.getDate();
    if(i==null){cells+=`<span class="cd-day empty${isT?" today":""}"><span class="num">${dd}</span></span>`;continue;}
    const d=D[i],v=st.votes[d.id],w=isClosed(d)&&(v||d.pechado||!ONLINE)?winnerOf(d):null;
    const im=s=>`<img class="${w&&w!==s?"l":""}" src="${iconURL(d[s])}" alt="">`;
    cells+=`<button class="cd-day${i===cur?" on":""}${ONLINE&&!v&&!d.pechado&&d.ago>0?" falta":""}${isT?" today":""}${d.type==="worse"?" w":""}" data-i="${i}" aria-label="${dayLabel(d)}: ${X(d).t}. ${X(d).a} / ${X(d).b}"><span class="num">${dd}${v?" ✓":""}</span><span class="th">${im("a")}${im("b")}</span></button>`;
  }
  $("archList").innerHTML=`<div class="cal-h"><button class="btn ghost" data-nav="-1" aria-label="‹">‹</button><strong>${mName}</strong><button class="btn ghost" data-nav="1" aria-label="›">›</button></div><div class="cal">${wd}${cells}</div>${ONLINE&&D.some(d=>d.id.includes("."))?`<ul class="semana">${SEMANA.map((x,k)=>{let n;try{n=nomeDia(new Date(2024,0,1+k),loc);}catch(e){n="";}return`<li class="${(today.getDay()+6)%7===k?"hoxe":""}"><span>${n}</span><b>${SECCIONS[x][L5.indexOf(st.lang)]}</b></li>`;}).join("")}</ul>`:""}`;
}
let calM=null;
$("archBtn").onclick=()=>{calM=null;renderArchive();$("sheet").hidden=false;};
$("sheetClose").onclick=()=>{$("sheet").hidden=true;};
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")$("sheet").hidden=true;});
$("archList").addEventListener("click",e=>{const nv=e.target.closest("[data-nav]");if(nv){calM=new Date(calM.getFullYear(),calM.getMonth()+(+nv.dataset.nav),1);renderArchive();return;}const b=e.target.closest(".cd-day[data-i]");if(!b)return;$("sheet").hidden=true;openDay(+b.dataset.i);});
$("reset").onclick=()=>{st.votes={};st.closed={};save();$("sheet").hidden=true;openDay(D.findIndex(d=>d.ago===0));};
$("flagbtn").onclick=e=>{e.stopPropagation();const m=$("flagmenu");m.hidden=!m.hidden;$("flagbtn").setAttribute("aria-expanded",String(!m.hidden));};
$("flagmenu").addEventListener("click",e=>{const b=e.target.closest(".flagopt");if(!b)return;st.lang=b.dataset.l;save();$("flagmenu").hidden=true;renderAll();if(!$("prop").hidden)renderProp();if(!$("sheet").hidden)renderArchive();});
document.addEventListener("click",e=>{if(!e.target.closest(".lang"))$("flagmenu").hidden=true;});
setInterval(()=>{if(stage==="wait"){const cd=$("cd");if(cd)cd.textContent=countdown();const ln=$("liveN");if(ln)ln.textContent=T("already").replace("{n}",fmt(liveCount(D[cur])));}},1000);

/* propostas da xente: van a Supabase (dil_propostas) e revísanse antes de debuxalas */
const PROP={
 gl:{t:"Propón unha dicotomía",intro:"Cal é a túa loita soñada? Revisámola e, se nos presta, debuxamos os dous bandos e sae un día.",prefer:"Que prefires?",worse:"👎 Que é peor?",tema:"Tema (opcional)",a:"Opción A",b:"Opción B",alias:"O teu alcume (opcional)",send:"Enviar proposta",sending:"Enviando…",ok:"Grazas! Xa a temos. Podes mandar outra.",need:"Escribe as dúas opcións.",same:"As dúas opcións son iguais.",limit:"Xa enviaches moitas hoxe. Volve mañá!",err:"Non se puido enviar. Proba de novo.",demo:"Na versión de proba non se envía: só funciona na web en liña."},
 es:{t:"Propón una dicotomía",intro:"¿Cuál es tu pelea soñada? La revisamos y, si nos gusta, dibujamos los dos bandos y sale un día.",prefer:"¿Qué prefieres?",worse:"👎 ¿Qué es peor?",tema:"Tema (opcional)",a:"Opción A",b:"Opción B",alias:"Tu apodo (opcional)",send:"Enviar propuesta",sending:"Enviando…",ok:"¡Gracias! Ya la tenemos. Puedes mandar otra.",need:"Escribe las dos opciones.",same:"Las dos opciones son iguales.",limit:"Ya has enviado muchas hoy. ¡Vuelve mañana!",err:"No se pudo enviar. Inténtalo de nuevo.",demo:"En la versión de prueba no se envía: solo funciona en la web en línea."},
 ca:{t:"Proposa una dicotomia",intro:"Quina és la teva baralla somiada? La revisem i, si ens agrada, dibuixem els dos bàndols i surt un dia.",prefer:"Què prefereixes?",worse:"👎 Què és pitjor?",tema:"Tema (opcional)",a:"Opció A",b:"Opció B",alias:"El teu sobrenom (opcional)",send:"Enviar proposta",sending:"Enviant…",ok:"Gràcies! Ja la tenim. En pots enviar una altra.",need:"Escriu les dues opcions.",same:"Les dues opcions són iguals.",limit:"Avui ja n’has enviat moltes. Torna demà!",err:"No s’ha pogut enviar. Torna-ho a provar.",demo:"A la versió de prova no s’envia: només funciona a la web en línia."},
 eu:{t:"Proposatu dikotomia bat",intro:"Zein da zure ametsetako borroka? Berrikusiko dugu eta, gustatzen bazaigu, bi taldeak marraztuko ditugu eta egun batean aterako da.",prefer:"Zer nahiago duzu?",worse:"👎 Zer da okerragoa?",tema:"Gaia (aukerakoa)",a:"A aukera",b:"B aukera",alias:"Zure ezizena (aukerakoa)",send:"Bidali proposamena",sending:"Bidaltzen…",ok:"Eskerrik asko! Jaso dugu. Beste bat bidal dezakezu.",need:"Idatzi bi aukerak.",same:"Bi aukerak berdinak dira.",limit:"Gaur asko bidali dituzu. Itzuli bihar!",err:"Ezin izan da bidali. Saiatu berriro.",demo:"Proba-bertsioan ez da bidaltzen: lineako webean bakarrik dabil."},
 en:{t:"Suggest a dichotomy",intro:"What’s your dream fight? We’ll review it and, if we like it, draw both sides and it’ll get its day.",prefer:"Which do you prefer?",worse:"👎 Which is worse?",tema:"Topic (optional)",a:"Option A",b:"Option B",alias:"Your nickname (optional)",send:"Send suggestion",sending:"Sending…",ok:"Thanks! Got it. Feel free to send another.",need:"Fill in both options.",same:"Both options are the same.",limit:"You’ve sent plenty today. Come back tomorrow!",err:"It couldn’t be sent. Please try again.",demo:"The test version doesn’t send: it only works on the live site."}
};
const P=k=>PROP[st.lang][k];
function renderProp(){
  $("propT").textContent=P("t");$("propClose").textContent=T("close");$("propIntro").textContent=P("intro");
  $("pPrefer").textContent=P("prefer");$("pWorse").textContent=P("worse");$("pTemaL").textContent=P("tema");
  $("pAL").textContent=P("a");$("pBL").textContent=P("b");$("pAliasL").textContent=P("alias");$("pSend").textContent=P("send");
  $("propBtn").setAttribute("aria-label",P("t"));
}
function pmsg(t,ok){const m=$("pMsg");m.textContent=t;m.className="pmsg "+(ok?"ok":"bad");}
$("propBtn").onclick=()=>{renderProp();pmsg("",true);$("prop").hidden=false;setTimeout(()=>$("pA").focus(),50);};
$("propClose").onclick=()=>{$("prop").hidden=true;};
$("prop").addEventListener("click",e=>{if(e.target.id==="prop")$("prop").hidden=true;});
$("propForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const a=$("pA").value.trim(),b=$("pB").value.trim(),tema=$("pTema").value.trim(),alias=$("pAlias").value.trim();
  const tipo=document.querySelector('input[name="ptipo"]:checked').value;
  if(a.length<2||b.length<2)return pmsg(P("need"),false);
  if(a.toLowerCase()===b.toLowerCase())return pmsg(P("same"),false);
  if(!ONLINE)return pmsg(P("demo"),false);
  const btn=$("pSend");btn.disabled=true;btn.textContent=P("sending");
  try{
    const r=await sb.rpc("dil_propor",{p_device:DEV,p_tipo:tipo,p_a:a,p_b:b,p_tema:tema,p_alias:alias,p_lingua:st.lang});
    if(r.error)pmsg(/limite/.test(r.error.message||"")?P("limit"):P("err"),false);
    else{pmsg(P("ok"),true);$("pA").value="";$("pB").value="";$("pTema").value="";}
  }catch(x){pmsg(P("err"),false);}
  btn.disabled=false;btn.textContent=P("send");
});

/* galería de personaxes: cada un coas súas catro caras */
const GAL={gl:"Galería de personaxes",es:"Galería de personajes",ca:"Galeria de personatges",eu:"Pertsonaien galeria",en:"Character gallery"};
const GURL={};
function galURL(key,expr){const k=key+"|"+expr;if(GURL[k])return GURL[k];const cc=document.createElement("canvas");cc.width=cc.height=120;const g=cc.getContext("2d");g.translate(60,66);g.scale(1.45,1.45);drawBody(g,OBJ[key],expr,0,false,null,0);return GURL[k]=cc.toDataURL();}
function renderGallery(){
  $("galT").textContent=GAL[st.lang];$("galClose").textContent=T("close");
  const ex=["normal","hurt","ko","win"];
  /* só os que xa saíron, para non destripar os clásicos que quedan */
  $("galList").innerHTML=D.filter(d=>byIdBase[d.id]||!ONLINE).sort((x,y)=>y.ago-x.ago).map(d=>`<h3>${X(d).t}</h3>`+["a","b"].map(s=>`<p class="galname">${X(d)[s]}</p><div class="galrow">${ex.map(e=>`<img src="${galURL(d[s],e)}" alt="">`).join("")}</div>`).join("")).join("");
}
$("galBtn").onclick=()=>{$("sheet").hidden=true;renderGallery();$("gal").hidden=false;};
$("galClose").onclick=()=>{$("gal").hidden=true;};
$("gal").addEventListener("click",e=>{if(e.target.id==="gal")$("gal").hidden=true;});

try{document.fonts.load('16px "Bowlby One"');}catch(e){}
resize();boot();console.info("Dicotomías v"+VERSION+" ("+VERSION_DATE+")");
function p0Disable(on){document.querySelectorAll("#panel .pick").forEach(x=>x.disabled=on);}
/* antes da estrea: avance co primeiro combate e conta atrás */
function launchDate(){return new Date(PRE+"T00:00:00");}
function cdLaunch(){let s=Math.max(0,Math.floor((launchDate()-new Date())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;return(d?d+" d ":"")+[h,m,s].map(v=>String(v).padStart(2,"0")).join(":");}
function startSoon(){
  cur=Math.max(0,D.findIndex(d=>d.id==="tortilla"));resetFighters(D[cur]);stage="soon";
  $("archBtn").hidden=true;renderAll();requestAnimationFrame(frame);
  setInterval(()=>{if(launchDate()-new Date()<=0){location.reload();return;}const e=$("cd");if(e)e.textContent=cdLaunch();},1000);
}
let byIdBase={};
async function boot(){
  try{
    if(!window.supabase)throw"sen libraria";
    sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false}});
    const r=await Promise.race([sb.rpc("dil_cargar"),new Promise((_,j)=>setTimeout(()=>j("tempo"),6000))]);
    if(r.error||!r.data)throw r.error||"sen datos";
    const data=r.data,hoxe=new Date(data.hoxe+"T12:00:00"),list=[];byIdBase=Object.fromEntries(D.map(d=>[d.id,d]));
    for(const[d,row]of montarCalendario(data.dias,byIdBase)){d.ago=Math.round((hoxe-new Date(row.dia+"T12:00:00"))/864e5);if(row.a)SV[d.id]={a:row.a,b:row.b};list.push(d);}
    if(!list.length){if(!data.estrea)throw"calendario baleiro";PRE=data.estrea;ONLINE=true;}
    else{D.length=0;D.push(...list);LIVE=data.total||0;ONLINE=true;}
  }catch(e){console.info("Modo demo:",e);}
  if(PRE){startSoon();return;}
  cur=D.findIndex(d=>d.ago===0);if(cur<0)cur=D.reduce((bi,d,i)=>d.ago<D[bi].ago?i:bi,0);
  openDay(cur);requestAnimationFrame(frame);
  const bootDay=new Date().getDate();
  if(ONLINE)setInterval(()=>{
    if(new Date().getDate()!==bootDay){location.reload();return;}
    if(stage==="wait")sb.rpc("dil_total").then(r=>{if(!r.error&&r.data!=null){LIVE=r.data;const ln=$("liveN");if(ln)ln.textContent=T("already").replace("{n}",fmt(LIVE));}});
  },30000);
}
