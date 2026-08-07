import IssueServices from "../services/issueService.js";
import type { Request, Response } from "express";


const createIssue=
async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await IssueServices.createIssueDb(req.body)

    res.status(201).json({success: true , data : data})
  } catch (error) {
    res.status(500).json({success: false , message : "Error creating issue" , error : error})
  }
  
}

const getIssues = async (req: Request, res: Response): Promise<void> => { 
  try {
    const data = await IssueServices.getIssues()
    res.status(201).json({success: true , data: data})
  } catch (error) {
    res.status(500).json({success: false , message : "Cant find Issues" , error : error})
  }
}

export {createIssue , getIssues}