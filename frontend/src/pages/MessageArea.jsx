import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import profileImage from "../assets/profileImage.jpg";
import { MdImage } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import { useState } from "react";
import { useRef } from "react";
import { serverUrl } from "../App";
import { setMessages } from "../redux/messageSlice";
import axios from "axios"
import SenderMessage from  "../components/SenderMessage"
import ReceiverMessage from  "../components/ReceiverMessage"

const MessageArea = () => {
  const { selectedUser,messages } = useSelector((state) => state.message);
  const {userData} = useSelector((state) => state.user);
  const {socket} = useSelector((state) => state.socket);
  // console.log(selectedUser)
  const navigate = useNavigate();
  const [input, setInput] = useState("")
  const [frontendImage, setFrontendImage] = useState(null)
  const [backendImage, setBackendImage] = useState(null)
  const imageInput = useRef()
  const dispatch = useDispatch()
  const handleImage = (e)=>{
    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  const handleSendMessage = async (e)=>{
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append("message",input)
      if(backendImage){
        formData.append("image",backendImage)
      }
      const result = await axios.post
      (`${serverUrl}/api/message/send/${selectedUser._id}`,formData,{withCredentials:true})
      dispatch(setMessages([...messages,result.data]))
      setInput("")
      setBackendImage(null)
      setFrontendImage(null)
    } catch (error) {
      console.log(error)
    }
  }
  const getAllMessages = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/message/getAll/${selectedUser._id}`,{withCredentials:true})
      dispatch(setMessages(result.data))
    } catch (error) {
      console.log(error)
    }
  }
  useEffect (()=>{
    getAllMessages()
  },[])

  useEffect(() => {
    socket?.on("newMessage",(msg)=>{
      dispatch(setMessages([...messages,msg]))
    })
    return ()=>socket?.off("newMessage")
  }, [messages,setMessages])
  
  return (
    <div className="w-full h-screen bg-black relative">
      <div className=" flex items-center gap-3.5 px-5 py-2.5 fixed top-0 z-100 bg-black w-full">
        <div className="h-20 flex items-center gap-5 px-5 ">
          <MdOutlineArrowBackIos
            onClick={() => navigate(`/`)}
            className="text-white cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
          />
        </div>
        <div
          onClick={() => navigate(`/profile/${selectedUser.userName}`)}
          className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-700"
        >
          <img
            src={selectedUser.profileImage || profileImage}
            className="w-full h-full object-cover"
            alt="User Profile"
          />
        </div>
        <div className="text-white text-[18px] font-semibold ">
            <div>{selectedUser.userName}</div>
            <div className="text-gray-400 text-[14px]">{selectedUser.name}</div>
        </div>
      </div>

      <div className="w-full h-[80%] pt-25 px-10 flex flex-col gap-12.5 overflow-auto bg-black ">
        {messages && messages.map((msg,idx)=>(
          msg.sender == userData._id ? <SenderMessage key={idx} message={msg}/>:<ReceiverMessage key={idx} message={msg}/>
        ))}
      </div>

      <div className="w-full h-20 fixed bottom-0 flex justify-center items-center bg-black z-100 ">
        <form onSubmit={handleSendMessage} className="w-[90%] max-w-200 h-[80%] rounded-full bg-[#131616] flex items-center gap-2.5 px-5 text-[18px] relative " action="">
            {frontendImage && <div className="w-25 rounded-2xl h-25 absolute -top-30 right-2.5 overflow-hidden">
                <img src={frontendImage} alt="" className="h-full w-full object-cover"/>
                </div>}
            <input hidden type="file" accept="image/*" ref={imageInput} onChange={handleImage}/>
            <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder="Enter Message" className="w-full h-full px-5 text-[18px] text-white outline-0"/>
            <div onClick={()=>imageInput.current.click()}><MdImage className="w-7 h-7 text-white"/></div>
            {(input || frontendImage) && <button className="w-15 h-10 rounded-full bg-linear-to-br from-[#9500ff] to-[#ff0095] flex items-center justify-center cursor-pointer"><IoSend className="w-6.25 h-6.25 text-white"/></button>}
        </form>
      </div>

    </div>
  );
};

export default MessageArea;
