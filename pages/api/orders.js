import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const inc={client:true,supplier:true,quote:{select:{id:true,number:true}},invoice:{select:{id:true,number:true,status:true}},supplierPayments:true};const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(req.method==="GET"){const orders=await prisma.order.findMany({where:{companyId:u.companyId},include:inc,orderBy:{createdAt:"desc"}});return res.json({orders});}
 if(req.method==="POST"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const b=req.body||{};let type=b.type==="PO"?"PO":"SO";let amount=+b.amount||0;
  if(b.quoteId){const quote=await prisma.quote.findUnique({where:{id:b.quoteId},include:{items:true}});b.quoteItems=quote?quote.items:[];if(!quote||quote.companyId!==u.companyId)return res.status(404).json({error:"Devis introuvable"});if(!["APPROUVE","ACCEPTE"].includes(quote.status))return res.status(400).json({error:"Seul un devis approuve peut devenir commande"});const existingOrder=await prisma.order.findUnique({where:{quoteId:b.quoteId}});if(existingOrder)return res.status(409).json({error:"Devis deja converti en commande "+existingOrder.number});type="SO";amount=quote.totalSale;b.clientId=quote.clientId;}
  if(amount<=0)return res.status(400).json({error:"Montant requis"});
  if(type==="SO"&&!b.clientId)return res.status(400).json({error:"Client requis pour SO"});
  if(type==="PO"&&!b.supplierId)return res.status(400).json({error:"Fournisseur requis pour PO"});
  if(type==="SO"){const c=await prisma.client.findUnique({where:{id:b.clientId}});if(!c||c.companyId!==u.companyId)return res.status(404).json({error:"Client introuvable"});}else{const s2=await prisma.supplier.findUnique({where:{id:b.supplierId}});if(!s2||s2.companyId!==u.companyId)return res.status(404).json({error:"Fournisseur introuvable"});}
  const count=await prisma.order.count({where:{companyId:u.companyId,type}});
  const order=await prisma.order.create({data:{number:type+"-"+new Date().getFullYear()+"-"+String(count+1).padStart(4,"0"),type,amount,companyId:u.companyId,clientId:type==="SO"?b.clientId:null,supplierId:type==="PO"?b.supplierId:null,quoteId:b.quoteId||null},include:inc});
  if(b.quoteId&&b.quoteItems){for(const it of b.quoteItems){const p=await prisma.product.findFirst({where:{companyId:u.companyId,name:it.description}});if(p){const upd={};upd.stock=Math.max(0,p.stock-it.quantity);const args={};args.where={};args.where.id=p.id;args.data=upd;await prisma.product.update(args);}}}  return res.json({order});
 }
 if(req.method==="PATCH"){
  if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
  const flow=["NOUVELLE","EN_PREPARATION","EN_COURS","LIVREE","CLOTUREE"];
  const {id,status}=req.body||{};
  const existing=await prisma.order.findUnique({where:{id}});
  if(!existing||existing.companyId!==u.companyId)return res.status(404).json({error:"Commande introuvable"});
  if(flow.indexOf(status)!==flow.indexOf(existing.status)+1)return res.status(400).json({error:"Statut invalide : suivre NOUVELLE → EN_PREPARATION → EN_COURS → LIVREE → CLOTUREE"});
  const order=await prisma.order.update({where:{id},data:{status},include:inc});
  return res.json({order});
 }
 return res.status(405).json({error:"Method not allowed"});
}
