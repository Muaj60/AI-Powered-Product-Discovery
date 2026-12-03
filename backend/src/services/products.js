const {query}=require('../config/db');
async function listProducts(filters={}){
 const {q,category,brand,minPrice,maxPrice,ram,storage,sortBy='price',order='asc',page=1,limit=24}=filters;
 const where=[], vals=[];
 const add=(sql,v)=>{vals.push(v);where.push(sql.replace('?',`$${vals.length}`));};
 if(q) add(`(p.name ILIKE ? OR p.brand ILIKE ?)`, `%${q}%`); // replaced below for two params
 if(q){where.pop(); vals.pop(); vals.push(`%${q}%`,`%${q}%`); where.push(`(p.name ILIKE $${vals.length-1} OR p.brand ILIKE $${vals.length})`);}
 if(category) add(`c.name ILIKE ?`,category);
 if(brand) add(`p.brand ILIKE ?`,brand);
 if(minPrice!==undefined) add(`p.price >= ?`,Number(minPrice));
 if(maxPrice!==undefined) add(`p.price <= ?`,Number(maxPrice));
 if(ram!==undefined) { vals.push(Number(ram)); where.push(`EXISTS (SELECT 1 FROM product_spec ps WHERE ps.product_id=p.product_id AND lower(ps.spec_name)='ram' AND ps.normalized_value >= $${vals.length})`); }
 if(storage) { vals.push(`%${storage}%`); where.push(`EXISTS (SELECT 1 FROM product_spec ps WHERE ps.product_id=p.product_id AND lower(ps.spec_name)='storage' AND ps.spec_value ILIKE $${vals.length})`); }
 const clause=where.length?'WHERE '+where.join(' AND '):'';
 const allowed={price:'p.price',name:'p.name',brand:'p.brand',ram:`(SELECT MAX(ps.normalized_value) FROM product_spec ps WHERE ps.product_id=p.product_id AND lower(ps.spec_name)='ram')`};
 const sort=allowed[sortBy]||allowed.price, dir=String(order).toLowerCase()==='desc'?'DESC':'ASC';
 const count=await query(`SELECT COUNT(*)::int total FROM product p JOIN category c ON c.category_id=p.category_id ${clause}`,vals);
 const pageNum=Math.max(1,Number(page)||1), lim=Math.min(100,Math.max(1,Number(limit)||24));
 const rows=await query(`SELECT p.product_id AS id,p.name,p.brand,p.price::float price,p.currency,p.product_url AS "productUrl",p.image_url AS "imageUrl",p.last_updated AS "lastUpdated",c.name AS category,s.name AS source,s.base_url AS "sourceUrl",
 COALESCE(jsonb_object_agg(ps.spec_name, jsonb_build_object('value',ps.spec_value,'normalizedValue',ps.normalized_value,'unit',ps.unit)) FILTER (WHERE ps.spec_id IS NOT NULL),'{}'::jsonb) AS specs
 FROM product p JOIN category c ON c.category_id=p.category_id JOIN source s ON s.source_id=p.source_id LEFT JOIN product_spec ps ON ps.product_id=p.product_id ${clause}
 GROUP BY p.product_id,c.name,s.name,s.base_url ORDER BY ${sort} ${dir} LIMIT $${vals.length+1} OFFSET $${vals.length+2}`, [...vals,lim,(pageNum-1)*lim]);
 return {total:count.rows[0].total,page:pageNum,products:rows.rows.map(mapProduct)};
}
function mapProduct(p){
 const specs=p.specs||{};
 return {...p,ram:Number(specs.ram?.normalizedValue||0),storage:specs.storage?.value||'',screen:Number(specs.screen_size?.normalizedValue||0),cpu:specs.cpu?.value||'',source:p.source};
}
async function getProduct(id){
 const r=await query(`SELECT p.product_id AS id,p.name,p.brand,p.price::float price,p.currency,p.product_url AS "productUrl",p.image_url AS "imageUrl",p.last_updated AS "lastUpdated",c.name AS category,s.name AS source,s.base_url AS "sourceUrl",
 COALESCE(jsonb_object_agg(ps.spec_name,jsonb_build_object('value',ps.spec_value,'normalizedValue',ps.normalized_value,'unit',ps.unit)) FILTER(WHERE ps.spec_id IS NOT NULL),'{}'::jsonb) specs
 FROM product p JOIN category c ON c.category_id=p.category_id JOIN source s ON s.source_id=p.source_id LEFT JOIN product_spec ps ON ps.product_id=p.product_id WHERE p.product_id=$1 GROUP BY p.product_id,c.name,s.name,s.base_url`,[id]);
 return r.rowCount?mapProduct(r.rows[0]):null;
}
module.exports={listProducts,getProduct,mapProduct};
