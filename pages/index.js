
import {useState} from "react";
const NAVY="#0B2C4A",CYAN="#0E7CC4",GOLD="#C9A227",BG="#EEF3F8",GREEN="#1E8449",RED="#C0392B",AMBER="#B7950B";
const menus={
CEO:["Accueil","Stratégie & Objectifs","Performance (KPI)","Finances","Opérations","Projets","Risques","Décisions","Rapports","Paramètres"],
Manager:["Accueil","Mon équipe","Objectifs du département","Projets","Tâches","Approbations","Rapports","Paramètres"],
"Employé":["Accueil","Mes tâches","Mes objectifs","Mes demandes","Messages","Formation","Paramètres"],
Fournisseur:["Accueil","Commandes","Livraisons","Factures","Paiements","Messages","Paramètres"],
Client:["Accueil","Mes commandes","Prestations","Factures & paiements","Réclamations","Messages","Paramètres"]};
const heads={CEO:["Tableau de bord global","Vue d'ensemble de l'entreprise"],Manager:["Mon département","Opérations — performance de l'équipe"],"Employé":["Mon espace","Bonjour Jean — vos tâches du jour"],Fournisseur:["Mon portail fournisseur","Commandes, livraisons et paiements"],Client:["Mon compte client","Bonjour Madame Dupont — devis, factures et paiements"]};
const kpis={
CEO:[["💰","Chiffre d'affaires","$48,250","+12.5%"],["📈","Profitabilité","28.4%","Marge nette"],["🧾","Coûts","$34,540","-3.2%"],["🏦","Trésorerie","$36,900","Encaissements"]],
Manager:[["🎯","Objectif département","82%","En bonne voie"],["✅","Tâches terminées","46/58","Cette semaine"],["📄","Devis en cours","9","$31,400"],["⏰","Retards","4","À traiter"]],
"Employé":[["📋","Mes tâches","7","2 prioritaires"],["✅","Terminées","5","Aujourd'hui"],["🎯","Mon objectif","76%","Ce mois"],["✉️","Messages","3","Non lus"]],
Fournisseur:[["📦","Bons de commande","5","En cours"],["🚚","À livrer","3","Cette semaine"],["💵","Factures payées","$18,200","Ce mois"],["⏳","En attente","$4,600","2 factures"]],
Client:[["📄","Devis à approuver","2","$15,600"],["🧾","Factures dues","$7,420","1 en retard"],["💵","Payé ce mois","$12,400","Merci"],["📦","Commandes","4","En cours"]]};
function Badge({t,c}){return <span style={{background:c,color:"#fff",padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:"bold"}}>{t}</span>}
function Donut({v,label}){const r=42,c=2*Math.PI*r;return <div style={{textAlign:"center"}}><svg width="110" height="110"><circle cx="55" cy="55" r={r} fill="none" stroke="#E3EDF5" strokeWidth="12"/><circle cx="55" cy="55" r={r} fill="none" stroke={CYAN} strokeWidth="12" strokeDasharray={c*v/100+" "+c} transform="rotate(-90 55 55)" strokeLinecap="round"/><text x="55" y="60" textAnchor="middle" fontSize="20" fontWeight="bold" fill={NAVY}>{v}%</text></svg><div style={{fontSize:13,color:"#567"}}>{label}</div></div>}
function Line(){const pts="0,90 50,70 100,78 150,45 200,55 250,25 300,35";return <svg viewBox="0 0 300 110" style={{width:"100%"}}><polyline points={pts} fill="none" stroke={CYAN} strokeWidth="3"/><polyline points={pts+" 300,110 0,110"} fill="rgba(14,124,196,.15)" stroke="none"/></svg>}
export default function Home(){
 const [role,setRole]=useState("CEO");const [menu,setMenu]=useState("Accueil");
 const [price,setPrice]=useState(10000);const [cost,setCost]=useState(7200);
 const [decided,setDecided]=useState({});
 const margin=price>0?(price-cost)/price*100:0;const blocked=margin<20;
 const card={background:"#fff",borderRadius:16,padding:20,boxShadow:"0 4px 20px rgba(11,44,74,.08)"};
 const table={width:"100%",borderCollapse:"collapse",fontSize:14};
 return <main style={{fontFamily:"Arial,sans-serif",background:BG,minHeight:"100vh",color:NAVY}}>
  <header style={{background:NAVY,color:"#fff",padding:"14px 24px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10,alignItems:"center"}}>
   <div><b style={{fontSize:20}}>Smart Business <span style={{color:GOLD}}>360</span></b><div style={{fontSize:12,opacity:.85}}>Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2C94C",fontWeight:"bold"}}>Effective IT</a></div></div>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{Object.keys(menus).map(r=><button key={r} onClick={()=>{setRole(r);setMenu("Accueil")}} style={{padding:"9px 16px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:"bold",background:role===r?GOLD:"rgba(255,255,255,.15)",color:role===r?NAVY:"#fff"}}>{r}</button>)}</div>
   <div style={{fontSize:13}}>FR · Kinshasa · USD/CDF 2 850 · 👤 {role}</div>
  </header>
  <div style={{display:"flex",flexWrap:"wrap"}}>
   <aside style={{width:230,padding:20,boxSizing:"border-box"}}>
    {menus[role].map(m=><button key={m} onClick={()=>setMenu(m)} style={{display:"block",width:"100%",textAlign:"left",margin:"6px 0",padding:"11px 14px",borderRadius:10,border:"none",cursor:"pointer",fontWeight:menu===m?"bold":"normal",background:menu===m?CYAN:"#fff",color:menu===m?"#fff":NAVY}}>{m}</button>)}
    <p style={{fontSize:12,color:"#678",marginTop:20}}>From Vision to Execution<br/>From Supply to Customer Cash<br/>From Data to Profit</p>
   </aside>
   <section style={{flex:1,minWidth:320,padding:20,boxSizing:"border-box"}}>
    <h1 style={{margin:"0 0 4px"}}>{role} — {heads[role][0]}</h1><p style={{marginTop:0,color:"#567"}}>{heads[role][1]} · {menu} · Démo, données fictives</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16,margin:"16px 0"}}>
     {kpis[role].map(k=><div key={k[1]} style={card}><div style={{fontSize:24}}>{k[0]}</div><small style={{color:"#678"}}>{k[1]}</small><h2 style={{margin:"6px 0 2px"}}>{k[2]}</h2><small style={{color:CYAN,fontWeight:"bold"}}>{k[3]}</small></div>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:16}}>
     <div style={card}><h3 style={{marginTop:0}}>Performance globale (YTD)</h3><Line/><p style={{color:"#567",fontSize:13}}>Stratégie → Personnes → Processus → Performance → Profit</p><Donut v={role==="Fournisseur"?75:78} label={role==="Fournisseur"?"Suivi des livraisons":"Objectifs stratégiques"}/></div>
     <div style={card}><h3 style={{marginTop:0}}>Devis — Contrôle de marge</h3>
      <label>Prix de vente USD<input type="number" value={price} onChange={e=>setPrice(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0 10px",boxSizing:"border-box"}}/></label>
      <label>Coût direct USD<input type="number" value={cost} onChange={e=>setCost(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0 10px",boxSizing:"border-box"}}/></label>
      <h2 style={{color:blocked?RED:GREEN}}>Marge : {margin.toFixed(1)}%</h2>
      <p>{blocked?"⛔ Bloqué : marge inférieure à 20% — approbation Manager/CEO requise.":"✅ Autorisé : marge conforme, devis prêt à envoyer au client."}</p>
      <h3>Factures normalisées</h3>
      <p>INV-2026-001 — $12,400 — <Badge t="Fiscalisée ✓" c={GREEN}/> TVA 16%</p>
      <p>INV-2026-002 — $5,800 — <Badge t="En attente de fiscalisation" c={AMBER}/></p>
      <p style={{color:"#567"}}>Paiements : M-Pesa · Airtel Money · Orange Money · Banque · Espèces</p>
     </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:16,marginTop:16}}>
     <div style={card}><h3 style={{marginTop:0}}>Principaux risques</h3><table style={table}><tbody>
      {[["Retard de livraison fournisseur","Élevé",RED],["Facture en retard Client ABC","Élevé",RED],["Variation taux USD/CDF","Moyen",AMBER],["Stock faible","Moyen",AMBER]].map(r=><tr key={r[0]}><td style={{padding:8}}>{r[0]}</td><td><Badge t={r[1]} c={r[2]}/></td></tr>)}
     </tbody></table></div>
     <div style={card}><h3 style={{marginTop:0}}>Décisions / Approbations en attente</h3>
      {["Devis DEV-104 — remise 15%","Bon de commande PO-88 — $6,200","Congé employé — 5 jours"].map(x=><div key={x} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #EEF3F8"}}><span>{x}</span>{decided[x]?<Badge t={decided[x]} c={decided[x]==="Approuvé"?GREEN:RED}/>:<span><button onClick={()=>setDecided({...decided,[x]:"Approuvé"})} style={{background:GREEN,color:"#fff",border:"none",padding:"7px 12px",borderRadius:8,cursor:"pointer",marginRight:6}}>Approuver</button><button onClick={()=>setDecided({...decided,[x]:"Rejeté"})} style={{background:RED,color:"#fff",border:"none",padding:"7px 12px",borderRadius:8,cursor:"pointer"}}>Rejeter</button></span>}</div>)}
     </div>
     <div style={card}><h3 style={{marginTop:0}}>Projets du département</h3>
      {[["Installation site Katanga",82,"En cours",CYAN],["Maintenance préventive",64,"À risque",AMBER],["Audit qualité",35,"En retard",RED]].map(p=><div key={p[0]} style={{margin:"12px 0"}}><div style={{display:"flex",justifyContent:"space-between"}}><span>{p[0]}</span><Badge t={p[2]} c={p[3]}/></div><div style={{background:"#E3EDF5",borderRadius:8,marginTop:6}}><div style={{width:p[1]+"%",background:p[3],height:12,borderRadius:8}}/></div><small>{p[1]}%</small></div>)}
     </div>
    </div>
    <h2 style={{marginTop:28}}>Pourquoi Smart Business 360 ?</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
     {[["Contrôle de marge","Aucun devis à perte ne sort sans approbation."],["Facture normalisée","Conforme DGI, TVA 16/8/5/1%, QR fiscal."],["USD / CDF + Mobile Money","M-Pesa, Airtel, Orange, banque, espèces."],["5 tableaux de bord","CEO, Manager, Employé, Fournisseur, Client."],["Français d'abord","Conçu pour la RDC, prêt pour l'Afrique francophone."],["Mobile / WhatsApp","Approuvez en 1 clic, même avec une connexion faible."]].map(x=><div key={x[0]} style={card}><h3 style={{marginTop:0}}>{x[0]}</h3><p style={{color:"#567"}}>{x[1]}</p></div>)}
    </div>
    <h2 style={{marginTop:28}}>Tarifs</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
     {[["Starter","$49/mois","Jusqu'à 5 utilisateurs · Devis, factures, paiements"],["Business","$149/mois","Jusqu'à 15 utilisateurs · Approbations, portails, tableaux de bord · Pilote fondateur : $89/mois"],["Professional","$349/mois","Jusqu'à 40 utilisateurs · Multi-sites, approbations avancées, API"]].map(x=><div key={x[0]} style={{...card,borderTop:"5px solid "+GOLD}}><h3 style={{marginTop:0}}>{x[0]}</h3><h2>{x[1]}</h2><p style={{color:"#567"}}>{x[2]}</p></div>)}
    </div>
    <div style={{...card,marginTop:20,textAlign:"center",background:NAVY,color:"#fff"}}>
     <h2>Devenez Partenaire Pilote Fondateur</h2><p>90 jours de pilote · Installation $300 · Prix verrouillé $89/mois pendant 24 mois</p>
     <a href="https://wa.me/27835125040?text=Bonjour%2C%20je%20veux%20le%20pilote%20Smart%20Business%20360" target="_blank" rel="noreferrer" style={{display:"inline-block",background:"#25D366",color:"#fff",padding:"14px 24px",borderRadius:12,fontWeight:"bold",textDecoration:"none"}}>WhatsApp — Demander le pilote</a>
    </div>
    <p style={{color:"#678",fontSize:13,marginTop:20}}>Copyright (c) 2026 Smart Business 360</p>
   </section>
  </div>
 </main>
}
