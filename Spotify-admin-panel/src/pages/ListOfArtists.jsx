import { url } from "@/App";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { MdRemove } from "react-icons/md";
import { toast } from "react-toastify";

const ListOfArtists = () => {
  const [data, setData] = useState([]);

  const fetchArtistDetails = async () => {
    try {
      const response = await axios.get(`${url}/api/artist/get`);
      if (response.data.success) {
        setData(response.data.artist);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchArtistDetails();
  }, []);

  const RemoveArtistDetails = async (aritstId,song) => {
    const response = await axios.post(`${url}/api/artist/delete`, {id: aritstId, songId:song });
    if (response.data.success) {
      toast("removed details");
    }
  };
  return (
    <div className="flex flex-col m-3">
      <p className="font-bold mt-5 text-xl">All Artist List</p>
      <div className="mt-10 border-2 border-gray-400">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">Artist Name</TableHead>
              <TableHead className="font-bold">Song Name</TableHead>
              <TableHead className="font-bold">Song Image</TableHead>
              <TableHead className="font-bold">Artist Image</TableHead>
              <TableHead className="font-bold">Duration</TableHead>
              <TableHead className=" font-bold">Choose Color</TableHead>
              <TableHead className="font-bold">Remove</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((artist) =>
              artist.songs.map((item, index) => (
                <TableRow key={item?._id}>
                  <TableCell className="font-bold">{artist?.name}</TableCell>
                  <TableCell>{item?.songName}</TableCell>
                  <TableCell>
                    <img
                      src={item.songImage}
                      alt="songImage"
                      className="w-15 rounded-2xl"
                    />
                  </TableCell>
                  <TableCell>
                    <img
                      src={artist.artistImage}
                      alt="artistImage"
                      className="w-15 rounded-2xl"
                    />
                  </TableCell>

                  <TableCell>{item.duration}</TableCell> 
                   <TableCell>
                    <input
                      type="color"
                      value={item?.bgColor}
                      className="cursor-pointer"
                    />
                  </TableCell>
                  <TableCell>
                    <p
                      onClick={() => RemoveArtistDetails(artist?._id,item?._id)}
                      className="cursor-pointer"
                    >
                      <MdRemove size={20} />
                    </p>
                  </TableCell>
                
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ListOfArtists;
