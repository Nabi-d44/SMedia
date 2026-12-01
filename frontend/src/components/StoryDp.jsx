import React from 'react'
import profileImage from "../assets/profileImage.jpg"
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios'
import { serverUrl } from '../App';
import { useState } from 'react';
import { useEffect } from 'react';

const StoryDp = ({ ProfileImage, userName, story }) => {
  const navigate = useNavigate()
  const {userData} = useSelector(state=>state.user)
  const {storyData,storyList} = useSelector(state=>state.story)
  const [viewed, setViewed] = useState(false)

  useEffect(()=>{
    if(story?.viewers?.some((viewer)=>
      viewer?._id?.toString() == userData._id.toString() || viewer?.toString() == userData._id.toString()
    )){
      setViewed(true)
    }else{
      setViewed(false)
    }
  },[story,userData,storyData,storyList])

  const handleViewers = async ()=>{
    try {
      const result = await axios.post(`${serverUrl}/api/story/view/${story._id}`,{},{withCredentials:true})
      // console.log(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleClick = ()=>{
    if(!story && userName == "Your Story"){
      navigate("/upload")
    }else if(story && userName == "Your Story"){
      handleViewers()
      navigate(`/story/${userData.userName}`)
    }else{
      handleViewers()
      navigate(`/story/${userName}`)
    }
  }
  return (
    <div className='flex flex-col items-center gap-1 cursor-pointer'>

      {/* Instagram Story Gradient */}
      <div onClick={handleClick} className={`w-20 h-20 rounded-full p-0.75 
        ${!story? null : !viewed ?"bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600" :"bg-linear-to-r from-gray-500 to-black-800"} relative flex justify-center items-center`}>

        {/* Profile Image */}
        <div className='w-full h-full rounded-full p-0.75 bg-black overflow-hidden'>
          <img
            src={ProfileImage || profileImage}
            className='w-full h-full rounded-full object-cover'
            alt="Profile"
          />
          {!story && userName == "Your Story" && <div><FaPlus className='bg-white text-black absolute 
          bottom-2 right-2.5 rounded-full w-5.5 h-5.5'/></div>}
        </div>
      </div>
      <span className='text-white text-xs w-20 text-center truncate'>
        {userName}
      </span>

    </div>
  )
}

export default StoryDp