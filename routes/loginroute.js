import express from "express";
const loginrouter =  express.Router();

import loggedinUser from "../controller/logincontroller.js";


loginrouter.post("/loginuser",loggedinUser);
export default loginrouter;