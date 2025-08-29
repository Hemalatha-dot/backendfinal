import express from "express";
const  app = express();
import registerrouter from "./routes/resgiterroute.js";
import cors from "cors";
import {ConnectDB} from "./db.js";
import loginrouter from "./routes/loginroute.js";
import cartrouter from "./routes/cartroute.js";
import "dotenv/config"
 var port = process.env.PORT;

 app.use(cors());
 app.use(cors({origin:"*"}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
ConnectDB();

app.use("/api/register",registerrouter);

app.use("/api/login",loginrouter);

app.use("/api/addtocart",cartrouter);

 app.listen(port,()=>
 {
    console.log(`App is running in: ${port}`)
 }
)