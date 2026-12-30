
import Head from 'next/head';
import {useState,useEffect} from 'react';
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
 const [showTop,setShowTop]=useState(false);const slides=[["/hero.jpg","Pilotez toute votre entreprise, à 360°."],["/hero-2.jpg","Commandes et livraisons suivies en temps réel."],["/hero-3.jpg","Vendez, facturez et encaissez sans friction."],["/hero-4.jpg","Vos finances claires, partout, à tout moment."]];const [slide,setSlide]=useState(0);
 useEffect(()=>{const t=setInterval(()=>setSlide(s=>(s+1)%4),5000);return ()=>clearInterval(t);},[]);const [sf,setSf]=useState({fullName:"",companyName:"",email:"",phone:"",plan:"Pro",message:""});const [smsg,setSmsg]=useState("");
 async function submitSignup(e){e.preventDefault();setSmsg("Envoi…");const r=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(sf)});const d=await r.json();if(r.ok){setSmsg("✅ Demande reçue! Nous vous contactons sur WhatsApp pour activer votre compte.");setSf({fullName:"",companyName:"",email:"",phone:"",plan:"Pro",message:""});}else setSmsg("⚠️ "+(d.error||"Erreur, réessayez."));}
 useEffect(()=>{const f=()=>setShowTop(window.scrollY>500);window.addEventListener('scroll',f);f();return ()=>window.removeEventListener('scroll',f);},[]);
 return <main style={{fontFamily:"Arial,sans-serif",color:NAVY,background:"#fff",margin:0}}>
 <Head><title>Smart Business 360 — Gérer · Grandir · Réussir</title><meta name="description" content="Plateforme de gestion d'entreprise pour la RDC: devis, commandes, factures TVA, Mobile Money, approbations, portails client et fournisseur."/><link rel="icon" href="/favicon.ico"/><link rel="apple-touch-icon" href="/icon-512.png"/></Head>
 <style>{`html{scroll-behavior:smooth}body{margin:0}.wrap{max-width:1180px;margin:0 auto;padding:0 22px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px}.nav a{color:#fff;text-decoration:none;font-weight:bold;font-size:15px}.btn{display:inline-block;padding:14px 28px;border-radius:11px;font-weight:bold;text-decoration:none;font-size:16px}details{background:#fff;border:1px solid #DCE6F2;border-radius:12px;padding:16px 20px;margin:10px 0}summary{font-weight:bold;cursor:pointer}@media(max-width:760px){.navlinks{display:none}.hero h1{font-size:34px!important}}`}</style>
 <header style={{background:NAVY,position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 14px rgba(0,0,0,.25)"}}>
  <div className="wrap" style={{display:"flex",alignItems:"center",gap:14,padding:"10px 22px"}}>
   <img src="/logo-icon.png" alt="Smart Business 360" style={{height:46}}/>
   <div style={{color:"#fff",lineHeight:1.1}}><b style={{fontSize:19}}>Smart Business <span style={{color:"#4FC3F7"}}>360</span></b><div style={{color:"#7ED491",fontSize:10,letterSpacing:2,fontWeight:"bold"}}>GÉRER · GRANDIR · RÉUSSIR</div></div>
   <nav className="nav navlinks" style={{marginLeft:"auto",display:"flex",gap:26}}>
    <a href="#modules">Modules</a><a href="#tarifs">Tarifs</a><a href="#roles">Rôles</a><a href="#comment">Comment ça marche</a><a href="#faq">FAQ</a><a href="/about">&Agrave; propos</a>
   </nav>
   <a href="#inscription" className="btn" style={{background:"transparent",color:"#fff",border:"2px solid #fff",padding:"9px 20px",marginLeft:18}}>S'inscrire</a><a href="/app" className="btn" style={{background:GREEN,color:"#fff",padding:"11px 22px",marginLeft:10}}>Se connecter</a>
  </div>
 </header>
 <section className="hero" style={{position:"relative",color:"#fff",overflow:"hidden"}}>
  {slides.map((s,i)=><div key={s[0]} style={{position:"absolute",inset:0,background:`linear-gradient(100deg,rgba(10,35,66,.94) 30%,rgba(10,35,66,.5)),url(${s[0]}) center/cover`,opacity:slide===i?1:0,transition:"opacity 1.2s ease"}}/>)}
  <div className="wrap" style={{padding:"96px 22px 104px",position:"relative",zIndex:2}}>
   <p style={{color:"#7ED491",fontWeight:"bold",letterSpacing:3,fontSize:13}}>PLATEFORME DE GESTION D'ENTREPRISE · RDC</p>
   <h1 style={{fontSize:54,lineHeight:1.08,margin:"14px 0",maxWidth:680,minHeight:118}}>{slides[slide][1]}</h1>
   <p style={{fontSize:19,lineHeight:1.55,maxWidth:620,opacity:.94}}>Devis, commandes, factures TVA, paiements Mobile Money, approbations, départements et portails client/fournisseur. Une seule plateforme, cinq rôles, zéro fichier perdu.</p>
   <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:30}}>
    <a href="/app" className="btn" style={{background:GREEN,color:"#fff"}}>Accéder à mon espace →</a>
    <a href="#inscription" className="btn" style={{background:"#fff",color:NAVY}}>S'inscrire</a><a href="#modules" className="btn" style={{background:"transparent",color:"#fff",border:"2px solid #fff"}}>Découvrir les modules</a>
   </div>
   <div style={{display:"flex",gap:34,flexWrap:"wrap",marginTop:52}}>
    {[["5","rôles connectés"],["9","modules intégrés"],["USD · CDF","double devise"],["16%","TVA RDC gérée"]].map(x=><div key={x[1]}><div style={{fontSize:30,fontWeight:"bold"}}>{x[0]}</div><div style={{opacity:.85,fontSize:14}}>{x[1]}</div></div>)}
   </div>
   <div style={{display:"flex",gap:10,alignItems:"center",marginTop:44}}>
    <button onClick={()=>setSlide((slide+3)%4)} aria-label="Slide précédent" style={{width:42,height:42,borderRadius:"50%",background:"rgba(255,255,255,.18)",color:"#fff",border:"1px solid rgba(255,255,255,.5)",fontSize:19,cursor:"pointer"}}>‹</button>
    {slides.map((s,i)=><button key={s[0]} onClick={()=>setSlide(i)} aria-label={"Slide "+(i+1)} style={{width:slide===i?34:12,height:12,borderRadius:8,border:"none",background:slide===i?"#2E9E5B":"rgba(255,255,255,.55)",cursor:"pointer",transition:"all .4s",padding:0}}/>)}
    <button onClick={()=>setSlide((slide+1)%4)} aria-label="Slide suivant" style={{width:42,height:42,borderRadius:"50%",background:"rgba(255,255,255,.18)",color:"#fff",border:"1px solid rgba(255,255,255,.5)",fontSize:19,cursor:"pointer"}}>›</button>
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

 <section id="tarifs" style={{background:"#fff",padding:"76px 0"}}>
  <div className="wrap">
   <p style={{color:GREEN,fontWeight:"bold",letterSpacing:3,fontSize:13,textAlign:"center"}}>TARIFS DE LANCEMENT</p>
   <h2 style={{textAlign:"center",fontSize:36,margin:"8px 0 12px"}}>Un prix simple, en dollars</h2>
   <p style={{textAlign:"center",color:"#567",margin:"0 auto 42px"}}>Par entreprise, par mois. Sans engagement.</p>
   <div className="grid">
    {[["Découverte","19",["1 entreprise","3 utilisateurs","Devis, commandes, factures","Paiements Mobile Money","Support WhatsApp"],false],
      ["Pro","49",["1 entreprise","15 utilisateurs","Tous les modules","Approbations et départements","Portails Client et Fournisseur","Rapports et export CSV"],true],
      ["Entreprise","99",["Utilisateurs illimités","Tous les modules","Audit et notifications avancés","Accompagnement prioritaire","Formation de votre équipe"],false]].map(p=>
     <div key={p[0]} style={{background:p[3]?NAVY:"#fff",color:p[3]?"#fff":NAVY,borderRadius:18,padding:32,boxShadow:"0 8px 28px rgba(10,35,66,.14)",border:p[3]?"none":"1px solid #DCE6F2",position:"relative"}}>
      {p[3]&&<span style={{position:"absolute",top:-14,left:"50%",transform:"translateX(-50%)",background:GREEN,color:"#fff",padding:"5px 16px",borderRadius:20,fontSize:12,fontWeight:"bold",letterSpacing:1}}>POPULAIRE</span>}
      <h3 style={{margin:"4px 0",fontSize:21}}>{p[0]}</h3>
      <div style={{fontSize:46,fontWeight:"bold",margin:"10px 0"}}>${p[1]}<span style={{fontSize:15,fontWeight:"normal",opacity:.75}}> / mois</span></div>
      <ul style={{listStyle:"none",padding:0,margin:"18px 0 26px",lineHeight:2,fontSize:15}}>{p[2].map(f=><li key={f}>✅ {f}</li>)}</ul>
      <a href="#inscription" className="btn" style={{background:GREEN,color:"#fff",display:"block",textAlign:"center"}}>Choisir {p[0]}</a>
     </div>)}
   </div>
   <div style={{textAlign:"center",marginTop:56}}>
    <h3 style={{fontSize:24,margin:"0 0 8px"}}>📱 Application mobile bientôt disponible</h3>
    <p style={{color:"#567",margin:"0 0 22px"}}>Smart Business 360 arrive sur Android et iPhone.</p>
    <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
     <span style={{background:"#000",color:"#fff",borderRadius:12,padding:"10px 22px",display:"inline-flex",gap:12,alignItems:"center",textAlign:"left"}}><span style={{fontSize:30}}>▶</span><span><small style={{display:"block",opacity:.8}}>BIENTÔT SUR</small><b style={{fontSize:19}}>Google Play</b></span></span>
     <span style={{background:"#000",color:"#fff",borderRadius:12,padding:"10px 22px",display:"inline-flex",gap:12,alignItems:"center",textAlign:"left"}}><span style={{fontSize:30}}></span><span><small style={{display:"block",opacity:.8}}>BIENTÔT SUR</small><b style={{fontSize:19}}>App Store</b></span></span>
    </div>
   </div>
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

 <section id="inscription" style={{background:BG,padding:"76px 0"}}>
  <div className="wrap" style={{maxWidth:760}}>
   <p style={{color:GREEN,fontWeight:"bold",letterSpacing:3,fontSize:13,textAlign:"center"}}>S'INSCRIRE</p>
   <h2 style={{textAlign:"center",fontSize:36,margin:"8px 0 12px"}}>Créez votre espace Smart Business 360</h2>
   <p style={{textAlign:"center",color:"#567",lineHeight:1.55,margin:"0 auto 34px"}}>Remplissez le formulaire, nous vérifions votre demande et nous vous contactons sur WhatsApp pour activer votre entreprise et votre compte CEO.</p>
   <form onSubmit={submitSignup} style={{background:"#fff",borderRadius:18,padding:32,boxShadow:"0 8px 28px rgba(10,35,66,.1)",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
    {[["Nom complet","fullName","text","Votre nom"],["Nom de l'entreprise","companyName","text","Ex: Kinshasa Trading SARL"],["Email","email","email","vous@entreprise.cd"],["Téléphone WhatsApp","phone","tel","+243 ..."]].map(f=>
     <label key={f[1]} style={{fontSize:14,fontWeight:"bold"}}>{f[0]}<input required type={f[2]} placeholder={f[3]} value={sf[f[1]]} onChange={e=>setSf({...sf,[f[1]]:e.target.value})} style={{display:"block",width:"100%",padding:13,marginTop:7,borderRadius:10,border:"1px solid #D5DEE9",boxSizing:"border-box",fontSize:15}}/></label>)}
    <label style={{fontSize:14,fontWeight:"bold"}}>Plan choisi<select value={sf.plan} onChange={e=>setSf({...sf,plan:e.target.value})} style={{display:"block",width:"100%",padding:13,marginTop:7,borderRadius:10,border:"1px solid #D5DEE9",boxSizing:"border-box",fontSize:15,background:"#fff"}}><option>Découverte</option><option>Pro</option><option>Entreprise</option></select></label>
    <label style={{fontSize:14,fontWeight:"bold"}}>Message (optionnel)<input value={sf.message} onChange={e=>setSf({...sf,message:e.target.value})} placeholder="Votre activité, ville…" style={{display:"block",width:"100%",padding:13,marginTop:7,borderRadius:10,border:"1px solid #D5DEE9",boxSizing:"border-box",fontSize:15}}/></label>
    <div style={{gridColumn:"1/-1"}}>{smsg&&<p style={{background:"#EEF7F0",border:"1px solid #BFE3CC",borderRadius:10,padding:"12px 16px",lineHeight:1.5}}>{smsg}</p>}
    <button className="btn" style={{background:GREEN,color:"#fff",border:"none",cursor:"pointer",width:"100%"}}>Envoyer ma demande d'inscription</button>
    <p style={{textAlign:"center",color:"#567",fontSize:14}}>Déjà un compte? <a href="/app" style={{color:BLUE,fontWeight:"bold"}}>Se connecter</a></p></div>
   </form>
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
   <nav className="nav" style={{marginLeft:"auto",display:"flex",gap:24}}><a href="#modules">Modules</a><a href="#roles">Rôles</a><a href="#faq">FAQ</a><a href="/about">&Agrave; propos</a><a href="/app">Connexion</a></nav>
  </div>
  <div className="wrap" style={{borderTop:"1px solid rgba(255,255,255,.2)",marginTop:28,paddingTop:18,fontSize:13,opacity:.85}}>© 2026 Smart Business 360 · Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2A93B",fontWeight:"bold",textDecoration:"none"}}>Effective IT</a></div>
 </footer>
 <a href="https://wa.me/13433226339?text=Bonjour%20Smart%20Business%20360%2C%20je%20veux%20une%20d%C3%A9mo" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="Discuter sur WhatsApp" style={{position:"fixed",left:22,bottom:22,width:56,height:56,borderRadius:"50%",background:"#25D366",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 6px 20px rgba(0,0,0,.3)",zIndex:50}}><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.83 9.83 0 1 1 8.38 4.63m8.42-18.3A11.82 11.82 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41"/></svg></a>
 {showTop&&<button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Retour en haut" title="Retour en haut" style={{position:"fixed",right:22,bottom:22,width:52,height:52,borderRadius:"50%",background:GREEN,color:"#fff",border:"none",fontSize:24,fontWeight:"bold",cursor:"pointer",boxShadow:"0 6px 20px rgba(0,0,0,.3)",zIndex:50}}>↑</button>}
 </main>;
}
