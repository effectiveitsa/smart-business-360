import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
import {auth} from "../../lib/auth";
export default async function handler(req,res){
 const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(u.role!=="CEO")return res.status(403).json({error:"Audit réservé au CEO"});
 const logs=await prisma.auditLog.findMany({where:{companyId:u.companyId},orderBy:{createdAt:"desc"},take:200});
 return res.json({logs});
}
