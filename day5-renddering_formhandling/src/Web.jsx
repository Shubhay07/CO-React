import React from 'react'
import Card from './Components/Card'
import Contact from './Components/Contact'
import About from './Components/About'

const Web = () => {

    let arr=[2,3,1,2,3,4,5,6,7,8,9,8,7,6,5,4,3,32,2,3,4,4,5];


  return (


    <div className='h-screen  px-30 py-30'>
    

    {
        arr.map((elem , index)=>{
            return  <Card key={index} />
        })
    }
      
      
      
    </div>
  )
}

export default Web
