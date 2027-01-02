import {prisma} from "./prisma";
export async function requireActive(req,res,u){
 if(req.method==="GET")return true;
 const c=await prisma.company.findUnique({where:{id:u.companyId}});
 if(!c){res.status(403).json({error:"Entreprise introuvable"});return false;}
 const first=await prisma.company.findFirst({orderBy:{createdAt:"asc"}});
 if(first&&first.id===c.id)return true;
 const now=new Date();
 if(c.subscriptionStatus==="ACTIVE"&&c.paidUntil&&c.paidUntil>now)return true;
 if(c.subscriptionStatus==="TRIAL"&&c.trialEndsAt&&c.trialEndsAt>now)return true;
 res.status(403).json({error:"Abonnement expiré ou compte suspendu. Lecture seule : renouvelez sur WhatsApp +1 343-322-6339",subscriptionExpired:true});
 return false;
}

