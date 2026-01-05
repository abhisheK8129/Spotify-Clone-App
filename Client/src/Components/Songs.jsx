import { PlayerContext } from "@/context/PlayerContext";
import React, { useContext } from "react";
import { FaPlay } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const SongsComponent = ({ id, name, image }) => {
  const { playTheSongUsingId } = useContext(PlayerContext);

  return (
    <>
      <div className=" group relative  cursor-pointer rounded p-3  hover:bg-gray-500/30">
        <span className="hidden  absolute right-5  group-hover:block  top-28">
          <FaPlay
            onClick={() => playTheSongUsingId(id)}
            className=" border-2 rounded-full text-black  py-1 px-3 bg-green-500/70 hover:bg-green-500/90 border-none"
            size={40}
          />
        </span>
        <div className=" text-black w-[150px]  min-w-[150px]">
          <img src={image} className="rounded" alt="image" />
          <p className="font-medium text-[18px]  text-white">
            <a href="" className="hover:underline">
              {name}
            </a>
          </p>
        </div>
      </div>
    </>
  );
};
