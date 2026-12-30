import {prisma} from "../../../lib/prisma";import jwt from "jsonwebtoken";import bcrypt from "bcryptjs";
export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 let u;try{u=jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return res.status(401).json({error:"Non autorisé"});}
 const {oldPassword,newPassword}=req.body||{};
 if(!newPassword||newPassword.length<8)return res.status(400).json({error:"Nouveau mot de passe 8 caractères minimum"});
 const user=await prisma.user.findUnique({where:{id:u.sub}});
 if(!user||!(await bcrypt.compare(String(oldPassword||""),user.passwordHash)))return res.status(401).json({error:"Ancien mot de passe incorrect"});
 await prisma.user.update({where:{id:user.id},data:{passwordHash:await bcrypt.hash(newPassword,10)}});
 return res.json({ok:true});
}
