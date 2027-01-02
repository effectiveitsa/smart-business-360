import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
const r2=n=>Math.round(n*100)/100;
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(!["CLIENT","FOURNISSEUR"].includes(u.role))return res.status(403).json({error:"Portail réservé Client/Fournisseur"});
 if(req.method==="PATCH"){
 if(u.role!=="CLIENT")return res.status(403).json({error:"Reserve au client"});
 const b=req.body||{};const me2=await prisma.user.findUnique({where:{id:u.sub}});
 const rec=me2.clientId?await prisma.client.findUnique({where:{id:me2.clientId}}):await prisma.client.findFirst({where:{companyId:u.companyId,email:{equals:me2.email,mode:"insensitive"}}});
 if(!rec)return res.status(404).json({error:"Fiche client introuvable"});
 const q=await prisma.quote.findUnique({where:{id:b.id}});
 if(!q||q.clientId!==rec.id||q.companyId!==u.companyId)return res.status(404).json({error:"Devis introuvable"});
 if(q.status!=="APPROUVE")return res.status(400).json({error:"Devis deja traite : "+q.status});
 const upd={};upd.status=b.decision==="ACCEPTE"?"ACCEPTE":"REJETE";
 const args={};args.where={};args.where.id=q.id;args.data=upd;
 const quote=await prisma.quote.update(args);
 return res.json({quote:quote});}
 const me=await prisma.user.findUnique({where:{id:u.sub}});
 const company=await prisma.company.findUnique({where:{id:u.companyId}});
 const rate=company.exchangeRate||2800;
 let record=null;
 if(u.role==="CLIENT"){
  record=me.clientId?await prisma.client.findUnique({where:{id:me.clientId}}):await prisma.client.findFirst({where:{companyId:u.companyId,email:{equals:me.email,mode:"insensitive"}}});
  if(!record||record.companyId!==u.companyId)return res.json({portal:{linked:false}});
  const [quotes,orders,invoices]=await Promise.all([
   prisma.quote.findMany({where:{clientId:record.id},orderBy:{createdAt:"desc"}}),
   prisma.order.findMany({where:{clientId:record.id},orderBy:{createdAt:"desc"}}),
   prisma.invoice.findMany({where:{clientId:record.id},include:{payments:true},orderBy:{createdAt:"desc"}})]);
  return res.json({portal:build(record,quotes,orders,invoices,rate)});
 }
 record=me.supplierId?await prisma.supplier.findUnique({where:{id:me.supplierId}}):await prisma.supplier.findFirst({where:{companyId:u.companyId,email:{equals:me.email,mode:"insensitive"}}});
 if(!record||record.companyId!==u.companyId)return res.json({portal:{linked:false}});
 const [orders,invoices]=await Promise.all([
  prisma.order.findMany({where:{supplierId:record.id},orderBy:{createdAt:"desc"}}),
  prisma.invoice.findMany({where:{supplierId:record.id},include:{payments:true},orderBy:{createdAt:"desc"}})]);
 return res.json({portal:build(record,[],orders,invoices,rate)});
}
function build(record,quotes,orders,invoices,rate){
 const inv=invoices.map(i=>{const paid=i.payments.reduce((s,p)=>s+(p.currency==="CDF"?p.amount/rate:p.amount),0);const ttc=i.amount*(1+i.vatRate/100);return{id:i.id,number:i.number,status:i.status,vatRate:i.vatRate,ttc:r2(ttc),paid:r2(paid),remaining:r2(ttc-paid)};});
 const payments=[];invoices.forEach(i=>i.payments.forEach(p=>payments.push({invoice:i.number,method:p.method,currency:p.currency,amount:p.amount,paidAt:p.paidAt})));
 return{linked:true,name:record.name,email:record.email,phone:record.phone,
  quotes:quotes.map(q=>({id:q.id,number:q.number,status:q.status,totalSale:q.totalSale})),
  orders:orders.map(o=>({id:o.id,number:o.number,type:o.type,status:o.status,amount:o.amount})),
  invoices:inv,payments};
}
