import express from "express";
import {ENV} from "./lib/env.js"
let name="rituraj";
const app=express();

app.get("/",(req,res)=>{
    res.send(`hello to port ${process.env.PORT}`);
})

app.listen(ENV.PORT,()=>console.log(`server is running on port ${ENV.DB_URL} ${name}`,ENV.PORT));