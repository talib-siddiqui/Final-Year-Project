import React from 'react'
import Sidebar from './components/Sidebar'
import { Route, Routes, useLocation } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credit from './pages/Credit'
import Community from './pages/Community'
import { useState } from 'react'
import { assets } from './assets/assets'
import './assets/prism.css'
import Loading from './pages/Loading'
import { useAppContext } from './context/AppContext'
import Login from './pages/Login'


const App = () => {

  const { user } = useAppContext()
  // mobile view from
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  if (pathname === '/loading') return <Loading />


  return (
    <>
      {!isMenuOpen && <img src={assets.menu_icon} className='absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert' onClick={() => setIsMenuOpen(true)} />}

      {user ? (
        <div className='dark:bg-gradient-to-b dark from-[#11] to-[#000000] dark:text-white'>

          <div className='flex h-screen w-screen '>
            <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
            {/* the sidebar will be display in all components */}
            <div className='flex-1 overflow-hidden'>

              <Routes>
                <Route path='/' element={<ChatBox />} />
                <Route path='/credit' element={<Credit />} />
                <Route path='/community' element={<Community />} />
              </Routes>
            </div>
          </div>
        </div>
      ) : (
        <div className='bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen'>
          <Login />
        </div>
      )}


    </>
  )
}

export default App