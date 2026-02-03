import { userModel } from "../../database/model/user.model.js"

export const signUp = async (name, email, password) => {
    const exist = await userModel.findOne({ email })
    if (exist) {
        return 0
    } else {
        let create = await userModel.insertOne({ name, email, password })
        if (create) {
            let  { name, email, balance , _id } = create
            return { name, email, balance , _id }
        } else {
            return false
        }
    }
}

export const logIn = async(email , password)=>{
  const exist = await userModel.findOne({email})
  if(exist){
    if(exist.password == password){
        let { name, email, balance , _id } = exist
        return { name, email, balance , _id }
    }else{
        return 0
    }
  }else{
    return false
  }
}