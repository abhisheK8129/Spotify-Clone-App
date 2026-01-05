import express from 'express'
import { addArtistDetails, getArtistDetails, removeArtistDetails } from "../Controllers/ArtistController.js"
import upload from '../middleware/multer.js'


const artistRouter = express.Router()

artistRouter.post('/add',upload.fields([{name:'songImage',maxCount:1},{name:'artistImage',maxCount:1},{name:'audio',maxCount:1}]),addArtistDetails)
artistRouter.get('/get',getArtistDetails)
artistRouter.post('/delete',removeArtistDetails)

export default artistRouter