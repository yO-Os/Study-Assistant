const mongoose=require("mongoose")

const progress=new mongoose.Schema(
    {
        topicId:{
            type:String,
            required:true
        },contentId:{
            type:String,
            required:true
        },
        attempts:{
            type:Number,
            required:true,
            default:0
        },correct:{
            type:Number,
            default:0
        }
    }
)
module.exports=mongoose.model("progress",progress)