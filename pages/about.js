import Head from 'next/head';
import Link from 'next/link';

const modules = [
  ['Clients & Fournisseurs', 'Un référentiel unique, propre et partagé par toute l\u2019équipe.'],
  ['Devis & Commandes', 'Contrôle de marge automatique : une vente à perte est bloquée avant validation.'],
  ['Facturation normalisée', 'Factures conformes DGI, TVA 16%, suivi Fiscalisée / En attente.'],
  ['Paiements', 'USD et CDF, M-Pesa, Airtel Money et Orange Money, rapprochés à la facture.'],
  ['Approbations', 'Le CEO et les managers valident les décisions sensibles, avec traçabilité complète.'],
  ['Tableaux de bord', '5 portails dédiés : CEO, Manager, Employé, Fournisseur et Client.'],
];

const values = [
  ['Clarté', 'Le dirigeant voit ses chiffres réels, pas des estimations.'],
  ['Contrôle', 'Aucune dépense, aucun devis, aucune facture sans règle ni validation.'],
  ['Confiance', 'Des données tracées, des accès par rôle, une entreprise en ordre.'],
  ['Proximité', 'Conçu pour la RDC d\u2019abord : sa monnaie, sa fiscalité, ses usages.'],
];

export default function About() {
  return (
    <>
      <Head><title>À propos — Smart Business 360</title></Head>
      <main style={{fontFamily:'Inter, Arial, sans-serif', color:'#0f172a', background:'#fff'}}>
<style>{`html{scroll-behavior:smooth}body{margin:0}.wrap{max-width:1180px;margin:0 auto;padding:0 22px}.nav a{color:#fff;text-decoration:none;font-weight:bold;font-size:15px}.btn{display:inline-block;padding:14px 28px;border-radius:11px;font-weight:bold;text-decoration:none;font-size:16px}@media(max-width:760px){.navlinks{display:none}}`}</style>
<header style={{background:"#0A2342",position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 14px rgba(0,0,0,.25)"}}>
 <div className="wrap" style={{display:"flex",alignItems:"center",gap:14,padding:"10px 22px"}}>
  <a href="/" style={{display:"flex",alignItems:"center",gap:14,textDecoration:"none"}}><img src="/logo-icon.png" alt="Smart Business 360" style={{height:46}}/><div style={{color:"#fff",lineHeight:1.1}}><b style={{fontSize:19}}>Smart Business <span style={{color:"#4FC3F7"}}>360</span></b><div style={{color:"#7ED491",fontSize:10,letterSpacing:2,fontWeight:"bold"}}>G&Eacute;RER &middot; GRANDIR &middot; R&Eacute;USSIR</div></div></a>
  <nav className="nav navlinks" style={{marginLeft:"auto",display:"flex",gap:26}}><a href="/#modules">Modules</a><a href="/#tarifs">Tarifs</a><a href="/#roles">R&ocirc;les</a><a href="/#comment">Comment &ccedil;a marche</a><a href="/#faq">FAQ</a><a href="/about">&Agrave; propos</a></nav>
  <a href="/#inscription" className="btn" style={{background:"transparent",color:"#fff",border:"2px solid #fff",padding:"9px 20px",marginLeft:18}}>S'inscrire</a><a href="/app" className="btn" style={{background:"#2E9E5B",color:"#fff",padding:"11px 22px",marginLeft:10}}>Se connecter</a>
 </div>
</header>
        <section style={{background:'linear-gradient(135deg,#071a33,#0b2a52)', color:'#fff', padding:'72px 24px', textAlign:'center'}}>
          <p style={{color:'#22d3ee', letterSpacing:3, fontWeight:700}}>À PROPOS</p>
          <h1 style={{fontSize:44, margin:'12px auto', maxWidth:820}}>Une vision à 360° de votre entreprise</h1>
          <p style={{maxWidth:760, margin:'0 auto', lineHeight:1.7, color:'#dbeafe'}}>
            Smart Business 360 est une plateforme de gestion tout-en-un conçue d&apos;abord pour les
            entreprises de la RDC, puis pour l&apos;Afrique francophone. Clients, fournisseurs, devis,
            commandes, factures normalisées et paiements : tout est réuni, contrôlé et visible en temps réel.
          </p>
        </section>

        <section style={{maxWidth:1100, margin:'0 auto', padding:'56px 24px'}}>
          <h2>Pourquoi nous l&apos;avons créé</h2>
          <p style={{lineHeight:1.8, color:'#334155'}}>
            Trop d&apos;entreprises pilotent encore leur activité entre cahiers, fichiers Excel et messages WhatsApp.
            Résultat : des marges inconnues, des factures en retard, des paiements non rapprochés et des décisions prises à l&apos;aveugle.
            Smart Business 360 remplace ce désordre par un seul système, avec des règles claires et des approbations tracées.
          </p>

          <h2 style={{marginTop:48}}>Ce que la plateforme gère</h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:18}}>
            {modules.map(([t,d]) => (
              <article key={t} style={{border:'1px solid #e2e8f0', borderTop:'3px solid #06b6d4', borderRadius:14, padding:22}}>
                <h3 style={{marginTop:0}}>{t}</h3><p style={{color:'#475569', lineHeight:1.6}}>{d}</p>
              </article>
            ))}
          </div>

          <h2 style={{marginTop:48}}>Nos valeurs</h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:18}}>
            {values.map(([t,d]) => (
              <article key={t} style={{background:'#f8fafc', borderRadius:14, padding:22}}>
                <h3 style={{marginTop:0, color:'#0b2a52'}}>{t}</h3><p style={{color:'#475569', lineHeight:1.6}}>{d}</p>
              </article>
            ))}
          </div>

          <section style={{marginTop:56, background:'#071a33', color:'#fff', borderRadius:18, padding:36, textAlign:'center'}}>
            <h2>Notre vision</h2>
            <p style={{lineHeight:1.8, color:'#dbeafe', maxWidth:760, margin:'0 auto 24px'}}>
              Devenir la plateforme de gestion de référence des PME et entreprises africaines :
              née en RDC, pensée pour l&apos;Afrique, prête pour le monde.
            </p>
            <Link href="/" style={{background:'#06b6d4', color:'#fff', padding:'13px 26px', borderRadius:999, textDecoration:'none', fontWeight:700}}>
              Découvrir la plateforme
            </Link>
          </section>
        </section>

        <footer style={{background:"#0A2342",color:"#fff",padding:"44px 0 30px"}}>
 <div className="wrap" style={{display:"flex",gap:30,flexWrap:"wrap",alignItems:"center"}}>
  <img src="/logo-icon.png" alt="" style={{height:52}}/>
  <div><b>Smart Business 360</b><div style={{color:"#7ED491",fontSize:11,letterSpacing:2,fontWeight:"bold"}}>G&Eacute;RER &middot; GRANDIR &middot; R&Eacute;USSIR</div></div>
  <nav className="nav" style={{marginLeft:"auto",display:"flex",gap:24}}><a href="/#modules">Modules</a><a href="/#roles">R&ocirc;les</a><a href="/#faq">FAQ</a><a href="/about">&Agrave; propos</a><a href="/app">Connexion</a></nav>
 </div>
 <div className="wrap" style={{borderTop:"1px solid rgba(255,255,255,.2)",marginTop:28,paddingTop:18,fontSize:13,opacity:.85}}>&copy; 2026 Smart Business 360 &middot; Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2A93B",fontWeight:"bold",textDecoration:"none"}}>Effective IT</a></div>
</footer>
      </main>
    </>
  );
}