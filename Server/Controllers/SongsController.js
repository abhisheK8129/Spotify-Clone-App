import {v2 as cloudinary} from 'cloudinary'
import songModel from '../models/songModel.js'

const addSong = async (req,res) => {
    try{
        const name = req.body.name
        const description = req.body.description
        const album = req.body.album
        const audioFile = req.files.audio[0] // using this you can add file 
        const imageFile = req.files.image[0] // ""
        const audioUploader = await cloudinary.uploader.upload(audioFile.path,{resource_type:'video'})// this will add your audio file into your uploader
        const imageUploader = await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})// this will add your image file into your imageUploader
        const duration = `${Math.floor(audioUploader.duration/60)}:${Math.floor(audioUploader.duration % 60)}`

        const songsData = {
            name,
            description,
            album,
            file: audioUploader.secure_url,
            image:imageUploader.secure_url,
            duration 
        }

        const songs = await new songModel(songsData)
        await songs.save()

        res.status(200).json({
            success: true,
            message: 'Data Added'
        })
        
    }
    catch(err){ 
        console.log(err);
        
        res.status(500).json({
            success: false,
            message:'Got an error'
        })

        
    }

}



const listSong = async (req,res) => {

    try{
        const allSongs = await songModel.find({})       
        
        res.status(200).json({
            success: true,
            songs: allSongs
        })

    }
    catch(err){
        res.status(500).json({
            success: false,
            message: 'got an error',
        })
    }

}


const removeTheSong = async (req,res) => {
    try{
        
          await songModel.findByIdAndDelete(req.body.id)
          console.log(req.body.id)
        res.json({
            success: true,
            message: 'removed the song'
        })
    }
    catch(err){
        
        res.status(404).json({
            success: false,
            message: 'got some error'
        })
    }
}

export  {addSong,listSong,removeTheSong}