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

        <footer style={{textAlign:'center', padding:28, color:'#64748b', borderTop:'1px solid #e2e8f0'}}>
          Copyright (c) 2026 Smart Business 360 · Powered by{' '}
          <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:'#0891b2', fontWeight:700}}>Effective IT</a>
        </footer>
      </main>
    </>
  );
}