import React, { useEffect, useRef, useState } from "react";
import songAddedIcon from "../assets/song-added.png";
import uploadImg from "../assets/image-upload.png";
import imageUploader from "../assets/image-up.png";
import axios from "axios";
import { url } from "@/App";
import { toast } from "react-toastify";

const AddArtist = () => {
  const songInputRef = useRef();
  const songImageInputRef = useRef();
  const artistImageInputRef = useRef();
  const [songImage, setSongImage] = useState(null);
  const [artistImage, setArtistImage] = useState(null);
  const [artistSong, setArtistSong] = useState(null);
  const [artistName, setArtistName] = useState("");
  const [songName, setSongName] = useState("");
  const [previewSongImage, setPreviewSongImage] = useState(null);
  const [previewArtistImage, setPreviewArtistImage] = useState(null);
  const [artistBgClr, setArtistBgClr] = useState("#A1BC98");

  useEffect(() => {
    if (!songImage) {
      setPreviewSongImage(null);
      return;
    }

    const objectUrl = URL.createObjectURL(songImage);
    setPreviewSongImage(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [songImage]);

  useEffect(() => {
    if (!artistImage) {
      setPreviewArtistImage(null);
      return;
    }

    const objectUrl = URL.createObjectURL(artistImage);
    setPreviewArtistImage(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [artistImage]);

  const toHandleTheSubmission = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      formData.append("name", artistName);
      formData.append("songName", songName);
      formData.append("songImage", songImage);
      formData.append("artistImage", artistImage);
      formData.append("audio", artistSong);
      formData.append("bgColor", artistBgClr);

      const response = await axios.post(`${url}/api/artist/add`, formData);
      if (response.data.success) {
        toast.success("artist details added");
        setArtistName("");
        setSongName("");
        setSongImage(null);
        setArtistImage(null);
        setArtistSong(null);
        setPreviewSongImage(null);
        setPreviewArtistImage(null);

        songInputRef.current.value = "";
        songImageInputRef.current.value = "";
        artistImageInputRef.current.value = "";
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={toHandleTheSubmission}
      className="flex flex-col text-black  items-start    mx-10 my-3 "
    >
      <div className="flex gap-8">
        <div className="flex flex-col p-2 ">
          <input
            ref={songInputRef}
            type="file"
            accept="audio/*"
            id="artistSong"
            disabled={!!artistSong}
            onChange={(e) => setArtistSong(e.target.files[0])}
            hidden
          />
          <label htmlFor="artistSong">
            <img
              src={artistSong ? songAddedIcon : uploadImg}
              className="w-13 mt-3 mx-13"
              alt="upload audio file"
            />
            <p className="font-bold text-xl ">
              {artistSong ? "song uploaded" : "Upload the song"}
            </p>
          </label>
        </div>

        <div className="flex flex-col p-2 ">
          <input
            ref={songImageInputRef}
            onChange={(e) => setSongImage(e.target.files[0])}
            type="file"
            id="image"
            accept="image/*"
            disabled={!!songImage}
            hidden
          />
          <label htmlFor="image">
            <img
              src={previewSongImage || imageUploader}
              alt="upload image"
              className="w-13 rounded-full mt-3 mx-20"
            />
            <p
              className={
                songImage ? `font-bold text-xl mx-5` : "font-bold text-xl"
              }
            >
              {songImage ? "Image Uploaded" : "Upload the Song image"}
            </p>
          </label>
        </div>
        <div className="flex flex-col p-2 ">
          <input
            ref={artistImageInputRef}
            onChange={(e) => setArtistImage(e.target.files[0])}
            type="file"
            id="artistImage"
            accept="image/*"
            disabled={!!artistImage}
            hidden
          />
          <label htmlFor="artistImage">
            <img
              src={previewArtistImage || imageUploader}
              alt="upload image"
              className="w-13 rounded-full mt-3 mx-20"
            />
            <p
              className={
                artistImage ? `font-bold text-xl mx-5` : "font-bold text-xl"
              }
            >
              {artistImage ? "Image Uploaded" : "Upload the Artist image"}
            </p>
          </label>
        </div>
      </div>

      <div className="flex flex-col mt-5 gap-1">
        <p>Song Name</p>
        <input
          type="text"
          onChange={(e) => setSongName(e.target.value)}
          value={songName}
          required
          className="border-2 bg-transparent border-green-500 p-3 outline-green-500 w-[max(40vw,250px)]"
          placeholder="type the song name"
        />
      </div>

      <div className="flex flex-col mt-5 gap-1">
        <p>Artist Name</p>
        <input
          type="text"
          onChange={(e) => setArtistName(e.target.value)}
          value={artistName}
          required
          className="border-2 bg-transparent border-green-500 p-3 outline-green-500 w-[max(40vw,250px)]"
          placeholder="type the artist name"
        />
      </div>
      <div className="flex flex-col gap-3.5 ml-10 mt-5">
        <p className="font-bold">Background Color</p>
        <input
          type="color"
          onChange={(e) => setArtistBgClr(e.target.value)}
          value={artistBgClr}
        />
      </div>
      <button
        type="submit"
        className="text-white mt-5   bg-black   w-[10vw] py-1.5  rounded-2xl cursor-pointer"
      >
        add
      </button>
    </form>
  );
};

export default AddArtist;
