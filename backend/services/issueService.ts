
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
}


export default IssueServices