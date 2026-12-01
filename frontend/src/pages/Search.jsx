import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { FcSearch } from "react-icons/fc";
import axios from 'axios'
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setsearchData } from "../redux/userSlice";
import profileImage from "../assets/profileImage.jpg";

const Search = () => {
  const navigate = useNavigate();
    const [input, setInput] = useState("")
    const {searchData} = useSelector(state=>state.user)
    const dispatch = useDispatch()
    const handleSearch = async (e)=>{
        // e.preventDefault()
        try {
            if(!input){
                dispatch(setsearchData(null))
            return
        }
            const result = await axios.get(`${serverUrl}/api/user/search?keyWord=${input}`,{withCredentials:true})
            dispatch(setsearchData(result.data))
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        handleSearch()  
    }, [input])
    
  return (
    <div className="w-full min-h-screen bg-black flex items-center flex-col gap-5">
      <div className="w-full h-20 flex items-center gap-5 px-5 absolute top-0">
        <MdOutlineArrowBackIos
          onClick={() => navigate(`/`)}
          className="text-white cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
        />
      </div>
      <div className="w-full h-20 flex items-center justify-center mt-20">
        <form className="w-[90%] max-w-200 h-[80%] rounded-full bg-[#0f1414] flex items-center px-5">
            <FcSearch size={"30"} className=" text-white"/>
            <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder="search..." className="w-full h-full outline-0 rounded-full px-5 text-white text-[18px]"/>
        </form>
      </div>
      {input && searchData?.map((user)=>(
        <div onClick={()=>navigate(`/profile/${user.userName}`)} className="w-[90vw] max-w-175 h-15 rounded-full bg-white flex items-center gap-5 px-1.25 hover:bg-gray-200">
            <div className="w-12.5 h-12.5 border-2 border-black rounded-full cursor-pointer overflow-hidden">
                <img src={user.profileImage || profileImage} className="w-full object-cover"/>
            </div>
            <div className="text-black text-[18px] font-semibold">
                <div>{user.userName}</div>
                <div className="text-[14px] text-gray-400">{user.name}</div>
            </div>
        </div>
      ))}
      {!input && <div className="text-[30px] text-gray-700 font-bold">Search here...</div>}
    </div>
  );
};

export default Search;
