const { default: friend } = require("../models/friend.cjs")
const User=require("../models/user.cjs")
const Friend=require("../models/friend.cjs")

exports.addFriend=async(req,res)=>{
    try{
        await Friend.create(req.body)
        res.status(200).json()
    }catch(err){
        res.status(500).json(err)
    }
}
exports.respondFriendRequest=async(req,res)=>{
    try{
        const {id,accepted,userName1,userName2}=req.body
        if(accepted || accepted==="true"){
            await Friend.findByIdAndUpdate(id,{$set:{
            status:"accepted"
            }},{new:true,runValidators:true})
        }
        else{
            await Friend.findByIdAndUpdate(id,{$set:{
            status:"rejected"
            }},{new:true,runValidators:true})
        }
        
        res.status(200).json()
    }catch(err){
        res.status(500).json(err)
    }
}
exports.getFriends=async(req,res)=>{
    try{
        const userName=req.params.userName
        const friends=await Friend.aggregate([
            {$match:{$or:[
                {userName1:userName},
                {userName2:userName}
            ]}},{
                $addFields:{
                    isSender:{$cond:[
                        {$eq:["$userName1",userName]},true,false
                    ]}
                }
            }]
        )
        res.status(200).json(friends)
    }catch(err){
        res.status(500).json(err)
    }
}
exports.getFriend=async(req,res)=>{
    try{
        const id=req.params.id
        const friend=await Friend.findById(id)
        res.status(200).json(friend)
    }catch(err){
        res.status(500).json(err)
    }
}
exports.searchFriend = async (req, res) => {
    try {
        const { userName, currentUser } = req.query; // Pass your own name from frontend

        const users = await User.aggregate([
            { $match: { name: { $regex: userName, $options: "i" } } },
            {
                $lookup: {
                    from: "friends",
                    let: { searched_user: "$name" },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        // Check relationship between YOU and the SEARCHED user
                                        { $or: [
                                            { $eq: ["$userName1", "$$searched_user"] },
                                            { $eq: ["$userName2", "$$searched_user"] }
                                        ]},
                                        { $or: [
                                            { $eq: ["$userName1", currentUser] },
                                            { $eq: ["$userName2", currentUser] }
                                        ]}
                                    ]
                                }
                            }
                        }
                    ],
                    as: "relationship"
                }
            },
            {
                $addFields: {
                    // Extract data from the array (lookup always returns an array)
                    friendshipInfo: { $arrayElemAt: ["$relationship", 0] }
                }
            },
            {
                $project: {
                    name: 1,
                    status: { $ifNull: ["$friendshipInfo.status", null] },
                    isSender: {
                        $cond: [
                            { $eq: ["$friendshipInfo.userName1", currentUser] },
                            true,
                            false
                        ]
                    },
                    // Send these back so frontend knows who to respond to
                    userName1: "$friendshipInfo.userName1",
                    userName2: "$friendshipInfo.userName2",
                    friendshipId: "$friendshipInfo._id"
                }
            }
        ]);

        res.status(200).json(users);
    } catch (err) {
        res.status(500).json(err);
    }
}
exports.removeFriend=async(req,res)=>{
    try{
        const id=req.params.id
        console.log(id);
        await Friend.findByIdAndDelete(id)
        res.status(200).json()
    }catch(err){
        res.status(500).json(err)
    }
}