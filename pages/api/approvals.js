import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";import {audit,notifyUsers,notifyUser} from "../../lib/audit";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
const inc={requestedBy:{select:{id:true,fullName:true,role:true}}};
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
 if(req.method==="GET"){const approvals=await prisma.approval.findMany({where:{companyId:u.companyId},include:inc,orderBy:{createdAt:"desc"}});return res.json({approvals});}
 if(req.method==="POST"){
  const b=req.body||{};if(!b.description)return res.status(400).json({error:"Description requise"});
  const data={type:b.type||"Autre",description:b.description,amount:+b.amount||0,companyId:u.companyId,requestedById:u.sub};
  const approval=await prisma.approval.create({data,include:inc});
  await audit(u,"APPROVAL_CREATED",approval.type+" : "+approval.description+" $"+(approval.amount||0));await notifyUsers(u.companyId,["CEO","MANAGER"],"Nouvelle demande d'approbation",approval.description,u.sub);
  return res.json({approval});
 }
 if(req.method==="PATCH"){
  if(!["CEO","MANAGER"].includes(u.role))return res.status(403).json({error:"Décision réservée CEO/Manager"});
  const {id,decision}=req.body||{};
  if(!["APPROUVE","REJETE"].includes(decision))return res.status(400).json({error:"Décision invalide"});
  const existing=await prisma.approval.findUnique({where:{id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Demande introuvable"});
  if(existing.status!=="EN_ATTENTE")return res.status(400).json({error:"Demande déjà décidée : "+existing.status});
  const me=await prisma.user.findUnique({where:{id:u.sub}});
  const approval=await prisma.approval.update({where:{id},data:{status:decision,decidedByName:me?me.fullName:u.email,decidedAt:new Date()},include:inc});
  await audit(u,"APPROVAL_"+decision,approval.description);await notifyUser(u.companyId,existing.requestedById,"Demande "+decision,approval.description);
  return res.json({approval});
 }
 return res.status(405).json({error:"Method not allowed"});
}
