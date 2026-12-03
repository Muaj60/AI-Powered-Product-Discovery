const router=require('express').Router(); const {query}=require('../config/db'); const {listProducts,getProduct}=require('../services/products');
router.get('/',async(req,res,next)=>{try{res.json(await listProducts(req.query))}catch(e){next(e)}});
router.get('/categories',async(req,res,next)=>{try{const r=await query('SELECT category_id AS id,name,description FROM category ORDER BY name');res.json({categories:r.rows})}catch(e){next(e)}});
router.get('/:id/price-history',async(req,res,next)=>{try{const r=await query('SELECT price::float,recorded_at AS "recordedAt" FROM price_history WHERE product_id=$1 ORDER BY recorded_at',[req.params.id]);res.json({priceRecords:r.rows})}catch(e){next(e)}});
router.get('/:id',async(req,res,next)=>{try{const p=await getProduct(req.params.id); if(!p)return res.status(404).json({error:{code:'NOT_FOUND',message:'Product not found'}});res.json({product:p})}catch(e){next(e)}});
module.exports=router;
