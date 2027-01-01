export default function Footer(){return(
<footer style={{background:"#0A2342",color:"#fff",padding:"44px 0 30px"}}>
 <div className="wrap" style={{display:"flex",gap:30,flexWrap:"wrap",alignItems:"center"}}>
  <img src="/logo-icon.png" alt="" style={{height:52}}/>
  <div><b>Smart Business 360</b><div style={{color:"#7ED491",fontSize:11,letterSpacing:2,fontWeight:"bold"}}>G&Eacute;RER &middot; GRANDIR &middot; R&Eacute;USSIR</div></div>
  <nav className="nav footnav" style={{marginLeft:"auto",display:"flex",gap:24,flexWrap:"wrap",justifyContent:"flex-end"}}><a href="/#modules">Modules</a><a href="/#tarifs">Tarifs</a><a href="/#roles">R&ocirc;les</a><a href="/#faq">FAQ</a><a href="/about">&Agrave; propos</a><a href="/#inscription">Inscription</a><a href="/app">Connexion</a><a href="/manuals/manuel-utilisateur-fr.pdf" target="_blank" rel="noreferrer">Manuel FR</a><a href="/manuals/user-manual-en.pdf" target="_blank" rel="noreferrer">Manual EN</a></nav>
 </div>
 <div className="wrap" style={{borderTop:"1px solid rgba(255,255,255,.2)",marginTop:28,paddingTop:18,fontSize:13,opacity:.85}}>&copy; 2026 Smart Business 360 &middot; Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noreferrer" style={{color:"#F2A93B",fontWeight:"bold",textDecoration:"none"}}>Effective IT</a></div>
</footer>)}
