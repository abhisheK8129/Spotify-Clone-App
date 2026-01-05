import {v2 as cloudinary} from 'cloudinary'
import albumModel from "../models/albumModel.js"

const addAlbum = async(req,res) => {
    try{

        const {name,description,bgColor} = req.body
        const imageFile = req.file // using this you can add image file
        const imageUploader = await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})// this will add your file in cloudinary
        const newData = {
            name: name,
            description: description,
            bgColor: bgColor,
            image: imageUploader.secure_url
        }

        //  will add this new data in our album model
        const album = albumModel(newData)
        await album.save()

        res.status(200).json({
            success: true,
            message: 'album added'
    })
        }
        catch(err){
            res.status(500).json({
                success: false,
                message: 'got some error'

            })
        }


}


const getAlbum = async(req,res) => {
     try{
        const listOfSongs = await albumModel.find({})
        res.json({
            success:true,
            albums:  listOfSongs  
        })
    }
    catch(err){
        res.status(500).json({
            success: false,
            message: 'got some error'
        })  
    }

}


const deleteAlbum = async(req,res) => {
    try{
        await albumModel.findByIdAndDelete(req.body.id)
        res.json({
            success: true,
            message: 'Removed Successfully'
        })

    }
    catch(err){
        res.status(500).json({
            success: false,
            message: 'got some error'
        })
    }
}

export {addAlbum,getAlbum,deleteAlbum}
