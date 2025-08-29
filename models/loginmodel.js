import mongoose from "mongoose";

let loginSchema = new mongoose.Schema(
    {
      "email":{type:String},
      "password": {type:String}
    }
)

let loginmodel = new mongoose.model("loginuser",loginSchema);

export default loginmodel;