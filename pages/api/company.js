import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(req.method==="GET"){const company=await prisma.company.findUnique({where:{id:u.companyId}});return res.json({company});}
 if(req.method==="PUT"){
  if(!["CEO","MANAGER"].includes(u.role))return res.status(403).json({error:"Réservé CEO / Manager"});
  const {name,rccm,nif,idNat,currency,exchangeRate}=req.body||{};
  if(!name)return res.status(400).json({error:"Nom de l'entreprise requis"});
  const company=await prisma.company.update({where:{id:u.companyId},data:{name,rccm:rccm||null,nif:nif||null,idNat:idNat||null,currency:currency==="CDF"?"CDF":"USD",exchangeRate:Number(exchangeRate)||2800}});
  return res.json({company});
 }
 return res.status(405).json({error:"Method not allowed"});
}
