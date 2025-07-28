const mongoose=require("mongoose");

function ConnectToDb()
{
    mongoose.connect(process.env.MONGODB_URI)
     .then(()=>{
        console.log("DB connected Successfully !");
    })
    .catch((err)=>{
        console.log(err);
        
    })
}

module.exports=ConnectToDb;