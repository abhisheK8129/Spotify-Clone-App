import React from 'react'
import logoImg from '../assets/Spotify logo.png'
import logoImg2 from '../assets/Spotify_Written_Img.png'
import { IoAdd } from "react-icons/io5";
import { TbMusicPlus } from "react-icons/tb";
import { FaMusic } from "react-icons/fa";
import { IoIosAlbums } from "react-icons/io";
import { RiPlayListAddFill } from "react-icons/ri";
import { NavLink } from 'react-router-dom';



const SideBar = () => {
  return (
    <div  className='bg-gray-600 min-h-screen pl-[4vw]'>
      <div className='flex mt-3 gap-2 mx-3' >
        <img src={logoImg} alt="" className='w-8 ' />
        <img src={logoImg2} alt="" className='w-18 hidden md:block lg:block ' />
      </div>
      <div className='flex  mt-10 mx-3 flex-col gap-3'>
        <NavLink to='/addSong'  className='flex  items-center p-3  gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <TbMusicPlus size={18}/>
          <p>Add Song</p>
        </NavLink>
        <NavLink to='/getSong' className='flex  items-center p-3 gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <IoIosAlbums size={18}/>
          <p>Songs List</p>
        </NavLink>
        <NavLink to='/addAlbum' className='flex  items-center p-3 gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <FaMusic size={18}/>
          <p>Add Album</p>
        </NavLink>
        <NavLink to='/getAlbum' className='flex  items-center p-3 gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <RiPlayListAddFill size={18}/>
          <p>Album List</p>
        </NavLink>

          <NavLink to='/addArtist' className='flex  items-center p-3 gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <FaMusic size={18}/>
          <p>Add Artist</p>
        </NavLink>
          <NavLink to='/getArtist' className='flex  items-center p-3 gap-3 text-black bg-white border border-black pr-[max(8vw,10px)] drop-shadow-[-4px_4px_#FD7979] text-sm font-medium'>
          <FaMusic size={18}/>
          <p>Artist Details</p>
        </NavLink>
   

      </div>
    </div>
  )
}

export default SideBar  