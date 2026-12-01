import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import ForgPassword from './pages/ForgPassword'
import { useDispatch, useSelector } from 'react-redux'
import GetcurrentUser from './Hooks/GetcurrentUser'
import GetsuggestedUser from './Hooks/GetsuggestedUser'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Upload from './pages/Upload'
import GetAllPost from './Hooks/GetAllPost'
import Shorts from './pages/Shorts'
import GetAllShorts from './Hooks/GetAllShorts'
import Story from './pages/Story'
import GetAllStory from './Hooks/GetAllStory'
import Messages from './pages/Messages'
import MessageArea from './pages/MessageArea'
import { io } from 'socket.io-client'
import { setOnlineUsers, setSocket } from './redux/socketSlice'
import GetFollowingList from './Hooks/GetFollowingList'
import GetPrevChatUsers from './Hooks/GetPrevChatUsers'
import Search from './pages/Search'
import GetAllNotification from './Hooks/GetAllNotification'
import Notifications from './pages/Notifications'
import { setnotificationData } from './redux/userSlice'
export const serverUrl = "https://smedia-backend.onrender.com"

const App = () => {
  GetcurrentUser()
  GetsuggestedUser()
  GetAllPost()
  GetAllShorts()
  GetAllStory()
  GetFollowingList()
  GetPrevChatUsers()
  GetAllNotification()

  const {userData,notificationData} = useSelector(state=>state.user)//getlogged-in user
  const {socket} = useSelector(state=>state.socket)//connections-
  const dispatch = useDispatch()
  useEffect(()=>{
    if(userData){
      const socketIo = io(serverUrl,{
        query : {
          userId : userData._id
        }
      })
      console.log("SOcketIo",socketIo)
      dispatch(setSocket(socketIo)) //storing the connection

      socketIo.on('getOnlineUsers',(users)=>{ //listen for server's broadcast
        console.log(users)
        dispatch(setOnlineUsers(users))
      })

      return ()=>socketIo.close()
    }else{
      if(socket){//no userdata
        socket.close()
        dispatch(setSocket(null))
      }
    }
  },[userData])

    socket?.on("newNotification",(notif)=>{
      dispatch(setnotificationData([...notificationData,notif]))
    })
  return (
    <Routes>
      
    <Route path='/signup' element={!userData?<Signup/>:<Navigate to ={"/"}/>} />
    <Route path='/login' element={!userData?<Login/>:<Navigate to ={"/"}/>} />
    <Route path='/forgot-password' element={!userData?<ForgPassword/>:<Navigate to ={"/"}/>}/>
    <Route path='/' element={userData ? <Home/> : <Navigate to ={"/login"}/> } />
    <Route path='/profile/:userName' element={userData ? <Profile/> : <Navigate to ={"/login"}/> } />
    <Route path='/story/:userName' element={userData ? <Story/> : <Navigate to ={"/login"}/> } />
    <Route path='/editprofile' element={userData ? <EditProfile/> : <Navigate to ={"/login"}/> } />
    <Route path='/messages' element={userData ? <Messages/> : <Navigate to ={"/login"}/> } />
    <Route path='/messageArea' element={userData ? <MessageArea/> : <Navigate to ={"/login"}/> } />
    <Route path='/upload' element={userData ? <Upload/> : <Navigate to ={"/login"}/> } />
    <Route path='/shorts' element={userData ? <Shorts/> : <Navigate to ={"/login"}/> } />
    <Route path='/search' element={userData ? <Search/> : <Navigate to ={"/login"}/> } />
    <Route path='/notifications' element={userData ? <Notifications/> : <Navigate to ={"/login"}/> } />
    </Routes>
  )
}

export default App
