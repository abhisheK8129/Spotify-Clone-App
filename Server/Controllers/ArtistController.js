import artistModel from "../models/artistModel.js";
import { v2 as cloudinary} from "cloudinary";

const addArtistDetails = async (req, res) => {
  try {
    const { name, songName, bgColor} = req.body;
    
    const audioUploader = await cloudinary.uploader.upload(req.files.audio[0].path, { resource_type: 'video' });
    const songImgUploader = await cloudinary.uploader.upload(req.files.songImage[0].path, { resource_type: 'image' });
    const artistImgUploader = await cloudinary.uploader.upload(req.files.artistImage[0].path, { resource_type: 'image' });

    const duration = `${Math.floor(audioUploader.duration / 60)}:${Math.floor(audioUploader.duration % 60).toString().padStart(2, '0')}`;

    const newSong = {
      songName,
      songImage: songImgUploader.secure_url,
      file: audioUploader.secure_url,
      duration, 
      bgColor
    };

    
    await artistModel.findOneAndUpdate(
      { name: name }, 
      { 
        $set: { artistImage: artistImgUploader.secure_url },
        $push: { songs: newSong }                         
      },
      { upsert: true, new: true }
    );

    res.status(201).json({ success: true, message: 'Song added to artist collection' });

  } catch (err) {
    res.status(500).json({ success: false, message: 'Error adding song' });
  }
};


const getArtistDetails = async(req,res) => {
    try{
        const artistDetails = await artistModel.find({})

        res.status(200).json({
            success: true,
            artist: artistDetails
        })

    }
    catch(err){
          res.status(500).json({
            success: false,
            message: 'got an error',
        })
    }
}




const removeArtistDetails = async (req,res) => {
    try{
        
      const {id,songId} = req.body

      const updateTheArtistSongData = await artistModel.findByIdAndUpdate(id,
        {$pull: {songs: {_id: songId}}},
        {new: true}
      )

      if(!updateTheArtistSongData){
        return res.status(404).json({
          success: false,
          message: "Artist Not Found"
        })
      }
          
        res.json({
            success: true,
            message: 'removed the aritst details',
            data: updateTheArtistSongData,
        })
    }
    catch(err){
        
        res.status(404).json({
            success: false,
            message: 'got some error'
        })
    }
}



export  {addArtistDetails,getArtistDetails,removeArtistDetails}