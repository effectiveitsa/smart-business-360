import {useEffect,useState} from "react";
export default function App({Component,pageProps}){
 const [promptEvent,setPromptEvent]=useState(null);
 useEffect(()=>{
  if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw.js").catch(()=>{});}
  const h=e=>{e.preventDefault();setPromptEvent(e);};
  window.addEventListener("beforeinstallprompt",h);
  return ()=>window.removeEventListener("beforeinstallprompt",h);
 },[]);
 async function install(){if(!promptEvent)return;promptEvent.prompt();await promptEvent.userChoice;setPromptEvent(null);}
 return <><Component {...pageProps}/>{promptEvent&&<button onClick={install} style={{position:"fixed",bottom:18,left:18,zIndex:9999,background:"rgba(22,163,74,0.72)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",color:"#fff",border:"none",padding:"14px 20px",borderRadius:30,fontWeight:"bold",fontSize:15,boxShadow:"0 8px 24px rgba(0,0,0,.3)",cursor:"pointer"}}>?? Installer l'app SB360</button>}</>;
}
