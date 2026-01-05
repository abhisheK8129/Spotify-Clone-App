import {ToastContainer} from 'react-toastify'
import {Route, Routes} from 'react-router-dom'
import { AddSong } from './pages/AddSong.jsx'
import { AddAlbum } from './pages/AddAlbum.jsx'
import AlbumList from './pages/listOfAlbums'
import SongsList from './pages/listOfSongs'
import SideBar from './components/SideBar'
import Navbar from './components/Navbar'
import AddArtist from './pages/AddArtist.jsx'
import ListOfArtists from './pages/ListOfArtists.jsx'

export const url  = import.meta.env.VITE_BACKEND_URL 


function App() {

  
  return (
    <>
    <div className="bg-slate-600  flex items-start min-h-screen">
      <SideBar/>
      <ToastContainer/>
      <div className='flex-1 h-screen overflow-y-scroll bg-[#F3FFF7]'>
      <Navbar/>
        <div>
          <Routes>
            <Route element={<AddSong/>} path='/addSong'></Route>
            <Route element={<AddAlbum/>} path='/addAlbum'></Route>
            <Route element={<AlbumList/>} path='/getAlbum'></Route>
            <Route element={<SongsList/>} path='/getSong'></Route>
            <Route element={<AddArtist/>} path='/addArtist'></Route>
            <Route element={<ListOfArtists/>} path='/getArtist'></Route>
          </Routes> 
        </div>

      </div>

    </div>
    </>
  )
}

export default App
