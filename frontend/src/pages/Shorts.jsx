import React from "react";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import ShortsCard from "../components/ShortsCard";
import { useSelector } from "react-redux";

const Shorts = () => {
    const navigate = useNavigate()
    const {shortsData} = useSelector(state=>state.shorts)
  return (
    <div className="w-screen h-screen bg-black overflow-hidden flex justify-center items-center">
      <div className="w-full h-20 z-100 flex items-center gap-5 px-5 fixed top-2.5 left-2.5">
        <MdOutlineArrowBackIos
          onClick={() => navigate(`/`)}
          className="text-white cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
        />
        <h1 className="text-white text-[20px] font-semibold">Shorts</h1>
      </div>
      <div className="h-screen overflow-y-auto snap-y snap-mandatory scrollbar-hide">
        {shortsData.map((short,idx)=>(
            <div className="h-screen snap-start" key={idx}>
            <ShortsCard key={idx} short={short}/>
            </div>
        ))}
        
      </div>
      
    </div>
  );
};

export default Shorts;
