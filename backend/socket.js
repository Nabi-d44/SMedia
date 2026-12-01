//for bidirectional communication,to also send response without any request
const http = require("http")
const express = require("express")
const { Server } = require("socket.io")

const app = express()//handle normal api request axios.get,axios.post
const server = http.createServer(app)//wrap inside raw http server
//now 1 server can handle both normal api calls,livesocket

const io = new Server(server,{
    cors:{
        origin:"https://smedia-j4wg.onrender.com",
        methods:["GET","POST"],
        credentials:true
    }
}) 

const userSocketMap = {}
    const getSocketId=(receiverId)=>{
        return userSocketMap[receiverId]
    }
io.on("connection",(socket)=>{ //whenever a new user connects run this
    const userId = socket.handshake.query.userId
    if(userId != undefined){
        userSocketMap[userId] = socket.id
    }

    io.emit('getOnlineUsers',Object.keys(userSocketMap)) //take only the userId from the map

    socket.on('disconnect',()=>{ //erase from the map when user is no longer online
        if(userSocketMap[userId] === socket.id){
            delete userSocketMap[userId]
        io.emit('getOnlineUsers',Object.keys(userSocketMap))
        }
    })
})
//the users who r logged in.socketio gives em socketid.users r called sockets 
//responses will be send to that socket id
module.exports = {app,server,io,getSocketId}
