// import React from 'react'
// import { useState } from 'react';

// const App = () => {
//   console.log("app rendering.....");

//    const [user, setUser] = useState("aman");
//   //  const Changename = ()=>{
//   //   setUser("chaman")
//   //  }

//  let handleClick= () => {
//   setUser("chaman");
//  };


//   return (
//     <div>
//       <h1> hello</h1>
//       <h1> user is - {user}</h1>
//       <button onClick={handleClick}> chang name </button>
//     </div>
//   )
// }

// export default App
import React from 'react'
import { useState } from 'react';

const App = () => {

const [count, setCount] = useState( 0);
const [user, setUser] = useState("aman")

let countChange = ()=>{
  setCount(count + 1);
}

let nameChange = ()=>{
  
  setUser('chaman')
}

  return (
    <div>
      <h1 > count is - {count} </h1>

      <button  onClick={countChange}> change no</button>
      <h1 onClick={nameChange}> name is- {name}</h1>
    </div>
  )
}

export default App
                                                               