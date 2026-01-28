const mongoose=require("mongoose")

const studySession=new mongoose.Schema(
    {
        topicId:{
            type:String,
            required:true
        },studiedAt:{
            type:Date,
            default:Date.now
        },attempt:{
            type:Number,
            default:0
        }
    }
)

module.exports=mongoose.model("studySession",studySession);