import {useState} from 'react'
import './App.css'

function App ()  {
  const[image,setImage]=useState(null)
  async function getData(){
    try{
      const response = await fetch("https://cdn2.thecatapi.com/images/d1o.jpg",{
        method:"GET"
      })
      const data =await response.json()
      console.log("API DATA: ",data[0])
    }catch (error){
      console.log("Erroe in GeT API:",error)
    }
  }
  return (
    <div>
      <h1>Helo from Rest API </h1>
      <button onClick={getData}>call</button>
    </div>
  )
}

export default App