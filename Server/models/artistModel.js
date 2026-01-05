import mongoose from 'mongoose'

const ArtistSchema = new mongoose.Schema({
    name: {type: String, required: true, unique: true},
    artistImage: {type: String, required: true},
    songs: [
        {
            songName:String,
            songImage: String,
            file: String,
            duration: String,
            bgColor: String,
        }
    ]


})


const artistModel = mongoose.model('Artist',ArtistSchema)
export default artistModel  




