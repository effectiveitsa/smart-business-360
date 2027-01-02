import {prisma} from "../../lib/prisma";import {auth} from "../../lib/auth";import {audit} from "../../lib/audit";
async function platform(u){if(!u||u.role!=="CEO")return false;const f=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});return f&&u.companyId===f.id;}
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(!(await platform(u)))return res.status(403).json({error:"Réservé à l administrateur de la plateforme"});
 if(req.method==="GET"){const companies=await prisma.company.findMany({orderBy:{createdAt:"asc"},select:{id:true,name:true,plan:true,subscriptionStatus:true,trialEndsAt:true,paidUntil:true,createdAt:true}});return res.json({companies});}
 if(req.method==="POST"){const b=req.body||{};const c=await prisma.company.findUnique({where:{id:b.companyId}});if(!c)return res.status(404).json({error:"Entreprise introuvable"});
  let data={};
  if(b.action==="ACTIVER"){if(!["STARTER","BUSINESS","PREMIUM"].includes(b.plan))return res.status(400).json({error:"Plan invalide"});const months=b.months===12?12:1;const base=c.paidUntil&&c.paidUntil>new Date()?c.paidUntil:new Date();const until=new Date(base);until.setMonth(until.getMonth()+months);data={plan:b.plan,subscriptionStatus:"ACTIVE",paidUntil:until};}
  else if(b.action==="ESSAI"){data={plan:"ESSAI",subscriptionStatus:"TRIAL",trialEndsAt:new Date(Date.now()+7*86400000)};}
  else if(b.action==="SUSPENDRE"){data={subscriptionStatus:"SUSPENDED"};}
  else if(b.action==="REACTIVER"){data={subscriptionStatus:c.paidUntil&&c.paidUntil>new Date()?"ACTIVE":"TRIAL"};}
  else return res.status(400).json({error:"Action invalide"});
  const updated=await prisma.company.update({where:{id:c.id},data});
  await audit(u,"SUBSCRIPTION_"+b.action,c.name+" "+(b.plan||""));
  return res.json({ok:true,company:updated});}
 return res.status(405).json({error:"Method not allowed"});
}

