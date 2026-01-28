const express=require("express");
const router=express.Router();
const controller=require("../controllers/mainPage.controller.cjs")
router.post("/addTopic",controller.addTopic);
router.get("/getTopics",controller.getAllTopics)
router.delete("/deleteTopic/:id",controller.deleteTopic)
router.put("/editTopic",controller.editTopic)
router.get("/getContent/:id/:open",controller.openTopic)
router.post("/addCards",controller.addCards)
router.post("/generateContent",controller.generate)
router.delete("/deleteCard/:cardId/:topicId",controller.deleteCards)
router.delete("/deleteMCQ/:MCQId/:topicId",controller.deleteMCQ)
router.put("/editCard",controller.editCard)
router.put("/handleContent/:contentId/:isEasy",controller.handleContent)

module.exports=router;