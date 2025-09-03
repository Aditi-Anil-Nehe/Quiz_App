import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Cmponents/Home'
import Quiz from './Cmponents/Quiz'
import Result from './Cmponents/Result'

function App() {
  

  return (
    <>
       <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
