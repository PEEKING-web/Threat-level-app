import mongoose , {Document} from "mongoose";

export interface Issue extends Document {
  title: string;
  severity: string;
  description: string;
  status: string;
}

const issueSchema = new mongoose.Schema<Issue>({

  title :{
    type: String,
    required: true, 
  },
  severity: {
    type: String,
    required: true
  }
  ,
  description: {
    type: String,
    required: true
  } 
 , status: {
    type: String,
    required: true
  }
} , {timestamps: true})


export default mongoose.model<Issue>("Issue" , issueSchema)