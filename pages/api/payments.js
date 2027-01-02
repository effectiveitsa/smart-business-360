import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";import {audit,notifyUsers} from "../../lib/audit";
import {auth} from "../../lib/auth";import {requireActive} from "../../lib/subscription";
export default async function handler(req,res){
 const inc={client:true,payments:true};const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});if(!(await requireActive(req,res,u)))return;
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 if(!["CEO","MANAGER","EMPLOYE"].includes(u.role))return res.status(403).json({error:"Réservé à l'équipe interne"});
 const b=req.body||{};const amount=+b.amount||0;
 const method=["MPESA","AIRTEL_MONEY","ORANGE_MONEY","BANQUE","ESPECES"].includes(b.method)?b.method:null;
 const currency=b.currency==="CDF"?"CDF":"USD";
 if(b.orderId){
 if(amount<=0||!method)return res.status(400).json({error:"Montant et methode requis"});
 const order=await prisma.order.findUnique({where:{id:b.orderId},include:{supplierPayments:true,supplier:true}});
 if(!order||order.companyId!==u.companyId||order.type!=="PO")return res.status(404).json({error:"Commande fournisseur introuvable"});
 const comp=await prisma.company.findUnique({where:{id:u.companyId}});const rate2=comp.exchangeRate||2800;
 const paid=order.supplierPayments.reduce((x,p)=>x+(p.currency==="CDF"?p.amount/rate2:p.amount),0);
 const thisUsd=currency==="CDF"?amount/rate2:amount;
 if(paid+thisUsd>order.amount+0.01)return res.status(400).json({error:"Paiement superieur au reste du : $"+(order.amount-paid).toFixed(2)});
 const pd={};pd.orderId=order.id;pd.companyId=u.companyId;pd.amount=amount;pd.currency=currency;pd.method=method;pd.reference=b.reference||null;
 const args={};args.data=pd;const payment=await prisma.supplierPayment.create(args);
 await audit(u,"SUPPLIER_PAYMENT",order.number+" "+amount+" "+currency+" "+method);
 const rem=Math.max(0,order.amount-paid-thisUsd);
 return res.json({payment:payment,remainingUSD:rem});}
 if(!b.invoiceId||amount<=0||!method)return res.status(400).json({error:"Facture, montant et méthode requis"});
 const invoice=await prisma.invoice.findUnique({where:{id:b.invoiceId},include:inc});
 if(!invoice||invoice.companyId!==u.companyId)return res.status(404).json({error:"Facture introuvable"});
 if(invoice.status==="PAYEE")return res.status(400).json({error:"Facture déjà payée"});
 const company=await prisma.company.findUnique({where:{id:u.companyId}});
 const rate=company.exchangeRate||2800;
 const ttc=invoice.amount*(1+invoice.vatRate/100);
 const paidUSD=invoice.payments.reduce((s,p)=>s+(p.currency==="CDF"?p.amount/rate:p.amount),0);
 const thisUSD=currency==="CDF"?amount/rate:amount;
 if(paidUSD+thisUSD>ttc+0.01)return res.status(400).json({error:"Paiement supérieur au reste dû : $"+(ttc-paidUSD).toFixed(2)});
 await prisma.payment.create({data:{invoiceId:invoice.id,amount,currency,method,reference:b.reference||null}});
 const remainingUSD=Math.max(0,ttc-paidUSD-thisUSD);
 const status=remainingUSD<=0.01?"PAYEE":"A_PAYER";
 const updated=await prisma.invoice.update({where:{id:invoice.id},data:{status},include:inc});
 await audit(u,"PAYMENT_RECEIVED",invoice.number+" "+amount+" "+currency+" "+method+" reste $"+remainingUSD.toFixed(2));await notifyUsers(u.companyId,["CEO","MANAGER"],"Paiement reçu",invoice.number+" "+amount+" "+currency+" "+method,u.sub);
 return res.json({invoice:updated,remainingUSD});
}
