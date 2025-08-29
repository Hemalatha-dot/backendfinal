import jwt from "jsonwebtoken";

var authmiddleware = async(req,res,next)=>{
    const token = req.headers.token;
    console.log(req.headers.token);
    if(!token){
        res.json({"success":"false","message":"Not authorized user"})
    }
      
  try{
            let token_decode = jwt.verify(token,"secretcode");
            console.log(token_decode.id)
            // req.body.userID = token_decode.id
            next()
        }
      
      
     catch(error){
        console.log(error)
        res.json({"success":"false","message":error})
     }
    }
    
    

var addedCartuser = async(req,res)=>
    {
    console.log("added to cart")
    res.json({"success":"true","message":"added to cart suc cessfully"})
}

export {authmiddleware, addedCartuser};