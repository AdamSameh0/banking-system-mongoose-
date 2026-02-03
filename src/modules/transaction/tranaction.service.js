import { userModel } from "../../database/model/user.model.js"
import { transactionModel } from "../../database/model/Transaction.model.js"


export const deposit = async(userIdFromBody , amountFromBody)=>{
   let exist = await userModel.findById(userIdFromBody)
   if(exist){
     exist.balance += amountFromBody;
       let savedUser = await exist.save();
       let transaction  = await transactionModel.insertOne({
          userId:userIdFromBody,
          type:"deposit",
          amount:amountFromBody,
          balanceAfter:savedUser.balance
       })  
       return{successes : true , message:"deposit successfully",balance:savedUser.balance,transaction} 
   }else{
    return false
   }
}

export const withdraw = async(userIdFromBody , amountFromBody)=>{
    let exist = await userModel.findById(userIdFromBody)
    if(exist){ 
    if(amountFromBody >  exist.balance){
   return {successes:false,message:`the amount you are withdrawing is more than your current balance , current balance :'${exist.balance}'`}
    }else{
        exist.balance -= amountFromBody
        let savedUser =await exist.save()
        let transaction = await transactionModel.insertOne({
            userId : userIdFromBody,
            type:"withdraw",
            amount:amountFromBody,
            balanceAfter:savedUser.balance
        })
        return {successes : true , message:"withdraw successfully",balance:savedUser.balance,transaction}
    }
    }else{
        return false
    }
} 

export const getBalance = async(id)=>{
   const exist = await userModel.findById(id)
  if(exist){
    return {successes : true , balance : exist.balance , user:{name:exist.name,email:exist.email}}
  }else{
    return false
  }
}

export const allTransactionsById = async(id)=>{
    const transactions = await transactionModel.find({userId : id}).populate("userId").sort({ createdAt: -1 })
    if(transactions.length > 0){
        return transactions
    }else{
        return false
    }
}