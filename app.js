const express = require('express')
require('dotenv').config()
const cors = require('cors')

const dbConn = require('./config/db')
const association = require('./models/associations')
const taskRouter = require('./routes/taskRoute')
const userRouter = require('./routes/userRoute')
const assignTaskRouter = require('./routes/assignTaskRoute')


const port = process.env.PORT 
const app = express()

app.use(express.json())
app.use(cors())

app.get('/',(req,res)=>{
    res.send("I am Server ")
})

app.use('/tasks', taskRouter)
// create route user 
app.use('/user',userRouter)
app.use('/assignTask', assignTaskRouter)
app.use('/uploads', express.static('uploads'))

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})