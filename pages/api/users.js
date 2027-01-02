import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";import bcrypt from "bcryptjs";import {audit} from "../../lib/audit";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
const sel={id:true,email:true,fullName:true,role:true,isActive:true,clientId:true,supplierId:true,createdAt:true};
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(u.role!=="CEO"&&req.method!=="PATCH")return res.status(403).json({error:"Reserve au CEO"});
 if(req.method==="GET"){const users=await prisma.user.findMany({where:{companyId:u.companyId},select:sel,orderBy:{createdAt:"asc"}});return res.json({users});}
 if(req.method==="POST"){
  const b=req.body||{};const email=String(b.email||"").toLowerCase().trim();
  if(!b.fullName||!email||!b.password||b.password.length<8)return res.status(400).json({error:"Nom, email et mot de passe 8 caractères minimum requis"});
  if(!["CEO","MANAGER","EMPLOYE","FOURNISSEUR","CLIENT"].includes(b.role))return res.status(400).json({error:"Rôle invalide"});
  const comp=await prisma.company.findUnique({where:{id:u.companyId}});const firstC=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});const limits={ESSAI:10,STARTER:3,BUSINESS:10,PREMIUM:9999};const lim=limits[comp.plan]||3;if(!firstC||firstC.id!==u.companyId){const cnt=await prisma.user.count({where:{companyId:u.companyId,isActive:true}});if(cnt>=lim)return res.status(403).json({error:"Limite du plan "+comp.plan+" atteinte ("+lim+" utilisateurs). Passez au plan sup�rieur sur WhatsApp +1 343-322-6339"});}
  const exists=await prisma.user.findUnique({where:{email}});
  if(exists)return res.status(400).json({error:"Email déjà utilisé"});
  const data={fullName:b.fullName,companyId:u.companyId,role:b.role,isActive:true};
  data.email=email;data.passwordHash=await bcrypt.hash(b.password,10);
  const user=await prisma.user.create({data,select:sel});
  await audit(u,"USER_CREATED",user.email+" "+user.role);
  return res.json({user});
 }
 if(req.method==="PATCH"){
  const b=req.body||{};
  const existing=await prisma.user.findUnique({where:{id:b.id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Utilisateur introuvable"});
  if(existing.id===u.sub&&b.isActive===false)return res.status(400).json({error:"Vous ne pouvez pas désactiver votre propre compte CEO"});
  if(u.role!=="CEO"&&b.id!==u.sub)return res.status(403).json({error:"Non autorise"});const data={};if(b.fullName!==undefined){const fn=String(b.fullName).trim();if(fn.length<2)return res.status(400).json({error:"Nom trop court"});data.fullName=fn;}
  if(b.clientId!==undefined){if(b.clientId){const c=await prisma.client.findUnique({where:{id:b.clientId}});if(!c||c.companyId!==u.companyId)return res.status(404).json({error:"Client introuvable"});}data.clientId=b.clientId||null;}
  if(b.supplierId!==undefined){if(b.supplierId){const s=await prisma.supplier.findUnique({where:{id:b.supplierId}});if(!s||s.companyId!==u.companyId)return res.status(404).json({error:"Fournisseur introuvable"});}data.supplierId=b.supplierId||null;}
  if(typeof b.isActive==="boolean")data.isActive=b.isActive;
  if(b.password){if(b.password.length<8)return res.status(400).json({error:"Mot de passe 8 caractères minimum"});data.passwordHash=await bcrypt.hash(b.password,10);}
  const user=await prisma.user.update({where:{id:b.id},data,select:sel});
  await audit(u,"USER_UPDATED",user.email+" actif="+user.isActive);
  return res.json({user});
 }
 return res.status(405).json({error:"Method not allowed"});
}
