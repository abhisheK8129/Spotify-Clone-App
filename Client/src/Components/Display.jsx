import React, { useContext, useEffect, useRef } from "react";
import { Route, Routes, useLocation, useParams } from "react-router-dom";
import { DisplayHomeComponent } from "./Display-Home";
import { DisplayAlbumComponent } from "./Display-Album";
import { ArtistSongsComponent } from "./artist-songs";
import { PlayerContext } from "@/context/PlayerContext";

export const DisplayComponent = () => {
  const displayRef = useRef();
  const bgRef = useRef();
  const location = useLocation();

  const { albumData, artistData } = useContext(PlayerContext);

  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.split("/").pop() : "";
  const bgColor = isAlbum
    ? albumData.find((x) => x._id === albumId)?.bgColor
    : "#121212";

  const isArtist = location.pathname.includes("artist");
  const artistId = isArtist ? location.pathname.split("/").pop() : "";
  const artistBgClr = isArtist
    ? artistData.find((z) => z._id === artistId)?.songs[0]?.bgColor
    : "#121212";

  useEffect(() => {
    if (displayRef.current) {
      if (isAlbum && bgColor) {
        displayRef.current.style.background = `linear-gradient(to bottom,${bgColor} 0%, #121212 100%)`;
      } else if (isArtist && artistBgClr) {
        displayRef.current.style.background = `linear-gradient(to bottom, ${artistBgClr} 0%, #121212 100%)`;
      } else {
        displayRef.current.style.background = "#121212";
      }
    }
  }, [isAlbum, isArtist, bgColor, artistBgClr]);

  return (
    <div
      ref={displayRef}
      className="w-[100%]  lg:w-[75%] pt-4 rounded bg-black m-2 px-6 text-white  overflow-auto mr-4 "
    >
      <Routes>
        <Route path="/" element={<DisplayHomeComponent />}></Route>
        <Route
          path="/album/:id"
          element={
            <DisplayAlbumComponent
              album={albumData.find((x) => x._id == albumId)}
            />
          }
        ></Route>
        <Route
          path="/artist/:id"
          element={
            <ArtistSongsComponent
              artist={artistData.find((y) => y._id === artistId)}
            />
          }
        ></Route>
      </Routes>
    </div>
  );
};
