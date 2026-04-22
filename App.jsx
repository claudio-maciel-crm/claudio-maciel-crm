import { useState, useEffect, useCallback } from "react";

/* ─── Fonts injected ───────────────────────────────────────────────────────── */
const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { height: 100%; }
    body { font-family: 'DM Sans', sans-serif; background: #0F1117; height: 100%; -webkit-font-smoothing: antialiased; }
    #root { height: 100%; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #2A3550; border-radius: 4px; }
    textarea, input, select, button { font-family: inherit; }
    textarea:focus, input:focus, select:focus { outline: none; }
    @keyframes fadeUp   { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse    { 0%,100% { opacity:1; } 50% { opacity:.4; } }
    @keyframes slideIn  { from { opacity:0; transform:translateX(-6px); } to { opacity:1; transform:translateX(0); } }
    .fade-up  { animation: fadeUp  .22s ease both; }
    .slide-in { animation: slideIn .18s ease both; }
  `}</style>
);

/* ─── Palette ──────────────────────────────────────────────────────────────── */
const C = {
  bg:"#0F1117", surface:"#171C27", surface2:"#1E2535", surface3:"#252D40",
  border:"#2A3550", border2:"#344060",
  navy:"#1F2D5A", gold:"#C9A84C", goldDim:"#C9A84C44",
  text:"#E8EAF0", textMid:"#8B92A8", textDim:"#4E5670",
  blue:"#3B82F6", blueDim:"#1D3461",
  red:"#EF4444",  redDim:"#3D1515",
  orange:"#F97316", orangeDim:"#3D2010",
  green:"#10B981", greenDim:"#0D3028",
  purple:"#8B5CF6", purpleDim:"#2D1B5E",
  yellow:"#F59E0B", yellowDim:"#3D2A00",
};

/* ─── Data ─────────────────────────────────────────────────────────────────── */
const SCHEDULE = {
  0:[
    {id:"s0_1",emoji:"🟡",label:"Planejamento semanal",     time:"08:30–09:00",special:"call"},
    {id:"s0_2",emoji:"🟡",label:"Apresentação dashboard",   time:"09:00–10:00"},
    {id:"s0_3",emoji:"🔵",label:"Pipeline / organização",   time:"10:00–11:00"},
    {id:"s0_4",emoji:"🟠",label:"Follow-up leads",          time:"11:00–12:00"},
  ],
  1:[
    {id:"s1_1",emoji:"🟡",label:"Prioridades do dia",       time:"08:30–09:00"},
    {id:"s1_2",emoji:"🟠",label:"Follow-up leads",          time:"09:00–10:00"},
    {id:"s1_3",emoji:"🔵",label:"Pipeline / organização",   time:"10:00–11:00"},
    {id:"s1_4",emoji:"🔵",label:"Pipeline / organização",   time:"11:00–12:00"},
    {id:"s1_5",emoji:"🟣",label:"Concorrência / Ideias",    time:"13:30–15:00"},
    {id:"s1_6",emoji:"🔴",label:"Cortes YT / Reels",        time:"15:00–16:00"},
    {id:"s1_7",emoji:"🔵",label:"Postar IG/TikTok/Shorts",  time:"16:00–17:00"},
    {id:"s1_8",emoji:"🟢",label:"Resumo diário",            time:"17:00–17:30",summary:true},
  ],
  2:[
    {id:"s2_1",emoji:"🟡",label:"Prioridades do dia",       time:"08:30–09:00"},
    {id:"s2_2",emoji:"🟠",label:"Follow-up leads",          time:"09:00–10:00"},
    {id:"s2_3",emoji:"🔵",label:"SEO Site",                 time:"10:00–11:00"},
    {id:"s2_4",emoji:"🟣",label:"Concorrência / Ideias",    time:"13:30–15:00"},
    {id:"s2_5",emoji:"🔴",label:"Cortes YT / Reels",        time:"15:00–16:00"},
    {id:"s2_6",emoji:"🔵",label:"Postar IG/TikTok/Shorts",  time:"16:00–17:00"},
    {id:"s2_7",emoji:"🟢",label:"Resumo diário",            time:"17:00–17:30",summary:true},
  ],
  3:[
    {id:"s3_1",emoji:"🟡",label:"Prioridades do dia",       time:"08:30–09:00"},
    {id:"s3_2",emoji:"🟠",label:"Follow-up leads",          time:"09:00–10:00"},
    {id:"s3_3",emoji:"🔵",label:"Pipeline / organização",   time:"10:00–11:00"},
    {id:"s3_4",emoji:"🔵",label:"Pipeline / organização",   time:"11:00–12:00"},
    {id:"s3_5",emoji:"🟣",label:"Concorrência / Ideias",    time:"13:30–15:00"},
    {id:"s3_6",emoji:"🔴",label:"Cortes YT / Reels",        time:"15:00–16:00"},
    {id:"s3_7",emoji:"🔵",label:"Postar IG/TikTok/Shorts",  time:"16:00–17:00"},
    {id:"s3_8",emoji:"🟢",label:"Resumo diário",            time:"17:00–17:30",summary:true},
  ],
  4:[
    {id:"s4_1",emoji:"🟡",label:"Prioridades do dia",       time:"08:30–09:00"},
    {id:"s4_2",emoji:"🟠",label:"Follow-up leads",          time:"09:00–10:00"},
    {id:"s4_3",emoji:"🔵",label:"Pipeline / organização",   time:"10:00–11:00"},
    {id:"s4_4",emoji:"🟣",label:"Concorrência / Ideias",    time:"13:30–15:00"},
    {id:"s4_5",emoji:"🔴",label:"Cortes YT / Reels",        time:"15:00–16:00"},
    {id:"s4_6",emoji:"🔵",label:"Postar IG/TikTok/Shorts",  time:"16:00–17:00"},
    {id:"s4_7",emoji:"🟢",label:"Resumo semanal",           time:"17:00–17:30",summary:true,weekly:true},
  ],
};

const TASK_ACCENT = {"🟡":"#F59E0B","🔵":"#3B82F6","🟠":"#F97316","🟣":"#8B5CF6","🔴":"#EF4444","🟢":"#10B981"};
const DAYS  = ["Segunda","Terça","Quarta","Quinta","Sexta"];
const DABBR = ["Seg","Ter","Qua","Qui","Sex"];

const PIPELINE_STAGES = [
  "Novo Lead","Qualificação banco","Atendimento/dúvidas","Visita",
  "Visita agendada","Aguardando decisão","Aguardando retorno",
  "Finalizando docs","Fechado","Perdido"
];
const STAGE_COLOR = {
  "Novo Lead":C.blue,"Qualificação banco":"#8B5CF6","Atendimento/dúvidas":"#F59E0B",
  "Visita":"#F97316","Visita agendada":"#F97316","Aguardando decisão":"#C9A84C",
  "Aguardando retorno":"#C9A84C","Finalizando docs":"#10B981",
  "Fechado":"#059669","Perdido":"#6B7280","Visitaram opções":"#F97316",
};

const SAMPLE_LEADS = [
  {id:1, name:"Ubirajara (Bira)",    phone:"351 935 889 048",  budget:750000,  canal:"Instagram",stage:"Qualificação banco",  nextContact:"25/04/2026",owner:"Claudio",days:0, note:"Enviou opções. Foco Lake Nona.",              interest:"Casa 3-4q+office, quintal. Lake Nona"},
  {id:2, name:"Ana Luiza - Emerson", phone:"+55 85 8103-8095", budget:1000000, canal:"Instagram",stage:"Finalizando docs",     nextContact:"28/04/2026",owner:"Claudio",days:0, note:"Aguardando passaportes renovados.",            interest:"Casa 1MM — à vista"},
  {id:3, name:"Fabio Canal",         phone:"+55 51 8040-0752", budget:500000,  canal:"Instagram",stage:"Visita agendada",      nextContact:"05/05/2026",owner:"Kaline", days:0, note:"Visita 05/05.",                               interest:"Northlake — casa modelo"},
  {id:4, name:"Marcilio A. Clermon", phone:"55 11 95804-0334", budget:450000,  canal:"WhatsApp", stage:"Visita agendada",      nextContact:"05/05/2026",owner:"Claudio",days:0, note:"Visita Cagan Crossing 05/05.",                interest:"Cagan Crossing"},
  {id:5, name:"Renato Guimaraes",    phone:"55 11 98182-9240", budget:400000,  canal:"Instagram",stage:"Qualificação banco",   nextContact:"27/04/2026",owner:"Kaline", days:0, note:"",                                           interest:"Olympus e arredores"},
  {id:6, name:"Joana Russi Reis",    phone:"55 47 9929-9699",  budget:450000,  canal:"Instagram",stage:"Qualificação banco",   nextContact:"29/04/2026",owner:"Kaline", days:0, note:"Tem qualificação bancária. Chega 29/04.",    interest:"Visitas definidas — chega 29/04"},
  {id:7, name:"Fernando Nicola",     phone:"1 (305) 713-5850", budget:800000,  canal:"Instagram",stage:"Aguardando decisão",   nextContact:"28/04/2026",owner:"Kaline", days:0, note:"Gostou de 2 opções enviadas.",               interest:"Casa moderna 10ac+, 4q, ou terreno"},
  {id:8, name:"Pilar Barros",        phone:"597 870-7724",     budget:400000,  canal:"Instagram",stage:"Qualificação banco",   nextContact:"28/04/2026",owner:"Claudio",days:0, note:"",                                           interest:"Airbnb + moradia futura"},
  {id:9, name:"Luiz Moreira Reis",   phone:"1 (321) 287-6878", budget:450000,  canal:"Instagram",stage:"Aguardando retorno",   nextContact:"28/04/2026",owner:"Kaline", days:0, note:"3 tentativas sem resposta.",                 interest:"Financiamento — aguardando banco"},
  {id:10,name:"Reno",                phone:"55 27 99963-7142", budget:350000,  canal:"WhatsApp", stage:"Visitaram opções",     nextContact:"27/04/2026",owner:"Claudio",days:8, note:"Saíram juntos 15/04. Silêncio total.",        interest:"Visitou opções — sem follow"},
  {id:11,name:"Leandro",             phone:"55 61 8161-8510",  budget:600000,  canal:"Instagram",stage:"Atendimento/dúvidas",  nextContact:"28/04/2026",owner:"Claudio",days:13,note:"Fred Finance enviado. Sem resposta.",          interest:"Investimento Ocala — LLC/Offshore"},
];

/* ─── Storage (localStorage) ───────────────────────────────────────────────── */
const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const weekStr = () => {
  const d = new Date(), day = d.getDay();
  const mon = new Date(d); mon.setDate(d.getDate()-(day===0?6:day-1));
  return `${mon.getFullYear()}-${String(mon.getMonth()+1).padStart(2,"0")}-${String(mon.getDate()).padStart(2,"0")}`;
};
const weekLabel = () => {
  const d = new Date(), day = d.getDay();
  const mon = new Date(d); mon.setDate(d.getDate()-(day===0?6:day-1));
  const fri = new Date(mon); fri.setDate(mon.getDate()+4);
  return `${mon.getDate()}/${mon.getMonth()+1} – ${fri.getDate()}/${fri.getMonth()+1}`;
};

const lsGet = (k, fallback=null) => { try { const v=localStorage.getItem(k); return v?JSON.parse(v):fallback; } catch { return fallback; } };
const lsSet = (k, v)            => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* ─── Mini UI ──────────────────────────────────────────────────────────────── */
const Pill = ({label, color=C.gold, size=10}) => (
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:999,
    fontSize:size,fontWeight:600,padding:"2px 8px",whiteSpace:"nowrap",lineHeight:1.6}}>{label}</span>
);

const Stat = ({label,value,color=C.gold,sub}) => (
  <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 14px"}}>
    <div style={{fontSize:9,fontWeight:700,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:3}}>{label}</div>
    <div style={{fontSize:26,fontWeight:800,color,fontFamily:"'Montserrat',sans-serif",lineHeight:1}}>{value}</div>
    {sub&&<div style={{fontSize:10,color:C.textMid,marginTop:3}}>{sub}</div>}
  </div>
);

/* ─── Side Nav (desktop) / Bottom Nav (mobile) ─────────────────────────────── */
const NAV = [
  {id:"dashboard",icon:"◈",label:"Dashboard"},
  {id:"leads",    icon:"◎",label:"Leads"},
  {id:"kaline",   icon:"✦",label:"Kaline"},
  {id:"marketing",icon:"▲",label:"Marketing"},
];

function Nav({active, onChange, notifCount}) {
  const [mobile, setMobile] = useState(window.innerWidth < 640);
  useEffect(()=>{
    const fn=()=>setMobile(window.innerWidth<640);
    window.addEventListener("resize",fn); return ()=>window.removeEventListener("resize",fn);
  },[]);

  if (mobile) return (
    <nav style={{
      position:"fixed",bottom:0,left:0,right:0,zIndex:100,
      background:C.surface,borderTop:`1px solid ${C.border}`,
      display:"flex",alignItems:"center",
      paddingBottom:"env(safe-area-inset-bottom,8px)",
    }}>
      {NAV.map(item=>{
        const isActive = active===item.id;
        const hasNotif = item.id==="kaline"&&notifCount>0;
        return (
          <button key={item.id} onClick={()=>onChange(item.id)}
            style={{flex:1,padding:"10px 0 6px",border:"none",cursor:"pointer",
              background:"transparent",display:"flex",flexDirection:"column",
              alignItems:"center",gap:3,position:"relative",transition:"all 0.15s",
              color:isActive?C.gold:C.textDim}}>
            <span style={{fontSize:18}}>{item.icon}</span>
            <span style={{fontSize:9,fontWeight:700,letterSpacing:"0.04em"}}>{item.label}</span>
            {isActive&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",
              width:24,height:2,background:C.gold,borderRadius:"0 0 2px 2px"}}/>}
            {hasNotif&&<div style={{position:"absolute",top:8,right:"calc(50% - 14px)",
              width:7,height:7,background:C.red,borderRadius:"50%",border:`2px solid ${C.surface}`}}/>}
          </button>
        );
      })}
    </nav>
  );

  return (
    <aside style={{
      width:64,minHeight:"100vh",background:C.surface,
      borderRight:`1px solid ${C.border}`,
      display:"flex",flexDirection:"column",alignItems:"center",
      padding:"20px 0 16px",gap:4,flexShrink:0,
      position:"sticky",top:0,height:"100vh",
    }}>
      <div style={{width:36,height:36,background:C.gold,borderRadius:10,display:"flex",
        alignItems:"center",justifyContent:"center",fontFamily:"'Montserrat',sans-serif",
        fontWeight:800,fontSize:14,color:C.navy,marginBottom:16}}>
        CM
      </div>
      {NAV.map(item=>{
        const isActive=active===item.id;
        const hasNotif=item.id==="kaline"&&notifCount>0;
        return (
          <button key={item.id} onClick={()=>onChange(item.id)} title={item.label}
            style={{width:44,height:44,borderRadius:10,border:"none",cursor:"pointer",
              background:isActive?C.gold:"transparent",color:isActive?C.navy:C.textDim,
              fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",
              position:"relative",transition:"all 0.15s"}}>
            {item.icon}
            {hasNotif&&<span style={{position:"absolute",top:7,right:7,width:7,height:7,
              background:C.red,borderRadius:"50%",border:`2px solid ${C.surface}`}}/>}
          </button>
        );
      })}
      <div style={{flex:1}}/>
      <div style={{fontSize:8,color:C.textDim,textAlign:"center",padding:"0 4px",lineHeight:1.5}}>
        {new Date().toLocaleDateString("pt-BR",{day:"numeric",month:"short"})}
      </div>
    </aside>
  );
}

/* ─── DASHBOARD ─────────────────────────────────────────────────────────────── */
function DashboardView({leads, weekData, allChecks}) {
  const active  = leads.filter(l=>l.stage!=="Fechado"&&l.stage!=="Perdido").length;
  const closing = leads.filter(l=>l.stage==="Finalizando docs").length;
  const visits  = leads.filter(l=>l.stage==="Visita agendada"||l.stage==="Visita").length;
  const urgent  = leads.filter(l=>l.days>7).length;
  const closed  = leads.filter(l=>l.stage==="Fechado").length;
  const posts   = (weekData.contents||[]).filter(c=>c.status==="Publicado").length;

  const wd     = new Date().getDay();
  const wdIdx  = wd>=1&&wd<=5?wd-1:0;
  const tasks  = SCHEDULE[wdIdx]||[];
  const dayKey = `${todayStr()}_${wdIdx}`;
  const done   = tasks.filter(t=>(allChecks[dayKey]||{})[t.id]).length;
  const pct    = tasks.length?Math.round(done/tasks.length*100):0;

  const byStage = {};
  leads.filter(l=>l.stage!=="Fechado"&&l.stage!=="Perdido")
       .forEach(l=>{ byStage[l.stage]=(byStage[l.stage]||0)+1; });

  return (
    <div className="fade-up">
      <div style={{marginBottom:24}}>
        <div style={{fontSize:10,fontWeight:700,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:3}}>Centro de Controle</div>
        <h1 style={{fontFamily:"'Montserrat',sans-serif",fontSize:22,fontWeight:800,color:C.text,lineHeight:1.1}}>Claudio Maciel Realtor</h1>
        <div style={{fontSize:11,color:C.textMid,marginTop:4}}>
          {new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})} · Semana {weekLabel()}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:20}}>
        <Stat label="Leads Ativos"      value={active}  color={C.blue}   sub={`${closing} finalizando docs`}/>
        <Stat label="Visitas Agendadas" value={visits}  color={C.orange} sub="agendadas"/>
        <Stat label="Fechamentos"       value={closed}  color={C.green}  sub="acumulado"/>
        <Stat label="Posts Semana"      value={posts}   color={C.purple} sub={weekLabel()}/>
        <Stat label="Sem Contato +7d"   value={urgent}  color={urgent>0?C.red:C.green} sub={urgent>0?"ação necessária":"ok"}/>
        <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 14px"}}>
          <div style={{fontSize:9,fontWeight:700,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:3}}>Kaline Hoje</div>
          <div style={{fontSize:26,fontWeight:800,color:C.gold,fontFamily:"'Montserrat',sans-serif",lineHeight:1}}>{done}/{tasks.length}</div>
          <div style={{height:3,background:C.border,borderRadius:2,marginTop:8}}>
            <div style={{height:"100%",width:`${pct}%`,background:pct===100?C.green:C.gold,borderRadius:2,transition:"width .4s"}}/>
          </div>
        </div>
      </div>

      {/* Pipeline */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:16,marginBottom:12}}>
        <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:10,fontWeight:700,color:C.textMid,
          textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Pipeline</div>
        {Object.entries(byStage).sort((a,b)=>b[1]-a[1]).map(([stage,count])=>(
          <div key={stage} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
            <div style={{fontSize:10,color:C.textMid,width:130,flexShrink:0,lineHeight:1.3}}>{stage}</div>
            <div style={{flex:1,height:5,background:C.surface3,borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${Math.min(100,(count/active)*100)}%`,
                background:STAGE_COLOR[stage]||C.gold,borderRadius:3,transition:"width .6s"}}/>
            </div>
            <div style={{fontSize:11,fontWeight:700,color:STAGE_COLOR[stage]||C.gold,width:16,textAlign:"right"}}>{count}</div>
          </div>
        ))}
      </div>

      {urgent>0&&(
        <div style={{background:C.redDim,border:`1px solid ${C.red}44`,borderRadius:14,padding:14}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:10,fontWeight:700,color:C.red,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:10}}>🚨 Ação Necessária</div>
          {leads.filter(l=>l.days>7).map(l=>(
            <div key={l.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,
              background:"#00000030",borderRadius:8,padding:"8px 10px"}}>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{l.name}</div>
                <div style={{fontSize:10,color:C.textMid,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.stage}</div>
              </div>
              <Pill label={`${l.days}d`} color={l.days>14?C.red:C.orange} size={9}/>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── LEADS ─────────────────────────────────────────────────────────────────── */
function LeadsView({leads, onUpdate}) {
  const [filter,setFilter]   = useState("all");
  const [search,setSearch]   = useState("");
  const [expanded,setExpanded] = useState(null);

  const filtered = leads.filter(l=>{
    if(filter==="urgent") return l.days>7;
    if(filter==="hot")    return l.stage==="Finalizando docs"||l.stage==="Visita agendada";
    if(filter==="closed") return l.stage==="Fechado";
    return l.stage!=="Fechado"&&l.stage!=="Perdido";
  }).filter(l=>!search||l.name.toLowerCase().includes(search.toLowerCase())||
               l.interest?.toLowerCase().includes(search.toLowerCase()));

  const alertInfo = d => {
    if(d>14) return {label:"🚨",color:C.red};
    if(d>7)  return {label:"⚠️",color:C.orange};
    if(d>3)  return {label:"📌",color:C.yellow};
    return       {label:"✅",color:C.green};
  };

  return (
    <div className="fade-up">
      <div style={{marginBottom:18}}>
        <div style={{fontSize:10,fontWeight:700,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:3}}>Pipeline CRM</div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Hot Leads</h2>
      </div>

      <input placeholder="🔍  Buscar lead ou interesse..." value={search} onChange={e=>setSearch(e.target.value)}
        style={{width:"100%",padding:"9px 12px",borderRadius:10,border:`1px solid ${C.border}`,
          background:C.surface2,color:C.text,fontSize:12,marginBottom:10}}/>

      <div style={{display:"flex",gap:5,marginBottom:14,overflowX:"auto",paddingBottom:2}}>
        {[["all","Ativos"],["hot","Hot"],["urgent","Urgente"],["closed","Fechados"]].map(([f,l])=>(
          <button key={f} onClick={()=>setFilter(f)}
            style={{padding:"5px 12px",borderRadius:8,border:`1px solid ${filter===f?C.gold:C.border}`,
              background:filter===f?C.gold+"22":"transparent",color:filter===f?C.gold:C.textMid,
              fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
            {l}
          </button>
        ))}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:5}}>
        {filtered.map(lead=>{
          const alert = alertInfo(lead.days);
          const isOpen = expanded===lead.id;
          const initials = lead.name.split(" ").map(w=>w[0]).slice(0,2).join("");
          return (
            <div key={lead.id} className="slide-in"
              style={{background:C.surface,border:`1px solid ${lead.days>7?C.red+"44":C.border}`,
                borderRadius:12,overflow:"hidden"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"11px 12px",cursor:"pointer"}}
                onClick={()=>setExpanded(isOpen?null:lead.id)}>
                <div style={{width:34,height:34,borderRadius:9,flexShrink:0,
                  background:(STAGE_COLOR[lead.stage]||C.gold)+"22",
                  border:`1px solid ${(STAGE_COLOR[lead.stage]||C.gold)}44`,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:11,fontWeight:700,color:STAGE_COLOR[lead.stage]||C.gold}}>
                  {initials}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:3}}>{lead.name}</div>
                  <Pill label={lead.stage} color={STAGE_COLOR[lead.stage]||C.gold} size={9}/>
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3,flexShrink:0}}>
                  <span style={{fontSize:16}}>{alert.label}</span>
                  <div style={{fontSize:10,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>
                    ${(lead.budget/1000).toFixed(0)}k
                  </div>
                </div>
              </div>

              {isOpen&&(
                <div style={{borderTop:`1px solid ${C.border}`,padding:"12px",background:C.surface2}}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                    {[["Interesse",lead.interest],["Próx. Contato",lead.nextContact],
                      ["Canal",lead.canal],["Responsável",lead.owner]].map(([k,v])=>(
                      <div key={k}>
                        <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:2}}>{k}</div>
                        <div style={{fontSize:11,color:C.text,lineHeight:1.4}}>{v||"—"}</div>
                      </div>
                    ))}
                  </div>
                  {lead.note&&(
                    <div style={{background:C.surface3,borderRadius:8,padding:"7px 10px",fontSize:11,
                      color:C.textMid,fontStyle:"italic",marginBottom:10,lineHeight:1.5}}>{lead.note}</div>
                  )}
                  <select value={lead.stage} onChange={e=>onUpdate(lead.id,{stage:e.target.value})}
                    style={{width:"100%",padding:"8px 10px",borderRadius:9,border:`1px solid ${C.border}`,
                      background:C.surface,color:C.text,fontSize:11,cursor:"pointer"}}>
                    {PIPELINE_STAGES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length===0&&(
          <div style={{textAlign:"center",padding:"40px 0",color:C.textDim,fontSize:13}}>Nenhum lead encontrado.</div>
        )}
      </div>
    </div>
  );
}

/* ─── KALINE ─────────────────────────────────────────────────────────────────── */
function TaskItem({task, accent, checked, note, onToggle, onNote}) {
  const [open,setOpen] = useState(false);
  return (
    <div style={{marginBottom:5,borderRadius:10,
      border:`1px solid ${checked?C.border:accent+"44"}`,
      background:checked?C.surface:accent+"0D",
      opacity:checked?0.5:1,transition:"all .2s",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",padding:"10px 12px",gap:10,cursor:"pointer"}}
        onClick={()=>setOpen(o=>!o)}>
        <div onClick={e=>{e.stopPropagation();onToggle();}}
          style={{width:20,height:20,borderRadius:6,flexShrink:0,
            border:`2px solid ${checked?accent:accent+"80"}`,
            background:checked?accent:"transparent",
            display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all .15s"}}>
          {checked&&<svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5L10 1.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </div>
        <span style={{fontSize:12,fontWeight:500,color:checked?C.textDim:C.text,flex:1,
          textDecoration:checked?"line-through":"none",lineHeight:1.4}}>
          {task.label}
          {task.special==="call"&&
            <span style={{marginLeft:8,fontSize:9,background:C.gold,color:C.navy,borderRadius:4,padding:"1px 6px",fontWeight:700}}>CALL COM CLAUDIO</span>}
          {task.weekly&&
            <span style={{marginLeft:8,fontSize:9,background:C.greenDim,color:C.green,borderRadius:4,padding:"1px 6px",fontWeight:700,border:`1px solid ${C.green}44`}}>SEMANAL</span>}
        </span>
        <span style={{fontSize:9,color:C.textDim,fontVariantNumeric:"tabular-nums",flexShrink:0}}>{task.time}</span>
        <span style={{color:C.textDim,fontSize:10,marginLeft:2}}>{open?"▲":"▼"}</span>
      </div>
      {open&&(
        <div style={{padding:"0 12px 10px 42px",borderTop:`1px solid ${accent}22`}}>
          <textarea value={note||""} onChange={e=>onNote(e.target.value)}
            placeholder={task.summary?"📋 Resumo do dia: o que foi feito, pendências, recado para o Claudio...":"Anotação ou observação..."}
            style={{width:"100%",minHeight:task.summary?72:48,background:C.surface3,
              border:`1px solid ${C.border}`,borderRadius:8,padding:"7px 9px",
              fontSize:11,color:C.text,resize:"vertical",lineHeight:1.5}}/>
        </div>
      )}
    </div>
  );
}

function KalineView({allChecks, allNotes, dayNote, onToggle, onNote, onDayNote, weekData, onWeekUpdate}) {
  const wd     = new Date().getDay();
  const wdIdx  = wd>=1&&wd<=5?wd-1:0;
  const [activeDay, setActiveDay] = useState(wdIdx);
  const [subView,   setSubView]   = useState("tasks");

  const dayKey = `${todayStr()}_${activeDay}`;
  const checks = allChecks[dayKey]||{};
  const notes  = allNotes[dayKey] ||{};
  const dNote  = dayNote[dayKey]  ||"";

  const tasks  = SCHEDULE[activeDay]||[];
  const done   = tasks.filter(t=>checks[t.id]).length;
  const pct    = tasks.length?Math.round(done/tasks.length*100):0;

  const contents  = weekData.contents ||[];
  const inspLinks = weekData.inspLinks||[];

  const notifCount = Object.values(allNotes).reduce((acc,nm)=>
    acc+Object.values(nm||{}).filter(v=>v&&v.toLowerCase().includes("claudio")).length,0
  ) + Object.values(dayNote).filter(v=>v&&v.toLowerCase().includes("claudio")).length;

  const PLATS = ["Instagram Reel","Instagram Carrossel","Instagram Story","YouTube","TikTok","Shorts"];
  const PLAT_C = {"Instagram Reel":"#E1306C","Instagram Carrossel":"#833AB4","Instagram Story":"#F77737","YouTube":"#FF0000","TikTok":"#69C9D0","Shorts":"#FF0000"};

  const [np, setNp] = useState({platform:"",title:"",alcance:"",likes:"",leads:"",url:""});
  const [nl, setNl] = useState({url:"",desc:""});

  return (
    <div className="fade-up">
      <div style={{marginBottom:16}}>
        <div style={{fontSize:10,fontWeight:700,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:3}}>Assistente Comercial</div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Agenda da Kaline</h2>
      </div>

      {/* Day tabs */}
      <div style={{display:"flex",gap:3,marginBottom:12}}>
        {DABBR.map((d,i)=>{
          const dk2   = `${todayStr()}_${i}`;
          const t2    = SCHEDULE[i]||[];
          const done2 = t2.filter(t=>(allChecks[dk2]||{})[t.id]).length;
          const pct2  = t2.length?Math.round(done2/t2.length*100):0;
          const isActive = activeDay===i;
          return (
            <button key={i} onClick={()=>setActiveDay(i)}
              style={{flex:1,padding:"7px 3px 5px",borderRadius:9,cursor:"pointer",
                border:`1px solid ${isActive?C.gold:C.border}`,
                background:isActive?C.gold+"22":C.surface,
                color:isActive?C.gold:C.textDim,fontFamily:"'Montserrat',sans-serif",
                fontSize:10,fontWeight:700,transition:"all .15s",position:"relative"}}>
              {d}
              {i===wdIdx&&<div style={{position:"absolute",bottom:5,left:"50%",transform:"translateX(-50%)",
                width:3,height:3,borderRadius:"50%",background:isActive?C.gold:C.gold+"60"}}/>}
              <div style={{height:2,background:C.border,borderRadius:1,margin:"4px 5px 0",overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct2}%`,background:C.gold,borderRadius:1}}/>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-tabs */}
      <div style={{display:"flex",gap:0,marginBottom:14,background:C.surface2,borderRadius:9,padding:3}}>
        {[["tasks","Tarefas"],["content","Conteúdo"],["notif","Claudio"]].map(([k,l])=>(
          <button key={k} onClick={()=>setSubView(k)}
            style={{flex:1,padding:"6px",borderRadius:7,border:"none",cursor:"pointer",
              background:subView===k?C.surface3:"transparent",
              color:subView===k?C.text:C.textDim,fontSize:11,fontWeight:600,transition:"all .15s"}}>
            {l}
            {k==="notif"&&notifCount>0&&
              <span style={{marginLeft:4,background:C.red,color:"#fff",borderRadius:999,fontSize:9,padding:"0 4px",fontWeight:700}}>{notifCount}</span>}
          </button>
        ))}
      </div>

      {/* ── TASKS ── */}
      {subView==="tasks"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={{fontSize:11,color:C.textMid}}>{DAYS[activeDay]} · <span style={{color:C.gold,fontWeight:700}}>{done}/{tasks.length}</span></div>
          <div style={{fontSize:12,fontWeight:800,color:pct===100?C.green:C.gold,fontFamily:"'Montserrat',sans-serif"}}>{pct}%</div>
        </div>
        <div style={{height:3,background:C.border,borderRadius:2,marginBottom:14}}>
          <div style={{height:"100%",width:`${pct}%`,background:pct===100?C.green:C.gold,borderRadius:2,transition:"width .4s"}}/>
        </div>

        {tasks.map(task=>(
          <TaskItem key={task.id} task={task} accent={TASK_ACCENT[task.emoji]||C.blue}
            checked={!!checks[task.id]} note={notes[task.id]}
            onToggle={()=>onToggle(activeDay,task.id)}
            onNote={v=>onNote(activeDay,task.id,v)}/>
        ))}

        <div style={{marginTop:12,background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:12}}>
          <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:7}}>
            Nota do dia · recado ao Claudio
          </div>
          <textarea value={dNote} onChange={e=>onDayNote(activeDay,e.target.value)}
            placeholder='Observações, pendências... escreva "claudio" para notificar'
            style={{width:"100%",minHeight:68,background:C.surface3,border:`1px solid ${C.border}`,
              borderRadius:8,padding:"7px 9px",fontSize:11,color:C.text,resize:"vertical",lineHeight:1.5}}/>
          {dNote.toLowerCase().includes("claudio")&&
            <div style={{marginTop:4,fontSize:10,color:C.orange,fontWeight:600}}>🔔 Claudio será notificado.</div>}
        </div>
      </>}

      {/* ── CONTENT ── */}
      {subView==="content"&&<>
        {contents.length>0&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
            {[["Posts",contents.filter(c=>c.status==="Publicado").length,C.gold],
              ["Alcance",contents.reduce((a,c)=>a+Number(c.alcance||0),0).toLocaleString(),C.blue],
              ["Leads",contents.reduce((a,c)=>a+Number(c.leads||0),0),C.green],
              ["Plataformas",[...new Set(contents.map(c=>c.platform?.split(" ")[0]))].filter(Boolean).length,C.purple],
            ].map(([l,v,color])=>(
              <div key={l} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 12px"}}>
                <div style={{fontSize:8,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div>
                <div style={{fontSize:22,fontWeight:800,color,fontFamily:"'Montserrat',sans-serif"}}>{v}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:12,marginBottom:10}}>
          <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>
            + Registrar post publicado
          </div>
          <select value={np.platform} onChange={e=>setNp(p=>({...p,platform:e.target.value}))}
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:np.platform?C.text:C.textDim,fontSize:11,marginBottom:6}}>
            <option value="">Plataforma *</option>
            {PLATS.map(p=><option key={p}>{p}</option>)}
          </select>
          <input value={np.title} onChange={e=>setNp(p=>({...p,title:e.target.value}))}
            placeholder="Título / tema *"
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,marginBottom:6}}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:5,marginBottom:6}}>
            {[["alcance","Alcance"],["likes","Curtidas"],["leads","Leads"]].map(([k,ph])=>(
              <input key={k} type="number" value={np[k]} onChange={e=>setNp(p=>({...p,[k]:e.target.value}))}
                placeholder={ph}
                style={{padding:"7px 8px",borderRadius:8,border:`1px solid ${C.border}`,
                  background:C.surface,color:C.text,fontSize:11}}/>
            ))}
          </div>
          <input value={np.url} onChange={e=>setNp(p=>({...p,url:e.target.value}))}
            placeholder="Link do post"
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,marginBottom:8}}/>
          <button disabled={!np.platform||!np.title}
            onClick={()=>{
              onWeekUpdate({contents:[...contents,{...np,date:todayStr(),ts:Date.now(),status:"Publicado"}]});
              setNp({platform:"",title:"",alcance:"",likes:"",leads:"",url:""});
            }}
            style={{background:np.platform&&np.title?C.gold:"#333",color:np.platform&&np.title?C.navy:C.textDim,
              border:"none",borderRadius:8,padding:"8px 16px",fontSize:11,fontWeight:700,
              cursor:np.platform&&np.title?"pointer":"default"}}>
            Salvar
          </button>
        </div>

        {[...contents].reverse().map((post,i)=>(
          <div key={post.ts||i} style={{background:C.surface,borderLeft:`3px solid ${PLAT_C[post.platform]||C.gold}`,
            border:`1px solid ${C.border}`,borderRadius:10,padding:"9px 11px",marginBottom:5}}>
            <div style={{fontSize:11,fontWeight:600,color:C.text}}>{post.title}</div>
            <div style={{fontSize:9,color:C.textMid,marginTop:2,display:"flex",gap:10}}>
              <span>{post.platform}</span>
              {post.alcance&&<span>👁 {Number(post.alcance).toLocaleString()}</span>}
              {Number(post.leads)>0&&<span style={{color:C.green,fontWeight:700}}>🎯 {post.leads}</span>}
            </div>
          </div>
        ))}

        <div style={{height:1,background:C.border,margin:"14px 0"}}/>
        <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:8}}>
          💡 Sugestões & Inspirações
        </div>
        <div style={{display:"flex",gap:5,marginBottom:7}}>
          <input value={nl.desc} onChange={e=>setNl(l=>({...l,desc:e.target.value}))} placeholder="Descrição"
            style={{flex:"0 0 90px",padding:"7px 8px",borderRadius:8,border:`1px solid ${C.border}`,background:C.surface,color:C.text,fontSize:11}}/>
          <input value={nl.url}  onChange={e=>setNl(l=>({...l,url:e.target.value}))}  placeholder="https://..."
            onKeyDown={e=>{if(e.key==="Enter"&&nl.url){onWeekUpdate({inspLinks:[...inspLinks,{...nl,ts:Date.now()}]});setNl({url:"",desc:""});}}}
            style={{flex:1,padding:"7px 8px",borderRadius:8,border:`1px solid ${C.border}`,background:C.surface,color:C.text,fontSize:11}}/>
          <button onClick={()=>{if(nl.url){onWeekUpdate({inspLinks:[...inspLinks,{...nl,ts:Date.now()}]});setNl({url:"",desc:""});}}}
            style={{background:C.gold,color:C.navy,border:"none",borderRadius:8,padding:"7px 12px",fontSize:12,fontWeight:700,cursor:"pointer"}}>+</button>
        </div>
        {inspLinks.map((l,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 10px",
            background:C.surface2,borderRadius:8,marginBottom:4,border:`1px solid ${C.border}`}}>
            <div style={{flex:1,fontSize:11,color:C.textMid,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
              <span style={{fontWeight:600,color:C.text}}>{l.desc}</span> — <a href={l.url} target="_blank" rel="noreferrer" style={{color:C.blue}}>{l.url}</a>
            </div>
            <button onClick={()=>onWeekUpdate({inspLinks:inspLinks.filter((_,idx)=>idx!==i)})}
              style={{background:"none",border:"none",color:C.red,cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>
          </div>
        ))}
      </>}

      {/* ── NOTIF ── */}
      {subView==="notif"&&<>
        {notifCount===0?(
          <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,
            padding:36,textAlign:"center",color:C.textDim}}>
            <div style={{fontSize:28,marginBottom:8}}>✓</div>
            <div style={{fontSize:13}}>Nenhuma notificação.</div>
            <div style={{fontSize:11,marginTop:6,color:C.textDim}}>Kaline menciona "claudio" nas anotações para te sinalizar.</div>
          </div>
        ):(
          <>
            {Object.entries(allNotes).flatMap(([dkey,noteMap])=>
              Object.entries(noteMap||{}).filter(([,v])=>v&&v.toLowerCase().includes("claudio")).map(([tid,note])=>{
                const task=Object.values(SCHEDULE).flat().find(t=>t.id===tid);
                return (
                  <div key={dkey+tid} style={{background:C.yellowDim,border:`1px solid ${C.yellow}44`,
                    borderRadius:12,padding:12,marginBottom:8}}>
                    <div style={{fontSize:10,fontWeight:700,color:C.yellow,marginBottom:4,
                      textTransform:"uppercase",letterSpacing:"0.06em"}}>
                      {task?`${task.emoji} ${task.label} · ${task.time}`:tid}
                    </div>
                    <div style={{fontSize:12,color:C.text,lineHeight:1.6}}>{note}</div>
                  </div>
                );
              })
            )}
            {Object.entries(dayNote).filter(([,v])=>v&&v.toLowerCase().includes("claudio")).map(([dk,note])=>(
              <div key={dk} style={{background:C.yellowDim,border:`1px solid ${C.yellow}44`,
                borderRadius:12,padding:12,marginBottom:8}}>
                <div style={{fontSize:10,fontWeight:700,color:C.yellow,marginBottom:4,
                  textTransform:"uppercase",letterSpacing:"0.06em"}}>📋 Nota geral</div>
                <div style={{fontSize:12,color:C.text,lineHeight:1.6}}>{note}</div>
              </div>
            ))}
          </>
        )}
      </>}
    </div>
  );
}

/* ─── MARKETING ──────────────────────────────────────────────────────────────── */
function MarketingView({weekData, onWeekUpdate}) {
  const contents  = weekData.contents||[];
  const published = contents.filter(c=>c.status==="Publicado");

  const byPlat={};
  published.forEach(p=>{
    const k=p.platform?.split(" ")[0]||"Outro";
    if(!byPlat[k]) byPlat[k]={count:0,alcance:0,leads:0};
    byPlat[k].count++; byPlat[k].alcance+=Number(p.alcance||0); byPlat[k].leads+=Number(p.leads||0);
  });

  const totalAlcance = published.reduce((a,p)=>a+Number(p.alcance||0),0);
  const totalLeads   = published.reduce((a,p)=>a+Number(p.leads||0),0);
  const totalLikes   = published.reduce((a,p)=>a+Number(p.likes||0),0);
  const eng = totalAlcance>0?((totalLikes/totalAlcance)*100).toFixed(1):"—";
  const PLAT_C={"Instagram":"#E1306C","YouTube":"#FF0000","TikTok":"#69C9D0","Shorts":"#FF0000"};

  return (
    <div className="fade-up">
      <div style={{marginBottom:20}}>
        <div style={{fontSize:10,fontWeight:700,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:3}}>Semana {weekLabel()}</div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Marketing & Conteúdo</h2>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:18}}>
        <Stat label="Posts Publicados" value={published.length}  color={C.gold}/>
        <Stat label="Alcance Total"    value={totalAlcance>999?`${(totalAlcance/1000).toFixed(1)}k`:String(totalAlcance)} color={C.blue}/>
        <Stat label="Engajamento"      value={totalAlcance>0?`${eng}%`:"—"} color={C.purple}/>
        <Stat label="Leads Gerados"    value={totalLeads}        color={C.green}/>
      </div>

      {Object.keys(byPlat).length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:16,marginBottom:14}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:10,fontWeight:700,color:C.textMid,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Por Plataforma</div>
          {Object.entries(byPlat).map(([plat,stats])=>(
            <div key={plat} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <div style={{width:72,fontSize:11,fontWeight:600,color:PLAT_C[plat]||C.textMid}}>{plat}</div>
              <div style={{flex:1,height:5,background:C.surface3,borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.min(100,(stats.count/published.length)*100)}%`,
                  background:PLAT_C[plat]||C.gold,borderRadius:3}}/>
              </div>
              <div style={{fontSize:10,color:C.textMid,flexShrink:0,minWidth:90,textAlign:"right"}}>
                {stats.count}p · 👁{stats.alcance.toLocaleString()}
                {stats.leads>0&&<span style={{color:C.green}}> · 🎯{stats.leads}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:16,marginBottom:14}}>
        <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:10,fontWeight:700,color:C.textMid,
          textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>KPIs Comerciais — Claudio</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
          {[["Leads novos","leads_new"],["Follow-ups","followups"],["Calls","calls"],
            ["Visitas","visits"],["Fechamentos","closings"],["Ticket médio","avg_ticket"]].map(([label,key])=>(
            <div key={key} style={{background:C.surface2,borderRadius:10,border:`1px solid ${C.border}`,padding:"10px 12px"}}>
              <div style={{fontSize:9,color:C.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:3}}>{label}</div>
              <input type={key==="avg_ticket"?"text":"number"} min="0"
                value={(weekData.kpis||{})[key]||""}
                onChange={e=>onWeekUpdate({kpis:{...(weekData.kpis||{}),[key]:e.target.value}})}
                placeholder="0"
                style={{width:"100%",border:"none",background:"transparent",fontSize:22,fontWeight:800,
                  color:C.gold,fontFamily:"'Montserrat',sans-serif",padding:0}}/>
            </div>
          ))}
        </div>
      </div>

      {contents.length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:16}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:10,fontWeight:700,color:C.textMid,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:10}}>Posts da Semana</div>
          {[...contents].reverse().map((post,i)=>(
            <div key={post.ts||i} style={{display:"flex",alignItems:"center",gap:8,
              padding:"8px 0",borderBottom:i<contents.length-1?`1px solid ${C.border}`:"none"}}>
              <div style={{width:7,height:7,borderRadius:"50%",flexShrink:0,
                background:PLAT_C[post.platform?.split(" ")[0]]||C.gold}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:11,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{post.title}</div>
                <div style={{fontSize:9,color:C.textMid}}>{post.platform} · {post.date}</div>
              </div>
              <div style={{display:"flex",gap:6,fontSize:10,color:C.textMid,flexShrink:0}}>
                {post.alcance&&<span>👁{Number(post.alcance).toLocaleString()}</span>}
                {Number(post.leads)>0&&<span style={{color:C.green,fontWeight:700}}>🎯{post.leads}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [section,   setSection]   = useState("dashboard");
  const [leads,     setLeads]     = useState(()=>lsGet("cmcrm_leads", SAMPLE_LEADS));
  const [allChecks, setAllChecks] = useState(()=>lsGet("cmcrm_checks",{}));
  const [allNotes,  setAllNotes]  = useState(()=>lsGet("cmcrm_notes", {}));
  const [dayNote,   setDayNote]   = useState(()=>lsGet("cmcrm_daynote",{}));
  const [weekData,  setWeekData]  = useState(()=>lsGet(`cmcrm_week_${weekStr()}`,{contents:[],inspLinks:[],kpis:{}}));

  const wkKey = `cmcrm_week_${weekStr()}`;

  const updLeads   = v => { setLeads(v);     lsSet("cmcrm_leads",v); };
  const updChecks  = v => { setAllChecks(v); lsSet("cmcrm_checks",v); };
  const updNotes   = v => { setAllNotes(v);  lsSet("cmcrm_notes",v); };
  const updDN      = v => { setDayNote(v);   lsSet("cmcrm_daynote",v); };
  const updWeek    = patch => { const n={...weekData,...patch}; setWeekData(n); lsSet(wkKey,n); };

  const handleToggle = (dayIdx, taskId) => {
    const key = `${todayStr()}_${dayIdx}`;
    const next = {...allChecks,[key]:{...(allChecks[key]||{}),[taskId]:!(allChecks[key]||{})[taskId]}};
    updChecks(next);
  };
  const handleNote = (dayIdx, taskId, val) => {
    const key = `${todayStr()}_${dayIdx}`;
    updNotes({...allNotes,[key]:{...(allNotes[key]||{}),[taskId]:val}});
  };
  const handleDayNote = (dayIdx, val) => {
    const key = `${todayStr()}_${dayIdx}`;
    updDN({...dayNote,[key]:val});
  };
  const handleLeadUpdate = (id, patch) => updLeads(leads.map(l=>l.id===id?{...l,...patch}:l));

  const notifCount = Object.values(allNotes).reduce((acc,nm)=>
    acc+Object.values(nm||{}).filter(v=>v&&v.toLowerCase().includes("claudio")).length,0
  ) + Object.values(dayNote).filter(v=>v&&v.toLowerCase().includes("claudio")).length;

  const [mobile] = useState(()=>window.innerWidth<640);

  return (
    <>
      <FontStyle/>
      <div style={{display:"flex",minHeight:"100%",background:C.bg,color:C.text}}>
        {!mobile&&<Nav active={section} onChange={setSection} notifCount={notifCount}/>}
        <main style={{flex:1,padding:mobile?"20px 16px 90px":"24px 28px 48px",overflowY:"auto",maxWidth:mobile?"100%":680}}>
          {section==="dashboard"&&<DashboardView leads={leads} weekData={weekData} allChecks={allChecks}/>}
          {section==="leads"    &&<LeadsView leads={leads} onUpdate={handleLeadUpdate}/>}
          {section==="kaline"   &&<KalineView allChecks={allChecks} allNotes={allNotes} dayNote={dayNote}
            onToggle={handleToggle} onNote={handleNote} onDayNote={handleDayNote}
            weekData={weekData} onWeekUpdate={updWeek}/>}
          {section==="marketing"&&<MarketingView weekData={weekData} onWeekUpdate={updWeek}/>}
        </main>
        {mobile&&<Nav active={section} onChange={setSection} notifCount={notifCount}/>}
      </div>
    </>
  );
}
