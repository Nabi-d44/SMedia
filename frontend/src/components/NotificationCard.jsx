import React from "react";
import profileImage from "../assets/profileImage.jpg"

const NotificationCard = ({notification}) => {
    console.log(notification)
    
  return (
    <div className="w-full flex justify-between items-center p-1.25 min-h-12.5 bg-gray-800 rounded-full">
      <div className="flex gap-2.5 items-center">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-black cursor-pointer">
          <img src={notification.sender.profileImage || profileImage} className="w-full h-full object-cover" alt="User Profile" />
        </div>
        <div className="flex flex-col ">
            <h1 className="text-[16px] text-white font-semibold">{notification.sender.userName}</h1>
            <div className="text-[15px] text-gray-200">{notification.message}</div>
        </div>
      </div>
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-black">
        {notification.short ? 
        <video src={notification?.short?.media} muted loop className="w-full h-full object-cover"/> : 
        notification.post?.mediaType == "Image" ? 
        <img className="w-full h-full object-cover" src={notification.post?.media}/> : 
        notification.post ? <video src={notification.post?.media} muted loop className="h-full object-cover"/> : 
        null}
      </div>
    </div>
  );
};

export default NotificationCard;
