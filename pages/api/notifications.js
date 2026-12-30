import {prisma} from "../../lib/prisma";import jwt from "jsonwebtoken";
function auth(req){try{return jwt.verify((req.headers.authorization||"").replace("Bearer ",""),process.env.JWT_SECRET||"dev-secret-change-me");}catch{return null;}}
export default async function handler(req,res){
 const u=auth(req);if(!u)return res.status(401).json({error:"Non autorisé"});
 if(req.method==="GET"){const notifications=await prisma.notification.findMany({where:{userId:u.sub},orderBy:{createdAt:"desc"},take:100});return res.json({notifications,unread:notifications.filter(n=>!n.isRead).length});}
 if(req.method==="PATCH"){await prisma.notification.updateMany({where:{userId:u.sub,isRead:false},data:{isRead:true}});return res.json({ok:true});}
 return res.status(405).json({error:"Method not allowed"});
}
