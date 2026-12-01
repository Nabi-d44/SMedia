import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import axios from "axios"
import { setpostData } from '../redux/postSlice'
import { setshortsData } from '../redux/shortsSlice'

const GetAllShorts = () => {
    const dispatch = useDispatch()
    const {userData} = useSelector(state=>state.user)
    
  useEffect(() => {
    const fetchShorts = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/short/getAll`,{withCredentials : true})
            dispatch(setshortsData(result.data))
        } catch (error) {
            console.log("Error",error)
        }
    }
    fetchShorts()
  }, [dispatch,userData])
  
}
export default GetAllShorts