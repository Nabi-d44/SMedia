import React from "react";
import logo from "../assets/logo.jpg";
import { FaRegHeart } from "react-icons/fa";
import StoryDp from "./StoryDp";
import Nav from "./Nav";
import { useSelector } from "react-redux";
import Post from "./Post";
import { BiSolidMessageRoundedMinus } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

const Feed = () => {
  const { postData } = useSelector((state) => state.post);
  const { userData,notificationData } = useSelector((state) => state.user);
  const { storyList, currentUserStory } = useSelector((state) => state.story);
  const navigate = useNavigate();

  return (
    <div className="lg:w-[50%] w-full bg-black min-h-screen lg:h-screen relative lg:overflow-y-auto ">
      <div className="lg:hidden w-full flex items-center justify-between px-6 py-5 border-b border-gray-900">
        <img className="w-16 h-10 object-contain" src={logo} alt="Logo" />
        <div className="flex items-center gap-2.5">
          <div onClick={()=>navigate("/notifications")} className="relative">
            <FaRegHeart className="text-white text-2xl cursor-pointer hover:text-gray-400 transition duration-200" />
            {notificationData?.length > 0 &&
              notificationData.some((notif) => notif.isRead == false) && (
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full absolute top-0 -right-1.25"></div>
              )}
          </div>
          <BiSolidMessageRoundedMinus
            onClick={() => navigate("/messages")}
            className="text-white text-2xl cursor-pointer hover:text-gray-400 transition duration-200"
          />
        </div>
      </div>
      <div className="flex w-full overflow-auto gap-5 p-5 items-center">
        <StoryDp
          story={currentUserStory}
          userName={"Your Story"}
          ProfileImage={userData.profileImage}
        />
        {storyList?.map((story, idx) => (
          <StoryDp
            key={idx}
            story={story}
            userName={story.author.userName}
            ProfileImage={story.author.profileImage}
          />
        ))}
      </div>
      <div className="w-full min-h-screen items-center gap-5 p-2.5 pt-10 bg-white flex flex-col rounded-t-[60px] relative pb-30">
        <Nav />
        {postData?.map((post, idx) => (
          <Post key={idx} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
