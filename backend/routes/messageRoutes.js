const express = require("express")
const { isAuth } = require("../middlewares/isAuth")

const upload = require("../middlewares/multer")
const { sendMessage, getAllMessage, getPrevUserChats } = require("../controllers/messageControllers")

const messageRouter = express.Router()

messageRouter.post("/send/:receiverId",isAuth,upload.single("image"),sendMessage)
messageRouter.get("/getAll/:receiverId",isAuth,getAllMessage)
messageRouter.get("/prevChats",isAuth,getPrevUserChats)

module.exports = messageRouter