const express=require("express")
const router=express.Router()
const controller=require("../controllers/user.controller.cjs")

router.post("/login",controller.login)
router.get("/verify",controller.verify)
router.post("/signup",controller.signUp)

module.exports=router