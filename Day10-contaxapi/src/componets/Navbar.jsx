import React from 'react'

const Navbar = ({setIsCartOpen , }) => {
  return (
    <div className='flex text-2xl justify-between items-center px-10 py-5 bg-black rounded-4xl text-white '>   
        <div>logo</div>


        <div className='flex items-center justify-between gap-8'>
            <p onClick={() => setIsCartOpen(true)} className='cursor-pointer'>Home</p>
            <p  onClick={() => setIsCartOpen(false)} className='cursor-pointer'>Cart</p>
        </div>

        <button>Login</button>

      
    </div>
  
  )
}

export default Navbar
