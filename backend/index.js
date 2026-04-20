import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
// dot env varibles
dotenv.config()
// db connection
connectDB()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Backend server is running!' })
})
// routes
app.use("/api/v1/auth",authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})