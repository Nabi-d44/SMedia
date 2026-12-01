import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setFollowing, setuserData } from '../redux/userSlice'
import axios from "axios"
import { setcurrentUserStory } from '../redux/storySlice'
import { setprevChatUsers } from '../redux/messageSlice'

const GetPrevChatUsers = () => {
    const dispatch = useDispatch()
    const {storyData} = useSelector(state=>state.story)
    const {messages} = useSelector(state=>state.message)
  useEffect(() => {
    const fetchUser = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/message/prevChats`,{withCredentials : true})
            dispatch(setprevChatUsers(result.data))
            // console.log(result.data)
        } catch (error) {
            console.log(error)
        }
    }
    fetchUser()
  }, [messages])
  
}
export default GetPrevChatUsers