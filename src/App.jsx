import React, { useRef, useState } from 'react'

const App = () => {
const [obj,setObj]=useState({
  name:"tonmoy",
  age:24,
  adress:"udibari"
})

 




  return (
    <div>
  <h1>{obj.name}</h1>
  <h1> {obj.age} </h1>
  <h1> {obj.adress} </h1>
   <button onClick={()=>setObj( prevOBJ=>({...prevOBJ,name:"i am here"}) )} >Click</button>
    

    </div>
  )
}

export default App
