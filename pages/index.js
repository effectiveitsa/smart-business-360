
import {useState} from "react";
const NAVY="#0B2C4A",CYAN="#0E7CC4",GOLD="#C9A227",BG="#EEF3F8";
const roles=["CEO","Manager","Employé","Fournisseur","Client"];
const data={
CEO:{title:"Tableau de bord global",sub:"Vue d'ensemble de l'entreprise",kpis:[["Chiffre d'affaires","$48,250","+12.5%"],["Marge nette","28.4%","+2.1%"],["Encaissements","$36,900","+8.3%"],["Factures en retard","$7,420","6 factures"]],list:[["Approbations en attente","Devis DEV-104 · PO-88 · Remise 15%"],["Alertes","Stock faible · Facture INV-002 en attente de fiscalisation"],["Top clients","ABC Mining · Congo BTP · Katanga Services"]]},
Manager:{title:"Mon département",sub:"Opérations — performance de l'équipe",kpis:[["Objectif département","82%","En bonne voie"],["Tâches terminées","46/58","Cette semaine"],["Devis en cours","9","$31,400"],["Retards","4","À traiter"]],list:[["Équipe","12 employés · 3 en mission terrain"],["Approbations","3 demandes en attente"],["KPI département","Livraison à temps 91%"]]},
"Employé":{title:"Mon espace",sub:"Mes tâches et objectifs du jour",kpis:[["Mes tâches","7","2 prioritaires"],["Terminées","5","Aujourd'hui"],["Mon objectif","76%","Ce mois"],["Messages","3","Non lus"]],list:[["Prioritaire","Préparer devis Client ABC — avant 14h"],["Réunion","Point équipe 10h00"],["Formation","Facture normalisée — module 2"]]},
Fournisseur:{title:"Mon portail fournisseur",sub:"Commandes et livraisons",kpis:[["Bons de commande","5","En cours"],["À livrer","3","Cette semaine"],["Factures payées","$18,200","Ce mois"],["En attente paiement","$4,600","2 factures"]],list:[["PO-88","$6,200 — Confirmer date de livraison"],["PO-91","$3,850 — Livraison partielle reçue"],["Paiement","Virement prévu vendredi"]]},
Client:{title:"Mon compte client",sub:"Devis, factures et paiements",kpis:[["Devis à approuver","2","$15,600"],["Factures dues","$7,420","1 en retard"],["Payé ce mois","$12,400","Merci"],["Commandes","4","En cours"]],list:[["DEV-104","$9,800 — Approuver en 1 clic"],["INV-2026-001","$12,400 — Fiscalisée ✓ TVA 16%"],["Paiement","M-Pesa · Airtel · Orange · Banque"]]}
};
export default function Home(){
 const [role,setRole]=useState("CEO"); const [price,setPrice]=useState(10000); const [cost,setCost]=useState(7200);
 const d=data[role]; const margin=price>0?(price-cost)/price*100:0; const blocked=margin<20;
 const card={background:"#fff",borderRadius:16,padding:20,boxShadow:"0 4px 20px rgba(11,44,74,.08)"};
 return <main style={{fontFamily:"Arial,sans-serif",background:BG,minHeight:"100vh",color:NAVY,display:"flex",flexWrap:"wrap"}}>
  <aside style={{background:NAVY,color:"#fff",padding:24,width:250,minHeight:"100vh",boxSizing:"border-box"}}>
   <h2 style={{margin:"0 0 4px"}}>Smart Business <span style={{color:GOLD}}>360</span></h2>
   <p style={{opacity:.85,fontSize:13}}>Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2C94C",fontWeight:"bold"}}>Effective IT</a></p>
   <p style={{fontSize:12,opacity:.7}}>Démo — données fictives<br/>Kinshasa · USD/CDF 2 850</p>
   {roles.map(r=><button key={r} onClick={()=>setRole(r)} style={{display:"block",width:"100%",textAlign:"left",margin:"8px 0",padding:"12px 14px",borderRadius:10,border:"none",cursor:"pointer",fontWeight:"bold",background:role===r?CYAN:"rgba(255,255,255,.12)",color:"#fff"}}>{r}</button>)}
   <p style={{fontSize:12,opacity:.75,marginTop:24}}>From Vision to Execution<br/>From Supply to Customer Cash<br/>From Data to Profit</p>
  </aside>
  <section style={{flex:1,minWidth:320,padding:24,boxSizing:"border-box"}}>
   <h1 style={{margin:"0 0 4px"}}>{d.title}</h1><p style={{marginTop:0,color:"#567"}}>{d.sub} · Rôle : {role}</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16,margin:"18px 0"}}>
    {d.kpis.map(k=><div key={k[0]} style={card}><small style={{color:"#678"}}>{k[0]}</small><h2 style={{margin:"8px 0 4px"}}>{k[1]}</h2><small style={{color:CYAN,fontWeight:"bold"}}>{k[2]}</small></div>)}
   </div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
    <div style={card}><h3>Performance</h3>{[65,82,74,91,86,95].map((v,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,margin:"8px 0"}}><small style={{width:34}}>{["Jan","Fév","Mar","Avr","Mai","Juin"][i]}</small><div style={{flex:1,background:"#E3EDF5",borderRadius:8}}><div style={{width:v+"%",background:i%2?GOLD:CYAN,height:16,borderRadius:8}}/></div><b>{v}%</b></div>)}
     {d.list.map(x=><p key={x[0]}><b>{x[0]}</b><br/><span style={{color:"#567"}}>{x[1]}</span></p>)}
    </div>
    <div style={card}><h3>Devis — Contrôle de marge</h3>
     <label>Prix de vente USD<input type="number" value={price} onChange={e=>setPrice(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0 12px",boxSizing:"border-box"}}/></label>
     <label>Coût direct USD<input type="number" value={cost} onChange={e=>setCost(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0 12px",boxSizing:"border-box"}}/></label>
     <h2 style={{color:blocked?"#C0392B":"#1E8449"}}>Marge : {margin.toFixed(1)}%</h2>
     <p>{blocked?"⛔ Bloqué : marge inférieure à 20% — approbation requise.":"✅ Autorisé : marge conforme, devis prêt à envoyer."}</p>
     <h3>Factures normalisées</h3>
     <p>INV-2026-001 — $12,400 — <b style={{color:"#1E8449"}}>Fiscalisée ✓</b></p>
     <p>INV-2026-002 — $5,800 — <b style={{color:"#B7950B"}}>En attente de fiscalisation</b></p>
     <p>Paiements : M-Pesa · Airtel Money · Orange Money · Banque</p>
    </div>
   </div>
   <p style={{color:"#678",fontSize:13,marginTop:20}}>Smart Business 360 · Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer">Effective IT</a> — Démonstration commerciale. Production : Next.js + NestJS + PostgreSQL + facture normalisée DGI.</p>
  </section></main>
}
