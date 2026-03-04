import { UserModel } from "../../DB/model/user.model.js";


export const signup = async (inputs) => {
    const {email, fullname, password} = inputs
    const checkUser = await UserModel.findOne({email})
    if(checkUser) throw new Error('email already exists', {cause: {status: 409}})
    const user = await UserModel.insertOne({email, fullname, password})
    return user
}


export const login = async (inputs) => {
    const {email, password} = inputs
    const user = await UserModel.findOne({email, password})
    if(!user) throw new Error('user not found', {cause: {status: 404}})
    return user
}



