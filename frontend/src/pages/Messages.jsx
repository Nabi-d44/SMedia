import React from "react";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import OnlineUser from "../components/OnlineUser";
import { setSelectedUser } from "../redux/messageSlice";
import profileImage from "../assets/profileImage.jpg";

const Messages = () => {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const { onlineUsers } = useSelector((state) => state.socket);
  const { prevChatUsers, selectedUser } = useSelector((state) => state.message);
  const dispatch = useDispatch();
  return (
    <div className="w-full min-h-screen flex flex-col bg-black gap-5 p-2.5">
      <div className="w-full h-20 flex items-center gap-5 px-5 ">
        <MdOutlineArrowBackIos
          onClick={() => navigate(`/`)}
          className="text-white cursor-pointer lg:hidden w-5 h-5 sm:w-6 sm:h-6"
        />
        <h1 className="text-white text-[20px] font-semibold">Messages</h1>
      </div>
      <div className="w-full h-20 flex gap-5 justify-start items-center overflow-x-auto p-5 border-b-2 border-gray-800">
        {userData.following?.map(
          (user, idx) =>
            onlineUsers?.includes(user._id) && (
              <OnlineUser key={idx} user={user} />
            ),
        )}
      </div>
      <div className="w-full h-full overflow-auto flex flex-col gap-5">
        {prevChatUsers?.map((user, idx) => (
          <div
            key={idx}
            onClick={() => {
              dispatch(setSelectedUser(user));
              navigate("/messageArea");
            }}
            className="text-white cursor-pointer w-full flex items-center gap-2.5"
          >
            {onlineUsers?.includes(user._id) ? (
              <OnlineUser key={idx} user={user} />
            ) : (
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-gray-700">
                <img
                  src={user.profileImage || profileImage}
                  className="w-full h-full object-cover"
                  alt="User Profile"
                />
              </div>
            )}
            <div className="flex flex-col">
              <div className="text-white text-[18px] font-semibold">
                {user.userName}
              </div>
              {onlineUsers?.includes(user?._id) && (
                <div className="text-blue-500 text-[15px]">Active Now</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
