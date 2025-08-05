// src/App.jsx - อัพเดทเพื่อใช้ Welcome component
import { useState } from 'react'
import Welcome from './components/Welcome'
import Counter from './components/Counter'
import StudentCard from './components/StudentCard'
import StudentForm from './components/StudentForm'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎉 React Components Demo</h1>
        
        {/* ใช้ Component พร้อม Props */}
        <Welcome 
          name="สมชาย ใจดี" 
          age={20} 
          university="มหาวิทยาลัยเทคโนโลยี"
        />
        
        <Welcome 
          name="สมหญิง รักเรียน" 
          age={19} 
          university="มหาวิทยาลัยเทคโนโลยี"

       
        />
         
        < StudentCard /> 
        
      </header>
    </div>
    
  )
}

export default App


