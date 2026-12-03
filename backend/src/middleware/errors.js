function notFound(req,res){res.status(404).json({error:{code:'NOT_FOUND',message:`Route ${req.method} ${req.originalUrl} not found`}})}
function errorHandler(err,req,res,next){
 console.error(err);
 if(err.code==='23505') return res.status(409).json({error:{code:'DUPLICATE',message:'A record with this value already exists'}});
 if(err.code==='23503') return res.status(400).json({error:{code:'INVALID_REFERENCE',message:'Referenced record does not exist'}});
 const status=err.status||500;
 res.status(status).json({error:{code:err.codeName||'SERVER_ERROR',message:status===500?'An unexpected server error occurred':err.message}});
}
module.exports={notFound,errorHandler};
