import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Flashscreen from './screens/flashscreen'
import Monday from './screens/monday'
import Exams from './screens/exams'
import Teachers from './screens/teachers'
import Submission from './screens/submission'
import Settings from './screens/settings'






import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {


  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Flashscreen />} />
          <Route path="/monday" element={<Monday />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/submission" element={<Submission />} />
          <Route path="/settings" element={<Settings />} />
     


        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
