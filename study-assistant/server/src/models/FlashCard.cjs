const mongoose=require("mongoose");

const flashCard=new mongoose.Schema(
    {
        topicId:{
            type:String,
            required:true
        }
        ,question:{
            type:String,
            required:true
        },answer:{
            type:String,
            required:true
        }
    }
)
module.exports=mongoose.model("flash_card",flashCard);