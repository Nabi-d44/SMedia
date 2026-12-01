import React, { useEffect, useState } from "react";
import profileImage from "../assets/profileImage.jpg";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdOutlineArrowBackIos } from "react-icons/md";
import VideoPlayer from "./VideoPlayer";
import { FaEye } from "react-icons/fa";

const StoryCard = ({ storyData }) => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const { userData } = useSelector((state) => state.user);
  const [showViewers, setshowViewers] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          navigate("/");
          return 100;
        }
        return prev + 1;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [navigate]);
  return (
    <div className="w-full max-w-125 h-screen border-x-2 border-gray-800 pt-2.5 relative flex flex-col justify-center">
      <div className="flex items-center gap-2.5 z-20 absolute top-7.5 px-2.5">
        <MdOutlineArrowBackIos
          onClick={() => navigate(`/`)}
          className="text-white cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
        />
        <div className="w-7.5 h-7.5 md:w-10 md:h-10 rounded-full overflow-hidden cursor-pointer border-2 border-black">
          <img
            src={storyData?.author?.profileImage || profileImage}
            className="w-full object-cover"
            alt="Profile"
          />
        </div>
        <div className="w-30 font-semibold truncate text-white">
          {storyData?.author?.userName}
        </div>
      </div>
      <div className="absolute top-2.5 bottom-0 left-0 w-full h-1.25 bg-gray-900">
        <div
          className="w-50 h-full bg-white transition-all duration-200 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      {!showViewers && (
        <>
          <div className="w-full h-[90vh] flex items-center justify-center">
            {storyData?.mediaType == "Image" && (
              <div className="w-[90%] flex items-center justify-center ">
                <img
                  src={storyData?.media}
                  className="w-[80%] rounded-2xl object-cover"
                />
              </div>
            )}

            {storyData?.mediaType == "Video" && (
              <div className="w-[80%] flex flex-col items-center justify-center ">
                <VideoPlayer media={storyData?.media} />
              </div>
            )}
          </div>

          {storyData?.author?.userName == userData?.userName && (
            <div onClick={()=>setshowViewers(true)} className="cursor-pointer w-full h-17.5 absolute bottom-0 p-2 left-4 flex items-center gap-5 text-white">
              <div className="text-white flex items-center gap-1.25">
                <FaEye />
                {storyData.viewers.length}
              </div>
              <div className="relative w-20 h-8 mr-4 shrink-0">
                {storyData?.viewers?.slice(0, 3).map((viewer, idx) => (
                  <div
                    key={idx}
                    className="absolute top-0 w-8 h-8 border-2 border-white rounded-full overflow-hidden "
                    style={{ left: idx * 12 }}
                  >
                    <img
                      src={viewer?.profileImage || profileImage}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {showViewers && (
        <>
          <div onClick={()=>setshowViewers(false)} className="w-full h-[30%] flex items-center justify-center mt-25 overflow-hidden cursor-pointer py-7.5">
            {storyData?.mediaType == "Image" && (
              <div className="h-full flex items-center justify-center ">
                <img
                  src={storyData?.media}
                  className="h-[80%] rounded-2xl object-cover"
                />
              </div>
            )}

            {storyData?.mediaType == "Video" && (
              <div className="h-full flex flex-col items-center justify-center ">
                <VideoPlayer media={storyData?.media} />
              </div>
            )}
          </div>
          <div className="w-full h-[70%] border-t-2 border-t-gray-800 p-5">
            <div className="text-white flex items-center gap-2.5">
              <FaEye /> <span>{storyData?.viewers.length}</span>
              <span>Viewers</span>
            </div>
            <div className="w-full max-h-full flex flex-col gap-2.5 overflow-auto pt-5">
              {storyData?.viewers.map((viewer, idx) => (
                <div key={idx} className="w-full flex items-center gap-5">
                  <div className="w-7.5 h-7.5 md:w-10 md:h-10 rounded-full overflow-hidden cursor-pointer border-2 border-black">
                    <img
                      src={viewer?.profileImage || profileImage}
                      className="w-full object-cover"
                      alt="Profile"
                    />
                  </div>
                  <div className="w-30 font-semibold truncate text-white">
                    {viewer?.userName}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StoryCard;
