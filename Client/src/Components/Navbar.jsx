import React from "react";
import { FaSpotify } from "react-icons/fa";
import { GoHomeFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { RxDividerVertical } from "react-icons/rx";
import { TbBrowserCheck } from "react-icons/tb";
import { GrInstallOption } from "react-icons/gr";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const NavbarComponent = () => {

  const navigate = useNavigate()

  return (
    <div className="flex  p-5  gap-5 justify-between items-center">
      {/* left side */}
      <div className="flex gap-5 min-w-0 items-center ">
        <div onClick={()=> navigate('/')} className="cursor-pointer">
          <FaSpotify size={30} />
        </div>
        <div>
          <button onClick={()=> navigate('/')} className="relative cursor-pointer group ">
            <GoHomeFill size={30} />
            <span className="absolute  rounded-lg px-2 py-1 font-medium right-0.4  text-[14px] bg-gray-500/60 top-10 hidden group-hover:block">
              Home
            </span>
          </button>
        </div>
        <div className=" lg:flex items-center hidden  gap-2 rounded-4xl  p-2 bg-gray-400/30 hover:bg-gray-400/40 ">
          <button className="relative group cursor-pointer ">
            <IoSearch size={30} className="opacity-70" />
            <span className="absolute rounded-lg px-2 py-1 font-medium left-0.5  text-[14px] bg-gray-500/50 top-10 hidden group-hover:block">
              Search
            </span>
          </button>
          <input
            type="search"
            className="lg:w-[400px]   md:w-[200px] focus:outline-none sm:w-[50px] border-none"
            placeholder="What do you want to play?"
          />
          <div className="flex">
            <RxDividerVertical size={30} className="opacity-30" />
            <button className="relative group cursor-pointer">
              <TbBrowserCheck size={25} className="opacity-70" />
              <span className="absolute rounded-lg px-2 py-1 font-medium right-0.5  text-[14px] bg-gray-500/50 top-10 hidden group-hover:block">
                Browse
              </span>
            </button>
          </div>
        </div>
      </div>
        {/* right side */}
      <div className="flex gap-5 items-center  justify-evenly">
        <div className="hidden lg:block">
          <a href="" className="font-bold  hover:opacity-100  opacity-50">
            <h4 className="hover:scale-110">Premium</h4>
          </a>
        </div>
        <div className="hidden lg:block">
          <a href="" className="font-bold hover:opacity-100 opacity-50">
            <h4 className="hover:scale-110">Support</h4>
          </a>
        </div>
        <div className="hidden lg:block">
          <a href="" className="font-bold hover:opacity-100 opacity-50">
            <h4 className="hover:scale-110">Download</h4>
          </a>
        </div>
        <div className="hidden lg:block">
        <RxDividerVertical size={30} className="opacity-70" />
        </div>
        <div className="lg:flex opacity-50 hidden font-bold gap-3  items-center hover:scale-110 hover:opacity-85">
          <GrInstallOption />
          <span className="text-[13px]">Install App</span>
        </div>
        <div className="hidden lg:block">
          <button className="opacity-50 text-[12px] font-bold hover:scale-110 hover:opacity-85">
            Sign Up
          </button>
        </div>
        <div className="">
      <button className="bg-white px-3 py-1 sm:px-5 sm:py-3 whitespace-nowrap rounded-3xl text-black font-bold hover:scale-110 hover:opacity-85">
                Log in
            </button>
        </div>
      </div>
    </div>
  );

  
};





