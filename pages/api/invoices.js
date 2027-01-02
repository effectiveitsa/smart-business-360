import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const inc={client:true,payments:true,order:{select:{id:true,number:true}}};const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(req.method==="GET"){const invoices=await prisma.invoice.findMany({where:{companyId:u.companyId},include:inc,orderBy:{createdAt:"desc"}});return res.json({invoices});}
 if(req.method==="POST"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const b=req.body||{};let amount=+b.amount||0;const vatRate=[16,8,5,1,0].includes(+b.vatRate)?+b.vatRate:16;
  if(b.orderId){const order=await prisma.order.findUnique({where:{id:b.orderId}});if(!order||order.companyId!==u.companyId)return res.status(404).json({error:"Commande introuvable"});if(order.type!=="SO"||!order.clientId)return res.status(400).json({error:"Seule une commande client SO peut etre facturee"});const existingInvoice=await prisma.invoice.findUnique({where:{orderId:b.orderId}});if(existingInvoice)return res.status(409).json({error:"Commande deja facturee "+existingInvoice.number});b.clientId=order.clientId;amount=order.amount;}
  if(!b.clientId||amount<=0)return res.status(400).json({error:"Client et montant HT requis"});
  const company=await prisma.company.findUnique({where:{id:u.companyId}});
  const client=await prisma.client.findUnique({where:{id:b.clientId}});
  if(!client||client.companyId!==u.companyId)return res.status(404).json({error:"Client introuvable"});
  const count=await prisma.invoice.count({where:{companyId:u.companyId}});
  const number="FAC-"+new Date().getFullYear()+"-"+String(count+1).padStart(4,"0");
  const ttc=(amount*(1+vatRate/100)).toFixed(2);
  const fiscalQr=[number,company.name,"RCCM:"+(company.rccm||""),"NIF:"+(company.nif||""),"IDNAT:"+(company.idNat||""),"Client:"+(client?client.name:""),"HT:"+amount,"TVA:"+vatRate+"%","TTC:"+ttc+" USD",new Date().toISOString()].join("|");
  const invoice=await prisma.invoice.create({data:{number,status:"EN_ATTENTE_FISCALISATION",amount,vatRate,fiscalQr,clientId:b.clientId,companyId:u.companyId,orderId:b.orderId||null},include:inc});
  return res.json({invoice});
 }
 if(req.method==="PATCH"){
  if(!["CEO","MANAGER"].includes(u.role))return res.status(403).json({error:"Fiscalisation réservée CEO / Manager"});
  const {id}=req.body||{};
  const existing=await prisma.invoice.findUnique({where:{id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Facture introuvable"});
  if(existing.status!=="EN_ATTENTE_FISCALISATION")return res.status(400).json({error:"Facture déjà fiscalisée"});
  const invoice=await prisma.invoice.update({where:{id},data:{status:"FISCALISEE"},include:inc});
  return res.json({invoice});
 }
 return res.status(405).json({error:"Method not allowed"});
}
