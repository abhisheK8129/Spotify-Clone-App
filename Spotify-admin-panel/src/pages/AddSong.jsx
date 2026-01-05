import React, { useEffect, useState } from "react";
import { GrUploadOption } from "react-icons/gr";
import uploadImg from "../assets/image-upload.png";
import imageUploader from "../assets/image-up.png";
import songAddedIcon from "../assets/song-added.png";
import axios from "axios";
import { url } from "../App";
import { toast } from "react-toastify";

export const AddSong = () => {
  const [song, setSong] = useState(0);
  const [image, setImage] = useState(null);
  const [songName, setSongName] = useState("");
  const [description, setDescription] = useState("");
  const [album, setAlbum] = useState("none");
  const [loading, setLoading] = useState(false);
  const [albumData, setAlbumData] = useState([]);
  const [preview,setPreview] = useState(null)

  useEffect(()=>{
    if(!image){
      setPreview(null)
      return
    }

    const objectUrl = URL.createObjectURL(image) // this line creates the temporary url or temporary reference for the file object or blob object
    setPreview(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)// this line will remove the reference for that temporary reference

  },[image])

  const toHandleTheSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", songName);
      formData.append("description", description);
      formData.append("image", image);
      formData.append("audio", song);
      formData.append("album", album);

      const response = await axios.post(`${url}/api/song/add`, formData);

      if (response.data.success) {
        toast.success("song added");
        setSongName("");
        setDescription("");
        setImage(null);
        setSong(0);
        setAlbum("none");
      }
    } catch (err) {
      toast.error("Error Occured");
    }
    setLoading(false);
  };

  const toHandleAlbumData = async () => {
    try{
      const response = await axios.get(`${url}/api/album/list`)

      if(response.data.success){
        setAlbumData(response.data.albums)
      }
      else{
        toast.error('unable to load album data')
      }
    }
    catch(err){
      toast.error('something went wrong...')
    }
  }


  useEffect(()=>{
    toHandleAlbumData()
  },[])

  return loading ? (
    <div className="grid place-items-center min-h-[80vh] ">
      <div className="w-16 h-16 place-self-center border-2 rounded-full border-b-gray-500 animate-spin"></div>
    </div>
  ) : (
    <form
      onSubmit={toHandleTheSubmit}
      className="flex flex-col text-black  items-start    mx-10 my-3 "
    >
      <div className="flex  gap-8">
        <div className="flex flex-col ">
          <input
            onChange={(e) => setSong(e.target.files[0])}
            type="file"
            id="song"
            disabled={!!song}
            accept="audio/*"
            hidden
          />
          <label htmlFor="song">
            <img
              src={song ? songAddedIcon : uploadImg}
              alt="upload file"
              className="w-13 mt-3 mx-11"
            />
            <p className="font-bold text-xl">
              {song ? "Song Uploaded" : "Upload the song"}
            </p>
          </label>
        </div>
          <div className="flex flex-col ">
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              id="image"
              accept="image/*"
              disabled={!!image}
              hidden
            />
            <label htmlFor="image">
              <img
                src={preview || imageUploader}
                alt="upload image"
                className="w-13 rounded-full mt-3 mx-15"
              />
              <p className="font-bold text-xl">
                {image ? "Image Uploaded" : "Upload the image"}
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
        <p>Song Description</p>
        <input
          type="text"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="border-2 bg-transparent border-green-500 p-3 outline-green-500 w-[max(40vw,250px)]"
          placeholder="type the description"
        />
      </div>
      <div className="flex flex-col mt-5 gap-1">
        <p>Album</p>
        <select
          className="bg-[#ECF4E8] px-2 w-[10vw]  border-2 border-gray-400 rounded-2xl"
          onChange={(e) => setAlbum(e.target.value)}
          defaultValue={album}
        >
          <option value="none">None</option>
          {
            albumData.map((item,index)=>(
              <option value={item.name} key={index}>{item.name}</option>
            ))
          }
        </select>
      </div>


      {/* submit the form */}
      <button
        type="submit"
        className="text-white mt-5   bg-black   w-[10vw] py-1.5  rounded-2xl cursor-pointer"
      >
        add
      </button>
    </form>
  );
};
