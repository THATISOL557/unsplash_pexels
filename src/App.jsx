import React from 'react'
import { fetchPhotos } from './api/mediaAPi'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <>
        {/* <div className='h-screen w-full text-white bg-gray-950 '>
              <button className='m-5 px-3 py-2 rounded-lg bg-violet-300 text-violet-700' onClick={async () => {
                const data = await fetchPhotos('office');
                console.log(data.results);
                
              }}>
                Get Photos
              </button>

               <button className='m-5 px-3 py-2 rounded-lg bg-violet-300 text-violet-700' onClick={async () => {
                const data = await fetchPhotos('office');
                console.log(data.results);
                
              }}>
                Get Videos
              </button>
        </div> */}
       
        <div className='min-h-screen w-full text-white bg-gray-950 pb-50'>
           <Navbar/>
          <Routes>
            <Route path='/' element= {<HomePage/>} />
            <Route path='/collection' element= {<CollectionPage/>} />
          </Routes>
          <ToastContainer/>
        </div>
    </>
  )
}

export default App