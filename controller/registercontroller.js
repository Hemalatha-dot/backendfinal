import resgisterModel from "../models/registermodel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from"jsonwebtoken";


var registerUser = async(req,res)=>{

    var name = req.body.name
    var age = req.body.age
     var email = req.body.email
     var password = req.body.password
     if(!validator.isEmail(email) || password.length<6 ){
        res.json({"success":"false","message":"email or password not in correct format"})
     }
     else{
         try{
        var existUser = await resgisterModel.findOne({email})
        if(existUser){
           res.send("Already exist with same email");
        }
        else{
            let salt = await bcrypt.genSalt(10);
           let hashedPassword = await bcrypt.hash(password,salt)
           console.log(hashedPassword);
            var newUser = new resgisterModel({
                 name : name,
                  age : age,
                 email : email,
                 password :hashedPassword
            })
            console.log(newUser)
           const addedUser= await newUser.save();
           console.log(addedUser)
           var id = addedUser._id;
           var token = jwt.sign({id},process.env.SECRET)
           console.log(token);
           res.status(200).json({"success":"true","message":"User registered successfully","token":token})
        }
    }
     

   
    catch(e){
        res.json({"success":"false","message":e})
    }
}
}
export default registerUser;