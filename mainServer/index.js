require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./Routes/router')
require('./db/dbConnection')
const pfServer=express()
pfServer.use(cors())
pfServer.use(express.json())
pfServer.use('/uploads', express.static('uploads'));
pfServer.use(router)
const PORT=2000 ||process.env.PORT
pfServer.listen(PORT,()=>{
    console.log(`pfServer running succesfully at port ${PORT}`);
})