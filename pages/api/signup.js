
import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";import bcrypt from "bcryptjs";import {audit,notifyUsers} from "../../lib/audit";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 if(req.method==="POST"){
  const b=req.body||{};const email=String(b.email||"").toLowerCase().trim();
  if(!b.fullName||!b.companyName||!email.includes("@")||!b.phone)return res.status(400).json({error:"Nom, entreprise, email valide et téléphone WhatsApp requis"});
  if(!["Découverte","Pro","Entreprise"].includes(b.plan))return res.status(400).json({error:"Plan invalide"});
  const user=await prisma.user.findUnique({where:{email}});
  if(user)return res.status(400).json({error:"Un compte existe déjà avec cet email. Connectez-vous."});
  const pending=await prisma.signupRequest.findFirst({where:{email,status:"EN_ATTENTE"}});
  if(pending)return res.status(400).json({error:"Demande déjà reçue pour cet email, nous vous contactons bientôt."});
  const r=await prisma.signupRequest.create({data:{fullName:String(b.fullName).trim(),companyName:String(b.companyName).trim(),email,phone:String(b.phone).trim(),plan:b.plan,message:b.message?String(b.message).trim():null}});
  const first=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});
  if(first)await notifyUsers(first.id,["CEO"],"Nouvelle demande d'inscription",r.companyName+" · "+r.plan+" · "+r.email);
  return res.json({ok:true});
 }
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(u.role!=="CEO")return res.status(403).json({error:"Réservé au CEO"});
 const firstCo=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});if(!firstCo||u.companyId!==firstCo.id)return res.status(403).json({error:"Reserve a l administrateur de la plateforme"});
 if(req.method==="GET"){const requests=await prisma.signupRequest.findMany({orderBy:{createdAt:"desc"}});return res.json({requests});}
 if(req.method==="PATCH"){
  const b=req.body||{};const r=await prisma.signupRequest.findUnique({where:{id:b.id}});
  if(!r||r.status!=="EN_ATTENTE")return res.status(404).json({error:"Demande introuvable ou déjà traitée"});
  if(b.action==="REJETER"){await prisma.signupRequest.update({where:{id:r.id},data:{status:"REJETE",decidedAt:new Date()}});await audit(u,"SIGNUP_REJECTED",r.companyName+" "+r.email);return res.json({ok:true});}
  if(b.action!=="APPROUVER")return res.status(400).json({error:"Action invalide"});
  const exists=await prisma.user.findUnique({where:{email:r.email}});
  if(exists)return res.status(400).json({error:"Email déjà utilisé"});
  const tempPassword="SB360-"+Math.random().toString(36).slice(2,8).toUpperCase()+"!";
  const company=await prisma.company.create({data:{name:r.companyName,currency:"USD",exchangeRate:2800}});
  await prisma.user.create({data:{email:r.email,passwordHash:await bcrypt.hash(tempPassword,10),fullName:r.fullName,role:"CEO",companyId:company.id,isActive:true}});
  await prisma.signupRequest.update({where:{id:r.id},data:{status:"APPROUVE",decidedAt:new Date()}});
  await audit(u,"SIGNUP_APPROVED",r.companyName+" "+r.email+" "+r.plan);
  return res.json({ok:true,email:r.email,tempPassword,companyName:r.companyName});
 }
 return res.status(405).json({error:"Method not allowed"});
}
