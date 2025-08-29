import express from "express";
const cartrouter =  express.Router();

import  {addedCartuser} from "../controller/cartcontroller.js";
import {authmiddleware} from "../controller/cartcontroller.js";


cartrouter.get("/cartuser",authmiddleware,addedCartuser);
export default  cartrouter;