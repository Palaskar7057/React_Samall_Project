import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 let [counter,setCounter]=useState(2)
  //let counter=4

  const addValue=()=>{
    if(counter){
      setCounter(counter+1)
    }
  }
const removeValue=()=>{
  if(counter>0){
    setCounter(counter-1)
  }else{
    console.log("value allredy 0 ");
  
  }
 

}

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter value:{counter}</h2>

      <button onClick={addValue}>Add value</button><br></br>
       <button onClick={removeValue}>remove Value</button>
    </>
  )
}

export default App
