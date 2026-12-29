
import {useState} from "react";
export default function Home(){
 const [price,setPrice]=useState(10000); const [cost,setCost]=useState(7200);
 const margin=price>0?((price-cost)/price*100):0; const blocked=margin<20;
 const card={background:"#fff",borderRadius:16,padding:20,boxShadow:"0 4px 20px rgba(0,0,0,.08)"};
 return (<main style={{fontFamily:"Arial",background:"#EEF6FB",minHeight:"100vh",padding:24,color:"#0B2C4A"}}>
  <header style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><h1 style={{margin:0}}>Smart Business 360</h1><p>Effective IT · Build. Manage. Grow. · Démo — données fictives</p></div><b>USD / CDF 2 850</b></header>
  <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,margin:"20px 0"}}>
   {[["Chiffre d'affaires","$48,250"],["Marge nette","28.4%"],["Encaissements","$36,900"],["Factures en retard","$7,420"]].map(x=><div key={x[0]} style={card}><small>{x[0]}</small><h2>{x[1]}</h2></div>)}
  </section>
  <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
   <div style={card}><h3>Devis — Contrôle de marge</h3>
    <label>Prix de vente USD<br/><input type="number" value={price} onChange={e=>setPrice(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0"}}/></label>
    <label>Coût direct USD<br/><input type="number" value={cost} onChange={e=>setCost(+e.target.value)} style={{width:"100%",padding:10,margin:"6px 0"}}/></label>
    <h2 style={{color:blocked?"#C0392B":"#1E8449"}}>Marge : {margin.toFixed(1)}%</h2>
    <p>{blocked?"⛔ Bloqué : marge inférieure à 20% — approbation manager/CEO requise.":"✅ Autorisé : marge conforme, devis prêt à envoyer."}</p></div>
   <div style={card}><h3>Factures normalisées</h3>
    <p>INV-2026-001 — $12,400 — <b style={{color:"#1E8449"}}>Fiscalisée ✓</b><br/><small>N° fiscal DGI (démo) · TVA 16%</small></p>
    <p>INV-2026-002 — $5,800 — <b style={{color:"#B7950B"}}>En attente de fiscalisation</b></p>
    <p>INV-2026-003 — $3,200 — <b>Brouillon</b></p>
    <h3>Paiements</h3><p>M-Pesa $2,000 · Airtel Money $1,500 · Orange Money $900 · Banque $8,000</p></div>
   <div style={card}><h3>Approbations en attente</h3><p>Devis DEV-104 — remise 15% — Manager</p><p>Bon de commande PO-88 — $6,200 — CEO</p><p>Facture en retard — Client ABC — Relance WhatsApp</p></div>
  </section></main>)}
