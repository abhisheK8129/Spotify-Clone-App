import mongoose from "mongoose";


const AlbumSchema = new mongoose.Schema({

    name: {type: String, required: true},
    description: {type: String,required: true},
    bgColor: {type: String, required: true},
    image: {type: String, required: true},
    

})


const albumModel = mongoose.models.album || mongoose.model('Album',AlbumSchema)

export default albumModel