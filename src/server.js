import express from 'express'
import env from 'dotenv'
import connectDB from './config/dbConfig.js'
import router from './routes/authRoutes.js'
import brouter from './routes/bookRoutes.js'

env.config()
const app = express()

const PORT = process.env.PORT || 3030
connectDB()

// body parser
app.use(express.json())

// routes
app.use("/api/auth",router)
app.use("/api/hi",brouter)

app.listen(PORT,()=>{
    console.log(`Server is running on port : ${PORT}`)
})