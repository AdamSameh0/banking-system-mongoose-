
import { Router } from "express";
import { deposit, withdraw , allTransactionsById, getBalance} from "./tranaction.service.js";

export const transactionRouter = Router()



transactionRouter.post("/deposit", async (req, res) => {
    const depositDetailes = await deposit(req.body.userId, req.body.amount)
    if (depositDetailes) {
        res.status(200).json(depositDetailes)
    } else {
        res.status(404).json({ message: "user not found" })
    }
}) 

transactionRouter.post("/withdraw", async (req, res) => {
    let withdrawDetailes = await withdraw(req.body.userId, req.body.amount)
    if (withdrawDetailes.successes  == true) {
        res.status(200).json(withdrawDetailes)
    } else if (withdrawDetailes.successes == false) {
        res.status(400).json(withdrawDetailes)
    } else {
        res.status(404).json({ message: "user not found" })
    }
})

transactionRouter.get("/balance/:userId",async(req,res)=>{
 const balance = await getBalance(req.params.userId)
 if(balance){
    res.status(200).json(balance)
 }else{
    res.status(404).json({message:"user not found"})
 }
})

transactionRouter.get("/transactions/:userId",async (req,res)=>{
    const trransactions= await allTransactionsById(req.params.userId)
    if(trransactions){
        res.status(302).json({success:true,trransactions})
    }else{
        res.status(404).json({success:false,message:"no transactions found for that user"})
    }
})