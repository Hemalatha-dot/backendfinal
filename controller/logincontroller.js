
 import resgisterModel from"../models/registermodel.js";
import loginmodel from"../models/loginmodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";



let loggedinUser = async(req,res)=>{
    var {email,password}= req.body;
    try{
        var existUser = await resgisterModel.findOne({email});
        if(!existUser){
            res.send("please register");
        }
        else{
            let isMatch = await bcrypt.compare(password,existUser.password);
          if(isMatch === true)
            {
            var loginUser = new loginmodel({
                email:req.body.email,
                password:req.body.password

            })
            var logeduser = await loginUser.save();
            var id = logeduser._id;
             var token = jwt.sign({id},"Secretcode");
             console.log(token);
            res.status(200).json({"success":"true","message":"password sucess","token":token})
          }
          else{
            res.status(404).json({"success":"false","message":"password does not match"})
          }
        }
        
        

        }
        catch(e){
            res.send(e);
        }
    }
   export default loggedinUser;