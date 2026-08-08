import User from "../models/authModel.js"

interface UserType {
  (Data :any) : Promise<any>
}

class UserService {
  static createUser = async(Data:any) => {
    await User.create(Data)
  }
   static getUsers = async() => {
      await User.find()
    }
    
    static getUserById = async(id:string) => {
      await User.findById(id)
    }
}


export default UserService