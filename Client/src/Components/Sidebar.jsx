import React from 'react'
import { GoBrowser, GoHomeFill, GoPlus } from "react-icons/go";
import { IoSearchOutline } from "react-icons/io5";
import { AiOutlineGlobal } from "react-icons/ai";

export const SidebarComponent = () => {
  return (
    <div className="lg:w-[25%] hidden     h-[98%]   bg-orange-400/10 mb-5 ml-4 rounded-xl lg:flex flex-col p-2 gap-2">
      <div className="rounded px-2 lg:h-[85%]">
        <div className="flex md:text-[15px] lg:text-xl p-2 items-center justify-between">
          <p className="font-bold">Your Library</p>
          <GoPlus size={20} />
        </div>
        <div className=" px-7 mt-10 py-5 bg-gray-300/10 rounded-xl  font-bold">
          <h1 className="text-[17px]">Create your playlist</h1>
          <h6 className="text-[14px] font-medium">It's easy, we'll help you</h6>
          <button className="bg-white hover:opacity-90 hover:scale-105 rounded-3xl mt-6 py-1 text-black px-5 text-[14px] font-bold">
            Create Playlist
          </button>
        </div>
        <div className=" px-7 mt-10 py-5 bg-gray-300/10 rounded-xl  font-bold">
          <h1 className="text-[17px]">Let's find some podcasts to follow</h1>
          <h6 className="text-[14px] font-medium">
            We'll keep you updated on new episodes
          </h6>
          <button className="bg-white hover:opacity-90 hover:scale-105 rounded-3xl mt-6 py-1 text-black px-5 text-[14px] font-bold">
            Browse podcasts
          </button>
        </div>
      </div>
      
    </div>
  );
}
