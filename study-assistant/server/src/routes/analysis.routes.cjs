const express=require("express")
const router=express.Router();
const controller=require("../controllers/analysis.controller.cjs")

router.get('/getTable/:userName',controller.getTable)
router.get('/getAnalytics/:userName',controller.getAnalystics)

module.exports=router