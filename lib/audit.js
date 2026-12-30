import {prisma} from "./prisma";
export async function audit(u,action,details){
 try{const me=u&&u.sub?await prisma.user.findUnique({where:{id:u.sub}}):null;
 await prisma.auditLog.create({data:{companyId:u?u.companyId:null,userId:u?u.sub:null,userName:me?me.fullName:null,action,details:details||null}});}catch(e){}
}
export async function notifyUsers(companyId,roles,title,body,excludeId){
 try{const users=await prisma.user.findMany({where:{companyId,role:{in:roles},isActive:true}});
 await prisma.notification.createMany({data:users.filter(x=>x.id!==excludeId).map(x=>({companyId,userId:x.id,title,body:body||null}))});}catch(e){}
}
export async function notifyUser(companyId,userId,title,body){
 try{if(userId)await prisma.notification.create({data:{companyId,userId,title,body:body||null}});}catch(e){}
}
