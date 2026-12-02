import React from 'react'
import { fetchPhotos } from './redux/actions/photoActions'

const App = () => {

  function getPhotos() {
    fetchPhotos()
  }
  return (
    <div className=' h-screen w-full bg-black'>
    <button onClick={()={
      fetchPhotos('')
    }}>get photos</button>
    </div>
  )
}

export default App
