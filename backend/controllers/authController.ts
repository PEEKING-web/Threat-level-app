import UserService from "../services/authService.js"
import type { Request, Response } from "express"

const createUser = async(req:Request , res:Response) => {

  try {
    const data = await UserService.createUser(req.body)
  } catch (error) {
    
  }
}