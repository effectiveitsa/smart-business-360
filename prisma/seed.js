const {PrismaClient}=require("@prisma/client");const bcrypt=require("bcryptjs");const prisma=new PrismaClient();
async function main(){
 const company=await prisma.company.upsert({where:{id:"sb360-company"},update:{},create:{id:"sb360-company",name:"Smart Business 360 Demo Company",currency:"USD",exchangeRate:2800}});
 const hash=await bcrypt.hash("SB360Demo2026",10);
 const users=[["ceo@smartbusiness360.cd","CEO Demo","CEO"],["manager@smartbusiness360.cd","Manager Demo","MANAGER"],["employe@smartbusiness360.cd","Jean Employe","EMPLOYE"],["fournisseur@smartbusiness360.cd","Fournisseur Demo","FOURNISSEUR"],["client@smartbusiness360.cd","Madame Dupont","CLIENT"]];
 for(const [email,fullName,role] of users){await prisma.user.upsert({where:{email},update:{passwordHash:hash,role,companyId:company.id},create:{email,passwordHash:hash,fullName,role,companyId:company.id}});console.log(email,role);}
 console.log("Seed OK");
}
main().finally(()=>prisma.$disconnect());
