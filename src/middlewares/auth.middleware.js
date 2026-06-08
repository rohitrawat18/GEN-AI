const jwt = require("jsonwebtoken")

function authUser(req,res,next){
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            messahe:"token is not provided"
        })
    }
    try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(err){
        
    }
}