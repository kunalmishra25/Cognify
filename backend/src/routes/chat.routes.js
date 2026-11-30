const express = require("express")
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const { sendMessage, getChatHistory, clearChat } = require("../controllers/chat.controller")

router.post("/send", authMiddleware, sendMessage);
router.get("/history/:summaryId", authMiddleware, getChatHistory)
router.delete("/clear/:summaryId", authMiddleware, clearChat);

module.exports = router;