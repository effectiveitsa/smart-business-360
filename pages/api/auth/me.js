import {auth} from "../../../lib/auth";
export default async function handler(req,res){const u=await auth(req);if(!u)return res.status(401).json({error:"Non autorise"});return res.json({user:u});}
