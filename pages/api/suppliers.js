import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(req.method==="GET"){const suppliers=await prisma.supplier.findMany({where:{companyId:u.companyId},orderBy:{createdAt:"desc"}}).catch(async()=>await prisma.supplier.findMany({where:{companyId:u.companyId}}));return res.json({suppliers});}
 if(req.method==="POST"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const b=req.body||{};if(!b.name)return res.status(400).json({error:"Nom requis"});
  const data={companyId:u.companyId};["name","email","phone","rccm","nif"].forEach(k=>data[k]=b[k]||null);data.name=b.name;
  const supplier=await prisma.supplier.create({data});return res.json({supplier});
 }
 return res.status(405).json({error:"Method not allowed"});
}
