import jwt from 'jsonwebtoken'

const Protect =(req,res,next) =>{
    let token;
    let authHeader = req.headers.authorization || req.headers.authorization
    if(authHeader && authHeader.startsWith('Bearer')){
        token = authHeader.split(" ")[1]

        if(!token){
            res.status(404).json({
                message : "invalid token , authorization failed"
            })
        }
        try{
            const decode = jwt.verify(token, process.env.JWT_SECRET)
            req.user = decode
            console.log(`the decoded user is ${req.user}`)
            next()
        }catch(err){
            console.log(`Invalid token`)
            res.status(401).json({
                message : "invalid token"
            })
        }

    }else{
        res.status(401).json({
            message : "Invalid token , unauthorized"
        })
    }
}


export default Protect