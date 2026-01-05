import React from "react";
import { FaPlay } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export const ArtistComponent = ({ id, name, image, description }) => {
  const navigate = useNavigate()
  return (
    
    <div onClick={()=> navigate(`artist/${id}`)}  className=" group relative  cursor-pointer p-3  to-[#CE7E5A]  rounded-2xl hover:bg-gray-500/30">
      <span className="hidden  absolute right-5  group-hover:block  top-28">
        <FaPlay
          className=" border-2 rounded-full text-black  py-1 px-3 bg-green-500/70 hover:bg-green-500/90 border-none"
          size={40}
        />
      </span>
      <div className=" text-black w-[100px]  min-w-[150px]">
        <img src={image} className=" w-[200px] rounded-full h-[150px]" alt="image" />
       
        <div className="font-bold text-[14px] px-[-5px] py-2  text-white">
       
          <a href="" className="hover:underline">
            {name}
          </a>
          <p className="font-medium mt-1 text-white/50">Artist</p>
        </div>
      </div>
    </div>
  );
};
