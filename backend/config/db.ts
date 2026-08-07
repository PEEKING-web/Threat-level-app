import mongoose from "mongoose"

const connectDB = async()=> {
  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/test')
  } catch (error) {
    throw new Error("Not connected")
  }
}

export default connectDB