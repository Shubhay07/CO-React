import React from 'react'
import Home from './componenets/Home'
import About from './componenets/About'
import Contact from './componenets/Contact'
import { useState } from 'react'

const App = () => {



  const [count, setCount] = useState(0)
  return (




    <div>




<h1>hello-{count}</h1>
<button onClick={() => setCount(count + 1)} className="cursor-pointer">
  Increment
</button>
      <Home/>
      <About/>
      <Contact/>
      
      
    </div>
  )
}

export default App
