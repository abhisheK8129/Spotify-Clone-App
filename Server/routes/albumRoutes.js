import express from 'express'
import { addAlbum, deleteAlbum, getAlbum } from '../Controllers/albumController.js'
import upload from '../middleware/multer.js'

const modelRouter = express.Router()

modelRouter.post('/add',upload.single('image'),addAlbum)
modelRouter.get('/list',getAlbum)
modelRouter.post('/delete',deleteAlbum)


export default modelRouter
