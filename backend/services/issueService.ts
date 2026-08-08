
import Issue from "../models/IssueModel.js"

interface IssueType {
  (issueData :any) : Promise<any>
}

class IssueServices {
  static createIssueDb = async (issueData : any) => {
    await Issue.create(issueData)
  }

  static getIssues = async() => {
   return await Issue.find();
    
  } 

  static updateIssueDb = async(id : string , updateData: any) =>
  { 
    return await Issue.findByIdAndUpdate(id , updateData, {new : true})
  }

  static deleteIssueDb = async(id: string) => {
    return await Issue.findByIdAndDelete(id)
  }
}


export default IssueServices