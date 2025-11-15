import React, { useState } from 'react'

const App = () => {
 const [count,setCounter] = useState(0)
  return (
    <div className="bg-red-500">
     <button  onClick={()=> setCounter((prev) => prev-1)} className="font-bold">click</button>
     <div className="">
      {count}
     </div>
    </div>
  
  )
}

export default App
