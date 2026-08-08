import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import issueRoutes from "./routes/issueRoutes.js";
import { apiKeyGuard } from './middleware/authMiddleware.js'
import { requestLogger } from './middleware/loggerMiddleware.js';
const app = express()
const port = 5000

dotenv.config()

connectDB()

app.use(cors({
    origin: "http://localhost:5173", // Tera React (Vite) URL
    credentials: true
}));
app.use(express.json())
app.use(requestLogger);

//app.use(apiKeyGuard);

app.get('/', (req, res) => {
  res.send('ThreatLevel API is running')
})

app.use('/api/issues', issueRoutes);


app.listen(port, () => {
  console.log(`This is working ${port}`)
})