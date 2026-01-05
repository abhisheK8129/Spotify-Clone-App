import React, { useContext } from "react";
import { IoMdRepeat, IoMdSkipForward } from "react-icons/io";
import { IoMdSkipBackward } from "react-icons/io";
import { IoIosPlayCircle } from "react-icons/io";
import { IoVolumeMediumOutline, IoVolumeMute } from "react-icons/io5";
import { RxSlider } from "react-icons/rx";
import { GoScreenFull } from "react-icons/go";
import { BsFilePlay } from "react-icons/bs";
import { TbMicrophone2 } from "react-icons/tb";
import { HiOutlineQueueList } from "react-icons/hi2";
import { MdDevices } from "react-icons/md";
import { CgMiniPlayer } from "react-icons/cg";
import { PlayerContext } from "@/context/PlayerContext.jsx";
import {
  FaPauseCircle,
  FaVolumeDown,
  FaVolumeMute,
  FaVolumeUp,
} from "react-icons/fa";

export const PlayerComponent = () => {
  const {
    seekBg,
    seekBar,
    playStatus,
    playFun,
    pauseFun,
    track,
    time,
    previous,
    next,
    seekSong,
    volumeUp,
    volume,
    volumeDown,
    setVolume,
    audioRef,
    setPreVolume,
    toMute,
    artistData,
  } = useContext(PlayerContext);

  const VolumeIcon = volume === 0 ? FaVolumeMute : FaVolumeUp;

  return track ? (
    <div className="h-[10%]  lg:w-full px-4 text-white bg-black   flex justify-between items-center ">
      {/* left side  */}
      <div className="px-2  lg:flex items-center  gap-4 lg:w-[500px] sm:w-[100px] flex-shrink-0">
        <img
          src={track?.image || track?.songImage}
          className="w-12 rounded-xl"
          alt="No image"
        />
        <div className="hidden lg:block">
          <h1>{track.name}</h1>
          <span>
            <a
              href="#"
              className="opacity-50 text-[17px] hover:underline hover:opacity-90 font-bold"
            >
              {track?.songName}
            </a>
          </span>
          <p className="text-[12px] opacity-50 hover:underline hover:opacity-90 font-medium">
            {track?.artistName}
          </p>
        </div>
      </div>

      {/* center  */}
      <div className="flex flex-col  items-center gap-1  m-auto">
        <div className="flex items-center  gap-8">
          <button className="relative group    cursor-pointer">
            <IoMdRepeat
              size={15}
              className="opacity-50 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -translate-x-1/2       whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Enable Repeat
            </span>
          </button>
          <button onClick={previous} className="relative group cursor-pointer">
            <IoMdSkipBackward
              className="opacity-50 hover:opacity-90 hover:scale-105"
              size={20}
            />
            <span className="absolute  text-[14px]  group-hover:block  px-3  -left-4 rounded-2xl bg-gray-500/60  hidden  -top-8">
              Prev
            </span>
          </button>
          {playStatus ? (
            <button
              className="relative group  cursor-pointer"
              onClick={pauseFun}
            >
              <FaPauseCircle className="hover:scale-105" size={40} />
              <span className="absolute  group-hover:block  px-3  text-[14px] -left-2 rounded-2xl bg-gray-500/60  hidden  -top-8">
                Pause
              </span>
            </button>
          ) : (
            <button
              className="relative group  cursor-pointer"
              onClick={playFun}
            >
              <IoIosPlayCircle className="hover:scale-105" size={40} />
              <span className="absolute  group-hover:block  px-3  text-[14px] -left-2 rounded-2xl bg-gray-500/60  hidden  -top-8">
                Play
              </span>
            </button>
          )}
          <button onClick={next} className="relative group cursor-pointer">
            <IoMdSkipForward
              className="opacity-50 hover:opacity-90 hover:scale-105"
              size={20}
            />
            <span className="absolute  text-[14px] group-hover:block  px-3  -left-3 rounded-2xl bg-gray-500/60  hidden  -top-8">
              Next
            </span>
          </button>
        </div>
        <div className="flex gap-5 items-center">
          <p>
            {isNaN(time.currentTime.minute) ? 0 : time.currentTime.minute}:
            {isNaN(time.currentTime.second)
              ? "00"
              : time.currentTime.second < 10
              ? "0" + time.currentTime.second
              : time.currentTime.second}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className=" w-[30vw] max-w-[600px] rounded-full bg-gray-500/50 cursor-pointer"
          >
            <hr ref={seekBar} className="bg-green-700  h-1 w-0 border-none " />
          </div>
          <p>
            {/* {time.totalTime.minute}:{time.totalTime.second} */}
            {isNaN(time.totalTime.minute) ? 0 : time.totalTime.minute}:
            {isNaN(time.totalTime.second)
              ? "00"
              : time.totalTime.second < 10
              ? "0" + time.totalTime.second
              : time.totalTime.second}
          </p>
        </div>
      </div>

      {/* right side */}
      <div className="flex justify-center gap-2 items-center ">
        <div className="hidden lg:block">
          <button className="relative group    cursor-pointer">
            <BsFilePlay
              size={20}
              className="opacity-60 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -right-4     whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Playing
            </span>
          </button>
        </div>
        <div className="hidden lg:block">
          <button className="relative group    cursor-pointer">
            <TbMicrophone2
              size={20}
              className="opacity-60 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px] -right-4  group-hover:block       whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Mic
            </span>
          </button>
        </div>
        <div className="lg:block hidden">
          <button className="relative group    cursor-pointer">
            <HiOutlineQueueList
              size={20}
              className="opacity-60 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -right-4      whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Queue
            </span>
          </button>
        </div>

        <div className="hidden lg:block">
          <button className="relative group    cursor-pointer">
            <MdDevices
              size={20}
              className="opacity-60 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -right-10     whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Connect to a device
            </span>
          </button>
        </div>

        <div className=" lg:block hidden">
          <button className="relative group cursor-pointer" onClick={toMute}>
            <VolumeIcon
              size={20}
              className="opacity-60 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -right-4      whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Mute
            </span>
          </button>
        </div>

        {/* slider to increase the volume up and volume down  */}
        <div className="lg:block hidden mb-3">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
              const newVolume = parseFloat(e.target.value); // parseFloat will convert the string value from slider into number
              setVolume(newVolume);
              audioRef.current.volume = newVolume;

              //  update prevVolume if volume > 0
              if (newVolume > 0) setPreVolume(newVolume);

              
            }}
            className="w-[100px] h-1 bg-gray-700 appearance-none cursor-pointer"
          />
        </div>

        <div className="lg:block hidden">
          <button className="relative group    cursor-pointer">
            <CgMiniPlayer
              size={20}
              className="opacity-50 hover:opacity-90 hover:scale-105"
            />
            <span className="absolute text-[14px]  group-hover:block -right-3      whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
              Mini Player
            </span>
          </button>
        </div>
        <button className="relative group    cursor-pointer">
          <GoScreenFull
            size={20}
            className="opacity-50 hover:opacity-90 hover:scale-105"
          />
          <span className="absolute text-[14px]  group-hover:block -right-1      whitespace-nowrap  px-3  rounded-2xl bg-gray-500/60  hidden  -top-8">
            Full Screen
          </span>
        </button>
      </div>
    </div>
  ) : null;
};
