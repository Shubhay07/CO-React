import React from 'react'

const Navbar = ({ setToggale }) => {
  return (
    <div className="p-4 flex font-semibold items-center justify-between bg-black text-white rounded-lg">
      <div>
        <img width={35} className="rounded-full" src="https://tse4.mm.bing.net/th/id/OIP.awAiMS1BCAQ2xS2lcdXGlwHaHH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
      </div>
      <div className="flex  gap-6">
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button 
      onClick={() => setToggale((prev) => !prev)}
      className='bg-black active:scale-95 transition-transform duration-100 text-white p-2 cursor-pointer bg-blue-800 rounded-xl'> Create user</button>
    </div>
  )
}

export default Navbar
