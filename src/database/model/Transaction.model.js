import mongoose from "mongoose";

const transactionSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"users"
    },
    type:{
        type:String,
        enum:["withdraw","deposit"],
        required:true
    },
    amount:{
        type:Number,
        required:true,
        min:0
    },
   balanceAfter:{
    type:Number,
    required:true
   },
   createdAt:{
    type:Date,
    default:Date.now
   }
})

export const transactionModel = mongoose.model("transactions",transactionSchema)