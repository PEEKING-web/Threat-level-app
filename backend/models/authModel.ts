import mongoose , {Document} from "mongoose";

interface user extends Document {
  name: string;
  email: string;
  password: string;
}

const userSchema = new mongoose.Schema<user>({

  name :{
    type: String,
    required: true, 
  },
  email: {
    type: String,
    required: true
  }
  ,
  password: {
    type: String,
    required: true
  } 
} , {timestamps: true})


export default mongoose.model<user>("User" , userSchema)