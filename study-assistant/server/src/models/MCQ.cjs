const mongoose=require("mongoose");
const { options } = require("../routes/mainpage.routes.cjs");

const MCQ= new mongoose.Schema(
    {
        topicId:{
            type:String,
            required:true
        }
        ,question:{
            type:String,
            required:true
        },options:{
            type:[String],
            required:true
        },answer:{
            type:Number,
            enum:[0,1,2,3],
            required:true
        }
    }
)

module.exports=mongoose.model("mcq",MCQ);