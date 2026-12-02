import React from 'react'
import { Outlet } from 'react-router-dom'


const MainLayaout = () => {
  return (
    <div>
      navbar
      <Outlet />
    </div>
  )
}

export default MainLayaout
