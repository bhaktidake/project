import React, { useState } from 'react'

const App = () => {
 const [count,setCounter] = useState(0)
  return (
    <div>
     <button onClick={()=> setCounter((prev) => prev-1)}>click</button>
     <div className="">
      {count}
     </div>
    </div>
  
  )
}

export default App
