import express from "express"
import authRoutes from "./routes/auth.route.js"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js"
import cookieParser from "cookie-parser"
import messageRoutes from "./routes/message.route.js"
import cors from "cors"
import {app,server} from "./lib/socket.js"
import path from "path"

dotenv.config()

app.use(express.json())

app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173", // Allow requests from the frontend
    credentials: true, // Allow cookies
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // Include OPTIONS for preflight requests
    allowedHeaders: ["Content-Type", "Authorization"], // Allow necessary headers
}))

const port=process.env.PORT
const __dirname=path.resolve()

if(process.env.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
    
    app.use("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend/dist/index.html"))
    })
}

app.use("/api/auth",authRoutes)
app.use("/api/messages",messageRoutes)

server.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
    connectDB()
})