

import { Router } from "express";
import {logIn, signUp} from "./users.service.js"
export const userRouter = Router()

userRouter.post("/signUp",async(req,res)=>{
   let user = await signUp(req.body.name , req.body.email , req.body.password)
    if(user){
        res.status(201).json({success:true,message:"user created successfully",user})
    }else if(user == 0){
   res.status(400).json({message:"email already exist"})
    }else{
        res.status(500).json({message:"faield to create"})
    }
})

userRouter.post("/logIn",async(req,res)=>{
   const userLogedIn = await logIn(req.body.email,req.body.password)
   if(userLogedIn){
    res.status(302).json({message:"user found",userLogedIn})
   }else if(userLogedIn == 0){
    res.status(400).json({message:"password is wrong"})
   }else{
    res.status(404).json({message:"email not found please signUp first"})
   }
})