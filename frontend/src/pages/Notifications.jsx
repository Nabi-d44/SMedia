import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import NotificationCard from "../components/NotificationCard";
import axios from 'axios'
import { serverUrl } from '../App'
import { setnotificationData } from "../redux/userSlice";

const Notifications = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {notificationData} = useSelector(state=>state.user)
    const ids = notificationData.map((n)=>n._id)
    const markasRead = async ()=>{
      try {
        const result = await axios.post(`${serverUrl}/api/user/markasRead`,{notificationId:ids},{withCredentials:true})
        await fetchNotifications()
      } catch (error) {
        console.log(error)
      }
    }

    const fetchNotifications = async () => {
      try {
          const result = await axios.get(`${serverUrl}/api/user/getallNotifications`,{withCredentials: true});
          dispatch(setnotificationData(result.data));
          } catch (error) {
          console.log(error);
          }
        };
    useEffect(()=>{
      markasRead()
    },[])
  return (
    <div className="w-full h-screen bg-black overflow-auto">
      <div className="w-full h-20 flex items-center gap-5 px-5 lg:hidden">
        <MdOutlineArrowBackIos
          onClick={() => navigate(`/`)}
          className="text-white cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
        />
        <h1 className="text-white text-[20px] font-semibold">Notifications</h1>
      </div>
      <div className="w-full h-full flex-col flex gap-5 px-2.5">
        {notificationData?.map((notif,idx)=>(
            <NotificationCard notification={notif} key={idx}/>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
