import { useState } from 'react'
import './App.css'

import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import UserManagement from './components/UserManagement'

import React from 'react'
import AcademicManagement from './components/AcademicManagement'
import Subjects from './components/Subjects'
import Fees from './components/Fees'
import Reports from './components/Reports'


function App() {
  

  return (
   
 <BrowserRouter>
  


  <Routes>
    <Route path="/" element={<Dashboard />}></Route>
      <Route path="/user_management" element={<UserManagement />}></Route>
      <Route path="/academic" element={<AcademicManagement />}></Route>
      <Route path="/academic/subjects" element={<Subjects/>}></Route>
      <Route path="/fee" element={<Fees/>}></Route>
      
      <Route path="/report" element={<Reports/>}></Route>
  </Routes>
 
</BrowserRouter>

  )

}

export default App
