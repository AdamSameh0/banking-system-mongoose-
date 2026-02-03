import { databaseConnection } from "./database/connection.js"
import express from "express"
import { port } from "../config/env.service.js"
import { userRouter } from "./modules/users/users.controller.js"
import { transactionRouter } from "./modules/transaction/transaction.controller.js"
export const bootstrap = async()=>{
    const app = express()
    databaseConnection()
    app.use(express.json())
    app.use((err , req , res , next)=>{
        res.status(400).json({message:"some thing went wrog",error : err.message})
    })
   app.use("/api/auth",userRouter)
app.use("/api/account",transactionRouter)

    app.listen(port , ()=>{
        console.log("server is running");
    })
}