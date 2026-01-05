import React, { useContext, useEffect, useState } from "react";
import { FaSpotify } from "react-icons/fa6";
import { useParams } from "react-router-dom";
import { FaRegClock } from "react-icons/fa";
import { IoMdArrowDroprightCircle } from "react-icons/io";
import { PlayerContext } from "@/context/PlayerContext";

export const DisplayAlbumComponent = () => {
  const { id } = useParams();
  // const albumData = FeaturedCharts[id]; // when using for frontend only

  const [albumsData, setAlbumsData] = useState("");

  const { playTheSongUsingId, albumData, songsData } =
    useContext(PlayerContext);

  useEffect(() => {
    albumData.map((item) => {
      if (item._id === id) {
        setAlbumsData(item);
      }
    });
  }, []);

  return albumsData ? (
    <>
      <div className="flex  gap-8  p-3  text-[12px] md:flex-row md:items-end  rounded-2xl flex-col">
        <img src={albumsData?.image} className="w-60" alt="" />
        <div className="flex  px-3 gap-3  flex-col">
          <p className="mt-2 font-bold text-[13px]">Public Playlist</p>
          <h1 className="text-5xl  mb-4 md:text-7xl     font-bold">
            {albumsData?.name}
          </h1>
          <h4 className="text-white/50 lg:text-[16px] font-medium">
            {albumsData.description}
          </h4>
          <div className="flex lg:text-[14px] text-white/50 font-bold gap-1  flex-wrap">
            <FaSpotify className="text-green-400" size={25} />
            <a href="" className="text-white font-bold hover:underline">
              Spotify
            </a>
            <p>• 170,000 saves</p>
            <p>50 Songs,about 2hr45min •</p>
            <p>{Date()} •</p>
            <p>6 new entries</p>
          </div>
        </div>
      </div>

      <div className="grid pl-2 mt-10 mb-4 text-[14px]  text-white/50 grid-cols-3  sm:grid-cols-4">
        <div className="flex gap-2">
          <span className="text-[15px] font-bold">#</span>
          <span>Title</span>
        </div>
        <div className="">Album</div>
        <div className="hidden sm:block">Date Added</div>
        <div className="m-auto">
          <FaRegClock />
        </div>
      </div>
      <hr className="opacity-20" />
      {songsData.map((songItems, index) => (
        <div
          onClick={() => playTheSongUsingId(songItems._id)}
          key={songItems._id}
          className="grid grid-cols-3 g sm:grid-cols-4 p-2 gap-2 mt-4  rounded-2xl  items-center hover:bg-[#ffffff2b]"
        >
          <p className="text-white text-[15px]">
            <b className="mr-4 ">{index + 1}</b>
            <img
              src={songItems.image}
              className="w-10 inline mr-2"
              alt="song image"
            />
            <a href="" className="hover:underline">
              {songItems.name}
            </a>
          </p>
          <p className="text-[15px]">{albumsData.name}</p>
          <p className="text-[15px] hidden sm:block">5 days ago</p>
          <p className="text-[15px] text-center">{songItems.duration}</p>
        </div>
      ))}
    </>
  ) : null;
};
