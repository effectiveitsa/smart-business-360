
import Head from 'next/head';
const NAVY="#0A2342",BLUE="#1565D8",GREEN="#2E9E5B",BG="#F4F7FB";
const modules=[
["🧾","Devis intelligents","Créez un devis, la marge est calculée automatiquement. Marge saine approuvée, marge faible envoyée en validation CEO."],
["🛒","Commandes clients & fournisseurs","Du devis à la commande de vente et d'achat, suivi des livraisons jusqu'à la réception."],
["💰","Factures & TVA RDC","Facturation HT, TVA 16%, 8%, 5%, 1% ou 0%, TTC automatique, en USD et CDF au taux de votre entreprise."],
["📱","Paiements Mobile Money","M-Pesa, Orange Money, Airtel Money, banque ou espèces. Reste à payer suivi en temps réel."],
["✅","Approbations & décisions","Demandes d'achat, budget et dépenses validées par le Manager ou le CEO, avec notification immédiate."],
["🏢","Départements & budgets","Commercial, Finance et vos départements, chacun avec son budget et son responsable."],
["👥","Portails Client & Fournisseur","Vos clients voient leurs commandes et factures. Vos fournisseurs voient leurs commandes et livraisons."],
["🔔","Notifications & audit","Chaque action importante est notifiée et tracée: qui a fait quoi, et quand."],
["📊","Rapports & finances","Chiffre d'affaires, encaissé, reste à recouvrer, export CSV pour votre comptabilité."]];
const roles=[
["👑","CEO","Vision globale, KPI, finances, décisions finales, audit complet."],
["🧭","Manager","Équipe, départements, approbations, opérations quotidiennes."],
["💼","Employé","Devis, commandes, clients, tâches de son département."],
["🚚","Fournisseur","Ses commandes d'achat, livraisons et paiements reçus."],
["🤝","Client","Ses devis, commandes, factures et paiements, en toute transparence."]];
const faqs=[
["Smart Business 360 est-il adapté à la RDC?","Oui: TVA congolaise, USD et CDF avec taux configurable, Mobile Money, RCCM, NIF et ID Nat sur votre profil entreprise."],
["Qui peut se connecter?","Cinq rôles: CEO, Manager, Employé, Fournisseur et Client. Chacun voit uniquement ce qui le concerne."],
["Mes données sont-elles en sécurité?","Connexion protégée, mots de passe chiffrés, journal d'audit de chaque action sensible, base de données cloud sauvegardée."],
["Puis-je commencer petit?","Oui. Commencez avec les devis et factures, ajoutez départements, approbations et portails quand votre équipe grandit."]];
export default function Landing(){
 return <main style={{fontFamily:"Arial,sans-serif",color:NAVY,background:"#fff",margin:0}}>
 <Head><title>Smart Business 360 — Gérer · Grandir · Réussir</title><meta name="description" content="Plateforme de gestion d'entreprise pour la RDC: devis, commandes, factures TVA, Mobile Money, approbations, portails client et fournisseur."/><link rel="icon" href="/favicon.ico"/><link rel="apple-touch-icon" href="/icon-512.png"/></Head>
 <style>{`html{scroll-behavior:smooth}body{margin:0}.wrap{max-width:1180px;margin:0 auto;padding:0 22px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px}.nav a{color:#fff;text-decoration:none;font-weight:bold;font-size:15px}.btn{display:inline-block;padding:14px 28px;border-radius:11px;font-weight:bold;text-decoration:none;font-size:16px}details{background:#fff;border:1px solid #DCE6F2;border-radius:12px;padding:16px 20px;margin:10px 0}summary{font-weight:bold;cursor:pointer}@media(max-width:760px){.navlinks{display:none}.hero h1{font-size:34px!important}}`}</style>
 <header style={{background:NAVY,position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 14px rgba(0,0,0,.25)"}}>
  <div className="wrap" style={{display:"flex",alignItems:"center",gap:14,padding:"10px 22px"}}>
   <img src="/logo-icon.png" alt="Smart Business 360" style={{height:46}}/>
   <div style={{color:"#fff",lineHeight:1.1}}><b style={{fontSize:19}}>Smart Business <span style={{color:"#4FC3F7"}}>360</span></b><div style={{color:"#7ED491",fontSize:10,letterSpacing:2,fontWeight:"bold"}}>GÉRER · GRANDIR · RÉUSSIR</div></div>
   <nav className="nav navlinks" style={{marginLeft:"auto",display:"flex",gap:26}}>
    <a href="#modules">Modules</a><a href="#roles">Rôles</a><a href="#comment">Comment ça marche</a><a href="#faq">FAQ</a>
   </nav>
   <a href="/app" className="btn" style={{background:GREEN,color:"#fff",padding:"11px 22px",marginLeft:18}}>Se connecter</a>
  </div>
 </header>
 <section className="hero" style={{background:`linear-gradient(100deg,rgba(10,35,66,.94) 30%,rgba(10,35,66,.55)),url(/hero.jpg) center/cover`,color:"#fff"}}>
  <div className="wrap" style={{padding:"96px 22px 104px"}}>
   <p style={{color:"#7ED491",fontWeight:"bold",letterSpacing:3,fontSize:13}}>PLATEFORME DE GESTION D'ENTREPRISE · RDC</p>
   <h1 style={{fontSize:54,lineHeight:1.08,margin:"14px 0",maxWidth:680}}>Pilotez toute votre entreprise, à 360°.</h1>
   <p style={{fontSize:19,lineHeight:1.55,maxWidth:620,opacity:.94}}>Devis, commandes, factures TVA, paiements Mobile Money, approbations, départements et portails client/fournisseur. Une seule plateforme, cinq rôles, zéro fichier perdu.</p>
   <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:30}}>
    <a href="/app" className="btn" style={{background:GREEN,color:"#fff"}}>Accéder à mon espace →</a>
    <a href="#modules" className="btn" style={{background:"transparent",color:"#fff",border:"2px solid #fff"}}>Découvrir les modules</a>
   </div>
   <div style={{display:"flex",gap:34,flexWrap:"wrap",marginTop:52}}>
    {[["5","rôles connectés"],["9","modules intégrés"],["USD · CDF","double devise"],["16%","TVA RDC gérée"]].map(x=><div key={x[1]}><div style={{fontSize:30,fontWeight:"bold"}}>{x[0]}</div><div style={{opacity:.85,fontSize:14}}>{x[1]}</div></div>)}
   </div>
  </div>
 </section>
 <section id="modules" style={{background:BG,padding:"76px 0"}}>
  <div className="wrap">
   <p style={{color:GREEN,fontWeight:"bold",letterSpacing:3,fontSize:13,textAlign:"center"}}>TOUT EST CONNECTÉ</p>
   <h2 style={{textAlign:"center",fontSize:36,margin:"8px 0 12px"}}>Les modules qui font tourner votre business</h2>
   <p style={{textAlign:"center",color:"#567",maxWidth:640,margin:"0 auto 42px",lineHeight:1.55}}>Un devis approuvé devient une commande, puis une facture, puis un paiement. Chaque étape notifie les bonnes personnes et laisse une trace.</p>
   <div className="grid">{modules.map(m=><div key={m[1]} style={{background:"#fff",borderRadius:16,padding:26,boxShadow:"0 4px 18px rgba(10,35,66,.07)",borderTop:`4px solid ${GREEN}`}}><div style={{fontSize:36}}>{m[0]}</div><h3 style={{margin:"12px 0 8px",fontSize:19}}>{m[1]}</h3><p style={{color:"#567",lineHeight:1.55,margin:0,fontSize:15}}>{m[2]}</p></div>)}</div>
  </div>
 </section>
 <section id="roles" style={{padding:"76px 0"}}>
  <div className="wrap">
   <p style={{color:GREEN,fontWeight:"bold",letterSpacing:3,fontSize:13,textAlign:"center"}}>CHACUN SON ESPACE</p>
   <h2 style={{textAlign:"center",fontSize:36,margin:"8px 0 42px"}}>Cinq rôles, une seule vérité</h2>
   <div className="grid">{roles.map(r=><div key={r[1]} style={{background:NAVY,color:"#fff",borderRadius:16,padding:26}}><div style={{fontSize:36}}>{r[0]}</div><h3 style={{margin:"12px 0 8px"}}>{r[1]}</h3><p style={{opacity:.88,lineHeight:1.55,margin:0,fontSize:15}}>{r[2]}</p></div>)}</div>
  </div>
 </section>
 <section id="comment" style={{background:BG,padding:"76px 0"}}>
  <div className="wrap">
   <h2 style={{textAlign:"center",fontSize:36,margin:"0 0 42px"}}>Comment ça marche</h2>
   <div className="grid">
    {[["1","Créez votre entreprise","RCCM, NIF, ID Nat, devise et taux USD/CDF. Votre identité apparaît sur vos documents."],["2","Invitez votre équipe","CEO, Manager, Employés, et liez vos clients et fournisseurs à leurs portails."],["3","Vendez et encaissez","Devis, commande, facture TVA, paiement Mobile Money, rapports en temps réel."]].map(s=><div key={s[0]} style={{background:"#fff",borderRadius:16,padding:28,textAlign:"center",boxShadow:"0 4px 18px rgba(10,35,66,.07)"}}><div style={{width:54,height:54,borderRadius:"50%",background:BLUE,color:"#fff",fontSize:24,fontWeight:"bold",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}>{s[0]}</div><h3>{s[1]}</h3><p style={{color:"#567",lineHeight:1.55}}>{s[2]}</p></div>)}
   </div>
   <div style={{background:NAVY,borderRadius:20,color:"#fff",padding:"44px 34px",marginTop:52,textAlign:"center"}}>
    <h2 style={{fontSize:32,margin:"0 0 12px"}}>Prêt à gérer, grandir et réussir?</h2>
    <p style={{opacity:.9,lineHeight:1.55,maxWidth:560,margin:"0 auto 26px"}}>Connectez-vous à votre espace Smart Business 360 et voyez votre entreprise en un coup d'œil.</p>
    <a href="/app" className="btn" style={{background:GREEN,color:"#fff"}}>Se connecter →</a>
   </div>
  </div>
 </section>
 <section id="faq" style={{padding:"76px 0"}}>
  <div className="wrap" style={{maxWidth:820}}>
   <h2 style={{textAlign:"center",fontSize:36,margin:"0 0 34px"}}>Questions fréquentes</h2>
   {faqs.map(f=><details key={f[0]}><summary>{f[0]}</summary><p style={{color:"#567",lineHeight:1.6}}>{f[1]}</p></details>)}
  </div>
 </section>
 <footer style={{background:NAVY,color:"#fff",padding:"44px 0 30px"}}>
  <div className="wrap" style={{display:"flex",gap:30,flexWrap:"wrap",alignItems:"center"}}>
   <img src="/logo-icon.png" alt="" style={{height:52}}/>
   <div><b>Smart Business 360</b><div style={{color:"#7ED491",fontSize:11,letterSpacing:2,fontWeight:"bold"}}>GÉRER · GRANDIR · RÉUSSIR</div></div>
   <nav className="nav" style={{marginLeft:"auto",display:"flex",gap:24}}><a href="#modules">Modules</a><a href="#roles">Rôles</a><a href="#faq">FAQ</a><a href="/app">Connexion</a></nav>
  </div>
  <div className="wrap" style={{borderTop:"1px solid rgba(255,255,255,.2)",marginTop:28,paddingTop:18,fontSize:13,opacity:.85}}>© 2026 Smart Business 360 · Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2A93B",fontWeight:"bold",textDecoration:"none"}}>Effective IT</a></div>
 </footer>
 </main>;
}
