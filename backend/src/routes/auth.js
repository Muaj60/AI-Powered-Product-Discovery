const router=require('express').Router(); const bcrypt=require('bcryptjs'); const jwt=require('jsonwebtoken'); const {query}=require('../config/db');
router.post('/login',async(req,res,next)=>{try{
 const {email,password}=req.body||{};
 if(!email||!password) return res.status(400).json({error:{code:'VALIDATION_ERROR',message:'Email and password are required'}});
 const r=await query('SELECT admin_id AS id,name,email,password_hash FROM admin WHERE lower(email)=lower($1)',[String(email).trim()]);
 const a=r.rows[0]; if(!a||!(await bcrypt.compare(password,a.password_hash))) return res.status(401).json({error:{code:'INVALID_CREDENTIALS',message:'Invalid email or password'}});
 const token=jwt.sign({id:a.id,email:a.email,role:'admin'},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'8h'});
 await query('INSERT INTO activity_log(admin_id,event_type,description) VALUES($1,$2,$3)',[a.id,'login','Admin logged in']);
 res.json({token,admin:{id:a.id,name:a.name,email:a.email,role:'admin'}});
}catch(e){next(e)}});
router.post('/logout',(req,res)=>res.json({message:'Logged out. Remove the JWT from the client.'}));
module.exports=router;
