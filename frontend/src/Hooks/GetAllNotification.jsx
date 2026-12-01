import React from "react";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setpostData } from "../redux/postSlice";
import { setnotificationData } from "../redux/userSlice";

function GetAllNotification() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/getallNotifications`,{withCredentials: true});
        dispatch(setnotificationData(result.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchNotifications();
  }, [dispatch,userData]);
}
export default GetAllNotification;
