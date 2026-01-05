import { PlayerContext } from "@/context/PlayerContext";
import { Play } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { useMemo } from "react";
import { MdVerified } from "react-icons/md";
import { useParams } from "react-router-dom";

export const ArtistSongsComponent = () => {
  const { playTheArtistSongsUsingId, artistData } = useContext(PlayerContext);
  const { id } = useParams();
  const [artist, setArtist] = useState(null);

  useEffect(() => {
    setArtist(null);
    const currArtist = artistData.find((item) => item._id === id);
    if (currArtist) {
      setArtist(currArtist);
    }
  }, [id, artistData]);

  if (!artist) return <div className="p-20 text-white">Loading Artist...</div>;

  return (
    <>
      <div className="">
        <div className="relative w-full overflow-hidden ">
          <div className="flex absolute bottom-18 left-[2vh] items-center gap-1 text-blue-400">
            <MdVerified size={24} />
            <span className="text-sm font-bold text-white uppercase">
              Verified Artist
            </span>
          </div>

          <img
            src={artist?.artistImage}
            className=" rounded-2xl w-[350px] h-[350px] object-cover"
            alt={artist?.name}
          />

          <h1 className="absolute bottom-3 left-3 text-white text-3xl font-bold drop-shadow-md">
            {artist?.name}
          </h1>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">Popular</h2>

        {artist?.songs && artist.songs.length > 0 ? (
          artist.songs.map((song, index) => (
            <div
              onClick={() => playTheArtistSongsUsingId(song._id)}
              key={song._id}
              className="flex justify-between items-center p-3 rounded-2xl hover:bg-[#ffffff1a] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <span className="text-white/70 w-4">{index + 1}</span>
                <img
                  src={song.songImage}
                  className="w-12 h-12 rounded shadow-sm"
                  alt="song"
                />
                <div>
                  <p className="text-white font-bold">{song.songName}</p>
                  <p className="text-sm text-white/70 font-medium">
                    {artist?.name}
                  </p>
                </div>
              </div>

              <p className="text-white/70 text-sm">{song.duration}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">
            No songs uploaded for this artist yet.
          </p>
        )}
      </div>
    </>
  );
};
