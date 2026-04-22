import { useState, useEffect, useCallback, useRef } from "react";

/* ─── Google Fonts ─────────────────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; background: #0F1117; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #2A3550; border-radius: 4px; }
    textarea:focus, input:focus { outline: none; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
    @keyframes slideIn { from { opacity:0; transform:translateX(-8px); } to { opacity:1; transform:translateX(0); } }
    .fade-in { animation: fadeIn .25s ease forwards; }
    .slide-in { animation: slideIn .2s ease forwards; }
  `}</style>
);

/* ─── Palette & tokens ─────────────────────────────────────────────────────── */
const C = {
  bg:        "#0F1117",
  surface:   "#171C27",
  surface2:  "#1E2535",
  surface3:  "#252D40",
  border:    "#2A3550",
  border2:   "#344060",
  navy:      "#1F2D5A",
  gold:      "#C9A84C",
  goldLight: "#F5EDD5",
  text:      "#E8EAF0",
  textMid:   "#8B92A8",
  textDim:   "#4E5670",
  blue:      "#3B82F6",
  blueLight: "#1D3461",
  red:       "#EF4444",
  redLight:  "#3D1515",
  orange:    "#F97316",
  orangeLight:"#3D2010",
  green:     "#10B981",
  greenLight:"#0D3028",
  purple:    "#8B5CF6",
  purpleLight:"#2D1B5E",
  yellow:    "#F59E0B",
  yellowLight:"#3D2A00",
};

/* ─── Data ─────────────────────────────────────────────────────────────────── */
const SCHEDULE = {
  0:[
    {id:"s0_1",emoji:"🟡",label:"Planejamento semanal",    time:"08:30–09:00",special:"call"},
    {id:"s0_2",emoji:"🟡",label:"Apresentação dashboard",  time:"09:00–10:00"},
    {id:"s0_3",emoji:"🔵",label:"Pipeline / organização",  time:"10:00–11:00"},
    {id:"s0_4",emoji:"🟠",label:"Follow-up leads",         time:"11:00–12:00"},
  ],
  1:[
    {id:"s1_1",emoji:"🟡",label:"Prioridades do dia",      time:"08:30–09:00"},
    {id:"s1_2",emoji:"🟠",label:"Follow-up leads",         time:"09:00–10:00"},
    {id:"s1_3",emoji:"🔵",label:"Pipeline / organização",  time:"10:00–11:00"},
    {id:"s1_4",emoji:"🔵",label:"Pipeline / organização",  time:"11:00–12:00"},
    {id:"s1_5",emoji:"🟣",label:"Concorrência / Ideias",   time:"13:30–15:00"},
    {id:"s1_6",emoji:"🔴",label:"Cortes YT / Reels",       time:"15:00–16:00"},
    {id:"s1_7",emoji:"🔵",label:"Postar IG/TikTok/Shorts", time:"16:00–17:00"},
    {id:"s1_8",emoji:"🟢",label:"Resumo diário",           time:"17:00–17:30",summary:true},
  ],
  2:[
    {id:"s2_1",emoji:"🟡",label:"Prioridades do dia",      time:"08:30–09:00"},
    {id:"s2_2",emoji:"🟠",label:"Follow-up leads",         time:"09:00–10:00"},
    {id:"s2_3",emoji:"🔵",label:"SEO Site",                time:"10:00–11:00"},
    {id:"s2_4",emoji:"🟣",label:"Concorrência / Ideias",   time:"13:30–15:00"},
    {id:"s2_5",emoji:"🔴",label:"Cortes YT / Reels",       time:"15:00–16:00"},
    {id:"s2_6",emoji:"🔵",label:"Postar IG/TikTok/Shorts", time:"16:00–17:00"},
    {id:"s2_7",emoji:"🟢",label:"Resumo diário",           time:"17:00–17:30",summary:true},
  ],
  3:[
    {id:"s3_1",emoji:"🟡",label:"Prioridades do dia",      time:"08:30–09:00"},
    {id:"s3_2",emoji:"🟠",label:"Follow-up leads",         time:"09:00–10:00"},
    {id:"s3_3",emoji:"🔵",label:"Pipeline / organização",  time:"10:00–11:00"},
    {id:"s3_4",emoji:"🔵",label:"Pipeline / organização",  time:"11:00–12:00"},
    {id:"s3_5",emoji:"🟣",label:"Concorrência / Ideias",   time:"13:30–15:00"},
    {id:"s3_6",emoji:"🔴",label:"Cortes YT / Reels",       time:"15:00–16:00"},
    {id:"s3_7",emoji:"🔵",label:"Postar IG/TikTok/Shorts", time:"16:00–17:00"},
    {id:"s3_8",emoji:"🟢",label:"Resumo diário",           time:"17:00–17:30",summary:true},
  ],
  4:[
    {id:"s4_1",emoji:"🟡",label:"Prioridades do dia",      time:"08:30–09:00"},
    {id:"s4_2",emoji:"🟠",label:"Follow-up leads",         time:"09:00–10:00"},
    {id:"s4_3",emoji:"🔵",label:"Pipeline / organização",  time:"10:00–11:00"},
    {id:"s4_4",emoji:"🟣",label:"Concorrência / Ideias",   time:"13:30–15:00"},
    {id:"s4_5",emoji:"🔴",label:"Cortes YT / Reels",       time:"15:00–16:00"},
    {id:"s4_6",emoji:"🔵",label:"Postar IG/TikTok/Shorts", time:"16:00–17:00"},
    {id:"s4_7",emoji:"🟢",label:"Resumo semanal",          time:"17:00–17:30",summary:true,weekly:true},
  ],
};

const TASK_ACCENT = {
  "🟡":"#F59E0B","🔵":"#3B82F6","🟠":"#F97316","🟣":"#8B5CF6","🔴":"#EF4444","🟢":"#10B981"
};

const DAYS   = ["Segunda","Terça","Quarta","Quinta","Sexta"];
const DABBR  = ["Seg","Ter","Qua","Qui","Sex"];

const PIPELINE_STAGES = [
  "Novo Lead","Qualificação banco","Atendimento/dúvidas","Visita",
  "Visita agendada","Aguardando decisão","Aguardando retorno","Finalizando docs","Fechado","Perdido"
];
const STAGE_COLOR = {
  "Novo Lead":"#3B82F6","Qualificação banco":"#8B5CF6","Atendimento/dúvidas":"#F59E0B",
  "Visita":"#F97316","Visita agendada":"#F97316","Aguardando decisão":"#C9A84C",
  "Aguardando retorno":"#C9A84C","Finalizando docs":"#10B981","Fechado":"#059669","Perdido":"#6B7280"
};

const SAMPLE_LEADS = [
  {id:1,name:"Ubirajara (Bira)",   phone:"351 935 889 048",  budget:750000, canal:"Instagram",stage:"Qualificação banco",  nextContact:"25/04/2026",owner:"Claudio",days:0,note:"Enviou opções. Foco Lake Nona.",interest:"Casa 3-4q+office, quintal. Lake Nona"},
  {id:2,name:"Ana Luiza - Emerson",phone:"+55 85 8103-8095", budget:1000000,canal:"Instagram",stage:"Finalizando docs",     nextContact:"28/04/2026",owner:"Claudio",days:0,note:"Aguardando passaportes renovados.",interest:"Casa 1MM — à vista"},
  {id:3,name:"Fabio Canal",        phone:"+55 51 8040-0752", budget:500000, canal:"Instagram",stage:"Visita agendada",       nextContact:"05/05/2026",owner:"Kaline", days:0,note:"Visita 05/05.",interest:"Northlake — casa modelo"},
  {id:4,name:"Marcilio A. Clermon",phone:"55 11 95804-0334", budget:450000, canal:"WhatsApp", stage:"Visita agendada",       nextContact:"05/05/2026",owner:"Claudio",days:0,note:"Visita Cagan Crossing 05/05.",interest:"Cagan Crossing"},
  {id:5,name:"Renato Guimaraes",   phone:"55 11 98182-9240", budget:400000, canal:"Instagram",stage:"Qualificação banco",    nextContact:"27/04/2026",owner:"Kaline", days:0,note:"",interest:"Olympus e arredores"},
  {id:6,name:"Joana Russi Reis",   phone:"55 47 9929-9699",  budget:450000, canal:"Instagram",stage:"Qualificação banco",    nextContact:"29/04/2026",owner:"Kaline", days:0,note:"Tem qualificação bancária. Chega 29/04.",interest:"Visitas definidas — chega 29/04"},
  {id:7,name:"Fernando Nicola",    phone:"1 (305) 713-5850", budget:800000, canal:"Instagram",stage:"Aguardando decisão",    nextContact:"28/04/2026",owner:"Kaline", days:0,note:"Gostou de 2 opções enviadas.",interest:"Casa moderna 10ac+, 4q, ou terreno"},
  {id:8,name:"Pilar Barros",       phone:"597 870-7724",     budget:400000, canal:"Instagram",stage:"Qualificação banco",    nextContact:"28/04/2026",owner:"Claudio",days:0,note:"",interest:"Airbnb + moradia futura"},
  {id:9,name:"Luiz Moreira Reis",  phone:"1 (321) 287-6878", budget:450000, canal:"Instagram",stage:"Aguardando retorno",   nextContact:"28/04/2026",owner:"Kaline", days:0,note:"3 tentativas sem resposta.",interest:"Financiamento — aguardando banco"},
  {id:10,name:"Reno",              phone:"55 27 99963-7142", budget:350000, canal:"WhatsApp", stage:"Visitaram opções",      nextContact:"27/04/2026",owner:"Claudio",days:8,note:"Saíram juntos 15/04. Silêncio total.",interest:"Visitou opções — sem follow desde 15/04"},
  {id:11,name:"Leandro",           phone:"55 61 8161-8510",  budget:600000, canal:"Instagram",stage:"Atendimento/dúvidas",  nextContact:"28/04/2026",owner:"Claudio",days:13,note:"Fred Finance enviado. Sem resposta.",interest:"Investimento Ocala — LLC/Offshore"},
];

/* ─── Storage helpers ──────────────────────────────────────────────────────── */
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

const stg = async (k,v) => { try { await window.storage.set(k,JSON.stringify(v)); } catch {} };
const ldg = async (k) => { try { const r=await window.storage.get(k); return r?JSON.parse(r.value):null; } catch { return null; } };

/* ─── Tiny UI primitives ────────────────────────────────────────────────────── */
const Pill = ({label,color="#3B82F6",size=10}) => (
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:999,
    fontSize:size,fontWeight:600,padding:"2px 8px",whiteSpace:"nowrap"}}>{label}</span>
);

const Divider = ({mt=16,mb=16}) => (
  <div style={{height:1,background:C.border,margin:`${mt}px 0 ${mb}px`}}/>
);

const Stat = ({label,value,color=C.gold,sub}) => (
  <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
    <div style={{fontSize:9,fontWeight:700,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>{label}</div>
    <div style={{fontSize:28,fontWeight:800,color,fontFamily:"'Montserrat',sans-serif",lineHeight:1}}>{value}</div>
    {sub&&<div style={{fontSize:10,color:C.textMid,marginTop:4}}>{sub}</div>}
  </div>
);

/* ─── Nav ──────────────────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  {id:"dashboard", icon:"◈", label:"Dashboard"},
  {id:"leads",     icon:"◎", label:"Leads"},
  {id:"kaline",    icon:"✦", label:"Kaline"},
  {id:"marketing", icon:"▲", label:"Marketing"},
];

function SideNav({active, onChange, notifCount}) {
  return (
    <div style={{
      width:64, minHeight:"100vh", background:C.surface,
      borderRight:`1px solid ${C.border}`,
      display:"flex", flexDirection:"column", alignItems:"center",
      padding:"20px 0", gap:4, flexShrink:0, position:"sticky", top:0, height:"100vh"
    }}>
      {/* Logo mark */}
      <div style={{width:36,height:36,background:C.gold,borderRadius:10,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontFamily:"'Montserrat',sans-serif",fontWeight:800,fontSize:14,color:C.navy,marginBottom:16}}>
        CM
      </div>

      {NAV_ITEMS.map(item => {
        const isActive = active === item.id;
        const hasNotif = item.id === "kaline" && notifCount > 0;
        return (
          <button key={item.id} onClick={()=>onChange(item.id)}
            title={item.label}
            style={{
              width:44, height:44, borderRadius:10, border:"none", cursor:"pointer",
              background: isActive ? C.gold : "transparent",
              color: isActive ? C.navy : C.textDim,
              fontSize:18, display:"flex", alignItems:"center", justifyContent:"center",
              position:"relative", transition:"all 0.15s",
            }}>
            {item.icon}
            {hasNotif && <span style={{position:"absolute",top:6,right:6,width:8,height:8,
              background:C.red,borderRadius:"50%",border:`2px solid ${C.surface}`}}/>}
          </button>
        );
      })}

      <div style={{flex:1}}/>
      <div style={{fontSize:8,color:C.textDim,textAlign:"center",padding:"0 4px",lineHeight:1.4}}>
        {new Date().toLocaleDateString("pt-BR",{day:"numeric",month:"short"})}
      </div>
    </div>
  );
}

/* ─── DASHBOARD VIEW ────────────────────────────────────────────────────────── */
function DashboardView({leads, weekData, kalineChecks}) {
  const active   = leads.filter(l=>l.stage!=="Fechado"&&l.stage!=="Perdido").length;
  const closing  = leads.filter(l=>l.stage==="Finalizando docs").length;
  const visits   = leads.filter(l=>l.stage==="Visita agendada"||l.stage==="Visita").length;
  const urgent   = leads.filter(l=>l.days>7).length;
  const closed   = leads.filter(l=>l.stage==="Fechado").length;
  const posts    = (weekData.contents||[]).filter(c=>c.status==="Publicado").length;

  // Kaline progress today
  const todayWd  = new Date().getDay();
  const wdIdx    = todayWd>=1&&todayWd<=5?todayWd-1:0;
  const tasks    = SCHEDULE[wdIdx]||[];
  const done     = tasks.filter(t=>(kalineChecks[`${todayStr()}_${wdIdx}`]||{})[t.id]).length;

  // Pipeline distribution
  const byStage = {};
  leads.forEach(l=>{ if(l.stage!=="Fechado"&&l.stage!=="Perdido") byStage[l.stage]=(byStage[l.stage]||0)+1; });

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{marginBottom:28}}>
        <div style={{fontSize:11,fontWeight:600,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4}}>
          Centro de Controle
        </div>
        <h1 style={{fontFamily:"'Montserrat',sans-serif",fontSize:24,fontWeight:800,color:C.text,lineHeight:1}}>
          Claudio Maciel Realtor
        </h1>
        <div style={{fontSize:12,color:C.textMid,marginTop:4}}>
          {new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
          {" · Semana "}{weekLabel()}
        </div>
      </div>

      {/* KPI grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:24}}>
        <Stat label="Leads Ativos"     value={active}  color={C.blue}   sub={`${closing} finalizando docs`}/>
        <Stat label="Visitas Agendadas"value={visits}  color={C.orange} sub="esta semana"/>
        <Stat label="Fechamentos"      value={closed}  color={C.green}  sub="total acumulado"/>
        <Stat label="Posts Semana"     value={posts}   color={C.purple} sub={`semana ${weekLabel()}`}/>
        <Stat label="Sem Contato +7d"  value={urgent}  color={urgent>0?C.red:C.green} sub={urgent>0?"ação necessária":"pipeline saudável"}/>
        <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
          <div style={{fontSize:9,fontWeight:700,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>Kaline Hoje</div>
          <div style={{fontSize:28,fontWeight:800,color:C.gold,fontFamily:"'Montserrat',sans-serif",lineHeight:1}}>{done}/{tasks.length}</div>
          <div style={{height:4,background:C.border,borderRadius:2,marginTop:8}}>
            <div style={{height:"100%",width:`${tasks.length?Math.round(done/tasks.length*100):0}%`,
              background:C.gold,borderRadius:2,transition:"width 0.4s"}}/>
          </div>
        </div>
      </div>

      {/* Pipeline */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:18,marginBottom:16}}>
        <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,color:C.textMid,
          textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:14}}>Pipeline Atual</div>
        {Object.entries(byStage).sort((a,b)=>b[1]-a[1]).map(([stage,count])=>(
          <div key={stage} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
            <div style={{fontSize:11,color:C.textMid,width:150,flexShrink:0}}>{stage}</div>
            <div style={{flex:1,height:6,background:C.surface3,borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${Math.min(100,(count/active)*100)}%`,
                background:STAGE_COLOR[stage]||C.gold,borderRadius:3,transition:"width 0.6s"}}/>
            </div>
            <div style={{fontSize:12,fontWeight:700,color:STAGE_COLOR[stage]||C.gold,width:20,textAlign:"right"}}>{count}</div>
          </div>
        ))}
      </div>

      {/* Urgent leads */}
      {urgent > 0 && (
        <div style={{background:C.redLight,border:`1px solid ${C.red}44`,borderRadius:14,padding:16}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,color:C.red,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>🚨 Ação Necessária</div>
          {leads.filter(l=>l.days>7).map(l=>(
            <div key={l.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8,
              background:"#00000030",borderRadius:8,padding:"8px 12px"}}>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{l.name}</div>
                <div style={{fontSize:10,color:C.textMid}}>{l.stage} · {l.interest}</div>
              </div>
              <Pill label={`${l.days}d sem contato`} color={l.days>14?C.red:C.orange} size={9}/>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── LEADS VIEW ────────────────────────────────────────────────────────────── */
function LeadsView({leads, onUpdate}) {
  const [filter,setFilter] = useState("all");
  const [search,setSearch] = useState("");
  const [expanded,setExpanded] = useState(null);

  const filtered = leads.filter(l=>{
    if(filter==="urgent") return l.days>7;
    if(filter==="hot")    return l.stage==="Finalizando docs"||l.stage==="Visita agendada";
    if(filter==="closed") return l.stage==="Fechado";
    return l.stage!=="Fechado"&&l.stage!=="Perdido";
  }).filter(l=>!search||l.name.toLowerCase().includes(search.toLowerCase()));

  const alertInfo = (days) => {
    if(days>14) return {label:"🚨 URGENTE",  color:C.red};
    if(days>7)  return {label:"⚠️ ATRASADO", color:C.orange};
    if(days>3)  return {label:"📌 VERIFICAR",color:C.yellow};
    return       {label:"✅ OK",             color:C.green};
  };

  return (
    <div className="fade-in">
      <div style={{marginBottom:20}}>
        <div style={{fontSize:11,fontWeight:600,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4}}>Pipeline CRM</div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Hot Leads Management</h2>
      </div>

      {/* Filters */}
      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
        {[["all","Todos Ativos"],["hot","Hot / Visita"],["urgent","Urgente"],["closed","Fechados"]].map(([f,l])=>(
          <button key={f} onClick={()=>setFilter(f)}
            style={{padding:"5px 12px",borderRadius:8,border:`1px solid ${filter===f?C.gold:C.border}`,
              background:filter===f?C.gold+"22":"transparent",color:filter===f?C.gold:C.textMid,
              fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
            {l}
          </button>
        ))}
        <input placeholder="Buscar lead..." value={search} onChange={e=>setSearch(e.target.value)}
          style={{flex:1,minWidth:120,padding:"5px 12px",borderRadius:8,border:`1px solid ${C.border}`,
            background:C.surface2,color:C.text,fontSize:11,fontFamily:"inherit"}}/>
      </div>

      {/* Lead cards */}
      <div style={{display:"flex",flexDirection:"column",gap:6}}>
        {filtered.map(lead=>{
          const alert = alertInfo(lead.days);
          const isOpen = expanded===lead.id;
          return (
            <div key={lead.id} className="slide-in"
              style={{background:C.surface,border:`1px solid ${lead.days>7?C.red+"44":C.border}`,
                borderRadius:12,overflow:"hidden",transition:"border-color 0.2s"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",cursor:"pointer"}}
                onClick={()=>setExpanded(isOpen?null:lead.id)}>
                <div style={{width:36,height:36,borderRadius:10,background:STAGE_COLOR[lead.stage]+"22",
                  border:`1px solid ${STAGE_COLOR[lead.stage]}44`,display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:11,fontWeight:700,color:STAGE_COLOR[lead.stage],flexShrink:0}}>
                  {lead.name.split(" ").map(w=>w[0]).slice(0,2).join("")}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:2}}>{lead.name}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    <Pill label={lead.stage} color={STAGE_COLOR[lead.stage]||C.gold} size={9}/>
                    <Pill label={`$${(lead.budget/1000).toFixed(0)}k`} color={C.textMid} size={9}/>
                  </div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <Pill label={alert.label} color={alert.color} size={9}/>
                  <div style={{fontSize:9,color:C.textDim,marginTop:3}}>{lead.owner}</div>
                </div>
              </div>

              {isOpen && (
                <div style={{borderTop:`1px solid ${C.border}`,padding:"12px 14px",background:C.surface2}}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                    <div>
                      <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:2}}>Interesse</div>
                      <div style={{fontSize:11,color:C.text}}>{lead.interest}</div>
                    </div>
                    <div>
                      <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:2}}>Próx. Contato</div>
                      <div style={{fontSize:11,color:C.text}}>{lead.nextContact}</div>
                    </div>
                    <div>
                      <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:2}}>Canal</div>
                      <div style={{fontSize:11,color:C.text}}>{lead.canal}</div>
                    </div>
                    <div>
                      <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:2}}>Orçamento</div>
                      <div style={{fontSize:12,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>
                        ${lead.budget.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  {lead.note && (
                    <div style={{background:C.surface3,borderRadius:8,padding:"8px 10px",fontSize:11,color:C.textMid,fontStyle:"italic"}}>
                      {lead.note}
                    </div>
                  )}
                  <div style={{marginTop:10}}>
                    <select value={lead.stage}
                      onChange={e=>onUpdate(lead.id,{stage:e.target.value})}
                      style={{width:"100%",padding:"7px 10px",borderRadius:8,border:`1px solid ${C.border}`,
                        background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit",cursor:"pointer"}}>
                      {PIPELINE_STAGES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── KALINE VIEW ────────────────────────────────────────────────────────────── */
function KalineView({allChecks, allNotes, dayNote, onToggle, onNote, onDayNote, onDayNoteChange, weekData, onWeekUpdate}) {
  const today  = new Date();
  const wd     = today.getDay();
  const wdIdx  = wd>=1&&wd<=5?wd-1:0;
  const [activeDay,setActiveDay] = useState(wdIdx);
  const [subView,setSubView]     = useState("tasks");

  const dayKey   = `${todayStr()}_${activeDay}`;
  const checks   = allChecks[dayKey] || {};
  const notes    = allNotes[dayKey]  || {};
  const dNote    = dayNote[dayKey]   || "";

  const tasks    = SCHEDULE[activeDay]||[];
  const done     = tasks.filter(t=>checks[t.id]).length;
  const pct      = tasks.length?Math.round(done/tasks.length*100):0;

  const notifCount = Object.values(allNotes).reduce((acc,noteMap)=>{
    return acc + Object.values(noteMap||{}).filter(v=>v&&v.toLowerCase().includes("claudio")).length;
  },0) + Object.values(dayNote).filter(v=>v&&v.toLowerCase().includes("claudio")).length;

  const contents  = weekData.contents  || [];
  const inspLinks = weekData.inspLinks || [];

  const [newPost,setNewPost] = useState({platform:"",title:"",type:"",pilar:"",url:"",alcance:"",likes:"",leads:"",status:"Publicado"});
  const [newLink,setNewLink] = useState({url:"",desc:""});

  const PLATS = ["Instagram Reel","Instagram Carrossel","Instagram Story","YouTube","TikTok","Shorts"];
  const PLAT_COLOR = {"Instagram Reel":"#E1306C","Instagram Carrossel":"#833AB4","Instagram Story":"#F77737","YouTube":"#FF0000","TikTok":"#69C9D0","Shorts":"#FF0000"};

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{marginBottom:20}}>
        <div style={{fontSize:11,fontWeight:600,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4}}>
          Agenda da Assistente
        </div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Kaline</h2>
      </div>

      {/* Day tabs */}
      <div style={{display:"flex",gap:4,marginBottom:12}}>
        {DABBR.map((d,i)=>{
          const dKey2 = `${todayStr()}_${i}`;
          const t2    = SCHEDULE[i]||[];
          const d2    = t2.filter(t=>(allChecks[dKey2]||{})[t.id]).length;
          const pct2  = t2.length?Math.round(d2/t2.length*100):0;
          return (
            <button key={i} onClick={()=>setActiveDay(i)}
              style={{flex:1,padding:"8px 4px",borderRadius:10,border:`1px solid ${activeDay===i?C.gold:C.border}`,
                background:activeDay===i?C.gold+"22":C.surface,color:activeDay===i?C.gold:C.textMid,
                fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,cursor:"pointer",
                position:"relative",transition:"all 0.15s"}}>
              {d}
              {i===wdIdx&&<div style={{position:"absolute",bottom:4,left:"50%",transform:"translateX(-50%)",
                width:4,height:4,borderRadius:"50%",background:activeDay===i?C.gold:C.gold+"80"}}/>}
              <div style={{height:2,background:C.border,borderRadius:1,margin:"4px 6px 0",overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct2}%`,background:C.gold,borderRadius:1}}/>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-view tabs */}
      <div style={{display:"flex",gap:0,marginBottom:16,background:C.surface2,borderRadius:10,padding:3}}>
        {[["tasks","Tarefas"],["content","Conteúdo"],["notif","Para Claudio"]].map(([k,l])=>(
          <button key={k} onClick={()=>setSubView(k)}
            style={{flex:1,padding:"6px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"inherit",
              fontSize:11,fontWeight:600,transition:"all 0.15s",
              background:subView===k?C.surface3:"transparent",
              color:subView===k?C.text:C.textDim}}>
            {l}
            {k==="notif"&&notifCount>0&&<span style={{marginLeft:4,background:C.red,color:"#fff",
              borderRadius:999,fontSize:9,padding:"0 4px",fontWeight:700}}>{notifCount}</span>}
          </button>
        ))}
      </div>

      {/* ── TASKS ── */}
      {subView==="tasks"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:12,color:C.textMid}}>{DAYS[activeDay]} · <span style={{color:C.gold,fontWeight:600}}>{done}/{tasks.length}</span> concluídas</div>
          <div style={{fontSize:11,fontWeight:700,color:pct===100?C.green:C.gold,fontFamily:"'Montserrat',sans-serif"}}>{pct}%</div>
        </div>
        <div style={{height:3,background:C.border,borderRadius:2,marginBottom:14}}>
          <div style={{height:"100%",width:`${pct}%`,background:pct===100?C.green:C.gold,borderRadius:2,transition:"width 0.4s"}}/>
        </div>

        {tasks.map(task=>{
          const accent = TASK_ACCENT[task.emoji]||C.blue;
          const isChecked = !!checks[task.id];
          const note = notes[task.id]||"";
          return (
            <TaskItem key={task.id} task={task} accent={accent} checked={isChecked} note={note}
              onToggle={()=>onToggle(activeDay,task.id)}
              onNote={v=>onNote(activeDay,task.id,v)}/>
          );
        })}

        {/* Day note */}
        <div style={{marginTop:12,background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:12}}>
          <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:8}}>
            Nota do dia · recado ao Claudio
          </div>
          <textarea value={dNote} onChange={e=>onDayNoteChange(activeDay,e.target.value)}
            placeholder='Observações gerais, pendências, recado... (escreva "claudio" para notificar)'
            style={{width:"100%",minHeight:70,background:C.surface3,border:`1px solid ${C.border}`,
              borderRadius:8,padding:"8px 10px",fontSize:11,color:C.text,resize:"vertical",
              fontFamily:"inherit",lineHeight:1.5}}/>
          {dNote.toLowerCase().includes("claudio")&&
            <div style={{marginTop:4,fontSize:10,color:C.orange,fontWeight:600}}>🔔 Claudio será notificado ao abrir o painel.</div>}
        </div>
      </>}

      {/* ── CONTENT ── */}
      {subView==="content"&&<>
        {/* Stats row */}
        {contents.length>0&&(
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:14}}>
            {[
              ["Posts",contents.filter(c=>c.status==="Publicado").length,C.gold],
              ["Alcance",contents.reduce((a,c)=>a+Number(c.alcance||0),0).toLocaleString(),C.blue],
              ["Leads",contents.reduce((a,c)=>a+Number(c.leads||0),0),C.green],
              ["Plats",[...new Set(contents.map(c=>c.platform.split(" ")[0]))].length,C.purple],
            ].map(([l,v,color])=>(
              <div key={l} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 12px"}}>
                <div style={{fontSize:8,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em"}}>{l}</div>
                <div style={{fontSize:20,fontWeight:800,color,fontFamily:"'Montserrat',sans-serif"}}>{v}</div>
              </div>
            ))}
          </div>
        )}

        {/* Add post form */}
        <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:12,marginBottom:12}}>
          <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>
            + Registrar post publicado
          </div>
          <select value={newPost.platform} onChange={e=>setNewPost(p=>({...p,platform:e.target.value}))}
            style={{width:"100%",padding:"7px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:newPost.platform?C.text:C.textDim,fontSize:11,fontFamily:"inherit",marginBottom:6}}>
            <option value="">Plataforma *</option>
            {PLATS.map(p=><option key={p}>{p}</option>)}
          </select>
          <input value={newPost.title} onChange={e=>setNewPost(p=>({...p,title:e.target.value}))}
            placeholder="Título / tema do conteúdo *"
            style={{width:"100%",padding:"7px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit",marginBottom:6}}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:6}}>
            {[["alcance","Alcance"],["likes","Curtidas"],["leads","Leads gerados"]].map(([k,ph])=>(
              <input key={k} type="number" value={newPost[k]} onChange={e=>setNewPost(p=>({...p,[k]:e.target.value}))}
                placeholder={ph}
                style={{padding:"7px 8px",borderRadius:8,border:`1px solid ${C.border}`,
                  background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit"}}/>
            ))}
          </div>
          <input value={newPost.url} onChange={e=>setNewPost(p=>({...p,url:e.target.value}))}
            placeholder="Link do post (opcional)"
            style={{width:"100%",padding:"7px 10px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit",marginBottom:8}}/>
          <button disabled={!newPost.platform||!newPost.title}
            onClick={()=>{
              const post={...newPost,date:todayStr(),ts:Date.now(),status:"Publicado"};
              onWeekUpdate({contents:[...contents,post]});
              setNewPost({platform:"",title:"",type:"",pilar:"",url:"",alcance:"",likes:"",leads:"",status:"Publicado"});
            }}
            style={{background:newPost.platform&&newPost.title?C.gold:"#333",color:newPost.platform&&newPost.title?C.navy:C.textDim,
              border:"none",borderRadius:8,padding:"7px 16px",fontSize:11,fontWeight:700,
              cursor:newPost.platform&&newPost.title?"pointer":"default",fontFamily:"inherit"}}>
            Salvar Conteúdo
          </button>
        </div>

        {/* Posts list */}
        {[...contents].reverse().map((post,i)=>(
          <div key={post.ts||i} style={{background:C.surface,border:`1px solid ${C.border}`,
            borderLeft:`3px solid ${PLAT_COLOR[post.platform]||C.gold}`,borderRadius:10,padding:"10px 12px",marginBottom:6}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{post.title}</div>
                <div style={{fontSize:10,color:C.textMid,marginTop:2}}>{post.platform} · {post.date}</div>
              </div>
              <div style={{display:"flex",gap:6,fontSize:10,color:C.textMid}}>
                {post.alcance&&<span>👁 {Number(post.alcance).toLocaleString()}</span>}
                {post.leads&&<span style={{color:C.green,fontWeight:700}}>🎯 {post.leads}</span>}
              </div>
            </div>
          </div>
        ))}

        {/* Inspiration links */}
        <Divider/>
        <div style={{fontSize:10,fontWeight:600,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:8}}>
          💡 Sugestões & Inspirações (Claudio ou Kaline)
        </div>
        <div style={{display:"flex",gap:6,marginBottom:8}}>
          <input value={newLink.desc} onChange={e=>setNewLink(l=>({...l,desc:e.target.value}))}
            placeholder="Descrição"
            style={{flex:"0 0 100px",padding:"6px 8px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit"}}/>
          <input value={newLink.url} onChange={e=>setNewLink(l=>({...l,url:e.target.value}))}
            placeholder="https://..."
            onKeyDown={e=>{if(e.key==="Enter"&&newLink.url){onWeekUpdate({inspLinks:[...inspLinks,{...newLink,ts:Date.now()}]});setNewLink({url:"",desc:""});}}}
            style={{flex:1,padding:"6px 8px",borderRadius:8,border:`1px solid ${C.border}`,
              background:C.surface,color:C.text,fontSize:11,fontFamily:"inherit"}}/>
          <button onClick={()=>{if(newLink.url){onWeekUpdate({inspLinks:[...inspLinks,{...newLink,ts:Date.now()}]});setNewLink({url:"",desc:""});}}}
            style={{background:C.gold,color:C.navy,border:"none",borderRadius:8,padding:"6px 12px",
              fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+</button>
        </div>
        {inspLinks.map((l,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 10px",
            background:C.surface2,borderRadius:8,marginBottom:4,border:`1px solid ${C.border}`}}>
            <div style={{flex:1,fontSize:11,color:C.textMid,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
              <span style={{fontWeight:600,color:C.text}}>{l.desc}</span> — <a href={l.url} target="_blank" rel="noreferrer" style={{color:C.blue}}>{l.url}</a>
            </div>
            <button onClick={()=>onWeekUpdate({inspLinks:inspLinks.filter((_,idx)=>idx!==i)})}
              style={{background:"none",border:"none",color:C.red,cursor:"pointer",fontSize:14}}>×</button>
          </div>
        ))}
      </>}

      {/* ── NOTIF ── */}
      {subView==="notif"&&<>
        <div style={{fontSize:11,color:C.textMid,marginBottom:14}}>
          Mensagens com menção "claudio" — sinalizadas automaticamente pela Kaline.
        </div>
        {notifCount===0?(
          <div style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:12,padding:32,textAlign:"center"}}>
            <div style={{fontSize:24,marginBottom:8}}>✓</div>
            <div style={{fontSize:13,color:C.textMid}}>Nenhuma notificação.</div>
          </div>
        ):(
          Object.entries({...allNotes,...Object.fromEntries(Object.entries(dayNote).map(([k,v])=>[k,{"_day":v}]))}).flatMap(([dkey,noteMap])=>
            Object.entries(noteMap||{}).filter(([,v])=>v&&v.toLowerCase().includes("claudio")).map(([tid,note])=>{
              const task=Object.values(SCHEDULE).flat().find(t=>t.id===tid);
              return (
                <div key={dkey+tid} style={{background:C.yellowLight,border:`1px solid ${C.yellow}44`,
                  borderRadius:12,padding:12,marginBottom:8}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.yellow,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.06em"}}>
                    {task?`${task.emoji} ${task.label} · ${task.time}`:tid==="~day"?"Nota geral":tid}
                  </div>
                  <div style={{fontSize:12,color:C.text,lineHeight:1.6}}>{note}</div>
                </div>
              );
            })
          )
        )}
      </>}
    </div>
  );
}

function TaskItem({task, accent, checked, note, onToggle, onNote}) {
  const [open,setOpen]=useState(false);
  return (
    <div style={{marginBottom:5,borderRadius:10,border:`1px solid ${checked?C.border:accent+"44"}`,
      background:checked?C.surface:accent+"0D",opacity:checked?0.55:1,transition:"all 0.2s",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center",padding:"9px 12px",gap:10,cursor:"pointer"}} onClick={()=>setOpen(o=>!o)}>
        <div onClick={e=>{e.stopPropagation();onToggle();}}
          style={{width:18,height:18,borderRadius:5,flexShrink:0,border:`2px solid ${checked?accent:accent+"80"}`,
            background:checked?accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",
            cursor:"pointer",transition:"all 0.15s"}}>
          {checked&&<svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </div>
        <div style={{width:3,height:3,borderRadius:"50%",background:checked?C.textDim:accent,flexShrink:0}}/>
        <span style={{fontSize:12,fontWeight:500,color:checked?C.textDim:C.text,flex:1,
          textDecoration:checked?"line-through":"none",fontFamily:"'DM Sans',sans-serif"}}>
          {task.label}
          {task.special==="call"&&<span style={{marginLeft:8,fontSize:9,background:C.gold,color:C.navy,borderRadius:4,padding:"1px 6px",fontWeight:700}}>CALL COM CLAUDIO</span>}
          {task.weekly&&<span style={{marginLeft:8,fontSize:9,background:C.green+"33",color:C.green,borderRadius:4,padding:"1px 6px",fontWeight:700,border:`1px solid ${C.green}44`}}>SEMANAL</span>}
        </span>
        <span style={{fontSize:10,color:C.textDim,fontFamily:"'DM Mono',monospace",flexShrink:0}}>{task.time}</span>
        <span style={{color:C.textDim,fontSize:10}}>{open?"▲":"▼"}</span>
      </div>
      {open&&(
        <div style={{padding:"0 12px 10px 38px",borderTop:`1px solid ${accent}22`}}>
          <textarea value={note} onChange={e=>onNote(e.target.value)}
            placeholder={task.summary?"📋 Resumo do dia: o que foi feito, pendências, recado para o Claudio...":"Anotação, link ou observação..."}
            style={{width:"100%",minHeight:task.summary?72:44,background:C.surface3,border:`1px solid ${C.border}`,
              borderRadius:8,padding:"7px 9px",fontSize:11,color:C.text,resize:"vertical",
              fontFamily:"inherit",lineHeight:1.5}}/>
        </div>
      )}
    </div>
  );
}

/* ─── MARKETING VIEW ────────────────────────────────────────────────────────── */
function MarketingView({weekData, onWeekUpdate}) {
  const contents = weekData.contents||[];
  const published = contents.filter(c=>c.status==="Publicado");

  const byPlat={};
  published.forEach(p=>{
    const k=p.platform?.split(" ")[0]||"Outro";
    if(!byPlat[k]) byPlat[k]={count:0,alcance:0,leads:0};
    byPlat[k].count++;
    byPlat[k].alcance+=Number(p.alcance||0);
    byPlat[k].leads+=Number(p.leads||0);
  });

  const totalAlcance = published.reduce((a,p)=>a+Number(p.alcance||0),0);
  const totalLeads   = published.reduce((a,p)=>a+Number(p.leads||0),0);
  const totalLikes   = published.reduce((a,p)=>a+Number(p.likes||0),0);
  const eng = totalAlcance>0?((totalLikes/totalAlcance)*100).toFixed(1):"—";

  const PLAT_COLOR={"Instagram":"#E1306C","YouTube":"#FF0000","TikTok":"#69C9D0","Shorts":"#FF0000"};

  return (
    <div className="fade-in">
      <div style={{marginBottom:20}}>
        <div style={{fontSize:11,fontWeight:600,color:C.gold,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4}}>Semana {weekLabel()}</div>
        <h2 style={{fontFamily:"'Montserrat',sans-serif",fontSize:20,fontWeight:800,color:C.text}}>Marketing & Conteúdo</h2>
      </div>

      {/* Summary stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:20}}>
        <Stat label="Posts Publicados" value={published.length} color={C.gold}/>
        <Stat label="Alcance Total"    value={totalAlcance>999?`${(totalAlcance/1000).toFixed(1)}k`:totalAlcance} color={C.blue}/>
        <Stat label="Engaj. Médio"     value={totalAlcance>0?`${eng}%`:"—"} color={C.purple}/>
        <Stat label="Leads Gerados"    value={totalLeads} color={C.green}/>
      </div>

      {/* By platform */}
      {Object.keys(byPlat).length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:18,marginBottom:16}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,color:C.textMid,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:14}}>Por Plataforma</div>
          {Object.entries(byPlat).map(([plat,stats])=>(
            <div key={plat} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <div style={{width:80,fontSize:11,fontWeight:600,color:PLAT_COLOR[plat]||C.textMid}}>{plat}</div>
              <div style={{flex:1,height:6,background:C.surface3,borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.min(100,(stats.count/published.length)*100)}%`,
                  background:PLAT_COLOR[plat]||C.gold,borderRadius:3}}/>
              </div>
              <div style={{fontSize:11,color:C.textMid,width:120,textAlign:"right",flexShrink:0}}>
                {stats.count} posts · 👁 {stats.alcance.toLocaleString()}
                {stats.leads>0&&<span style={{color:C.green}}> · 🎯{stats.leads}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* KPI manual input */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:18,marginBottom:16}}>
        <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,color:C.textMid,
          textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:14}}>KPIs Comerciais — Input Claudio</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {[["Leads novos","leads_new"],["Follow-ups","followups"],["Calls","calls"],
            ["Visitas","visits"],["Fechamentos","closings"],["Ticket médio","avg_ticket"]].map(([label,key])=>(
            <div key={key} style={{background:C.surface2,borderRadius:10,border:`1px solid ${C.border}`,padding:"10px 12px"}}>
              <div style={{fontSize:9,color:C.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>{label}</div>
              <input type={key==="avg_ticket"?"text":"number"} min="0"
                value={(weekData.kpis||{})[key]||""}
                onChange={e=>onWeekUpdate({kpis:{...(weekData.kpis||{}),[key]:e.target.value}})}
                placeholder="0"
                style={{width:"100%",border:"none",background:"transparent",fontSize:20,fontWeight:800,
                  color:C.gold,fontFamily:"'Montserrat',sans-serif",padding:0}}/>
            </div>
          ))}
        </div>
      </div>

      {/* Posts list */}
      {contents.length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:18}}>
          <div style={{fontFamily:"'Montserrat',sans-serif",fontSize:11,fontWeight:700,color:C.textMid,
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Todos os Posts desta Semana</div>
          {[...contents].reverse().map((post,i)=>(
            <div key={post.ts||i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",
              borderBottom:i<contents.length-1?`1px solid ${C.border}`:"none"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:PLAT_COLOR[post.platform?.split(" ")[0]]||C.gold,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:600,color:C.text}}>{post.title}</div>
                <div style={{fontSize:9,color:C.textMid}}>{post.platform} · {post.date}</div>
              </div>
              <div style={{display:"flex",gap:8,fontSize:10,color:C.textMid,flexShrink:0}}>
                {post.alcance&&<span>👁 {Number(post.alcance).toLocaleString()}</span>}
                {post.leads>0&&<span style={{color:C.green,fontWeight:700}}>🎯 {post.leads}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── ROOT APP ──────────────────────────────────────────────────────────────── */
export default function App() {
  const [section, setSection]   = useState("dashboard");
  const [leads,   setLeads]     = useState(SAMPLE_LEADS);
  const [loaded,  setLoaded]    = useState(false);

  // Kaline state: { "YYYY-MM-DD_dayIdx": {taskId: bool} }
  const [allChecks, setAllChecks] = useState({});
  const [allNotes,  setAllNotes]  = useState({});
  const [dayNote,   setDayNote]   = useState({});
  const [weekData,  setWeekData]  = useState({contents:[],inspLinks:[],kpis:{}});

  const wkKey = `cmcrm_week_${weekStr()}`;

  useEffect(()=>{
    const load = async () => {
      const checks = await ldg("cmcrm_checks"); if(checks) setAllChecks(checks);
      const notes  = await ldg("cmcrm_notes");  if(notes)  setAllNotes(notes);
      const dn     = await ldg("cmcrm_daynote");if(dn)     setDayNote(dn);
      const wk     = await ldg(wkKey);          if(wk)     setWeekData(wk);
      const ls     = await ldg("cmcrm_leads");  if(ls)     setLeads(ls);
      setLoaded(true);
    };
    load();
  },[]);

  const saveChecks = async (v) => { await stg("cmcrm_checks",v); };
  const saveNotes  = async (v) => { await stg("cmcrm_notes",v); };
  const saveDN     = async (v) => { await stg("cmcrm_daynote",v); };
  const saveWeek   = async (v) => { await stg(wkKey,v); };
  const saveLeads  = async (v) => { await stg("cmcrm_leads",v); };

  const handleToggle = (dayIdx, taskId) => {
    const key = `${todayStr()}_${dayIdx}`;
    const next = {...allChecks, [key]:{...(allChecks[key]||{}), [taskId]:!(allChecks[key]||{})[taskId]}};
    setAllChecks(next); saveChecks(next);
  };
  const handleNote = (dayIdx, taskId, val) => {
    const key = `${todayStr()}_${dayIdx}`;
    const next = {...allNotes, [key]:{...(allNotes[key]||{}), [taskId]:val}};
    setAllNotes(next); saveNotes(next);
  };
  const handleDayNote = (dayIdx, val) => {
    const key = `${todayStr()}_${dayIdx}`;
    const next = {...dayNote, [key]:val};
    setDayNote(next); saveDN(next);
  };
  const handleWeekUpdate = (patch) => {
    const next = {...weekData,...patch};
    setWeekData(next); saveWeek(next);
  };
  const handleLeadUpdate = (id, patch) => {
    const next = leads.map(l=>l.id===id?{...l,...patch}:l);
    setLeads(next); saveLeads(next);
  };

  // Notif count for nav badge
  const notifCount = Object.values(allNotes).reduce((acc,nm)=>
    acc+Object.values(nm||{}).filter(v=>v&&v.toLowerCase().includes("claudio")).length,0
  ) + Object.values(dayNote).filter(v=>v&&v.toLowerCase().includes("claudio")).length;

  if(!loaded) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",
      background:C.bg,color:C.textMid,fontFamily:"'Montserrat',sans-serif",fontSize:13}}>
      <div>
        <div style={{fontSize:24,fontWeight:800,color:C.gold,marginBottom:4}}>CM</div>
        <div style={{animation:"pulse 1.5s infinite"}}>Carregando...</div>
      </div>
    </div>
  );

  return (
    <>
      <FontLoader/>
      <div style={{display:"flex",minHeight:"100vh",background:C.bg,color:C.text}}>
        <SideNav active={section} onChange={setSection} notifCount={notifCount}/>

        <main style={{flex:1,padding:"28px 28px 48px",overflowY:"auto",maxWidth:680}}>
          {section==="dashboard" &&
            <DashboardView leads={leads} weekData={weekData}
              kalineChecks={allChecks}/>}
          {section==="leads" &&
            <LeadsView leads={leads} onUpdate={handleLeadUpdate}/>}
          {section==="kaline" &&
            <KalineView
              allChecks={allChecks} allNotes={allNotes} dayNote={dayNote}
              onToggle={handleToggle} onNote={handleNote}
              onDayNoteChange={handleDayNote}
              weekData={weekData} onWeekUpdate={handleWeekUpdate}/>}
          {section==="marketing" &&
            <MarketingView weekData={weekData} onWeekUpdate={handleWeekUpdate}/>}
        </main>
      </div>
    </>
  );
}
