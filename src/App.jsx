import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import AddCourse from './pages/AddCourse'
import AddStudents from './pages/AddStudents'
import NoPage from './pages/NoPage'
import Home from './pages/Home'

function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />} >
      <Route index element={<Home />} />
      <Route path='/addStudent' element={<AddStudents />} />
      <Route path='/addCourse' element={<AddCourse />} />
      <Route path='*' element={<NoPage />} />

      </Route >
      
    </Routes>
    
    </BrowserRouter>
  )
}

export default App
