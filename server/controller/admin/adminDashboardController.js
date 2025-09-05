


export default (req,res,next)=>{

    res.json({username:req.user.username,role:req.user.role})
}