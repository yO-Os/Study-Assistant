const mongoose=require("mongoose")

const friend=new mongoose.Schema({
    userName1:{
        type:String,
        required:true,
        index: true
    },userName2:{
        type:String,
        required:true,
        index:true
    },status:{
        type:String,
        enum:["pending","accepted","rejected"],
        default:"pending"
    }
},{timestamps:true})
friend.index({"userName1":1,"userName2":1},{unique:true})

module.exports=mongoose.model("friend",friend)