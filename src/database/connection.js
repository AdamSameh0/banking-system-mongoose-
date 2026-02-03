import mongoose from "mongoose";
import { uri } from "../../config/env.service.js"

export const databaseConnection = async()=>{
   let connection = await mongoose.connect(uri).then(()=>{
    console.log("database is conected");
   }).catch((err)=>{
   console.log(err);
   })
}