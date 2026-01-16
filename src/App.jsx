import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Aboutme from './pages/Aboutme'
import Blogs from './pages/Blogs'
import { Route, Routes } from 'react-router-dom'
import Works from './pages/Works'
import Contact from './pages/Contact'
import WorksSingle from './pages/WorksSingle'
import BlogDetailed from './pages/BlogDetailed'
import MainLayouts from './layouts/MainLayouts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      




    <MainLayouts />

    <Routes>
        <Route path='/' element={<MainLayouts />} />
        <Route index element={<Home />} />
        <Route path="/aboutme" element={<Aboutme />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path='/works' element={<Works />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/workssingle' element={<WorksSingle />} />
        <Route path='/blogdetailed' element={<BlogDetailed />} />
    </Routes>

    </>
  )
}

export default App
