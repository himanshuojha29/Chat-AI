const express = require('express');
const chatController = require("../controllers/chat.controller");
const authMiddleware = require('../middlewares/auth.middleware')
const validatMiddleware = require('../middlewares/validation.middleware')

const router = express.Router();

router.use(authMiddleware.authUser)

router.post("/",validatMiddleware.createChatValidation, chatController.createChat)
router.get("/", chatController.getUserChats)

module.exports = router