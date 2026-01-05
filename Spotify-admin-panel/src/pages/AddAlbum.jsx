import { Label } from "@/components/ui/label";
import React, { useEffect, useState } from "react";
import albumImage from "../assets/albums.png";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { url } from "@/App";
import { toast } from "react-toastify";

export const AddAlbum = () => {
  const [image, setImage] = useState(false);
  const [description, setDescription] = useState("");
  const [albumName, setAlbumName] = useState("");
  const [bgColor, setBgColor] = useState("#A1BC98");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const fetchTheAlbum = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", albumName);
      formData.append("description", description);
      formData.append("image", image);
      formData.append("bgColor", bgColor);

      const response = await axios.post(`${url}/api/album/add`, formData);

      if (response.data.success) {
        toast("album added successfully");
        setAlbumName("");
        setDescription("");
        setImage(false);
      } else {
        toast("something went wrong...");
      }
    } catch (err) {
      console.log(err);
      toast.error("got some error");
    }
    setLoading(false);
  };

  return loading ? (
    <div className="grid place-items-center min-h-[80vh]">
      <div className="w-16 h-16 place-self-center border-4 border-gray-500 border-t-amber-400"></div>
    </div>
  ) : (
    <form
      onSubmit={fetchTheAlbum}
      className="flex flex-col  gap-8 items-start "
    >
      <div className="flex flex-col ml-10 mt-5 w-[max(30vw,250px)] items-center">
        <p className="font-bold">Upload Image</p>
        <input
          type="file"
          id="image"
          hidden
          accept="image/*"
          disabled={!!image}
          onChange={(e) => setImage(e.target.files[0])}
        />
        <label htmlFor="image" className="">
          <img
            src={preview || albumImage}
            alt="albumImage"
            className="w-20 ml-5 cursor-pointer rounded-2xl"
          />
        </label>
      </div>
      <div className="flex flex-col gap-3.5 ml-10 mt-5">
        <p className="font-bold">Album Name</p>
        <input
          type="text"
          placeholder="Type Album name here"
          className="bg-transparent outline-green-500 border-2 border-gray-400 p-2.5 w-[max(30vw,250px)]"
          value={albumName}
          onChange={(e) => setAlbumName(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-3.5 ml-10 mt-5">
        <p className="font-bold">Album Description</p>
        <input
          type="text"
          placeholder="Type album description here"
          value={description}
          className="bg-transparent outline-green-500 border-2 border-gray-400 p-2.5 w-[max(30vw,250px)]"
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-3.5 ml-10 mt-5">
        <p className="font-bold">Background Color</p>
        <input
          type="color"
          onChange={(e) => setBgColor(e.target.value)}
          value={bgColor}
        />
      </div>

      <Button
        className=" text-base py-3 px-12 cursor-pointer ml-10"
        type="submit"
      >
        Add
      </Button>
    </form>
  );
};
