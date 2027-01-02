import {prisma} from "../../lib/prisma";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorise"});if(!(await requireActive(req,res,u)))return;
 if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Reserve a l equipe interne"});
 if(req.method==="GET"){
  const projects=await prisma.project.findMany({where:{companyId:u.companyId},include:{tasks:{include:{user:{select:{id:true,fullName:true}}},orderBy:{createdAt:"asc"}},department:true},orderBy:{createdAt:"desc"}});
  const users=await prisma.user.findMany({where:{companyId:u.companyId,isActive:true},select:{id:true,fullName:true,role:true}});
  return res.json({projects,users});
 }
 const b=req.body||{};
 if(req.method==="POST"&&b.kind==="task"){
  if(!b.title||!b.projectId)return res.status(400).json({error:"Titre et projet requis"});
  const proj=await prisma.project.findUnique({where:{id:b.projectId}});
  if(!proj||proj.companyId!==u.companyId)return res.status(404).json({error:"Projet introuvable"});
  const data={};data.projectId=b.projectId;data.title=b.title;data.priority=b.priority||"MOYENNE";data.userId=b.userId||u.id;if(b.dueAt)data.dueAt=new Date(b.dueAt);
  const task=await prisma.task.create({data,include:{user:{select:{id:true,fullName:true}}}});
  return res.json({task});
 }
 if(req.method==="POST"){
  if(!b.name)return res.status(400).json({error:"Nom du projet requis"});
  const data={};data.companyId=u.companyId;data.name=b.name;data.status=b.status||"EN_COURS";data.progress=+b.progress||0;if(b.departmentId)data.departmentId=b.departmentId;
  const project=await prisma.project.create({data,include:{tasks:true,department:true}});
  return res.json({project});
 }
 if(req.method==="PATCH"&&b.kind==="task"){
  const task=await prisma.task.findUnique({where:{id:b.id},include:{project:true}});
  if(!task||!task.project||task.project.companyId!==u.companyId)return res.status(404).json({error:"Tache introuvable"});
  const data={};if(typeof b.done==="boolean")data.done=b.done;if(b.title)data.title=b.title;if(b.priority)data.priority=b.priority;
  const updated=await prisma.task.update({where:{id:b.id},data,include:{user:{select:{id:true,fullName:true}}}});
  const tasks=await prisma.task.findMany({where:{projectId:task.projectId}});
  const progress=tasks.length?Math.round(tasks.filter(t=>t.done).length/tasks.length*100):0;
  const upd={progress:progress};await prisma.project.update({where:{id:task.projectId},data :upd});
  return res.json({task:updated,progress});
 }
 if(req.method==="PATCH"){
  const proj=await prisma.project.findUnique({where:{id:b.id}});
  if(!proj||proj.companyId!==u.companyId)return res.status(404).json({error:"Projet introuvable"});
  const data={};if(b.name)data.name=b.name;if(b.status)data.status=b.status;if(b.progress!==undefined)data.progress=Math.max(0,Math.min(100,+b.progress));
  const project=await prisma.project.update({where:{id:b.id},data,include:{tasks:{include:{user:{select:{id:true,fullName:true}}}},department:true}});
  return res.json({project});
 }
 return res.status(405).json({error:"Method not allowed"});
}
