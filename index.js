
import {useState} from "react";
const NAVY="#0A2342",BLUE="#1565D8",BG="#F4F7FB",GREEN="#2E9E5B",RED="#E05252",AMBER="#F2A93B";
const S={
CEO:{pill:"CEO — Tableau de bord global",crumb:"Accueil  >  Tableau de bord CEO",menu:["Accueil","Stratégie & Objectifs","Performance (KPI)","Finances","Opérations","Projets","Risques","Décisions","Rapports","Paramètres"],
kpis:[["💰","Chiffre d'affaires","$2,45 M","+12% vs N-1"],["📈","Profitabilité","18,4%","Marge nette"],["💸","Coûts","$1,92 M","-4% vs budget"],["🏦","Trésorerie","$850 k","Solde actuel"]],
panels:[["Performance globale (YTD)","LINE"],["Objectifs stratégiques","DONUT78"],["Principaux risques","RISKS"],["Décisions en attente (6)","DECISIONS"]]},
Manager:{pill:"Manager — Mon département",crumb:"Accueil  >  Tableau de bord Manager",menu:["Accueil","Mon département","Équipe","Objectifs & KPI","Projets","Budget","Approbations","Alertes","Rapports"],
kpis:[["🎯","Objectifs département","82%","Taux de réalisation"],["👥","Performance équipe","87%","Productivité"],["🪙","Budget (YTD)","$750 000","92% utilisé"],["📁","Projets en cours","5","(3 à risque)"]],
panels:[["Avancement des objectifs","BARS1"],["Projets du département","PROJECTS"],["Alertes (4)","ALERTS"],["Approbations en attente (3)","APPROVALS"]]},
"Employé":{pill:"Employé — Mon espace",crumb:"Accueil  >  Mon espace",menu:["Accueil","Mes tâches","Mes objectifs","Mon planning","Mes demandes","Formations","Mes documents","Aide"],
hello:["Bonjour Jean,","Voici votre espace de travail pour aujourd'hui.","Mar. 21 Janv. 2025"],
kpis:[["📋","Tâches du jour","5","(3 à compléter)"],["🎯","Objectifs","76%","Taux de réalisation"],["📅","Échéances","2","(cette semaine)"],["🔔","Notifications","3","(nouveaux)"]],
panels:[["Mes tâches aujourd'hui","TASKS"],["Mes objectifs","BARS2"],["Mes échéances","DEADLINES"],["Mes demandes","REQUESTS"]]},
Fournisseur:{pill:"Fournisseur — Mon portail",crumb:"Accueil  >  Espace Fournisseur",menu:["Accueil","Mes commandes","Livraisons","Factures","Messages","Performance","Documents","Mon profil"],
kpis:[["🛒","Nouvelles commandes","3",""],["🚚","Livraisons en cours","4",""],["🧾","Factures en attente","2",""],["✉️","Messages non lus","5",""]],
panels:[["Mes commandes récentes","PO"],["Suivi des livraisons","DONUT75"],["Mes factures","SUPINV"],["Messages récents","MSGS"]]},
Client:{pill:"Client — Mon compte",crumb:"Accueil  >  Mon espace Client",menu:["Accueil","Mes commandes","Mes prestations","Mes factures","Mes paiements","Réclamations","Messages","Mon compte"],
hello:["Bonjour Madame Dupont,","Bienvenue sur votre espace client.",""],
kpis:[["🛒","Commandes","4","(1 en cours)"],["🛠️","Prestations","2","(1 en cours)"],["🧾","Factures","3","(1 en attente)"],["💳","Paiements","2","(à effectuer)"]],
panels:[["Mes commandes récentes","SO"],["Mes prestations","PRESTA"],["Mes factures et paiements","CLINV"],["Mes réclamations","CLAIMS"]]}
};
function B({t,c}){return <span style={{background:c+"22",color:c,padding:"3px 10px",borderRadius:6,fontSize:12,fontWeight:"bold",whiteSpace:"nowrap"}}>{t}</span>}
function Bars({rows}){return <div>{rows.map(r=><div key={r[0]} style={{display:"flex",alignItems:"center",gap:10,margin:"14px 0",fontSize:14}}><span style={{flex:1}}>{r[0]}</span><span style={{width:150,background:"#E6EDF5",borderRadius:8}}><span style={{display:"block",width:r[1]+"%",height:12,borderRadius:8,background:r[2]||GREEN}}/></span><b>{r[1]}%</b></div>)}</div>}
function Rows({rows}){return <table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}><tbody>{rows.map((r,i)=><tr key={i} style={{borderBottom:"1px solid #EEF3F8"}}>{r.map((c,j)=><td key={j} style={{padding:"10px 6px"}}>{c}</td>)}</tr>)}</tbody></table>}
function Panel({type}){
 const [done,setDone]=useState({});
 const btn=(x)=>done[x]?<B t={done[x]} c={done[x]==="Approuvé"?GREEN:RED}/>:<span><button onClick={()=>setDone({...done,[x]:"Approuvé"})} style={{background:"#DFF3E6",color:GREEN,border:"none",padding:"7px 12px",borderRadius:6,fontWeight:"bold",cursor:"pointer",marginRight:6}}>Approuver</button><button onClick={()=>setDone({...done,[x]:"Rejeté"})} style={{background:"#FDE3E3",color:RED,border:"none",padding:"7px 12px",borderRadius:6,fontWeight:"bold",cursor:"pointer"}}>Rejeter</button></span>;
 if(type==="LINE")return <div><svg viewBox="0 0 320 140" style={{width:"100%"}}>{[20,55,90,125].map(y=><line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#E6EDF5"/>) }<polyline points="0,110 45,85 90,95 135,60 180,70 225,40 270,50 320,25" fill="none" stroke={BLUE} strokeWidth="3"/><polyline points="0,125 45,115 90,118 135,100 180,105 225,90 270,95 320,80" fill="none" stroke="#9CC3EE" strokeWidth="2"/></svg><small style={{color:"#678"}}>Janv. &nbsp; Mars &nbsp; Mai &nbsp; Juil. &nbsp; Sept. &nbsp; Nov.</small></div>;
 if(type.startsWith("DONUT")){const v=type==="DONUT78"?78:75;const r=48,c=2*Math.PI*r;return <div style={{display:"flex",alignItems:"center",gap:20}}><svg width="130" height="130"><circle cx="65" cy="65" r={r} fill="none" stroke="#E6EDF5" strokeWidth="16"/><circle cx="65" cy="65" r={r} fill="none" stroke={GREEN} strokeWidth="16" strokeDasharray={c*v/100+" "+c} transform="rotate(-90 65 65)"/><text x="65" y="72" textAnchor="middle" fontSize="24" fontWeight="bold">{v}%</text></svg><div style={{fontSize:14}}>{v===78?<div>🟢 Atteints (12)<br/>🟡 En cours (5)<br/>🔴 En retard (2)</div>:<div><b>Livraisons à temps</b><br/>🟢 À temps (3)<br/>🔴 En retard (1)</div>}</div></div>}
 if(type==="RISKS")return <Rows rows={[["Risque","Impact","Statut"],["Retard fournisseur clé","Élevé",<B t="En cours" c={RED}/>],["Augmentation des coûts","Moyen",<B t="Surveillé" c={AMBER}/>],["Pénurie de compétences","Moyen",<B t="Planifié" c={BLUE}/>]]}/>;
 if(type==="DECISIONS")return <Rows rows={[["Investissement ligne de production",<B t="À décider" c={AMBER}/>],["Validation budget marketing Q2",<B t="À décider" c={AMBER}/>],["Recrutement directeur commercial",<B t="À décider" c={AMBER}/>]]}/>;
 if(type==="BARS1")return <Bars rows={[["Améliorer la productivité",90],["Réduire les coûts opérationnels",76,BLUE],["Améliorer la qualité (taux NC)",85],["Satisfaction client (CSAT)",78]]}/>;
 if(type==="BARS2")return <Bars rows={[["Productivité",80],["Qualité (taux NC)",92],["Respect des délais",75]]}/>;
 if(type==="PROJECTS")return <Rows rows={[["Projet","Avancement","Statut"],["Modernisation ligne 1","85%",<B t="En cours" c={GREEN}/>],["Optimisation des coûts","60%",<B t="À risque" c={AMBER}/>],["Nouvelle prestation","30%",<B t="En retard" c={RED}/>]]}/>;
 if(type==="ALERTS")return <div style={{fontSize:14,lineHeight:2.2}}>⚠️ Budget dépassé (Projet Optimisation)<br/>⚠️ Retard de livraison fournisseur<br/>⚠️ Ressources insuffisantes (Projet X)<br/>⚠️ Écart qualité au contrôle</div>;
 if(type==="APPROVALS")return <div>{["Demande d'achat – Équipement $28 000","Heures supplémentaires – Équipe A","Modification planning projet"].map(x=><div key={x} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #EEF3F8",fontSize:14}}><span>{x}</span>{btn(x)}</div>)}</div>;
 if(type==="TASKS")return <Rows rows={[["☐ Finaliser le rapport de production",<B t="Priorité Haute" c={RED}/>,"Aujourd'hui"],["☐ Contrôler la qualité – Lot A245",<B t="Moyenne" c={AMBER}/>,"Aujourd'hui"],["☐ Mettre à jour les données du projet",<B t="Moyenne" c={AMBER}/>,"Aujourd'hui"]]}/>;
 if(type==="DEADLINES")return <Rows rows={[["📅 Réunion équipe","22 Janv."],["📅 Remise du rapport mensuel","24 Janv."]]}/>;
 if(type==="REQUESTS")return <Rows rows={[["📄 Demande de congé",<B t="en attente" c={AMBER}/>],["📄 Demande de matériel",<B t="approuvée" c={GREEN}/>]]}/>;
 if(type==="PO")return <Rows rows={[["N° Commande","Date","Montant","Statut"],["PO-45821","20 Janv. 2025","$48 000",<B t="Nouvelle" c={BLUE}/>],["PO-45809","18 Janv. 2025","$12 500",<B t="En préparation" c={AMBER}/>],["PO-45798","15 Janv. 2025","$25 000",<B t="En cours" c={GREEN}/>]]}/>;
 if(type==="SUPINV")return <Rows rows={[["N° Facture","Montant","Échéance","Statut"],["INV-7789","$48 000","05 Févr.",<B t="En attente" c={AMBER}/>],["INV-7783","$12 500","28 Janv.",<B t="En attente" c={AMBER}/>],["INV-7776","$25 000","20 Janv.",<B t="Payée" c={GREEN}/>]]}/>;
 if(type==="MSGS")return <Rows rows={[["✉️ Confirmation de commande PO-45521","20 Janv."],["✉️ Modification du délai – PO-45798","18 Janv."],["✉️ Demande de document qualité","17 Janv."]]}/>;
 if(type==="SO")return <Rows rows={[["N° Commande","Date","Montant","Statut"],["SO-10245","18 Janv. 2025","$56 000",<B t="En cours" c={AMBER}/>],["SO-10228","10 Janv. 2025","$24 500",<B t="Livrée" c={GREEN}/>],["SO-10210","05 Janv. 2025","$17 000",<B t="Clôturée" c={BLUE}/>]]}/>;
 if(type==="PRESTA")return <Rows rows={[["Maintenance équipement",<B t="En cours" c={AMBER}/>],["Support technique",<B t="Planifiée" c={BLUE}/>]]}/>;
 if(type==="CLINV")return <Rows rows={[["Facture N°","Montant","Statut"],["INV-9832 · Fiscalisée ✓","$56 000",<B t="À payer" c={AMBER}/>],["INV-9821 · Fiscalisée ✓","$24 500",<B t="Payée" c={GREEN}/>],["INV-9815 · Fiscalisée ✓","$17 000",<B t="Payée" c={GREEN}/>]]}/>;
 if(type==="CLAIMS")return <Rows rows={[["RC-5587 – Délai de livraison",<B t="En traitement" c={AMBER}/>],["RC-5579 – Conformité produit",<B t="Résolue" c={GREEN}/>]]}/>;
 return null;
}
export default function Home(){
 const [role,setRole]=useState("CEO");const [menu,setMenu]=useState("Accueil");const d=S[role];
 const card={background:"#fff",borderRadius:14,padding:20,boxShadow:"0 2px 12px rgba(10,35,66,.07)"};
 return <main style={{fontFamily:"Arial,sans-serif",background:BG,minHeight:"100vh",color:NAVY,display:"flex"}}>
  <aside style={{background:NAVY,color:"#fff",width:230,padding:"22px 16px",boxSizing:"border-box",flexShrink:0}}>
   <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:26}}><span style={{fontSize:34}}>🌀</span><b style={{fontSize:19,lineHeight:1.15}}>Smart<br/>Business 360</b></div>
   {d.menu.map((m)=><button key={m} onClick={()=>setMenu(m)} style={{display:"block",width:"100%",textAlign:"left",color:"#fff",border:"none",cursor:"pointer",padding:"11px 14px",borderRadius:9,margin:"4px 0",fontSize:15,background:menu===m?BLUE:"transparent",fontWeight:menu===m?"bold":"normal"}}>{m}</button>)}
   <p style={{fontSize:12,opacity:.8,marginTop:28}}>Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2C94C",fontWeight:"bold"}}>Effective IT</a></p>
  </aside>
  <section style={{flex:1,padding:"18px 26px",boxSizing:"border-box",minWidth:0}}>
   <div style={{display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
    <span style={{background:NAVY,color:"#fff",fontWeight:"bold",fontSize:20,padding:"12px 34px",borderRadius:14,margin:"0 auto"}}>{d.pill}</span>
    <span style={{border:"1px solid #D5DEE9",background:"#fff",padding:"8px 14px",borderRadius:9}}>FR ▾</span><span>🔔</span><span>👤 <b>{role}</b></span>
   </div>
   <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"16px 0 4px"}}>{Object.keys(S).map(r=><button key={r} onClick={()=>{setRole(r);setMenu("Accueil")}} style={{padding:"8px 16px",borderRadius:20,border:"1px solid #D5DEE9",cursor:"pointer",fontWeight:"bold",background:role===r?NAVY:"#fff",color:role===r?"#fff":NAVY}}>{r}</button>)}</div>
   <p style={{color:"#567",fontSize:14}}>{d.crumb}  &gt;  <b>{menu}</b></p>{menu!=="Accueil"&&<div style={{...card,marginBottom:16}}><h2 style={{marginTop:0}}>{menu}</h2><p style={{color:"#567"}}>Module {menu} — {role}. Données de démonstration liées au tableau de bord {role} : devis, commandes, factures normalisées, paiements USD/CDF et approbations selon la logique métier SB360.</p><button onClick={()=>setMenu("Accueil")} style={{background:BLUE,color:"#fff",border:"none",padding:"10px 18px",borderRadius:9,fontWeight:"bold",cursor:"pointer"}}>← Retour au tableau de bord</button></div>}
   {d.hello&&<div style={{...card,display:"flex",gap:16,alignItems:"center",marginBottom:16}}><span style={{fontSize:42}}>👤</span><div style={{flex:1}}><b style={{fontSize:19}}>{d.hello[0]}</b><div style={{color:"#567"}}>{d.hello[1]}</div></div><b>{d.hello[2]}</b></div>}
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:16}}>
    {d.kpis.map(k=><div key={k[1]} style={{...card,display:"flex",gap:14,alignItems:"center"}}><span style={{fontSize:34}}>{k[0]}</span><div><div style={{fontSize:14}}>{k[1]}</div><b style={{fontSize:24}}>{k[2]}</b><div style={{fontSize:13,color:"#567"}}>{k[3]}</div></div></div>)}
   </div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(380px,1fr))",gap:16,marginTop:16}}>
    {d.panels.map(p=><div key={p[0]} style={card}><h3 style={{marginTop:0}}>{p[0]}</h3><Panel type={p[1]}/></div>)}
   </div>
   <p style={{color:"#678",fontSize:13,marginTop:22}}>Copyright (c) 2026 Smart Business 360 · Démo, données fictives · USD/CDF</p>
  </section>
 </main>
}
