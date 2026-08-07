import User from "../models/authModel.js"

interface UserType {
  (Data :any) : Promise<any>
}

class UserService {
  static createUser = async(Data:any) => {
    await User.create(Data)
  }
   static getIssues = async() => {
      await User.find()
    } 
}

export default UserService