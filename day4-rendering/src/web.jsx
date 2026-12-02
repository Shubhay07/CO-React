import React from 'react'
import Card from './Componetnte/Card'
import Contact from './Componetnte/Contact'
import About from './Componetnte/About'

const web = () => {
  return (
    <div className='flex flex-col justify-center items-center gap-4 p-44 font-mono font-extrabold'>
      <h1 className='bg-amber-600'>hi am a web</h1>
      <Card/>
      <Contact/>
      <About/>
    </div>
  )
}

export default web
