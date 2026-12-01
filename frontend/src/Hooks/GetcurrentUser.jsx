import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setFollowing, setuserData } from '../redux/userSlice'
import axios from "axios"
import { setcurrentUserStory } from '../redux/storySlice'

const GetcurrentUser = () => {
    const dispatch = useDispatch()
    const {storyData} = useSelector(state=>state.story)
  useEffect(() => {
    const fetchUser = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/user/current`,{withCredentials : true})
            // console.log("fetchUser",result.data)
            dispatch(setuserData(result.data))
            dispatch(setcurrentUserStory(result.data.story))
        } catch (error) {
            console.log(error)
        }
    }
    fetchUser()
  }, [storyData])
  
}
export default GetcurrentUser