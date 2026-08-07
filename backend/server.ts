import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import issueRoutes from "./routes/issueRoutes.js";

const app = express()
const port = 5000

dotenv.config()

connectDB()

app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
  res.send('ThreatLevel API is running')
})

app.use('/api/issues', issueRoutes);

app.listen(port, () => {
  console.log(`This is working ${port}`)
})