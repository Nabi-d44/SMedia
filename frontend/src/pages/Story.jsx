import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { serverUrl } from '../App'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setstoryData } from '../redux/storySlice'
import StoryCard from '../components/StoryCard'

const Story = () => {
  const {userName} = useParams()
  const dispatch = useDispatch()
  const {storyData} = useSelector(state=>state.story)
  const handleStory = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/story/getByUserName/${userName}`,{withCredentials:true})
      dispatch(setstoryData(result.data[0]))
      // console.log("StoryData",result.data)
      // console.log("StoryData",storyData)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    if(userName){
      handleStory()
    }   
  },[userName])
  return (
    <div className='w-full h-screen bg-black flex justify-center items-center'>
      <StoryCard storyData={storyData}/>
    </div>
  )
}

export default Story