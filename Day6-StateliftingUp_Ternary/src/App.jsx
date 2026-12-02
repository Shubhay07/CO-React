import React from 'react'
import Login from './Components/Login'
import Register from './Components/Register'
import { useState } from 'react'

const App = () => {

    const [toggle, setToggle] = useState(false);
  return (
    <div className='bg-gray-600 h-screen flex justify-center items-center'  >
      
        { toggle ? <Login  setToggle={setToggle}/> :<Register setToggle = {setToggle} /> }
      
    </div>
  );
};

export default App
