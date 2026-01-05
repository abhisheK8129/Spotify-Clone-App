import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import songRouter from './routes/songRoutes.js'
import modelRouter from './routes/albumRoutes.js'
import artistRouter from './routes/artistRoutes.js'

// app config
const app = express()
const port = process.env.PORTNO || 6900
connectDB()
connectCloudinary()


// middlewares
app.use(express.json())
app.use(cors())


// initializing routes

app.get('/',(req,res)=>res.send("API Working...this is your server side"))


app.use('/api/song',songRouter)
app.use('/api/album',modelRouter)
app.use('/api/artist',artistRouter)

app.listen(port,()=>console.log(`Server is running on the Port No: ${port}`));