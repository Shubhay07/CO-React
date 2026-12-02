import React from 'react'
import Comp1 from './componets/Comp1'
import Comp2 from './componets/Comp2'
import Comp3 from './componets/Comp3'
import Comp4 from './componets/Comp4'

const TestComponetes = () => {

  const [count, setCoun] =useState(0)


  return (
    <div>
      <h1>all componets</h1>


      <Comp1/>
      <Comp2/>
      <Comp3/>
      <comp4/>

    </div>
  ) 
}

export default TestComponetes
