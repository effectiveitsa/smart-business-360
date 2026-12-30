import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 const company=await prisma.company.findUnique({where:{id:u.companyId}});
 const rate=company.exchangeRate||2800;
 const [clients,suppliers,quotes,quotesPending,orders,invoices]=await Promise.all([
  prisma.client.count({where:{companyId:u.companyId}}),
  prisma.supplier.count({where:{companyId:u.companyId}}),
  prisma.quote.count({where:{companyId:u.companyId}}),
  prisma.quote.count({where:{companyId:u.companyId,status:"EN_ATTENTE_APPROBATION"}}),
  prisma.order.findMany({where:{companyId:u.companyId}}),
  prisma.invoice.findMany({where:{companyId:u.companyId},include:{payments:true}})
 ]);
 const invoicedTTC=invoices.reduce((s,i)=>s+i.amount*(1+i.vatRate/100),0);
 const paidUSD=invoices.reduce((s,i)=>s+i.payments.reduce((a,p)=>a+(p.currency==="CDF"?p.amount/rate:p.amount),0),0);
 const stats={clients,suppliers,quotes,quotesPending,orders:orders.length,
  soTotal:orders.filter(o=>o.type==="SO").reduce((s,o)=>s+o.amount,0),
  poTotal:orders.filter(o=>o.type==="PO").reduce((s,o)=>s+o.amount,0),
  invoices:invoices.length,invoicedTTC:Math.round(invoicedTTC*100)/100,
  paidUSD:Math.round(paidUSD*100)/100,remainingUSD:Math.round((invoicedTTC-paidUSD)*100)/100};
 return res.json({stats});
}
