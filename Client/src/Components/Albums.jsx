import React from "react";
import { FaCirclePlay } from "react-icons/fa6";
import { FaRegCirclePlay } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";
import { Route, Routes, useNavigate } from "react-router-dom";

export const AlbumsComponent = ({ id, name, image, description, artistName }) => {
  const navigate = useNavigate()
  return (
    <div onClick={()=> navigate(`album/${id}`)} className=" group relative rounded  cursor-pointer p-3  hover:bg-gray-500/30">
      <span className="hidden  absolute right-5  group-hover:block  top-28">
        <FaPlay
          className=" border-2 rounded-full text-black  py-1 px-3 bg-green-500/70 hover:bg-green-500/90 border-none"
          size={40}
        />
      </span>
      <div className=" text-black w-[150px]  min-w-[150px]">
        <img src={image} className="rounded" alt="image" />
        <p className="font-medium text-[15px]  text-white/50">{description}</p>
        <p className="font-bold">{artistName}</p>
      </div>
    </div>
  );
};