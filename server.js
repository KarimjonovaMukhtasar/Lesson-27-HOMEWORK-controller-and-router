import express from "express"
import MainRouter from "./router/index.js"
import dotenv from "dotenv"
dotenv.config()
const app = express()
app.use(express.json())
const PORT = process.env.PORT || 3000
app.use("/", MainRouter)
app.listen(PORT, ()=>{
    console.log(`SERVER IS RUNNING ON PORT ${PORT} SUCCESSFULLY!`)
})