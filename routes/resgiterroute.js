import express from "express";
const registerrouter = express.Router();
import registerUser from "../controller/registercontroller.js"

registerrouter.post("/userRegister",registerUser);

export default registerrouter;
