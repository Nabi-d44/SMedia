const { uploadonCloudinary } = require("../config/cloudinary")
const Message = require("../models/messageModel")
const Conversation = require("../models/conversationModel")
const { io, getSocketId } = require("../socket")

exports.sendMessage = async (req,res)=>{
    try {
        const senderId = req.userId 
        const receiverId = req.params.receiverId
        const {message} = req.body
        let image
        if(req.file){
            image = await uploadonCloudinary(req.file.path)
        }
        const newMessage = await Message.create({
            sender : senderId,
            receiver : receiverId,
            message : message,
            image : image
        })
        console.log("newMessage",newMessage)
        let conversation = await Conversation.findOne({
            participants:{$all : [senderId,receiverId]}
        })
        if(!conversation){
            conversation = await Conversation.create({participants:[senderId,receiverId],messages : [newMessage._id]})
        }else{
            conversation.messages.push(newMessage._id)
            await conversation.save()
        }
        //realtime communication happens with the receiver socketId
        const receiverSocketId = getSocketId(receiverId)
        if(receiverSocketId){
        io.to(receiverSocketId).emit("newMessage",newMessage)
        }
        return res.status(200).json(newMessage)
    } catch (error) {
        return res.status(500).json({message : `error while sending message ${error}`})
    }
}

exports.getAllMessage = async (req,res)=>{
    try {
        const senderId = req.userId 
        const receiverId = req.params.receiverId
        let conversation = await Conversation.findOne({
            participants:{$all : [senderId,receiverId]}
        }).populate("messages")
        return res.status(200).json(conversation?.messages)
    } catch (error) {
        return res.status(500).json({message : `error while fetching conversation ${error}`})
    }
}

exports.getPrevUserChats = async(req,res)=>{
    try {
        const currentUserId = req.userId
        const conversations = await Conversation.find({participants : currentUserId}).populate("participants").sort({updatedAt:-1})
        const userMap = {} //5a1298:user
        conversations.forEach(conversation => {
            conversation.participants.forEach(user=>{
                if(user._id != currentUserId){
                    userMap[user._id] = user
                }
            })
        });
        const previousUsers = Object.values(userMap)
        return res.status(200).json(previousUsers)
    } catch (error) {
        return res.status(500).json({message : `error while fetching prevuserChats ${error}`})
    }
}