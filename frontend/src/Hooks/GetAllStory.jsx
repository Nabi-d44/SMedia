import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setFollowing, setuserData } from '../redux/userSlice'
import axios from "axios"
import { setstoryList } from '../redux/storySlice'

const GetAllStory= () => {
    const dispatch = useDispatch()
    const {userData} = useSelector(state=>state.user)
    const {storyData} = useSelector(state=>state.story)
  useEffect(() => {
    const fetchStories = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/story/getAll`,{withCredentials : true})
            dispatch(setstoryList(result.data))
        } catch (error) {
            // console.log(error)
        }
    }
    fetchStories()
  }, [userData,storyData])
  
}
export default GetAllStory