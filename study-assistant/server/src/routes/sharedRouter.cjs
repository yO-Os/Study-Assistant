const express = require("express");
const router = express.Router();
const sharedController = require("../controllers/sharedController.cjs");

// Path: /api/share
router.post("/send", sharedController.shareTopic);
router.get("/received/:userName", sharedController.getSharedWithMe);

module.exports = router;