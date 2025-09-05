import jwt from "jsonwebtoken"


export default (req, res, next) => {
    const token = req.headers["authorization"].split(" ")[1]
    try {
        const decoded = jwt.verify(token, process.env.JWT_KEY)
        if (decoded) {
            req.user = decoded
            next()
        }
    }
    catch(err){
        if(err.name == "TokenExpiredError")
            res.json({message:"TokenExpired"})
    }
    

    


} 