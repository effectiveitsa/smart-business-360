import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 const inc={users:{select:{id:true,fullName:true,email:true,role:true}}};
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(req.method==="GET"){const departments=await prisma.department.findMany({where:{companyId:u.companyId},include:inc,orderBy:{name:"asc"}});return res.json({departments});}
 if(u.role!=="CEO")return res.status(403).json({error:"Réservé au CEO"});
 if(req.method==="POST"){
  const b=req.body||{};if(!b.name)return res.status(400).json({error:"Nom du département requis"});
  const department=await prisma.department.create({data:{name:b.name,budget:+b.budget||0,companyId:u.companyId},include:inc});
  return res.json({department});
 }
 if(req.method==="PATCH"){
  const {userId,departmentId}=req.body||{};
  const dept=await prisma.department.findUnique({where:{id:departmentId}});
  const target=await prisma.user.findUnique({where:{id:userId}});
  if(!dept||dept.companyId!==u.companyId||!target||target.companyId!==u.companyId)return res.status(404).json({error:"Utilisateur ou département introuvable"});
  const user=await prisma.user.update({where:{id:userId},data:{departmentId},select:{id:true,fullName:true,email:true,role:true,departmentId:true}});
  return res.json({user});
 }
 return res.status(405).json({error:"Method not allowed"});
}
