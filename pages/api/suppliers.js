import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(req.method==="GET"){const suppliers=await prisma.supplier.findMany({where:{companyId:u.companyId},orderBy:{createdAt:"desc"}}).catch(async()=>await prisma.supplier.findMany({where:{companyId:u.companyId}}));return res.json({suppliers});}
 if(req.method==="POST"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const b=req.body||{};if(!b.name)return res.status(400).json({error:"Nom requis"});
  const data={companyId:u.companyId};["name","email","phone","rccm","nif"].forEach(k=>data[k]=b[k]||null);data.name=b.name;
  const supplier=await prisma.supplier.create({data});return res.json({supplier});
 }
 if(req.method==="PATCH"){if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Reserve a l equipe interne"});const b=req.body||{};if(!b.name)return res.status(400).json({error:"Nom requis"});const existing=await prisma.supplier.findUnique({where:{id:b.id}});if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Fournisseur introuvable"});const supplier=await prisma.supplier.update({where:{id:b.id},data:{name:b.name,email:b.email||null,phone:b.phone||null,rccm:b.rccm||null,nif:b.nif||null}});return res.json({supplier});}
 return res.status(405).json({error:"Method not allowed"});
}
