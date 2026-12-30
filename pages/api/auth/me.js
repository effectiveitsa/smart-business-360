import jwt from "jsonwebtoken";
export default function handler(req,res){
 const h=req.headers.authorization||"";const token=h.replace("Bearer ","");
 try{const d=jwt.verify(token,process.env.JWT_SECRET||"dev-secret-change-me");return res.json({user:d});}
 catch{return res.status(401).json({error:"Non autorise"});}
}
