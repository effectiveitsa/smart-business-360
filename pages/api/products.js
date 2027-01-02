import {prisma} from "../../lib/prisma";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorise"});if(!(await requireActive(req,res,u)))return;
 if(req.method==="GET"){const products=await prisma.product.findMany({where:{companyId:u.companyId},orderBy:{createdAt:"desc"}});return res.json({products});}
 if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Reserve a l equipe interne"});
 if(req.method==="POST"){
  const b=req.body||{};if(!b.name||!(+b.salePrice>0))return res.status(400).json({error:"Nom et prix de vente requis"});
  const data={companyId:u.companyId};data.name=b.name;data.description=b.description||null;data.unit=b.unit||"unite";data.salePrice=+b.salePrice;data.costPrice=+b.costPrice||0;data.stock=+b.stock||0;const product=await prisma.product.create({data});
  return res.json({product});
 }
 if(req.method==="PATCH"){
  const b=req.body||{};const existing=await prisma.product.findUnique({where:{id:b.id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Produit introuvable"});
  const data={};["name","description","unit"].forEach(k=>{if(b[k]!==undefined)data[k]=b[k]});["salePrice","costPrice","stock"].forEach(k=>{if(b[k]!==undefined)data[k]=+b[k]});if(typeof b.isActive==="boolean")data.isActive=b.isActive;
  const product=await prisma.product.update({where:{id:b.id},data});return res.json({product});
 }
 return res.status(405).json({error:"Method not allowed"});
}
