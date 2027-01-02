import Head from "next/head";import Header from "../components/Header";import Footer from "../components/Footer";
const S=[
["1. Qui sommes-nous","Smart Business 360 est une plateforme de gestion d\u0027entreprise \u00e9dit\u00e9e par Effective IT. Contact WhatsApp +1 343-322-6339."],
["2. Donn\u00e9es collect\u00e9es","Compte : nom, email, t\u00e9l\u00e9phone, entreprise (RCCM, NIF, ID Nat). Donn\u00e9es m\u00e9tier que vous saisissez : clients, fournisseurs, produits, devis, commandes, factures, paiements, projets. Journal d\u0027audit des actions importantes."],
["3. Utilisation","Vos donn\u00e9es servent uniquement \u00e0 faire fonctionner votre espace de gestion, g\u00e9n\u00e9rer vos documents et assurer le support. Nous ne vendons pas vos donn\u00e9es et ne les utilisons pas pour la publicit\u00e9."],
["4. Isolation","Chaque entreprise est isol\u00e9e : vos donn\u00e9es ne sont visibles que par les utilisateurs de votre entreprise, selon leur r\u00f4le."],
["5. H\u00e9bergement et s\u00e9curit\u00e9","Application et base de donn\u00e9es PostgreSQL h\u00e9berg\u00e9es sur infrastructure cloud s\u00e9curis\u00e9e, connexions chiffr\u00e9es HTTPS, mots de passe hach\u00e9s."],
["6. Conservation","Vos donn\u00e9es sont conserv\u00e9es tant que votre compte existe. En cas d\u0027expiration d\u0027abonnement, le compte passe en lecture seule, rien n\u0027est supprim\u00e9."],
["7. Vos droits","Vous pouvez demander l\u0027acc\u00e8s, la correction ou la suppression de vos donn\u00e9es via WhatsApp +1 343-322-6339. Suppression trait\u00e9e sous 30 jours."],
["8. Cookies et stockage local","Nous utilisons uniquement le stockage local n\u00e9cessaire \u00e0 votre session de connexion. Aucun cookie publicitaire."],
["9. Modifications","Cette politique peut \u00e9voluer ; la version en vigueur est celle publi\u00e9e sur cette page. Derni\u00e8re mise \u00e0 jour : 2 janvier 2027."]];
export default function Privacy(){
 return <><Header/><main style={{fontFamily:"Arial,sans-serif",color:"#0A2342",maxWidth:820,margin:"0 auto",padding:"32px 20px 60px",lineHeight:1.7}}>
 <Head><title>Politique de confidentialit\u00e9 - Smart Business 360</title></Head>
 <a href="/" style={{color:"#0EA5E9",fontWeight:"bold",textDecoration:"none"}}>\u2190 Smart Business 360</a>
 <h1 style={{fontSize:32}}>Politique de confidentialit\u00e9</h1>
 {S.map(x=><section key={x[0]}><h2 style={{fontSize:20,marginTop:26}}>{x[0]}</h2><p style={{color:"#334155"}}>{x[1]}</p></section>)}
 <p style={{marginTop:36,color:"#64748B",fontSize:14}}>Powered by Effective IT - Build. Manage. Grow.</p>
 </main><Footer/></>;
}
