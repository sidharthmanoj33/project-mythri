const mongoose=require('mongoose')
const connectionstring=process.env.CONNECTION_STRING
mongoose.connect(connectionstring).then(res=>{
    console.log("mongo db atlas connected to database");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})
