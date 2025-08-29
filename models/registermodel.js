import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
    "name":{type:String},
    "age": {type:Number},
    "email":{type:String},
    "password": {type:String}
})

let  registerModel = new mongoose.model("Jwtdatabase",registerSchema);


export default registerModel;