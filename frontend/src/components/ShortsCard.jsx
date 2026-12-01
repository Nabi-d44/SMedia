import React, { useEffect, useRef, useState } from "react";
import { IoVolumeMediumSharp } from "react-icons/io5";
import { MdOutlineVolumeOff } from "react-icons/md";
import profileImage from "../assets/profileImage.jpg";
import FollowButton from "./FollowButton";
import { IoHeartOutline } from "react-icons/io5";
import { IoHeartSharp } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { FaRegComment } from "react-icons/fa";
import { setshortsData } from "../redux/shortsSlice";
import axios from "axios";
import { serverUrl } from "../App";
import { IoMdSend } from "react-icons/io";

const ShortsCard = ({ short }) => {
  const videoRef = useRef(); //using ref i can control html elements
  const [isPlaying, setisPlaying] = useState(true);
  const [isMute, setisMute] = useState(true);
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch();
  const commentRef = useRef();
  const { userData } = useSelector((state) => state.user);
  const { shortsData } = useSelector((state) => state.shorts);
  const { socket } = useSelector((state) => state.socket);
  const [showHeart, setShowHeart] = useState(false);
  const [showComment, setshowComment] = useState(false);
  const [message, setMessage] = useState("");


  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) {
      const percent = (video.currentTime / video.duration) * 100;
      setProgress(percent);
    }
  };

  // console.log(videoRef)
  // console.log(video)
  const handleClick = () => {
    if (isPlaying) {
      videoRef.current.pause();
      setisPlaying(false);
    } else {
      videoRef.current.play();
      setisPlaying(true);
    }
  };
  const handleLike = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/short/like/${short._id}`,
        {},
        { withCredentials: true },
      );
      const updatedShort = result.data;
      const updatedShorts = shortsData.map((p) =>
        p._id == short._id ? updatedShort : p,
      );
      dispatch(setshortsData(updatedShorts));
    } catch (error) {
      console.log("Error", error);
    }
  };

  const handleComment = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/short/comment/${short._id}`,
        { message },
        { withCredentials: true },
      );
      const updatedShort = result.data;
      const updatedShorts = shortsData.map((p) =>
        p._id == short._id ? updatedShort : p,
      );
      dispatch(setshortsData(updatedShorts));
      setMessage("")
    } catch (error) {
      console.log("Error", error);
    }
  };

  const handleLikeonDoubleClick = () => {
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 6000);
    {
      !short.likes?.includes(userData._id) ? handleLike() : null;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (commentRef.current && !commentRef.current.contains(event.target)) {
        setshowComment(false);
      }
    };
    if (showComment) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showComment]);

  useEffect(() => {
    const video = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        //browser watcher.watches video
        if (entry.isIntersecting) {
          video.play();
          setisPlaying(true);
        } else {
          video.pause();
          setisPlaying(false);
        }
      },
      { threshold: 0.6 },
    );
    if (videoRef.current) {
      observer.observe(videoRef.current);
    }
    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  useEffect(() => {
      socket?.on("likedShort",(updatedData)=>{
        const updatedPosts = shortsData.map(p=>p._id == updatedData.shortId ? {...p,likes:updatedData.likes} : p)
        dispatch(setshortsData(updatedPosts))
      })
      socket?.on("commentedShort",(updatedData)=>{
        const updatedPosts = shortsData.map(p=>p._id == updatedData.shortId ? {...p,comments:updatedData.comments} : p)
        dispatch(setshortsData(updatedPosts))
      })
      return ()=>{socket?.off("likedShort")
                  socket?.off("commentedShort")}
    }, [socket,shortsData,dispatch])
  return (
    <div className="w-full lg:w-120 h-screen flex items-center justify-center border-l-2 border-r-2 border-gray-800 relative overflow-hidden">
      {showHeart && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 heart-animation z-50">
          <GoHeartFill className="w-25 h-25 drop-shadow-2xl text-white" />
        </div>
      )}
      <div
        ref={commentRef}
        className={`absolute z-200 bottom-0 w-full h-125 p-2.5 rounded-t-4xl bg-[#0e1718] transition-transform duration-500 ease-in-out left-0 shadow-2xl shadow-black ${showComment ? "translate-y-0" : "translate-y-full "}`}
      >
        <h1 className="text-white text-[20px] text-center font-semibold">
          Comments
        </h1>
        <div className="w-full h-87.5 overflow-y-auto flex flex-col gap-5">
          {short.comments.length == 0 && (
            <div className="text-center text-white text-[20px] font-semibold mt-12.25">
              No Comments Yet
            </div>
          )}
          {short.comments.map((com, idx) => (
            <div className="w-full flex flex-col gap-1.25 border-b border-gray-800 justify-center mt-2.5 pb-2.5">
              <div className="flex justify-start items-center gap-5 md:gap-5">
                <div className="w-7.5 h-7.5 md:w-10 md:h-10 rounded-full overflow-hidden shrink-0 border border-gray-700">
                  <img
                    src={com.author?.profileImage || profileImage}
                    className="w-full h-full object-cover"
                    alt="Profile"
                  />
                </div>
                <div className="w-25 font-semibold truncate text-white">
                  {com.author?.userName}
                </div>
              </div>
              <div className="text-white pl-15 ">{com.message}</div>
            </div>
          ))}
        </div>
        <div className="w-full fixed h-20 flex items-center justify-between px-5 py-5 bottom-0">
          <div className="w-7.5 h-7.5 md:w-10 md:h-10 cursor-pointer rounded-full overflow-hidden shrink-0 border-2 border-black">
            <img
              src={userData.profileImage || profileImage}
              className="w-full h-full object-cover"
              alt="Profile"
            />
          </div>
          <input
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            type="text"
            className="px-2.5 border-b-2 border-b-gray-500 w-[90%] placeholder:text-white text-white outline-none h-10 "
            placeholder="Write Comment.."
          />
          {message && <button
            onClick={handleComment}
            className="absolute right-5 cursor-pointer"
          >
            <IoMdSend className="text-white" size={30} />
          </button>}
        </div>
      </div>

      <video
        onDoubleClick={handleLikeonDoubleClick}
        onTimeUpdate={handleTimeUpdate}
        onClick={handleClick}
        ref={videoRef}
        autoPlay
        muted={isMute}
        loop
        src={short?.media}
        className="w-full max-h-screen"
      />
      <div
        onClick={() => setisMute((prev) => !prev)}
        className="z-100 absolute top-5 right-5"
      >
        {!isMute ? (
          <IoVolumeMediumSharp className="w-5 h-5 text-white font-semibold" />
        ) : (
          <MdOutlineVolumeOff className="w-5 h-5 text-white font-semibold" />
        )}
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1.25 bg-gray-900">
        <div
          className="w-50 h-full bg-white transition-all duration-200 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="w-full absolute h-25 bottom-2.5 p-2.5 flex flex-col gap-2.5">
        <div className="flex items-center gap-1.25">
          <div className="w-7.5 h-7.5 md:w-10 md:h-10 rounded-full overflow-hidden cursor-pointer border-2 border-black">
            <img
              src={short.author.profileImage || profileImage}
              className="w-full object-cover"
              alt="Profile"
            />
          </div>
          <div className="w-30 font-semibold truncate text-white">
            {short.author.userName}
          </div>
          <FollowButton
            targetUserId={short.author?._id}
            tailwind={
              "px-2.5 py-1.25 text-white border-2 border-white text-[14px] rounded-2xl"
            }
          />
        </div>
        <div className="text-white px-2.5">{short.caption}</div>
        <div className="absolute right-0 flex flex-col gap-5 text-white bottom-37.5 justify-center px-2.5 ">
          <div className="flex flex-col items-center cursor-pointer">
            <div onClick={handleLike}>
              {!short.likes.includes(userData._id) && (
                <IoHeartOutline className="cursor-pointer" size={30} />
              )}
              {short.likes.includes(userData._id) && (
                <IoHeartSharp
                  className="cursor-pointer text-red-500"
                  size={30}
                />
              )}
            </div>
            <div>{short.likes.length}</div>
          </div>
          <div
            onClick={() => setshowComment(true)}
            className="flex flex-col items-center cursor-pointer"
          >
            <div>
              <FaRegComment size={30} />
            </div>
            <div>{short.comments.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortsCard;
