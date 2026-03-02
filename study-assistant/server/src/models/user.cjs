const mongoose=require("mongoose");

const userSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            unique:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        passwordHash:{
            type:String,
            required:true
        },
        isActive:{
            type:Boolean,
            default:false
        },
        verified:{
            type:Boolean,
            default:false
        },
        verifyToken:{
            type:String
        }
    }
);

module.exports=mongoose.model("User",userSchema);