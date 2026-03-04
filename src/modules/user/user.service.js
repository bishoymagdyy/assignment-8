import { ObjectId } from "mongodb";
import {UserModel} from '../../DB/model/user.model.js'


export const allUsers = async (id) => {
    const users = await UserModel.find({}).toArray()
    return users
}


export const profile = async (id) => {
    const user = await UserModel.findOne({_id: ObjectId.createFromHexString(id)})
    if (!user) {
        throw new Error('user not found', {cause: {status: 404}})
    }
    return user
}


