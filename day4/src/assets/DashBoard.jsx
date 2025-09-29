import React from 'react'
import { Link } from 'react-router-dom'
const DashBoard = () => {
  return (
    <div>
        <h1>DashBoard</h1>
        <Link to={"Profile"}>Profile Page</Link>
     </div>
  )
}

export default DashBoard 


//app.jsx
import { BrowserRouter, Routes } from 'react-router-dom'
import './App.css'

function App() {
  const[count,setCount]=useState(0)
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}>
       <Route path='profile'  element={<Profiler/>}/>
      
      </Route>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/dashboard/profile'  element={<Profiler/>}/>
      
      </Routes>
      </BrowserRouter>
    </>
  )
  
}

export default App


