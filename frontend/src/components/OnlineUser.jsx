import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSelectedUser } from '../redux/messageSlice'
import profileImage from "../assets/profileImage.jpg";

const OnlineUser = ({user}) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
  return (
    <div className='w-12.5 h-12.5 flex gap-4 justify-start items-center relative'>
        <div onClick={()=>{
            dispatch(setSelectedUser(user))
            navigate("/messageArea")
        }}
              className='w-12.5 h-12.5 rounded-full overflow-hidden shrink-0 border border-gray-700 cursor-pointer'>
                <img
                  src={user.profileImage || profileImage}
                  className='w-full h-full object-cover'
                  alt="User Profile"
                />
              </div>
              <div className='w-2.5 h-2.5 bg-[#0080ff] rounded-full absolute top-0 right-0'></div>
    </div>
  )
}

export default OnlineUser