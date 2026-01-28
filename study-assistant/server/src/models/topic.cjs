const mongoose=require("mongoose");

const topicSchema= new mongoose.Schema(
    {
        userName:{
            type:String,
            require:true
        },
        title:{
            type:String,
            require:true
        },
        description:{
            type:String,
        },
        numberOfCards:{
            type:Number,
            default:0
        },attempts:{
            type:Number,
            default:0
        }

    }
)
module.exports=mongoose.model("topic",topicSchema)