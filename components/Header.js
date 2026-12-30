export default function Header(){return(<>
<style>{`html{scroll-behavior:smooth}body{margin:0}.wrap{max-width:1180px;margin:0 auto;padding:0 22px}.nav a{color:#fff;text-decoration:none;font-weight:bold;font-size:15px}.btn{display:inline-block;padding:14px 28px;border-radius:11px;font-weight:bold;text-decoration:none;font-size:16px}@media(max-width:760px){.navlinks{display:none}}`}</style>
<header style={{background:"#0A2342",position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 14px rgba(0,0,0,.25)"}}>
 <div className="wrap" style={{display:"flex",alignItems:"center",gap:14,padding:"10px 22px"}}>
  <a href="/" style={{display:"flex",alignItems:"center",gap:14,textDecoration:"none"}}><img src="/logo-icon.png" alt="Smart Business 360" style={{height:46}}/><div style={{color:"#fff",lineHeight:1.1}}><b style={{fontSize:19}}>Smart Business <span style={{color:"#4FC3F7"}}>360</span></b><div style={{color:"#7ED491",fontSize:10,letterSpacing:2,fontWeight:"bold"}}>G&Eacute;RER &middot; GRANDIR &middot; R&Eacute;USSIR</div></div></a>
  <nav className="nav navlinks" style={{marginLeft:"auto",display:"flex",gap:26}}><a href="/#modules">Modules</a><a href="/#tarifs">Tarifs</a><a href="/#roles">R&ocirc;les</a><a href="/#comment">Comment &ccedil;a marche</a><a href="/#faq">FAQ</a><a href="/about">&Agrave; propos</a></nav>
  <a href="/#inscription" className="btn" style={{background:"transparent",color:"#fff",border:"2px solid #fff",padding:"9px 20px",marginLeft:18}}>S'inscrire</a><a href="/app" className="btn" style={{background:"#2E9E5B",color:"#fff",padding:"11px 22px",marginLeft:10}}>Se connecter</a>
 </div>
</header></>)}
