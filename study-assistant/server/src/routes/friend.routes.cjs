const express=require("express")
const router=express.Router()
const controller= require("../controllers/friend.controller.cjs")

router.post("/addFriend",controller.addFriend)
router.put("/respondFriendRequest",controller.respondFriendRequest)
router.get("/getFriends/:userName",controller.getFriends)
router.get("/getFriend/:id",controller.getFriend)
router.get("/searchFriend",controller.searchFriend)
router.delete("/removeFriend/:id",controller.removeFriend)
module.exports=router