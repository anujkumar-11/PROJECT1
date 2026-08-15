import dns from "dns";

dns.setServers(["1.1.1.1"]);
import { app } from "./app.js";



import connectDB from "./db/index.js";
// require('dotenv').config({path:'./env'})
import dotenv from "dotenv";

dotenv.config({
  path: "./env",
});
connectDB()
.then( () =>{
    app.listen(process.env.PORT || 8000 , ()=>{
        console.log(`server is runnig at port:${process.env.PORT} `)
    })
})
.catch((err)=>{
    console.log("MONGO dv connection failed !!!",err)
})
