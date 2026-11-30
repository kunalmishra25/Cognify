const express = require("express")
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const { sendMessage, getChatHistory } = require("../controllers/chat.controller")

router.post("/send", authMiddleware, sendMessage);
router.get("/history/:summaryId", authMiddleware, getChatHistory)

module.exports = router;