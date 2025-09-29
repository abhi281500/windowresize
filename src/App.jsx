import React from 'react'
import { useState ,useEffect } from 'react'

import './App.css'

function App() {
  const [width,setwidth] = useState(0)
  const [height,setheight] = useState(0)

  useEffect(() => {
    setwidth(window.innerWidth) 
    setheight(window.innerHeight)

    const handler = () => {
  setwidth(window.innerWidth);
  setheight(window.innerHeight);
};


    window.addEventListener("resize" , handler)


   
    return () => window.removeEventListener("resize", handler) 
  })

  return (
    <>
      <h1>Window Resize </h1>
      <h3>height : { height}</h3>
      <h3>
        width : {width }
      </h3>

    </>
  )
}

export default App
