import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
const r2=n=>Math.round(n*100)/100;
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(!["CEO","MANAGER"].includes(u.role))return res.status(403).json({error:"Rapports réservés CEO/Manager"});
 const company=await prisma.company.findUnique({where:{id:u.companyId}});
 const rate=company.exchangeRate||2800;
 const [invoices,quotes,orders,clients,suppliers,departments,approvalsPending]=await Promise.all([
  prisma.invoice.findMany({where:{companyId:u.companyId},include:{client:true,payments:true},orderBy:{createdAt:"desc"}}),
  prisma.quote.findMany({where:{companyId:u.companyId}}),
  prisma.order.findMany({where:{companyId:u.companyId}}),
  prisma.client.count({where:{companyId:u.companyId}}),
  prisma.supplier.count({where:{companyId:u.companyId}}),
  prisma.department.findMany({where:{companyId:u.companyId},include:{users:true}}),
  prisma.approval.count({where:{companyId:u.companyId,status:"EN_ATTENTE"}})
 ]);
 const invRows=invoices.map(i=>{const paid=i.payments.reduce((s,p)=>s+(p.currency==="CDF"?p.amount/rate:p.amount),0);const ttc=i.amount*(1+i.vatRate/100);return{number:i.number,client:i.client?i.client.name:"",status:i.status,ht:r2(i.amount),vatRate:i.vatRate,ttc:r2(ttc),paid:r2(paid),remaining:r2(ttc-paid)};});
 const payments=[];invoices.forEach(i=>i.payments.forEach(p=>payments.push({invoice:i.number,method:p.method,currency:p.currency,amount:p.amount,usd:r2(p.currency==="CDF"?p.amount/rate:p.amount),paidAt:p.paidAt})));
 const byMethod={};payments.forEach(p=>{byMethod[p.method]=r2((byMethod[p.method]||0)+p.usd);});
 const byInvoiceStatus={};invoices.forEach(i=>{byInvoiceStatus[i.status]=(byInvoiceStatus[i.status]||0)+1;});
 const ht=invoices.reduce((s,i)=>s+i.amount,0);
 const ttc=invRows.reduce((s,i)=>s+i.ttc,0);
 const paid=invRows.reduce((s,i)=>s+i.paid,0);
 const report={rate,ht:r2(ht),vat:r2(ttc-ht),ttc:r2(ttc),paid:r2(paid),remaining:r2(ttc-paid),paidCdf:Math.round(paid*rate),
  invoices:invRows,payments,byMethod,byInvoiceStatus,
  quotes:quotes.length,quotesPending:quotes.filter(q=>q.status==="EN_ATTENTE_APPROBATION").length,
  avgMargin:quotes.length?r2(quotes.reduce((s,q)=>s+q.marginPercent,0)/quotes.length):0,
  soCount:orders.filter(o=>o.type==="SO").length,soTotal:r2(orders.filter(o=>o.type==="SO").reduce((s,o)=>s+o.amount,0)),
  poCount:orders.filter(o=>o.type==="PO").length,poTotal:r2(orders.filter(o=>o.type==="PO").reduce((s,o)=>s+o.amount,0)),
  clients,suppliers,approvalsPending,
  departments:departments.map(d=>({name:d.name,budget:d.budget,members:d.users.length}))};
 return res.json({report});
}
