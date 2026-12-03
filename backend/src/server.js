require('dotenv').config();const express=require('express');const cors=require('cors');const helmet=require('helmet');const rateLimit=require('express-rate-limit');const {pool}=require('./config/db');const auth=require('./routes/auth');const users=require('./routes/users');const products=require('./routes/products');const search=require('./routes/search');const compare=require('./routes/compare');const admin=require('./routes/admin');const internal=require('./routes/internal');const {notFound,errorHandler}=require('./middleware/errors');
const app=express();app.use(helmet());app.use(cors({origin:process.env.FRONTEND_ORIGIN?.split(',')||true}));app.use(express.json({limit:'1mb'}));app.use('/api',rateLimit({windowMs:15*60*1000,max:300,standardHeaders:true,legacyHeaders:false}));
app.get('/api/health',async(req,res)=>{try{await pool.query('SELECT 1');res.json({status:'ok',database:'connected',service:'AI-Powered Product Discovery API'})}catch{res.status(503).json({status:'error',database:'disconnected'})}});
app.use('/api/admin/login',rateLimit({windowMs:15*60*1000,max:10}));app.use('/api/admin',auth);app.use('/api/admin',admin);
app.use('/api/auth',users);app.use('/api/products',products);app.use('/api/search',search);app.use('/api/compare',compare);app.use('/api/internal',internal);
app.use(notFound);app.use(errorHandler);
const port=process.env.PORT||5000;app.listen(port,()=>console.log(`API listening on http://localhost:${port}`));
process.on('SIGTERM',async()=>{await pool.end();process.exit(0)});
