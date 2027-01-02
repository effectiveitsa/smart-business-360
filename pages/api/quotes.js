import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";import {audit,notifyUsers} from "../../lib/audit";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(req.method==="GET"){const quotes=await prisma.quote.findMany({where:{companyId:u.companyId},include:{client:true,items:true,order:{select:{id:true,number:true,status:true}}},orderBy:{createdAt:"desc"}});return res.json({quotes});}
 if(req.method==="POST"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const b=req.body||{};
  const raw=Array.isArray(b.items)&&b.items.length?b.items:[b];
  const items=raw.map(x=>{const o={};o.description=String(x.description||"").trim();o.quantity=+x.quantity||1;o.salePrice=+x.salePrice||0;o.costPrice=+x.costPrice||0;return o;}).filter(x=>x.description&&x.salePrice>0);
  if(!b.clientId||!items.length)return res.status(400).json({error:"Client et au moins une ligne requise"});
  const client=await prisma.client.findUnique({where:{id:b.clientId}});if(!client||client.companyId!==u.companyId)return res.status(404).json({error:"Client introuvable"});
  const totalSale=items.reduce((a,x)=>a+x.quantity*x.salePrice,0),totalCost=items.reduce((a,x)=>a+x.quantity*x.costPrice,0),marginPercent=totalSale>0?(totalSale-totalCost)/totalSale*100:0;
  const status=marginPercent>=20?"APPROUVE":"EN_ATTENTE_APPROBATION";
  const count=await prisma.quote.count({where:{companyId:u.companyId}});
  const quote=await prisma.quote.create({data:{number:"DEV-"+new Date().getFullYear()+"-"+String(count+1).padStart(4,"0"),clientId:b.clientId,companyId:u.companyId,status,totalSale,totalCost,marginPercent,items:{create:items}},include:{client:true,items:true,order:{select:{id:true,number:true,status:true}}}});
  await audit(u,"QUOTE_CREATED",quote.number+" marge "+quote.marginPercent.toFixed(1)+"% "+quote.status);if(quote.status==="EN_ATTENTE_APPROBATION")await notifyUsers(u.companyId,["CEO","MANAGER"],"Devis en attente d'approbation",quote.number+" marge "+quote.marginPercent.toFixed(1)+"%",u.sub);
  return res.json({quote});
 }
 if(req.method==="PATCH"){
  if(!["CEO","MANAGER"].includes(u.role))return res.status(403).json({error:"Approbation réservée CEO / Manager"});
  const {id,decision}=req.body||{};
  const existing=await prisma.quote.findUnique({where:{id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Devis introuvable"});
  if(existing.marginPercent<0&&decision==="APPROUVE"&&u.role!=="CEO")return res.status(403).json({error:"Devis à perte : seul le CEO peut approuver"});
  const quote=await prisma.quote.update({where:{id},data:{status:decision==="APPROUVE"?"APPROUVE":"REJETE"},include:{client:true,items:true,order:{select:{id:true,number:true,status:true}}}});
  await audit(u,"QUOTE_"+quote.status,quote.number+" marge "+quote.marginPercent.toFixed(1)+"%");
  return res.json({quote});
 }
 return res.status(405).json({error:"Method not allowed"});
}
