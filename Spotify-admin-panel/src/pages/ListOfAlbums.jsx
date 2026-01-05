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

const AlbumList = () => {
  const [data, setData] = useState([]);

  const fetchAlbums = async () => {
    const response = await axios.get(`${url}/api/album/list`);

    try {
      if (response.data.success) {
        setData(response.data.albums);
      }
    } catch (err) {
      toast.error(err, "got some an error...");
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);


  const removeSongs = async(id) =>{
    const response = await axios.post(`${url}/api/album/delete`,{id})
    if(response.data.success){
      toast.success('Albums deleted successfully')
      fetchAlbums()

    }
    else{
      toast.error('something went wrong...')
    }
  }

  
  return (
    <div className="flex flex-col  m-3">
      <p className="font-bold">Albums List</p>
      <div className="mt-5">
        <Table className="border-2  border-gray-400 rounded-2xl">
          <TableHeader>
            <TableRow>
              <TableHead className=" font-bold">Image</TableHead>
              <TableHead className=" font-bold">Name</TableHead>
              <TableHead className=" font-bold">Description</TableHead>
              <TableHead className=" font-bold">Choose Color</TableHead>
              <TableHead className=" font-bold">Remove</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((list, index) => (
              <TableRow key={index}>
                <TableCell>
                  <img
                    src={list.image}
                    alt="image"
                    className="w-15 rounded"
                  />
                </TableCell>
                <TableCell>{list.name}</TableCell>
                <TableCell>{list.description}</TableCell>
                <TableCell>
                  <input type="color" value={list.bgColor}  className="cursor-pointer" />
                </TableCell>
                <TableCell>
                    <p onClick={()=>removeSongs(list._id)} className='cursor-pointer'>
                                    <MdRemove size={20}/>
                  
                                  </p>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AlbumList;
