import {prisma} from "../../../lib/prisma";import bcrypt from "bcryptjs";import jwt from "jsonwebtoken";
export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 const {email,password}=req.body||{};
 const user=await prisma.user.findUnique({where:{email:String(email||"").toLowerCase()}});
 if(!user||!(await bcrypt.compare(String(password||""),user.passwordHash)))return res.status(401).json({error:"Email ou mot de passe incorrect"});
 if(user.isActive===false)return res.status(403).json({error:"Compte désactivé, contactez le CEO"});
 const firstCo=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});const isPlatformAdmin=user.role==="CEO"&&!!firstCo&&user.companyId===firstCo.id;
 const token=jwt.sign({sub:user.id,email:user.email,role:user.role,companyId:user.companyId},process.env.JWT_SECRET||"dev-secret-change-me",{expiresIn:"7d"});
 return res.json({token,user:{id:user.id,email:user.email,fullName:user.fullName,role:user.role,isPlatformAdmin}});
}
