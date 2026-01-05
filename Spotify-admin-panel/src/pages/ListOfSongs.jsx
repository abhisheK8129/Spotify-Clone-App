import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { url } from '../App'
import { toast } from 'react-toastify'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { MdRemove } from "react-icons/md";


const SongsList = () => {
  const [data,setData] = useState([])

  // to get the songs list
  const fetchSongs = async () => {

    try{
      
      const response = await axios.get(`${url}/api/song/list`)
     console.log(response.data)

    if(response.data.success){
      setData(response.data.songs)
    }
    }
    catch(err){
      console.log(err)
    }

  }

  useEffect(()=>{
    fetchSongs()
  },[])

  const removeSongs = async (id) => {
    try{
      const response = await axios.post(`${url}/api/song/remove`,{id})
      if(response.data.success){
        toast('deleted song successfully...',{
          style:{
            background:"linear-gradient(to right, gray,lightblue)" ,
            color:'white',
            border: 'none'
            
          }
        })
        fetchSongs()
      }
    }catch(err){
      toast.error(err)
    }
  }


  return (
    <div className='flex flex-col m-3'>
      <p className='font-bold text-2xl'>All Songs List</p>
      <div className='mt-5'>
       <Table className='border-2 border-gray-400 rounded-2xl'>
        <TableHeader>
          <TableRow>
            <TableHead className=' font-bold'>Image</TableHead>
            <TableHead className=' font-bold'>Name</TableHead>
            <TableHead className=' font-bold'>Album</TableHead>
            <TableHead className=' font-bold'>Duration</TableHead>
            <TableHead className=' font-bold'>Remove</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
           data.map((list,index)=>(
            <TableRow key={index}>  
              <TableCell>
                <img src={list.image} alt="image" className='w-15 rounded-2xl' />
              </TableCell>
              <TableCell>
                {list.name}
              </TableCell>
              <TableCell>
                {list.album}
              </TableCell>
              <TableCell>
                {list.duration}
              </TableCell>
              <TableCell>
                <p onClick={()=>removeSongs(list._id)} className='cursor-pointer'>
                  <MdRemove size={20}/>

                </p>
              </TableCell>
            </TableRow>
           ))
          }
        </TableBody>
       </Table>
      </div>
    </div>
  )
}

export default SongsList