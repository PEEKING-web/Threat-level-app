
import Issue from "../models/Issue.js"

interface IssueType {
  (issueData :any) : Promise<any>
}

class IssueServices {
  static createIssueDb = async (issueData : any) => {
    await Issue.create(issueData)
  }

  static getIssues = async() => {
    await Issue.find()
  } 
}


export default IssueServices